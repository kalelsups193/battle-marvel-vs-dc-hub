/* ==========================================================================
   MARVEL vs DC BATTLE HUB — INTERACTIVE APPLICATION LOGIC
   --------------------------------------------------------------------------
   Handles client-side filtering, sorting, character detail modal, sortable
   Power Rankings, Comparison Arena + dynamic Battle Verdict, searchable card
   picker, automatic image fallback handling, and localStorage live polling.
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.BATTLE_HUB_DATA;
  const PORTRAITS = window.BATTLE_HUB_PORTRAITS;
  const WEAPON_PORTRAITS = window.BATTLE_HUB_WEAPON_PORTRAITS;
  const LOCAL_IMAGES = window.BATTLE_HUB_LOCAL_IMAGES || {};
  const LOCAL_WEAPON_IMAGES = window.BATTLE_HUB_WEAPON_IMAGES || {};
  const POLLS = DATA.featuredPolls;
  const STAT_META = DATA.statMeta;

  const WEAPONS = (DATA.weapons || []).map((w) => {
    if (LOCAL_WEAPON_IMAGES[w.id]) w.imageUrl = LOCAL_WEAPON_IMAGES[w.id];
    return w;
  });

  const WEAPON_STAT_META = [
    { key: "destructivePower", label: "Destructive Power", short: "DST" },
    { key: "versatility", label: "Versatility", short: "VRS" },
    { key: "durability", label: "Durability", short: "DUR" },
    { key: "cosmicScale", label: "Cosmic Scale", short: "COS" }
  ];

  // Deduplicate defensively by id & normalized name and apply auto-matched local images
  const CHARACTERS = (function () {
    const seenIds = new Set();
    const seenNames = new Set();
    const unique = [];
    for (const c of DATA.characters) {
      const normName = String(c.name || "").toLowerCase().replace(/[^a-z0-9]/g, "");
      if (seenIds.has(c.id) || seenNames.has(normName)) continue;
      seenIds.add(c.id);
      seenNames.add(normName);
      if (LOCAL_IMAGES[c.id]) {
        c.imageUrl = LOCAL_IMAGES[c.id];
      }
      unique.push(c);
    }
    return unique;
  })();

  const STORAGE_KEY_VOTES = "mvdc_battle_hub_votes_v1";
  const STORAGE_KEY_CUSTOM_TALLIES = "mvdc_battle_hub_custom_tallies_v1";
  const STORAGE_KEY_COMMENTS = "mvdc_battle_hub_comments_v1";
  const STORAGE_KEY_LIKED_COMMENTS = "mvdc_battle_hub_liked_comments_v1";

  const SEED_COMMENTS = [
    {
      id: "seed-1",
      author: "MultiverseJudge",
      team: "Neutral",
      fighterId: "sentry",
      text: "Void-Merged Sentry vs Superman comes down to mental stability vs yellow-sun endurance. Under a blue sun Clark takes it, otherwise Robert's molecular control makes this a coin flip.",
      createdAt: Date.now() - 1000 * 60 * 60 * 5,
      likes: 42,
      isUser: false
    },
    {
      id: "seed-2",
      author: "LatveriaForever",
      team: "Marvel",
      fighterId: "doctor-doom",
      text: "God Emperor Doom ripped Thanos' spine out in one move. Give Victor prep time against Cosmic Armor Superman and the debate lasts all weekend.",
      createdAt: Date.now() - 1000 * 60 * 60 * 14,
      likes: 37,
      isUser: false
    },
    {
      id: "seed-3",
      author: "GothamDetective",
      team: "DC",
      fighterId: "deathstroke",
      text: "Deadpool wins the comedy roast, Deathstroke takes the first round with strategy and Ikon armor—though Wade's healing factor turns it into an endless stalemate!",
      createdAt: Date.now() - 1000 * 60 * 60 * 28,
      likes: 29,
      isUser: false
    },
    {
      id: "seed-4",
      author: "OmegaVector",
      team: "DC",
      fighterId: "darkseid",
      text: "True Form Darkseid literally broke the Multiverse just by falling backward. Lifebringer Galactus makes it epic, though!",
      createdAt: Date.now() - 1000 * 60 * 60 * 46,
      likes: 31,
      isUser: false
    }
  ];

  const state = {
    filter: "All",
    search: "",
    sort: "overall-desc",
    weaponFilter: "All",
    weaponSearch: "",
    rankUniverse: "All",
    rankMode: "base",
    arenaLeftId: "superman",
    arenaRightId: "doctor-doom",
    arenaMode: "base",
    pinnedIds: ["superman", "doctor-doom"],
    pickerTarget: "left",
    pickerSearch: "",
    userVotes: loadJson(STORAGE_KEY_VOTES, {}),
    customTallies: loadJson(STORAGE_KEY_CUSTOM_TALLIES, {}),
    editingVoteIds: {},
    comments: loadJson(STORAGE_KEY_COMMENTS, SEED_COMMENTS),
    likedComments: loadJson(STORAGE_KEY_LIKED_COMMENTS, {}),
    commentSort: "newest"
  };

  /* -------------------- Utilities -------------------- */
  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getChar(id) {
    return CHARACTERS.find((c) => c.id === id) || CHARACTERS[0];
  }

  function getStats(char, mode) {
    return mode === "peak" && char.strongestForm && char.strongestForm.statsBoost
      ? char.strongestForm.statsBoost
      : char.stats;
  }

  function getOverallScore(char, mode) {
    const s = getStats(char, mode);
    const total = s.strength + s.speed + s.durability + s.intelligence + s.energy + s.combat;
    return Number((total / 6).toFixed(1));
  }

  function formatNumber(n) {
    return Number(n || 0).toLocaleString("en-US");
  }

  function universeClass(u) {
    return u === "Marvel" ? "is-marvel" : "is-dc";
  }

  function universeBadgeClass(u) {
    return u === "Marvel" ? "badge-marvel" : "badge-dc";
  }

  function alignmentBadgeClass(a) {
    if (a === "Hero") return "badge-hero";
    if (a === "Villain") return "badge-villain";
    return "badge-antihero";
  }

  function showToast(msg) {
    const wrap = document.getElementById("toast-container");
    wrap.innerHTML = "";
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.2s ease";
      setTimeout(() => el.remove(), 210);
    }, 2200);
  }

  function bindAllFallbackImages(root) {
    root.querySelectorAll("img[data-char-id]").forEach((img) => {
      const char = getChar(img.dataset.charId);
      if (char && PORTRAITS) {
        PORTRAITS.bindImageFallback(img, char);
      }
    });
  }

  /* -------------------- Poll Helpers -------------------- */
  function findMatchingFeaturedPoll(idA, idB) {
    return POLLS.find(
      (p) =>
        (p.leftId === idA && p.rightId === idB) ||
        (p.leftId === idB && p.rightId === idA)
    );
  }

  function getCustomPairKey(idA, idB) {
    const sorted = [idA, idB].sort();
    return `custom:${sorted[0]}__${sorted[1]}`;
  }

  function seedDeterministicVotes(pairKey) {
    let hash = 0;
    for (let i = 0; i < pairKey.length; i++) {
      hash = (hash * 31 + pairKey.charCodeAt(i)) % 100000;
    }
    return {
      a: 240 + (hash % 420),
      b: 220 + ((hash * 7) % 410)
    };
  }

  function getPollCounts(poll) {
    const baseLeft = poll.seedVotes.left;
    const baseRight = poll.seedVotes.right;
    const myVote = state.userVotes[poll.id];
    const left = baseLeft + (myVote === "left" ? 1 : 0);
    const right = baseRight + (myVote === "right" ? 1 : 0);
    const total = left + right;
    const leftPct = total ? Math.round((left / total) * 100) : 50;
    const rightPct = total ? 100 - leftPct : 50;
    return { left, right, total, leftPct, rightPct, myVote };
  }

  function castFeaturedVote(pollId, side) {
    const poll = POLLS.find((p) => p.id === pollId);
    if (!poll) return;
    state.userVotes[pollId] = side;
    delete state.editingVoteIds[pollId];
    saveJson(STORAGE_KEY_VOTES, state.userVotes);

    const winnerLabel = side === "left" ? poll.leftLabel : poll.rightLabel;
    showToast(`Vote saved for ${winnerLabel}!`);
    renderHeroStats();
    renderPolls();
    renderArena();
  }

  function getTotalCommunityVotes() {
    let sum = 0;
    POLLS.forEach((p) => {
      sum += getPollCounts(p).total;
    });
    return sum;
  }

  /* -------------------- Render Hero Summary -------------------- */
  function renderHeroStats() {
    const marvelCount = CHARACTERS.filter((c) => c.universe === "Marvel").length;
    const dcCount = CHARACTERS.filter((c) => c.universe === "DC").length;
    const heroCount = CHARACTERS.filter((c) => c.alignment === "Hero").length;
    const villainCount = CHARACTERS.filter((c) => c.alignment === "Villain").length;

    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setTxt("stat-total-chars", String(CHARACTERS.length));
    setTxt("stat-split-counts", `${marvelCount} · ${dcCount}`);
    setTxt("stat-total-weapons", String(WEAPONS.length));
    setTxt("stat-total-polls", String(POLLS.length));
    setTxt("stat-total-votes", formatNumber(getTotalCommunityVotes()));

    setTxt("hub-heroes-count", `${heroCount} fighters →`);
    setTxt("hub-villains-count", `${villainCount} fighters →`);
    setTxt("hub-weapons-count", `${WEAPONS.length} relics →`);
    setTxt("hub-polls-count", `${POLLS.length} active polls →`);
    setTxt("hub-comments-count", `${state.comments.length} ${state.comments.length === 1 ? "comment" : "comments"} →`);
  }

  /* -------------------- Render Character Roster -------------------- */
  function getFilteredCharacters() {
    const q = state.search.trim().toLowerCase();
    let list = CHARACTERS.filter((c) => {
      if (state.filter === "Marvel" && c.universe !== "Marvel") return false;
      if (state.filter === "DC" && c.universe !== "DC") return false;
      if (state.filter === "Hero" && c.alignment !== "Hero") return false;
      if (state.filter === "Villain" && c.alignment !== "Villain") return false;
      if (state.filter === "Antihero / Ally" && c.alignment !== "Antihero / Ally") return false;

      if (!q) return true;
      const hay = [
        c.name,
        c.alias,
        c.universe,
        c.alignment,
        c.tier,
        c.tagline,
        c.origin.summary,
        c.strongestForm.name,
        ...c.powers.map((p) => p.name + " " + p.category)
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    list.sort((a, b) => {
      switch (state.sort) {
        case "peak-desc":
          return getOverallScore(b, "peak") - getOverallScore(a, "peak");
        case "name-asc":
          return a.name.localeCompare(b.name);
        case "strength-desc":
          return b.stats.strength - a.stats.strength;
        case "speed-desc":
          return b.stats.speed - a.stats.speed;
        case "intelligence-desc":
          return b.stats.intelligence - a.stats.intelligence;
        case "energy-desc":
          return b.stats.energy - a.stats.energy;
        default:
          return getOverallScore(b, "base") - getOverallScore(a, "base");
      }
    });

    return list;
  }

  function renderRoster() {
    const grid = document.getElementById("character-grid");
    const list = getFilteredCharacters();

    document.getElementById("roster-count").innerHTML =
      `Showing <strong>${list.length}</strong> of <strong>${CHARACTERS.length}</strong> characters` +
      (state.filter !== "All" ? ` · Filter: <strong>${escapeHtml(state.filter)}</strong>` : "");

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No Fighters Matched</h3>
          <p>Try clearing your search term or switching universe/alignment filters.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="reset-filters-btn">Reset Filters</button>
        </div>`;
      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.filter = "All";
          state.search = "";
          document.getElementById("search-input").value = "";
          document.getElementById("search-clear").classList.remove("visible");
          syncFilterButtons();
          renderRoster();
        });
      }
      return;
    }

    grid.innerHTML = list
      .map((c, idx) => {
        const ovr = getOverallScore(c, "base").toFixed(1);
        const isPinned = state.pinnedIds.includes(c.id);
        const delay = idx < 12 ? idx * 18 : 0;

        return `
        <article class="char-card ${universeClass(c.universe)} ${isPinned ? "is-pinned" : ""}" style="${delay ? `animation-delay:${delay}ms;` : ""}" data-id="${escapeHtml(c.id)}">
          <div class="card-media" data-action="open-detail" data-id="${escapeHtml(c.id)}" role="button" tabindex="0" aria-label="View full profile of ${escapeHtml(c.name)}">
            <img src="${escapeHtml(c.imageUrl)}" alt="${escapeHtml(c.name)} portrait" loading="lazy" data-char-id="${escapeHtml(c.id)}">
            <div class="card-media-overlay"></div>
            <div class="card-top-badges">
              <span class="badge ${universeBadgeClass(c.universe)}">${escapeHtml(c.universe)}</span>
              <span class="badge ${alignmentBadgeClass(c.alignment)}">${escapeHtml(c.alignment)}</span>
            </div>
            <div class="card-ovr">
              <strong>${ovr}</strong>
              <span>OVR</span>
            </div>
          </div>
          <div class="card-body">
            <h3 class="card-name" data-action="open-detail" data-id="${escapeHtml(c.id)}">${escapeHtml(c.name)}</h3>
            <p class="card-alias">${escapeHtml(c.alias)}</p>
            <p class="card-tagline">${escapeHtml(c.tagline)}</p>
            <div class="card-mini-stats">
              ${[
                ["STR", c.stats.strength],
                ["SPD", c.stats.speed],
                ["INT", c.stats.intelligence],
                ["ENE", c.stats.energy]
              ]
                .map(
                  ([lbl, val]) => `
                <div class="mini-stat-row">
                  <div class="mini-stat-head"><span>${lbl}</span><b>${val}</b></div>
                  <div class="mini-bar"><span style="width:${val}%;"></span></div>
                </div>`
                )
                .join("")}
            </div>
            <div class="card-actions">
              <button type="button" class="card-btn-profile" data-action="open-detail" data-id="${escapeHtml(c.id)}">View Profile</button>
              <button type="button" class="card-btn-compare ${isPinned ? "active" : ""}" data-action="toggle-compare" data-id="${escapeHtml(c.id)}" title="${isPinned ? "Pinned in Comparison Arena" : "Pin to Comparison Arena"}">
                ${isPinned ? "✓ Arena" : "+ Compare"}
              </button>
            </div>
          </div>
        </article>`;
      })
      .join("");

    bindAllFallbackImages(grid);
  }

  function syncFilterButtons() {
    document.querySelectorAll("#filter-group .filter-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === state.filter);
    });
  }

  function updateCompareCountBadges() {
    const count = state.pinnedIds.length;
    document.getElementById("nav-compare-count").textContent = String(count);
    document.getElementById("fab-compare-count").textContent = String(count);
  }

  function togglePinForCompare(charId) {
    const char = getChar(charId);
    if (!char) return;

    if (state.pinnedIds.includes(charId)) {
      if (state.pinnedIds.length === 1) {
        showToast(`${char.name} is already locked in Slot 1.`);
        return;
      }
      state.pinnedIds = state.pinnedIds.filter((id) => id !== charId);
      showToast(`Removed ${char.name} from pinned arena slot.`);
    } else {
      if (state.pinnedIds.length >= 2) {
        const replaced = getChar(state.pinnedIds[0]);
        state.pinnedIds = [state.pinnedIds[1], charId];
        showToast(`Replaced ${replaced.name} with ${char.name} in Compare Arena.`);
      } else {
        state.pinnedIds.push(charId);
        showToast(`Added ${char.name} to Compare Arena!`);
      }
    }

    if (state.pinnedIds[0]) state.arenaLeftId = state.pinnedIds[0];
    if (state.pinnedIds[1]) {
      state.arenaRightId = state.pinnedIds[1];
    } else {
      const alt = CHARACTERS.find((c) => c.id !== state.arenaLeftId);
      if (alt) state.arenaRightId = alt.id;
    }

    syncArenaDropdowns();
    updateCompareCountBadges();
    renderRoster();
    renderArena();
  }

  /* -------------------- Power Rankings Table -------------------- */
  function renderRankings() {
    const tbody = document.getElementById("rankings-tbody");
    const mode = state.rankMode;

    const rows = CHARACTERS.filter(
      (c) => state.rankUniverse === "All" || c.universe === state.rankUniverse
    )
      .map((c) => ({
        char: c,
        stats: getStats(c, mode),
        score: getOverallScore(c, mode)
      }))
      .sort((a, b) => b.score - a.score);

    tbody.innerHTML = rows
      .map((r, i) => {
        const rank = i + 1;
        const rankCls = rank <= 3 ? `top-${rank}` : "";
        const fillColor =
          r.char.universe === "Marvel"
            ? "linear-gradient(90deg, #b91c1c, #ff474d)"
            : "linear-gradient(90deg, #0353b8, #3b9bff)";
        const subText =
          mode === "peak" ? r.char.strongestForm.name : r.char.alias;

        return `
        <tr data-action="open-detail" data-id="${escapeHtml(r.char.id)}" title="Click to view ${escapeHtml(r.char.name)}'s full profile">
          <td><span class="rank-num ${rankCls}">${rank}</span></td>
          <td>
            <div class="rank-char">
              <img class="rank-avatar" src="${escapeHtml(r.char.imageUrl)}" alt="${escapeHtml(r.char.name)}" loading="lazy" data-char-id="${escapeHtml(r.char.id)}">
              <div class="rank-char-info">
                <strong>${escapeHtml(r.char.name)}</strong>
                <span>${escapeHtml(subText)}</span>
              </div>
            </div>
          </td>
          <td><span class="badge ${universeBadgeClass(r.char.universe)}">${escapeHtml(r.char.universe)}</span></td>
          <td><span class="badge ${alignmentBadgeClass(r.char.alignment)}">${escapeHtml(r.char.alignment)}</span></td>
          ${STAT_META.map(
            (m) =>
              `<td class="stat-cell ${r.stats[m.key] >= 95 ? "high" : ""}">${r.stats[m.key]}</td>`
          ).join("")}
          <td class="ovr-cell">
            <div class="ovr-wrap">
              <strong>${r.score.toFixed(1)}</strong>
              <div class="ovr-bar"><span style="width:${r.score}%; background:${fillColor};"></span></div>
            </div>
          </td>
        </tr>`;
      })
      .join("");

    bindAllFallbackImages(tbody);
  }

  /* -------------------- Live Battle Polls -------------------- */
  function renderPolls() {
    const grid = document.getElementById("polls-grid");
    const votedCount = POLLS.filter((p) => Boolean(state.userVotes[p.id])).length;
    document.getElementById("polls-user-summary").textContent = `${votedCount} / ${POLLS.length} voted by you`;

    grid.innerHTML = POLLS.map((poll) => {
      const left = getChar(poll.leftId);
      const right = getChar(poll.rightId);
      const counts = getPollCounts(poll);
      const hasVoted = Boolean(counts.myVote);
      const isEditing = Boolean(state.editingVoteIds[poll.id]);
      const locked = hasVoted && !isEditing;

      return `
      <article class="poll-card" data-poll-id="${escapeHtml(poll.id)}">
        <div class="poll-card-head">
          <div>
            <span class="poll-tag">${escapeHtml(poll.tag)}</span>
            <h3 class="poll-title">${escapeHtml(poll.title)}</h3>
            <p class="poll-sub">${escapeHtml(poll.subtitle)}</p>
          </div>
          ${hasVoted ? `<span class="badge badge-tier">Voted ✓</span>` : ""}
        </div>

        <div class="poll-arena">
          <button type="button"
            class="poll-fighter-btn ${universeClass(left.universe)} ${counts.myVote === "left" ? "selected" : ""}"
            data-action="poll-vote" data-poll-id="${escapeHtml(poll.id)}" data-side="left"
            ${locked ? "disabled" : ""}>
            <img class="poll-portrait" src="${escapeHtml(left.imageUrl)}" alt="${escapeHtml(left.name)}" loading="lazy" data-char-id="${escapeHtml(left.id)}">
            <span class="poll-fighter-name">${escapeHtml(poll.leftLabel)}</span>
            <span class="poll-fighter-vote-lbl">${counts.myVote === "left" ? "Your Vote ★" : "Click to Vote"}</span>
          </button>

          <div class="poll-vs" aria-hidden="true">VS</div>

          <button type="button"
            class="poll-fighter-btn ${universeClass(right.universe)} ${counts.myVote === "right" ? "selected" : ""}"
            data-action="poll-vote" data-poll-id="${escapeHtml(poll.id)}" data-side="right"
            ${locked ? "disabled" : ""}>
            <img class="poll-portrait" src="${escapeHtml(right.imageUrl)}" alt="${escapeHtml(right.name)}" data-char-id="${escapeHtml(right.id)}">
            <span class="poll-fighter-name">${escapeHtml(poll.rightLabel)}</span>
            <span class="poll-fighter-vote-lbl">${counts.myVote === "right" ? "Your Vote ★" : "Click to Vote"}</span>
          </button>
        </div>

        <div class="poll-bar-wrap">
          <div class="poll-bar-labels">
            <span style="color:${left.universe === "Marvel" ? "var(--marvel-bright)" : "var(--dc-bright)"};">${counts.leftPct}% (${formatNumber(counts.left)})</span>
            <span style="color:${right.universe === "Marvel" ? "var(--marvel-bright)" : "var(--dc-bright)"};">${counts.rightPct}% (${formatNumber(counts.right)})</span>
          </div>
          <div class="poll-bar-track">
            <div class="poll-bar-fill ${universeClass(left.universe)}" style="width:${counts.leftPct}%;"></div>
            <div class="poll-bar-fill ${universeClass(right.universe)}" style="width:${counts.rightPct}%;"></div>
          </div>
        </div>

        <div class="poll-footer">
          <span><strong>${formatNumber(counts.total)}</strong> total votes · saved locally</span>
          <div class="poll-footer-actions">
            ${
              hasVoted
                ? `<button type="button" class="poll-link-btn" data-action="poll-change" data-poll-id="${escapeHtml(poll.id)}">${
                    isEditing ? "Cancel" : "Change Vote"
                  }</button>`
                : ""
            }
            <button type="button" class="poll-arena-btn" data-action="poll-to-arena" data-left="${escapeHtml(left.id)}" data-right="${escapeHtml(right.id)}" data-mode="${poll.usePeakForm ? "peak" : "base"}">Compare Stats</button>
          </div>
        </div>
      </article>`;
    }).join("");

    bindAllFallbackImages(grid);
  }

  /* -------------------- Comparison Arena Searchable Comboboxes -------------------- */
  const comboState = {
    left: { filter: "All", query: "", focusIdx: -1, open: false },
    right: { filter: "All", query: "", focusIdx: -1, open: false }
  };

  function getComboMatches(side) {
    const st = comboState[side];
    const q = (st.query || "").trim().toLowerCase();
    return CHARACTERS.filter((c) => {
      if (st.filter === "Marvel" && c.universe !== "Marvel") return false;
      if (st.filter === "DC" && c.universe !== "DC") return false;
      if (st.filter === "Hero" && c.alignment !== "Hero") return false;
      if (st.filter === "Villain" && c.alignment !== "Villain") return false;
      if (st.filter === "Antihero / Ally" && c.alignment !== "Antihero / Ally") return false;
      if (!q) return true;
      const hay = `${c.name} ${c.alias} ${c.universe} ${c.alignment} ${c.tier}`.toLowerCase();
      return hay.includes(q);
    }).sort((a, b) => a.name.localeCompare(b.name));
  }

  function renderComboList(side) {
    const listEl = document.getElementById(`combo-list-${side}`);
    if (!listEl) return;
    const selectedId = side === "left" ? state.arenaLeftId : state.arenaRightId;
    const matches = getComboMatches(side);

    if (!matches.length) {
      listEl.innerHTML = `<li class="combo-empty">No matching fighters found. Try another name or filter.</li>`;
      return;
    }

    if (comboState[side].focusIdx >= matches.length) comboState[side].focusIdx = 0;

    listEl.innerHTML = matches
      .map((c, idx) => {
        const isSel = c.id === selectedId;
        const isFoc = idx === comboState[side].focusIdx;
        const ovr = getOverallScore(c, state.arenaMode).toFixed(1);
        return `
        <li
          class="combo-option ${isSel ? "is-selected" : ""} ${isFoc ? "is-focused" : ""}"
          role="option"
          aria-selected="${isSel}"
          data-combo-side="${side}"
          data-combo-id="${escapeHtml(c.id)}"
        >
          <img class="combo-option-thumb" src="${escapeHtml(c.imageUrl)}" alt="" loading="lazy" data-char-id="${escapeHtml(c.id)}">
          <div class="combo-option-info">
            <strong>${escapeHtml(c.name)}</strong>
            <span>${escapeHtml(c.alias)} · ${escapeHtml(c.alignment)}</span>
          </div>
          <div class="combo-option-meta">
            <span class="badge ${universeBadgeClass(c.universe)}">${escapeHtml(c.universe)}</span>
            <span class="combo-option-ovr">${ovr} OVR</span>
          </div>
        </li>`;
      })
      .join("");

    bindAllFallbackImages(listEl);

    const focusedEl = listEl.querySelector(".combo-option.is-focused");
    if (focusedEl && typeof focusedEl.scrollIntoView === "function") {
      focusedEl.scrollIntoView({ block: "nearest" });
    }
  }

  function openCombo(side) {
    const other = side === "left" ? "right" : "left";
    closeCombo(other);
    const dd = document.getElementById(`combo-dropdown-${side}`);
    const input = document.getElementById(`combo-input-${side}`);
    if (!dd || !input) return;
    comboState[side].open = true;
    comboState[side].query = "";
    comboState[side].focusIdx = -1;
    dd.hidden = false;
    input.setAttribute("aria-expanded", "true");
    renderComboList(side);
  }

  function closeCombo(side) {
    const dd = document.getElementById(`combo-dropdown-${side}`);
    const input = document.getElementById(`combo-input-${side}`);
    if (!dd || !input) return;
    comboState[side].open = false;
    comboState[side].focusIdx = -1;
    dd.hidden = true;
    input.setAttribute("aria-expanded", "false");
    const chosen = getChar(side === "left" ? state.arenaLeftId : state.arenaRightId);
    if (chosen) input.value = chosen.name;
  }

  function selectComboFighter(side, charId) {
    if (side === "left") state.arenaLeftId = charId;
    else state.arenaRightId = charId;
    state.pinnedIds = [state.arenaLeftId, state.arenaRightId];
    syncArenaDropdowns();
    closeCombo(side);
    updateCompareCountBadges();
    renderRoster();
    renderArena();
    showToast(`Loaded ${getChar(charId).name} into ${side === "left" ? "Left" : "Right"} corner.`);
  }

  function populateArenaDropdowns() {
    syncArenaDropdowns();
    ["left", "right"].forEach((side) => {
      const wrap = document.getElementById(`combo-wrap-${side}`);
      const input = document.getElementById(`combo-input-${side}`);
      const toggle = document.querySelector(`[data-combo-toggle="${side}"]`);
      const filterBar = document.querySelector(`[data-combo-filters="${side}"]`);
      const listEl = document.getElementById(`combo-list-${side}`);
      if (!wrap || !input) return;

      input.addEventListener("focus", () => {
        input.select();
        openCombo(side);
      });

      input.addEventListener("input", () => {
        if (!comboState[side].open) {
          document.getElementById(`combo-dropdown-${side}`).hidden = false;
          comboState[side].open = true;
          input.setAttribute("aria-expanded", "true");
        }
        comboState[side].query = input.value;
        comboState[side].focusIdx = 0;
        renderComboList(side);
      });

      input.addEventListener("keydown", (e) => {
        const matches = getComboMatches(side);
        if (e.key === "ArrowDown") {
          e.preventDefault();
          if (!comboState[side].open) openCombo(side);
          comboState[side].focusIdx = matches.length
            ? (comboState[side].focusIdx + 1) % matches.length
            : -1;
          renderComboList(side);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (!comboState[side].open) openCombo(side);
          comboState[side].focusIdx = matches.length
            ? (comboState[side].focusIdx - 1 + matches.length) % matches.length
            : -1;
          renderComboList(side);
        } else if (e.key === "Enter") {
          if (comboState[side].open && matches.length) {
            e.preventDefault();
            const pick = matches[comboState[side].focusIdx >= 0 ? comboState[side].focusIdx : 0];
            if (pick) selectComboFighter(side, pick.id);
          }
        } else if (e.key === "Escape") {
          closeCombo(side);
          input.blur();
        }
      });

      if (toggle) {
        toggle.addEventListener("click", (e) => {
          e.stopPropagation();
          if (comboState[side].open) closeCombo(side);
          else {
            input.focus();
            openCombo(side);
          }
        });
      }

      if (filterBar) {
        filterBar.addEventListener("click", (e) => {
          const chip = e.target.closest(".combo-chip");
          if (!chip) return;
          comboState[side].filter = chip.dataset.cf;
          comboState[side].focusIdx = 0;
          filterBar.querySelectorAll(".combo-chip").forEach((b) =>
            b.classList.toggle("active", b === chip)
          );
          renderComboList(side);
          input.focus();
        });
      }

      if (listEl) {
        listEl.addEventListener("mousedown", (e) => {
          const opt = e.target.closest(".combo-option");
          if (!opt) return;
          e.preventDefault();
          selectComboFighter(side, opt.dataset.comboId);
        });
      }
    });

    document.addEventListener("click", (e) => {
      ["left", "right"].forEach((side) => {
        const wrap = document.getElementById(`combo-wrap-${side}`);
        if (wrap && !wrap.contains(e.target) && comboState[side].open) {
          closeCombo(side);
        }
      });
    });
  }

  function syncArenaDropdowns() {
    ["left", "right"].forEach((side) => {
      const char = getChar(side === "left" ? state.arenaLeftId : state.arenaRightId);
      const input = document.getElementById(`combo-input-${side}`);
      const thumb = document.getElementById(`combo-thumb-${side}`);
      if (input && char) input.value = char.name;
      if (thumb && char) {
        thumb.src = char.imageUrl;
        thumb.alt = char.name;
        thumb.dataset.charId = char.id;
        thumb.dataset.fallbackApplied = "false";
        if (PORTRAITS) PORTRAITS.bindImageFallback(thumb, char);
      }
    });
  }

  function buildVerdict(left, right, sL, sR, scoreL, scoreR, mode) {
    const diff = Math.abs(scoreL - scoreR);
    const leftEdges = [];
    const rightEdges = [];

    STAT_META.forEach((m) => {
      if (sL[m.key] > sR[m.key]) leftEdges.push(m.label);
      else if (sR[m.key] > sL[m.key]) rightEdges.push(m.label);
    });

    const formNote = mode === "peak" ? "at peak multiversal power" : "in standard canon form";

    if (left.id === right.id) {
      return {
        winnerSide: "tie",
        title: `Mirror Match: ${left.name} vs ${right.name}`,
        text: "You've selected the same fighter in both corners—pick a rival from Marvel or DC to see who really claims the advantage!",
        edges: ["Even across all 6 stats"]
      };
    }

    if (diff < 0.8) {
      return {
        winnerSide: "tie",
        title: `Dead-Heat Stalemate (${scoreL.toFixed(1)} vs ${scoreR.toFixed(1)})`,
        text: `${left.name} and ${right.name} are virtually inseparable ${formNote}. The fight hinges purely on preparation, terrain, and who strikes decisively first.`,
        edges: [
          leftEdges.length ? `${left.name}: ${leftEdges.slice(0, 2).join(", ")}` : `${left.name}: Balanced`,
          rightEdges.length ? `${right.name}: ${rightEdges.slice(0, 2).join(", ")}` : `${right.name}: Balanced`
        ]
      };
    }

    const winner = scoreL > scoreR ? left : right;
    const loser = scoreL > scoreR ? right : left;
    const winEdges = scoreL > scoreR ? leftEdges : rightEdges;
    const winName = mode === "peak" ? winner.strongestForm.name : winner.name;
    const marginWord =
      diff >= 12 ? "dominates decisively" : diff >= 5 ? "holds a clear tactical edge" : "edges out a razor-thin victory";

    return {
      winnerSide: scoreL > scoreR ? "left" : "right",
      title: `${winName} Wins the Edge (+${diff.toFixed(1)} OVR)`,
      text: `Operating ${formNote}, ${winner.name} ${marginWord} over ${loser.name} (${Math.max(scoreL, scoreR).toFixed(1)} vs ${Math.min(scoreL, scoreR).toFixed(1)}), winning ${winEdges.length} of 6 key combat pillars.`,
      edges: winEdges.length ? winEdges.map((e) => `${winner.name} edge: ${e}`) : ["Overall consistency"]
    };
  }

  function getArenaVoteData(left, right) {
    const featured = findMatchingFeaturedPoll(left.id, right.id);
    if (featured) {
      const counts = getPollCounts(featured);
      const inverted = featured.leftId !== left.id;
      return {
        type: "featured",
        pollId: featured.id,
        inverted,
        leftVotes: inverted ? counts.right : counts.left,
        rightVotes: inverted ? counts.left : counts.right,
        total: counts.total,
        leftPct: inverted ? counts.rightPct : counts.leftPct,
        rightPct: inverted ? counts.leftPct : counts.rightPct,
        myChoice: counts.myVote
          ? inverted
            ? counts.myVote === "left"
              ? "right"
              : "left"
            : counts.myVote
          : null,
        label: "Synced with Featured Live Poll"
      };
    }

    const pairKey = getCustomPairKey(left.id, right.id);
    const [sortedFirst] = [left.id, right.id].sort();
    const isLeftFirst = left.id === sortedFirst;
    const seed = seedDeterministicVotes(pairKey);
    const savedChoiceId = state.userVotes[pairKey];

    const votesFirst = seed.a + (savedChoiceId === sortedFirst ? 1 : 0);
    const secondId = [left.id, right.id].sort()[1];
    const votesSecond = seed.b + (savedChoiceId === secondId ? 1 : 0);

    const leftVotes = isLeftFirst ? votesFirst : votesSecond;
    const rightVotes = isLeftFirst ? votesSecond : votesFirst;
    const total = leftVotes + rightVotes;
    const leftPct = total ? Math.round((leftVotes / total) * 100) : 50;
    const rightPct = 100 - leftPct;

    return {
      type: "custom",
      pairKey,
      leftVotes,
      rightVotes,
      total,
      leftPct,
      rightPct,
      myChoice: savedChoiceId === left.id ? "left" : savedChoiceId === right.id ? "right" : null,
      label: "Custom Arena Matchup Poll"
    };
  }

  function renderArena() {
    const left = getChar(state.arenaLeftId);
    const right = getChar(state.arenaRightId);
    const mode = state.arenaMode;
    const sL = getStats(left, mode);
    const sR = getStats(right, mode);
    const scoreL = getOverallScore(left, mode);
    const scoreR = getOverallScore(right, mode);
    const verdict = buildVerdict(left, right, sL, sR, scoreL, scoreR, mode);
    const voteData = getArenaVoteData(left, right);

    document.getElementById("arena-mode-base").classList.toggle("active", mode === "base");
    document.getElementById("arena-mode-peak").classList.toggle("active", mode === "peak");
    document.getElementById("arena-mode-note").textContent =
      mode === "peak"
        ? "Comparing peak multiversal / ultimate comic forms across all 6 combat pillars."
        : "Comparing standard canon power ratings across all 6 combat pillars.";

    const stage = document.getElementById("arena-stage");
    stage.innerHTML = `
      <div class="arena-fighters">
        <!-- Fighter Left -->
        <article class="fighter-panel ${verdict.winnerSide === "left" ? "is-winner" : ""}">
          <div class="fighter-media">
            <img src="${escapeHtml(left.imageUrl)}" alt="${escapeHtml(left.name)}" data-char-id="${escapeHtml(left.id)}">
            <div class="fighter-badges">
              <span class="badge ${universeBadgeClass(left.universe)}">${escapeHtml(left.universe)}</span>
              <span class="badge ${alignmentBadgeClass(left.alignment)}">${escapeHtml(left.alignment)}</span>
            </div>
            <div class="fighter-score-chip">
              <strong>${scoreL.toFixed(1)}</strong>
              <span>${mode === "peak" ? "Peak OVR" : "Base OVR"}</span>
            </div>
          </div>
          <div class="fighter-body">
            <div>
              <h3 class="fighter-name">${escapeHtml(left.name)}</h3>
              <span class="fighter-alias">${escapeHtml(mode === "peak" ? left.strongestForm.name : left.alias)}</span>
            </div>
            <span class="fighter-source-lbl">${escapeHtml(left.origin.sourceMedia)}</span>
            <p class="fighter-origin">${escapeHtml(left.origin.summary)}</p>
            <div>
              <button type="button" class="btn btn-secondary btn-sm" data-action="open-detail" data-id="${escapeHtml(left.id)}">Open Full Profile</button>
            </div>
          </div>
        </article>

        <div class="arena-vs-col" aria-hidden="true">
          <div class="arena-vs-badge">VS</div>
        </div>

        <!-- Fighter Right -->
        <article class="fighter-panel ${verdict.winnerSide === "right" ? "is-winner" : ""}">
          <div class="fighter-media">
            <img src="${escapeHtml(right.imageUrl)}" alt="${escapeHtml(right.name)}" data-char-id="${escapeHtml(right.id)}">
            <div class="fighter-badges">
              <span class="badge ${universeBadgeClass(right.universe)}">${escapeHtml(right.universe)}</span>
              <span class="badge ${alignmentBadgeClass(right.alignment)}">${escapeHtml(right.alignment)}</span>
            </div>
            <div class="fighter-score-chip">
              <strong>${scoreR.toFixed(1)}</strong>
              <span>${mode === "peak" ? "Peak OVR" : "Base OVR"}</span>
            </div>
          </div>
          <div class="fighter-body">
            <div>
              <h3 class="fighter-name">${escapeHtml(right.name)}</h3>
              <span class="fighter-alias">${escapeHtml(mode === "peak" ? right.strongestForm.name : right.alias)}</span>
            </div>
            <span class="fighter-source-lbl">${escapeHtml(right.origin.sourceMedia)}</span>
            <p class="fighter-origin">${escapeHtml(right.origin.summary)}</p>
            <div>
              <button type="button" class="btn btn-secondary btn-sm" data-action="open-detail" data-id="${escapeHtml(right.id)}">Open Full Profile</button>
            </div>
          </div>
        </article>
      </div>

      <!-- Stat-by-Stat Comparison Bars -->
      <div class="arena-stats-card">
        <h3 class="arena-sub-title">
          <span>Stat-by-Stat Breakdown (${mode === "peak" ? "Peak Forms" : "Standard Base"})</span>
          <span class="badge badge-tier">${escapeHtml(left.name)} vs ${escapeHtml(right.name)}</span>
        </h3>
        <div>
          ${STAT_META.map((m) => {
            const vL = sL[m.key];
            const vR = sR[m.key];
            return `
            <div class="compare-stat-row">
              <span class="cs-val left ${vL > vR ? "edge" : ""}">${vL}</span>
              <div class="cs-track left"><div class="cs-fill ${universeClass(left.universe)}" style="width:${vL}%;"></div></div>
              <span class="cs-label">${escapeHtml(m.label)}</span>
              <div class="cs-track right"><div class="cs-fill ${universeClass(right.universe)}" style="width:${vR}%;"></div></div>
              <span class="cs-val right ${vR > vL ? "edge" : ""}">${vR}</span>
            </div>`;
          }).join("")}
        </div>
      </div>

      <!-- Most Powerful Version Matchup -->
      <div class="peak-matchup-grid">
        <div class="peak-card">
          <span class="peak-card-kicker">Peak Form · ${escapeHtml(left.name)}</span>
          <h4>${escapeHtml(left.strongestForm.name)}</h4>
          <span class="peak-scale">${escapeHtml(left.strongestForm.powerScale)}</span>
          <p>${escapeHtml(left.strongestForm.description)}</p>
        </div>
        <div class="peak-card">
          <span class="peak-card-kicker">Peak Form · ${escapeHtml(right.name)}</span>
          <h4>${escapeHtml(right.strongestForm.name)}</h4>
          <span class="peak-scale">${escapeHtml(right.strongestForm.powerScale)}</span>
          <p>${escapeHtml(right.strongestForm.description)}</p>
        </div>
      </div>

      <!-- Dynamic Battle Verdict + Instant Arena Vote -->
      <div class="verdict-box">
        <div>
          <div class="verdict-kicker">Battle Verdict · Overall Power Engine</div>
          <h3 class="verdict-title">${escapeHtml(verdict.title)}</h3>
          <p class="verdict-text">${escapeHtml(verdict.text)}</p>
          <div class="verdict-edges">
            ${verdict.edges.map((e) => `<span class="edge-chip">${escapeHtml(e)}</span>`).join("")}
          </div>
        </div>

        <div class="arena-vote-box">
          <h5>Who Wins This Fight? Vote!</h5>
          <div class="arena-vote-btns">
            <button type="button"
              class="arena-vote-btn ${universeClass(left.universe)} ${voteData.myChoice === "left" ? "selected" : ""}"
              data-action="arena-vote" data-side="left">
              ${voteData.myChoice === "left" ? "✓ " : ""}${escapeHtml(left.name)}
            </button>
            <button type="button"
              class="arena-vote-btn ${universeClass(right.universe)} ${voteData.myChoice === "right" ? "selected" : ""}"
              data-action="arena-vote" data-side="right">
              ${voteData.myChoice === "right" ? "✓ " : ""}${escapeHtml(right.name)}
            </button>
          </div>
          <div class="poll-bar-track">
            <div class="poll-bar-fill ${universeClass(left.universe)}" style="width:${voteData.leftPct}%;"></div>
            <div class="poll-bar-fill ${universeClass(right.universe)}" style="width:${voteData.rightPct}%;"></div>
          </div>
          <div class="arena-vote-meta">
            <span>${voteData.leftPct}% (${formatNumber(voteData.leftVotes)}) · ${voteData.rightPct}% (${formatNumber(voteData.rightVotes)})</span>
            <span>${escapeHtml(voteData.label)}</span>
          </div>
        </div>
      </div>
    `;

    bindAllFallbackImages(stage);
  }

  function handleArenaVote(side) {
    const left = getChar(state.arenaLeftId);
    const right = getChar(state.arenaRightId);
    const featured = findMatchingFeaturedPoll(left.id, right.id);

    if (featured) {
      const targetSide =
        featured.leftId === left.id
          ? side
          : side === "left"
          ? "right"
          : "left";
      castFeaturedVote(featured.id, targetSide);
      return;
    }

    const pairKey = getCustomPairKey(left.id, right.id);
    const chosen = side === "left" ? left : right;
    state.userVotes[pairKey] = chosen.id;
    saveJson(STORAGE_KEY_VOTES, state.userVotes);
    showToast(`Arena vote saved for ${chosen.name}!`);
    renderArena();
  }

  /* -------------------- Shared Profile Enrichment Blocks -------------------- */
  function renderKeyIssuesBlock(issues, label) {
    if (!Array.isArray(issues) || !issues.length) return "";
    return `
      <div class="key-issues-wrap">
        <span class="key-issues-label">${escapeHtml(label || "Source Material / Key Issues")}</span>
        <div class="key-issues-list">
          ${issues.map((item) => `<span class="key-issue-tag">${escapeHtml(item)}</span>`).join("")}
        </div>
      </div>`;
  }

  function renderBestAppearancesBlock(media) {
    if (!media || typeof media !== "object") return "";
    const categories = [
      { key: "comics", label: "Comics" },
      { key: "movies", label: "Movies" },
      { key: "tvSeries", label: "TV Shows / Series" },
      { key: "animated", label: "Animated Shows / Movies" },
      { key: "games", label: "Video Games" }
    ];
    const groups = categories
      .filter((cat) => Array.isArray(media[cat.key]) && media[cat.key].length > 0)
      .map(
        (cat) => `
        <div class="media-group">
          <h4 class="media-group-title">${escapeHtml(cat.label)}</h4>
          <div class="media-pills">
            ${media[cat.key].map((title) => `<span class="media-pill">${escapeHtml(title)}</span>`).join("")}
          </div>
        </div>`
      );
    if (!groups.length) return "";
    return `
      <section>
        <h3 class="detail-section-title">Best Appearances &amp; Essential Media</h3>
        <div class="best-media-grid">${groups.join("")}</div>
      </section>`;
  }

  function renderVerifiedSourcesBlock(sources) {
    if (!Array.isArray(sources) || !sources.length) return "";
    return `
      <section>
        <h3 class="detail-section-title">Verified Sources &amp; References</h3>
        <div class="sources-card">
          <div class="sources-list">
            ${sources
              .map(
                (s) => `
              <a class="source-link" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">
                <span>${escapeHtml(s.label)}</span>
                <span class="source-site">${escapeHtml(s.site || "External")} ↗</span>
              </a>`
              )
              .join("")}
          </div>
        </div>
      </section>`;
  }

  /* -------------------- Character Detail Modal -------------------- */
  function openDetailModal(charId) {
    const c = getChar(charId);
    if (!c) return;
    const ovr = getOverallScore(c, "base").toFixed(1);
    const peakOvr = getOverallScore(c, "peak").toFixed(1);
    const barBg =
      c.universe === "Marvel"
        ? "linear-gradient(90deg, #b91c1c, #ff474d)"
        : "linear-gradient(90deg, #0353b8, #3b9bff)";
    const isPinned = state.pinnedIds.includes(c.id);

    const content = document.getElementById("detail-modal-content");
    content.innerHTML = `
      <div class="detail-hero">
        <img src="${escapeHtml(c.imageUrl)}" alt="${escapeHtml(c.name)} artwork" data-char-id="${escapeHtml(c.id)}">
        <div class="detail-hero-scrim"></div>
        <div class="detail-hero-content">
          <div>
            <div class="detail-badges">
              <span class="badge ${universeBadgeClass(c.universe)}">${escapeHtml(c.universe)}</span>
              <span class="badge ${alignmentBadgeClass(c.alignment)}">${escapeHtml(c.alignment)}</span>
              <span class="badge badge-tier">${escapeHtml(c.tier)} Tier</span>
            </div>
            <h2 class="detail-title" id="detail-modal-title">${escapeHtml(c.name)}</h2>
            <p class="detail-alias">${escapeHtml(c.alias)} — ${escapeHtml(c.tagline)}</p>
          </div>
          <div class="detail-ovr-box">
            <strong>${ovr}</strong>
            <span>Base OVR · Peak ${peakOvr}</span>
          </div>
        </div>
      </div>

      <div class="detail-body">
        <!-- Origin Story -->
        <section>
          <h3 class="detail-section-title">Origin Story</h3>
          <div class="origin-card">
            <div class="origin-meta">
              <span class="badge badge-source">Source Media: ${escapeHtml(c.origin.sourceMedia)}</span>
              <span class="badge badge-source">Era: ${escapeHtml(c.origin.era)}</span>
            </div>
            <p>${escapeHtml(c.origin.summary)}</p>
            ${renderKeyIssuesBlock(c.keyIssues, "Source Material / Key Issues")}
          </div>
        </section>

        <!-- Core 6 Stat Overview -->
        <section>
          <h3 class="detail-section-title">Power Ratings (Out of 100)</h3>
          <div class="stat-grid-6">
            ${STAT_META.map(
              (m) => `
              <div class="stat-tile">
                <div class="stat-tile-head">
                  <span>${escapeHtml(m.label)}</span>
                  <strong>${c.stats[m.key]}</strong>
                </div>
                <div class="mini-bar" style="height:7px;">
                  <span style="width:${c.stats[m.key]}%; background:${barBg};"></span>
                </div>
              </div>`
            ).join("")}
          </div>
        </section>

        <!-- Powers & Abilities Structured HTML Table -->
        <section>
          <h3 class="detail-section-title">Powers &amp; Abilities Table</h3>
          <div class="powers-table-wrap">
            <table class="powers-table">
              <thead>
                <tr>
                  <th>Power / Ability</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Rating (/100)</th>
                </tr>
              </thead>
              <tbody>
                ${c.powers
                  .map(
                    (p) => `
                  <tr>
                    <td class="power-name-cell">${escapeHtml(p.name)}</td>
                    <td><span class="power-cat-pill">${escapeHtml(p.category)}</span></td>
                    <td class="power-desc-cell">${escapeHtml(p.description)}</td>
                    <td class="power-rating-cell">
                      <div class="power-rating-flex">
                        <span>${p.rating}</span>
                        <div class="mini-bar" style="flex:1; min-width:56px;">
                          <span style="width:${p.rating}%; background:${barBg};"></span>
                        </div>
                      </div>
                    </td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>

        <!-- Most Powerful Version Highlight -->
        <section>
          <div class="strongest-box">
            <div class="strongest-head">
              <div>
                <span class="badge badge-tier">Most Powerful Version</span>
                <h4>${escapeHtml(c.strongestForm.name)}</h4>
                <div class="strongest-source">Key Comic / Arc: ${escapeHtml(c.strongestForm.source)}</div>
              </div>
              <span class="badge badge-source" style="color:#fde68a; border-color:rgba(245,184,65,0.35);">
                ${escapeHtml(c.strongestForm.powerScale)}
              </span>
            </div>
            <p>${escapeHtml(c.strongestForm.description)}</p>
            <div class="boost-chips">
              ${STAT_META.map(
                (m) =>
                  `<span class="boost-chip">${m.short}: ${c.strongestForm.statsBoost[m.key]}/100</span>`
              ).join("")}
            </div>
          </div>
        </section>

        <!-- Notable Feats -->
        <section>
          <h3 class="detail-section-title">Signature Feats</h3>
          <ul class="feats-list">
            ${c.feats.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
          </ul>
        </section>

        <!-- Must-Watch & Must-Read (Titles Only) -->
        ${renderBestAppearancesBlock(c.bestAppearances)}

        <!-- Verified External Sources -->
        ${renderVerifiedSourcesBlock(c.sources)}

        <div class="detail-footer-actions">
          <span style="font-size:12px; color:var(--text-muted);">
            Custom art path: <code style="color:var(--gold);">${escapeHtml(c.imageUrl)}</code>
          </span>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary btn-sm" data-action="modal-compare-now" data-id="${escapeHtml(c.id)}">
              ${isPinned ? "Open in Compare Arena" : "Load Into Compare Arena"}
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-action="modal-peak-compare" data-id="${escapeHtml(c.id)}">
              Compare Peak Form
            </button>
          </div>
        </div>
      </div>
    `;

    bindAllFallbackImages(content);
    openModal("detail-modal");
    document.getElementById("detail-modal-dialog").scrollTop = 0;
  }

  /* -------------------- Searchable Picker Modal -------------------- */
  function openPickerModal(targetSide) {
    state.pickerTarget = targetSide;
    state.pickerSearch = "";
    document.getElementById("picker-search-input").value = "";
    document.getElementById("picker-modal-title").textContent =
      targetSide === "left" ? "Select Fighter 01 (Left Corner)" : "Select Fighter 02 (Right Corner)";
    renderPickerGrid();
    openModal("picker-modal");
    setTimeout(() => document.getElementById("picker-search-input").focus(), 100);
  }

  function renderPickerGrid() {
    const q = state.pickerSearch.trim().toLowerCase();
    const list = CHARACTERS.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.alias.toLowerCase().includes(q) ||
        c.universe.toLowerCase().includes(q) ||
        c.alignment.toLowerCase().includes(q)
    ).sort((a, b) => a.name.localeCompare(b.name));

    const grid = document.getElementById("picker-grid");
    grid.innerHTML = list
      .map(
        (c) => `
      <button type="button" class="picker-card" data-action="pick-fighter" data-id="${escapeHtml(c.id)}">
        <img src="${escapeHtml(c.imageUrl)}" alt="${escapeHtml(c.name)}" data-char-id="${escapeHtml(c.id)}">
        <div>
          <strong>${escapeHtml(c.name)}</strong>
          <span>${escapeHtml(c.universe)} · ${escapeHtml(c.alignment)} · ${getOverallScore(c, "base").toFixed(1)}</span>
        </div>
      </button>`
      )
      .join("");

    bindAllFallbackImages(grid);
  }

  /* -------------------- Modal Open / Close Helpers -------------------- */
  function openModal(id) {
    const modal = document.getElementById(id);
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".modal-backdrop.open")) {
      document.body.classList.remove("modal-open");
    }
  }

  /* -------------------- Multi-View Hash Router -------------------- */
  const VALID_ROUTES = ["home", "heroes", "villains", "roster", "weapons", "rankings", "polls", "compare", "comments"];

  function applyRoute(rawRoute, updateHash) {
    const clean = String(rawRoute || "home").replace(/^#/, "").toLowerCase();
    const route = VALID_ROUTES.includes(clean) ? clean : "home";

    // Map heroes/villains/roster all to the roster view with smart pre-filtering
    const viewName = ["heroes", "villains", "roster"].includes(route) ? "roster" : route;

    document.querySelectorAll(".app-view").forEach((el) => {
      const match = el.dataset.view === viewName;
      el.hidden = !match;
      el.classList.toggle("is-active", match);
    });

    if (route === "heroes") {
      state.filter = "Hero";
      document.getElementById("roster-kicker").textContent = "Champions of Earth & Cosmos";
      document.getElementById("roster-heading").textContent = "Heroes Roster";
      document.getElementById("roster-subtitle").textContent = "Explore Marvel & DC heroes—switch filters anytime to browse All, Marvel, DC, Villains, or Antihero / Ally.";
      syncFilterButtons();
      renderRoster();
    } else if (route === "villains") {
      state.filter = "Villain";
      document.getElementById("roster-kicker").textContent = "Tyrants, Masterminds & Threats";
      document.getElementById("roster-heading").textContent = "Villains Roster";
      document.getElementById("roster-subtitle").textContent = "Explore Marvel & DC villains—switch filters anytime to compare against Heroes or Antiheroes.";
      syncFilterButtons();
      renderRoster();
    } else if (route === "roster") {
      state.filter = "All";
      document.getElementById("roster-kicker").textContent = "Multiverse Roster";
      document.getElementById("roster-heading").textContent = "Heroes & Villains";
      document.getElementById("roster-subtitle").textContent = "Click any fighter card to inspect origin lore, key comic issues, essential media appearances, verified sources, powers tables, and peak multiversal forms.";
      syncFilterButtons();
      renderRoster();
    }

    // Highlight active top nav link cleanly
    document.querySelectorAll("#nav-links .nav-link").forEach((link) => {
      const target = link.dataset.route;
      const isActive = target === route || (route === "roster" && target === "home" && false);
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    // Update floating Compare FAB visibility subtly when already on compare view
    const fab = document.getElementById("fab-compare");
    if (fab) fab.style.opacity = viewName === "compare" ? "0.72" : "1";

    if (updateHash) {
      const targetHash = `#${route}`;
      if (window.location.hash !== targetHash) {
        history.pushState(null, "", targetHash);
      }
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function jumpToCompare(pulse) {
    applyRoute("compare", true);
    if (pulse) {
      const shell = document.getElementById("arena-shell");
      if (shell) {
        shell.style.boxShadow = "0 0 0 2px rgba(245,184,65,0.7), 0 0 42px rgba(230,36,41,0.28), 0 0 42px rgba(4,118,242,0.28)";
        setTimeout(() => {
          shell.style.boxShadow = "";
        }, 900);
      }
    }
  }

  /* -------------------- Event Binding -------------------- */
  function bindEvents() {
    // Sticky header shadow
    window.addEventListener("scroll", () => {
      document.getElementById("site-header").classList.toggle("scrolled", window.scrollY > 18);
    });

    // Mobile menu toggle
    const navToggle = document.getElementById("nav-toggle");
    const navLinks = document.getElementById("nav-links");
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    // Intercept all [data-route] navigation links cleanly
    document.addEventListener("click", (e) => {
      const routeEl = e.target.closest("[data-route]");
      if (!routeEl) return;
      e.preventDefault();
      const route = routeEl.dataset.route;
      applyRoute(route, true);
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });

    // Browser Back/Forward hash navigation
    window.addEventListener("hashchange", () => {
      applyRoute(window.location.hash || "home", false);
    });

    // Search input
    const searchInput = document.getElementById("search-input");
    const searchClear = document.getElementById("search-clear");
    searchInput.addEventListener("input", () => {
      state.search = searchInput.value;
      searchClear.classList.toggle("visible", state.search.length > 0);
      renderRoster();
    });
    searchClear.addEventListener("click", () => {
      state.search = "";
      searchInput.value = "";
      searchClear.classList.remove("visible");
      searchInput.focus();
      renderRoster();
    });

    // Filter buttons
    document.getElementById("filter-group").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      state.filter = btn.dataset.filter;
      syncFilterButtons();
      renderRoster();
    });

    // Sort dropdown
    document.getElementById("sort-select").addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderRoster();
    });

    // Ranking universe & mode controls
    document.querySelectorAll("[data-rank-universe]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.rankUniverse = btn.dataset.rankUniverse;
        document.querySelectorAll("[data-rank-universe]").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        renderRankings();
      });
    });

    document.querySelectorAll("[data-rank-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.rankMode = btn.dataset.rankMode;
        document.querySelectorAll("[data-rank-mode]").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        renderRankings();
      });
    });

    // Arena controls (combobox inputs are bound in populateArenaDropdowns)

    document.getElementById("arena-swap-btn").addEventListener("click", () => {
      const tmp = state.arenaLeftId;
      state.arenaLeftId = state.arenaRightId;
      state.arenaRightId = tmp;
      state.pinnedIds = [state.arenaLeftId, state.arenaRightId];
      syncArenaDropdowns();
      renderArena();
      showToast("Swapped corners!");
    });

    document.getElementById("arena-random-btn").addEventListener("click", () => {
      const i = Math.floor(Math.random() * CHARACTERS.length);
      let j = Math.floor(Math.random() * CHARACTERS.length);
      while (j === i) j = Math.floor(Math.random() * CHARACTERS.length);
      state.arenaLeftId = CHARACTERS[i].id;
      state.arenaRightId = CHARACTERS[j].id;
      state.pinnedIds = [state.arenaLeftId, state.arenaRightId];
      syncArenaDropdowns();
      renderRoster();
      renderArena();
      showToast(`Random clash: ${CHARACTERS[i].name} vs ${CHARACTERS[j].name}!`);
    });

    document.querySelectorAll("[data-arena-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.arenaMode = btn.dataset.arenaMode;
        renderArena();
      });
    });

    document.getElementById("picker-open-left").addEventListener("click", () => openPickerModal("left"));
    document.getElementById("picker-open-right").addEventListener("click", () => openPickerModal("right"));
    document.getElementById("picker-search-input").addEventListener("input", (e) => {
      state.pickerSearch = e.target.value;
      renderPickerGrid();
    });

    // Floating Compare FAB
    document.getElementById("fab-compare").addEventListener("click", () => jumpToCompare(true));

    // Close modals via button or backdrop click or Escape
    document.getElementById("detail-modal-close").addEventListener("click", () => closeModal("detail-modal"));
    document.getElementById("picker-modal-close").addEventListener("click", () => closeModal("picker-modal"));

    ["detail-modal", "picker-modal"].forEach((id) => {
      document.getElementById(id).addEventListener("click", (e) => {
        if (e.target.id === id) closeModal(id);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal("detail-modal");
        closeModal("picker-modal");
      }
      if (e.key === "Enter" && e.target.matches('.card-media[data-action="open-detail"]')) {
        openDetailModal(e.target.dataset.id);
      }
    });

    // Delegated clicks for cards, table rows, polls, modals, arena
    document.addEventListener("click", (e) => {
      const target = e.target.closest("[data-action]");
      if (!target) return;
      const action = target.dataset.action;

      switch (action) {
        case "open-detail":
          openDetailModal(target.dataset.id);
          break;
        case "toggle-compare":
          togglePinForCompare(target.dataset.id);
          break;
        case "poll-vote":
          castFeaturedVote(target.dataset.pollId, target.dataset.side);
          break;
        case "poll-change": {
          const pid = target.dataset.pollId;
          state.editingVoteIds[pid] = !state.editingVoteIds[pid];
          renderPolls();
          break;
        }
        case "poll-to-arena":
          state.arenaLeftId = target.dataset.left;
          state.arenaRightId = target.dataset.right;
          state.arenaMode = target.dataset.mode || "base";
          state.pinnedIds = [state.arenaLeftId, state.arenaRightId];
          syncArenaDropdowns();
          updateCompareCountBadges();
          renderRoster();
          renderArena();
          jumpToCompare(true);
          break;
        case "arena-vote":
          handleArenaVote(target.dataset.side);
          break;
        case "pick-fighter": {
          const cid = target.dataset.id;
          if (state.pickerTarget === "left") state.arenaLeftId = cid;
          else state.arenaRightId = cid;
          state.pinnedIds = [state.arenaLeftId, state.arenaRightId];
          syncArenaDropdowns();
          renderRoster();
          renderArena();
          closeModal("picker-modal");
          showToast(`Loaded ${getChar(cid).name} into ${state.pickerTarget === "left" ? "Left" : "Right"} corner.`);
          break;
        }
        case "modal-compare-now":
        case "modal-peak-compare": {
          const cid = target.dataset.id;
          if (state.arenaLeftId !== cid && state.arenaRightId !== cid) {
            state.arenaLeftId = cid;
          }
          state.arenaMode = action === "modal-peak-compare" ? "peak" : "base";
          state.pinnedIds = [state.arenaLeftId, state.arenaRightId];
          syncArenaDropdowns();
          updateCompareCountBadges();
          renderRoster();
          renderArena();
          closeModal("detail-modal");
          jumpToCompare(true);
          break;
        }
      }
    });
  }

  /* -------------------- Community Comments & Debates -------------------- */
  function populateCommentFighters() {
    const sel = document.getElementById("comment-fighter");
    if (!sel) return;
    const sorted = [...CHARACTERS].sort((a, b) => a.name.localeCompare(b.name));
    sel.innerHTML =
      `<option value="">— No specific fighter —</option>` +
      sorted
        .map(
          (c) =>
            `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)} (${escapeHtml(c.universe)})</option>`
        )
        .join("");
  }

  function formatRelativeTime(ts) {
    const diffSec = Math.max(0, Math.floor((Date.now() - Number(ts || Date.now())) / 1000));
    if (diffSec < 60) return "Just now";
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    const diffDay = Math.floor(diffHr / 24);
    if (diffDay < 30) return `${diffDay}d ago`;
    return new Date(ts).toLocaleDateString();
  }

  function renderComments() {
    const listEl = document.getElementById("comments-list");
    const pillEl = document.getElementById("comments-count-pill");
    if (!listEl) return;

    if (pillEl) {
      const n = state.comments.length;
      pillEl.textContent = `${n} ${n === 1 ? "comment" : "comments"}`;
    }

    const sorted = [...state.comments].sort((a, b) => {
      if (state.commentSort === "likes") return b.likes - a.likes || b.createdAt - a.createdAt;
      return b.createdAt - a.createdAt;
    });

    if (!sorted.length) {
      listEl.innerHTML = `
        <div class="empty-state" style="padding:36px 20px;">
          <h3>No Comments Yet</h3>
          <p>Start the Marvel vs DC debate with your first take!</p>
        </div>`;
      return;
    }

    listEl.innerHTML = sorted
      .map((cm) => {
        const teamCls =
          cm.team === "Marvel" ? "team-marvel" : cm.team === "DC" ? "team-dc" : "";
        const teamBadgeCls =
          cm.team === "Marvel"
            ? "badge-marvel"
            : cm.team === "DC"
            ? "badge-dc"
            : "badge-source";
        const initials = (cm.author || "F").trim().slice(0, 2).toUpperCase();
        const fighter = cm.fighterId ? CHARACTERS.find((c) => c.id === cm.fighterId) : null;
        const liked = Boolean(state.likedComments[cm.id]);

        return `
        <article class="comment-card ${teamCls}" data-comment-id="${escapeHtml(cm.id)}">
          <div class="comment-card-head">
            <div class="comment-author-wrap">
              <span class="comment-avatar ${teamCls}" aria-hidden="true">${escapeHtml(initials)}</span>
              <div>
                <span class="comment-author">${escapeHtml(cm.author)}</span>
                <span class="comment-time">${escapeHtml(formatRelativeTime(cm.createdAt))}</span>
              </div>
            </div>
            <div class="comment-badges">
              <span class="badge ${teamBadgeCls}">${escapeHtml(cm.team === "Neutral" ? "Neutral" : "Team " + cm.team)}</span>
              ${
                fighter
                  ? `<button type="button" class="comment-fighter-link" data-action="open-detail" data-id="${escapeHtml(fighter.id)}" title="Open ${escapeHtml(fighter.name)} profile">★ ${escapeHtml(fighter.name)}</button>`
                  : ""
              }
            </div>
          </div>
          <p class="comment-body">${escapeHtml(cm.text)}</p>
          <div class="comment-actions">
            <button type="button" class="comment-like-btn ${liked ? "liked" : ""}" data-action="comment-like" data-comment-id="${escapeHtml(cm.id)}" aria-pressed="${liked}">
              ${liked ? "♥" : "♡"} <span>${formatNumber(cm.likes)}</span>
            </button>
            ${
              cm.isUser
                ? `<button type="button" class="comment-delete-btn" data-action="comment-delete" data-comment-id="${escapeHtml(cm.id)}">Delete</button>`
                : `<span style="font-size:11px; color:var(--text-muted);">Featured Take</span>`
            }
          </div>
        </article>`;
      })
      .join("");
  }

  function handleCommentSubmit(e) {
    e.preventDefault();
    const authorInput = document.getElementById("comment-author");
    const teamSelect = document.getElementById("comment-team");
    const fighterSelect = document.getElementById("comment-fighter");
    const textInput = document.getElementById("comment-text");
    const errorEl = document.getElementById("comment-error");

    const author = authorInput.value.trim();
    const text = textInput.value.trim();

    if (author.length < 2) {
      errorEl.textContent = "Please enter a display name (at least 2 characters).";
      authorInput.focus();
      return;
    }
    if (text.length < 4) {
      errorEl.textContent = "Please write a quick battle take before posting.";
      textInput.focus();
      return;
    }

    errorEl.textContent = "";
    const newComment = {
      id: `user-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
      author,
      team: teamSelect.value || "Neutral",
      fighterId: fighterSelect.value || "",
      text,
      createdAt: Date.now(),
      likes: 0,
      isUser: true
    };

    state.comments.unshift(newComment);
    saveJson(STORAGE_KEY_COMMENTS, state.comments);
    authorInput.value = "";
    textInput.value = "";
    fighterSelect.value = "";
    document.getElementById("comment-char-counter").textContent = "0 / 600";
    renderComments();
    showToast("Comment posted! Saved locally.");
  }

  function toggleCommentLike(commentId) {
    const cm = state.comments.find((item) => item.id === commentId);
    if (!cm) return;
    if (state.likedComments[commentId]) {
      delete state.likedComments[commentId];
      cm.likes = Math.max(0, cm.likes - 1);
    } else {
      state.likedComments[commentId] = true;
      cm.likes += 1;
    }
    saveJson(STORAGE_KEY_LIKED_COMMENTS, state.likedComments);
    saveJson(STORAGE_KEY_COMMENTS, state.comments);
    renderComments();
  }

  function deleteComment(commentId) {
    state.comments = state.comments.filter((item) => item.id !== commentId);
    delete state.likedComments[commentId];
    saveJson(STORAGE_KEY_COMMENTS, state.comments);
    saveJson(STORAGE_KEY_LIKED_COMMENTS, state.likedComments);
    renderComments();
    showToast("Comment deleted.");
  }

  /* -------------------- Legendary Weapons -------------------- */
  function getWeapon(id) {
    return WEAPONS.find((w) => w.id === id);
  }

  function getWeaponOverallScore(w) {
    const s = w.stats;
    return Number(((s.destructivePower + s.versatility + s.durability + s.cosmicScale) / 4).toFixed(1));
  }

  function bindAllWeaponFallbackImages(root) {
    root.querySelectorAll("img[data-weapon-id]").forEach((img) => {
      const w = getWeapon(img.dataset.weaponId);
      if (w && WEAPON_PORTRAITS) {
        WEAPON_PORTRAITS.bindWeaponImageFallback(img, w);
      }
    });
  }

  function getFilteredWeapons() {
    const q = state.weaponSearch.trim().toLowerCase();
    return WEAPONS.filter((w) => {
      if (state.weaponFilter === "Marvel" && w.universe !== "Marvel") return false;
      if (state.weaponFilter === "DC" && w.universe !== "DC") return false;
      if (["Cosmic", "Divine", "Tech"].includes(state.weaponFilter)) {
        const matchesType = w.type === state.weaponFilter || (w.tags || []).includes(state.weaponFilter);
        if (!matchesType) return false;
      }

      if (!q) return true;
      const hay = [
        w.name,
        w.universe,
        w.type,
        ...(w.tags || []),
        w.tagline,
        w.origin.creator,
        w.origin.location,
        w.origin.summary,
        ...w.wielders.map((u) => u.name),
        ...w.abilities.map((a) => a.name + " " + a.description)
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    }).sort((a, b) => getWeaponOverallScore(b) - getWeaponOverallScore(a));
  }

  function renderWeapons() {
    const grid = document.getElementById("weapons-grid");
    const countEl = document.getElementById("weapons-count");
    const pillEl = document.getElementById("weapons-count-pill");
    if (!grid) return;

    if (pillEl) pillEl.textContent = `${WEAPONS.length} artifacts`;
    const list = getFilteredWeapons();

    if (countEl) {
      countEl.innerHTML =
        `Showing <strong>${list.length}</strong> of <strong>${WEAPONS.length}</strong> legendary weapons` +
        (state.weaponFilter !== "All" ? ` · Filter: <strong>${escapeHtml(state.weaponFilter)}</strong>` : "");
    }

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No Weapons Matched</h3>
          <p>Try clearing your weapon search or switching Universe / Type filters.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="reset-weapon-filters-btn">Reset Weapon Filters</button>
        </div>`;
      const btn = document.getElementById("reset-weapon-filters-btn");
      if (btn) {
        btn.addEventListener("click", () => {
          state.weaponFilter = "All";
          state.weaponSearch = "";
          document.getElementById("weapon-search-input").value = "";
          document.getElementById("weapon-search-clear").classList.remove("visible");
          document.querySelectorAll("#weapon-filter-group .filter-btn").forEach((b) =>
            b.classList.toggle("active", b.dataset.weaponFilter === "All")
          );
          renderWeapons();
        });
      }
      return;
    }

    grid.innerHTML = list
      .map((w, idx) => {
        const ovr = getWeaponOverallScore(w).toFixed(1);
        const delay = idx < 12 ? idx * 18 : 0;

        return `
        <article class="weapon-card ${universeClass(w.universe)}" style="${delay ? `animation-delay:${delay}ms;` : ""}" data-weapon-id="${escapeHtml(w.id)}">
          <div class="weapon-media" data-action="open-weapon" data-weapon-id="${escapeHtml(w.id)}" role="button" tabindex="0" aria-label="Inspect ${escapeHtml(w.name)}">
            <img src="${escapeHtml(w.imageUrl)}" alt="${escapeHtml(w.name)} artwork" loading="lazy" data-weapon-id="${escapeHtml(w.id)}">
            <div class="card-media-overlay"></div>
            <div class="card-top-badges">
              <span class="badge ${universeBadgeClass(w.universe)}">${escapeHtml(w.universe)}</span>
              <span class="badge weapon-type-badge" data-wtype="${escapeHtml(w.type)}">${escapeHtml(w.type)}</span>
            </div>
            <div class="card-ovr">
              <strong>${ovr}</strong>
              <span>PWR</span>
            </div>
          </div>
          <div class="card-body">
            <h3 class="card-name" data-action="open-weapon" data-weapon-id="${escapeHtml(w.id)}">${escapeHtml(w.name)}</h3>
            <p class="weapon-creator">Forged by: ${escapeHtml(w.origin.creator)}</p>
            <p class="card-tagline">${escapeHtml(w.tagline)}</p>
            <div class="card-mini-stats">
              ${WEAPON_STAT_META.map(
                (m) => `
                <div class="mini-stat-row">
                  <div class="mini-stat-head"><span>${m.short}</span><b>${w.stats[m.key]}</b></div>
                  <div class="mini-bar"><span style="width:${w.stats[m.key]}%;"></span></div>
                </div>`
              ).join("")}
            </div>
            <div class="card-actions" style="grid-template-columns:1fr;">
              <button type="button" class="card-btn-profile" data-action="open-weapon" data-weapon-id="${escapeHtml(w.id)}">Inspect Relic</button>
            </div>
          </div>
        </article>`;
      })
      .join("");

    bindAllWeaponFallbackImages(grid);
  }

  function openWeaponModal(weaponId) {
    const w = getWeapon(weaponId);
    if (!w) return;
    const ovr = getWeaponOverallScore(w).toFixed(1);
    const barBg =
      w.universe === "Marvel"
        ? "linear-gradient(90deg, #b91c1c, #ff474d)"
        : "linear-gradient(90deg, #0353b8, #3b9bff)";

    const content = document.getElementById("weapon-modal-content");
    content.innerHTML = `
      <div class="detail-hero">
        <img src="${escapeHtml(w.imageUrl)}" alt="${escapeHtml(w.name)} artwork" data-weapon-id="${escapeHtml(w.id)}">
        <div class="detail-hero-scrim"></div>
        <div class="detail-hero-content">
          <div>
            <div class="detail-badges">
              <span class="badge ${universeBadgeClass(w.universe)}">${escapeHtml(w.universe)}</span>
              <span class="badge weapon-type-badge" data-wtype="${escapeHtml(w.type)}">${escapeHtml(w.type)}</span>
              ${(w.tags || [])
                .filter((t) => t !== w.type)
                .map((t) => `<span class="badge badge-tier">${escapeHtml(t)}</span>`)
                .join("")}
            </div>
            <h2 class="detail-title" id="weapon-modal-title">${escapeHtml(w.name)}</h2>
            <p class="detail-alias">${escapeHtml(w.tagline)}</p>
          </div>
          <div class="detail-ovr-box">
            <strong>${ovr}</strong>
            <span>Weapon Power Score</span>
          </div>
        </div>
      </div>

      <div class="detail-body">
        <!-- Weapon Origin -->
        <section>
          <h3 class="detail-section-title">Weapon Origin</h3>
          <div class="origin-card">
            <div class="origin-meta">
              <span class="badge badge-source">Creator: ${escapeHtml(w.origin.creator)}</span>
              <span class="badge badge-source">Location: ${escapeHtml(w.origin.location)}</span>
              <span class="badge badge-source">Source Media: ${escapeHtml(w.origin.sourceMedia)}</span>
            </div>
            <p>${escapeHtml(w.origin.summary)}</p>
            ${renderKeyIssuesBlock(w.keyIssues, "Source Material / Key Issues")}
          </div>
        </section>

        <!-- Primary Wielders -->
        <section>
          <h3 class="detail-section-title">Primary Wielders</h3>
          <div class="wielder-chips">
            ${w.wielders
              .map((u) => {
                const exists = u.id && CHARACTERS.some((c) => c.id === u.id);
                if (exists) {
                  return `<button type="button" class="wielder-chip wielder-chip--link" data-action="weapon-to-char" data-id="${escapeHtml(u.id)}" title="Open ${escapeHtml(u.name)}'s profile">★ ${escapeHtml(u.name)} →</button>`;
                }
                return `<span class="wielder-chip">${escapeHtml(u.name)}</span>`;
              })
              .join("")}
          </div>
        </section>

        <!-- 4 Core Weapon Ratings -->
        <section>
          <h3 class="detail-section-title">Power Ratings (Out of 100)</h3>
          <div class="stat-grid-4">
            ${WEAPON_STAT_META.map(
              (m) => `
              <div class="stat-tile">
                <div class="stat-tile-head">
                  <span>${escapeHtml(m.label)}</span>
                  <strong>${w.stats[m.key]}</strong>
                </div>
                <div class="mini-bar" style="height:7px;">
                  <span style="width:${w.stats[m.key]}%; background:${barBg};"></span>
                </div>
              </div>`
            ).join("")}
          </div>
        </section>

        <!-- Powers & Abilities Table -->
        <section>
          <h3 class="detail-section-title">Abilities &amp; Properties Table</h3>
          <div class="powers-table-wrap">
            <table class="powers-table">
              <thead>
                <tr>
                  <th>Ability</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Rating (/100)</th>
                </tr>
              </thead>
              <tbody>
                ${w.abilities
                  .map(
                    (a) => `
                  <tr>
                    <td class="power-name-cell">${escapeHtml(a.name)}</td>
                    <td><span class="power-cat-pill">${escapeHtml(a.category)}</span></td>
                    <td class="power-desc-cell">${escapeHtml(a.description)}</td>
                    <td class="power-rating-cell">
                      <div class="power-rating-flex">
                        <span>${a.rating}</span>
                        <div class="mini-bar" style="flex:1; min-width:56px;">
                          <span style="width:${a.rating}%; background:${barBg};"></span>
                        </div>
                      </div>
                    </td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>

        <!-- Greatest Feat Highlight -->
        <section>
          <div class="strongest-box">
            <div class="strongest-head">
              <div>
                <span class="badge badge-tier">Greatest Feat</span>
                <h4>${escapeHtml(w.greatestFeat.title)}</h4>
                <div class="strongest-source">Reference: ${escapeHtml(w.greatestFeat.source)}</div>
              </div>
            </div>
            <p style="margin-bottom:0;">${escapeHtml(w.greatestFeat.description)}</p>
          </div>
        </section>

        <!-- Verified External Sources -->
        ${renderVerifiedSourcesBlock(w.sources)}

        <div class="detail-footer-actions">
          <span style="font-size:12px; color:var(--text-muted);">
            Custom art path: <code style="color:var(--gold);">${escapeHtml(w.imageUrl)}</code>
          </span>
          <button type="button" class="btn btn-secondary btn-sm" id="weapon-modal-done">Close Profile</button>
        </div>
      </div>
    `;

    const doneBtn = document.getElementById("weapon-modal-done");
    if (doneBtn) doneBtn.addEventListener("click", () => closeModal("weapon-modal"));
    bindAllWeaponFallbackImages(content);
    openModal("weapon-modal");
    document.getElementById("weapon-modal-dialog").scrollTop = 0;
  }

  function bindWeaponEvents() {
    const searchInput = document.getElementById("weapon-search-input");
    const searchClear = document.getElementById("weapon-search-clear");
    if (searchInput && searchClear) {
      searchInput.addEventListener("input", () => {
        state.weaponSearch = searchInput.value;
        searchClear.classList.toggle("visible", state.weaponSearch.length > 0);
        renderWeapons();
      });
      searchClear.addEventListener("click", () => {
        state.weaponSearch = "";
        searchInput.value = "";
        searchClear.classList.remove("visible");
        searchInput.focus();
        renderWeapons();
      });
    }

    const filterGroup = document.getElementById("weapon-filter-group");
    if (filterGroup) {
      filterGroup.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        state.weaponFilter = btn.dataset.weaponFilter;
        filterGroup.querySelectorAll(".filter-btn").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        renderWeapons();
      });
    }

    const closeBtn = document.getElementById("weapon-modal-close");
    if (closeBtn) closeBtn.addEventListener("click", () => closeModal("weapon-modal"));
    const modalBackdrop = document.getElementById("weapon-modal");
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", (e) => {
        if (e.target.id === "weapon-modal") closeModal("weapon-modal");
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal("weapon-modal");
      if (e.key === "Enter" && e.target.matches('.weapon-media[data-action="open-weapon"]')) {
        openWeaponModal(e.target.dataset.weaponId);
      }
    });

    document.addEventListener("click", (e) => {
      const target = e.target.closest("[data-action='open-weapon'], [data-action='weapon-to-char']");
      if (!target) return;
      if (target.dataset.action === "open-weapon") {
        openWeaponModal(target.dataset.weaponId);
      }
      if (target.dataset.action === "weapon-to-char") {
        closeModal("weapon-modal");
        openDetailModal(target.dataset.id);
      }
    });
  }

  /* -------------------- Init -------------------- */
  function bindCommentEvents() {
    const form = document.getElementById("comment-form");
    const textInput = document.getElementById("comment-text");
    const counter = document.getElementById("comment-char-counter");
    if (form) form.addEventListener("submit", handleCommentSubmit);
    if (textInput && counter) {
      textInput.addEventListener("input", () => {
        counter.textContent = `${textInput.value.length} / 600`;
      });
    }
    document.querySelectorAll("[data-comment-sort]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.commentSort = btn.dataset.commentSort;
        document.querySelectorAll("[data-comment-sort]").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        renderComments();
      });
    });
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action='comment-like'], [data-action='comment-delete']");
      if (!btn) return;
      if (btn.dataset.action === "comment-like") toggleCommentLike(btn.dataset.commentId);
      if (btn.dataset.action === "comment-delete") deleteComment(btn.dataset.commentId);
    });
  }

  function init() {
    renderHeroStats();
    populateArenaDropdowns();
    populateCommentFighters();
    updateCompareCountBadges();
    renderRoster();
    renderRankings();
    renderWeapons();
    renderPolls();
    renderArena();
    renderComments();
    bindEvents();
    bindWeaponEvents();
    bindCommentEvents();
    applyRoute(window.location.hash || "home", false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
