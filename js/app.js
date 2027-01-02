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
  const INSPIRED_PAIRS = DATA.inspiredPairs || [];
  const INSPIRED_MENTIONS = DATA.inspiredHonorableMentions || [];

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
    rosterFilters: { universe: [], alignment: [], tier: [] },
    search: "",
    sort: "overall-desc",
    weaponFilter: "All",
    weaponFilters: { universe: [], type: [], powerTier: [] },
    weaponSearch: "",
    inspiredFilter: "All",
    rankUniverse: "All",
    rankFilters: { universe: [], alignment: [], tier: [] },
    rankSearch: "",
    rankMode: "base",
    rankTier: "All",
    rankSort: "score-desc",
    arenaLeftId: "superman",
    arenaRightId: "doctor-doom",
    arenaMode: "base",
    pinnedIds: ["superman", "doctor-doom"],
    pickerTarget: "left",
    pickerSearch: "",
    editingVoteIds: {},
    votingBusyIds: {},
    lbUniverse: "All",
    lbSearch: "",
    lbShowAll: false,
    lbBusyIds: {},
    lbPrevRanks: {},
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
    if (a === "Cosmic / Entity") return "badge-cosmic";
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

  /* -------------------- Poll Helpers (Cloud Firestore Real-Time `runTransaction`) -------------------- */
  function openPollSignInModal() {
    const modal = document.getElementById("poll-signin-modal");
    if (!modal) {
      showToast("Please sign in with Google to vote");
      return;
    }
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    const btn = document.getElementById("poll-signin-modal-btn");
    if (btn) setTimeout(() => btn.focus(), 60);
  }

  function closePollSignInModal() {
    const modal = document.getElementById("poll-signin-modal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  window.openPollSignInModal = openPollSignInModal;
  window.closePollSignInModal = closePollSignInModal;

  function getAuthUser() {
    return (window.DebateHub && typeof window.DebateHub.getCurrentUser === "function")
      ? window.DebateHub.getCurrentUser()
      : null;
  }

  function getPollDoc(docId) {
    if (window.DebateHub && typeof window.DebateHub.getPollData === "function") {
      return window.DebateHub.getPollData(docId) || null;
    }
    return null;
  }

  function getPollVotersMap(docId) {
    const doc = getPollDoc(docId);
    if (doc && doc.voters) return doc.voters;
    if (window.DebateHub && typeof window.DebateHub.getPollVoters === "function") {
      return window.DebateHub.getPollVoters(docId) || {};
    }
    return {};
  }

  function findMatchingFeaturedPoll(idA, idB) {
    return POLLS.find(
      (p) =>
        (p.leftId === idA && p.rightId === idB) ||
        (p.leftId === idB && p.rightId === idA)
    );
  }

  function getCustomPairKey(idA, idB) {
    const sorted = [idA, idB].sort();
    return `custom__${sorted[0]}__${sorted[1]}`;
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

  function normalizeChoiceToSide(choice) {
    if (choice === "A" || choice === "left") return "left";
    if (choice === "B" || choice === "right") return "right";
    return null;
  }

  function getPollCounts(poll) {
    const seedA = poll.seedVotes.left;
    const seedB = poll.seedVotes.right;
    const doc = getPollDoc(poll.id);
    const voters = (doc && doc.voters) ? doc.voters : getPollVotersMap(poll.id);
    const values = Object.values(voters);
    const votersCountA = values.filter((v) => v === "A" || v === "left").length;
    const votersCountB = values.filter((v) => v === "B" || v === "right").length;

    const hasFirestoreCounts = Boolean(doc && doc.hasCounts);
    const left = hasFirestoreCounts ? doc.votesA : (seedA + votersCountA);
    const right = hasFirestoreCounts ? doc.votesB : (seedB + votersCountB);
    const total = left + right;
    const realTotal = votersCountA + votersCountB;

    const user = getAuthUser();
    const myVote = user ? normalizeChoiceToSide(voters[user.uid]) : null;
    const leftPct = total ? Math.round((left / total) * 100) : 50;
    const rightPct = total ? 100 - leftPct : 50;
    return { left, right, total, realTotal, leftPct, rightPct, myVote, synced: hasFirestoreCounts };
  }

  async function castFeaturedVote(pollId, side) {
    const poll = POLLS.find((p) => p.id === pollId);
    if (!poll) return;

    const user = getAuthUser();
    if (!user) {
      openPollSignInModal();
      return;
    }

    const counts = getPollCounts(poll);
    if (counts.myVote === side) {
      const label = side === "left" ? poll.leftLabel : poll.rightLabel;
      showToast(`You already voted for ${label}.`);
      return;
    }

    if (state.votingBusyIds[pollId]) return;
    state.votingBusyIds[pollId] = true;
    renderPolls();
    renderArena();

    try {
      const choice = side === "left" ? "A" : "B";
      const res = await window.DebateHub.castPollVote({
        docId: pollId,
        choice,
        optionA: poll.leftLabel,
        optionB: poll.rightLabel,
        seedA: poll.seedVotes.left,
        seedB: poll.seedVotes.right
      });
      if (res && res.ok) {
        delete state.editingVoteIds[pollId];
        const winnerLabel = side === "left" ? poll.leftLabel : poll.rightLabel;
        showToast(counts.myVote ? `Vote switched to ${winnerLabel}!` : `Vote saved for ${winnerLabel}!`);
      }
    } finally {
      delete state.votingBusyIds[pollId];
      renderHeroStats();
      renderPolls();
      renderArena();
    }
  }

  function getLeaderboardEntry(char) {
    const doc = (window.DebateHub && typeof window.DebateHub.getLeaderboardData === "function")
      ? window.DebateHub.getLeaderboardData(char.id)
      : null;
    const user = getAuthUser();
    const votes = doc && typeof doc.votes === "number" ? Math.max(0, Math.floor(doc.votes)) : 0;
    const hasVoted = Boolean(user && doc && doc.voters && doc.voters[user.uid] === true);
    return { char, votes, hasVoted, synced: Boolean(doc) };
  }

  function getTotalCommunityVotes() {
    let sum = 0;
    CHARACTERS.forEach((c) => {
      sum += getLeaderboardEntry(c).votes;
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
    setTxt("hub-polls-count", "Live Top 10 →");
    setTxt("hub-comments-count", "Enter Arena →");
  }

  /* -------------------- Multi-Filter Engine (OR in group / AND across) -------------------- */
  function getScopeFilters(scope) {
    if (scope === "roster") return state.rosterFilters;
    if (scope === "rankings") return state.rankFilters;
    return state.weaponFilters;
  }

  function getScopeSearch(scope) {
    if (scope === "roster") return state.search;
    if (scope === "rankings") return state.rankSearch;
    return state.weaponSearch;
  }

  function countActiveFilters(scope) {
    const f = getScopeFilters(scope);
    let n = Object.values(f).reduce((acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0), 0);
    if (String(getScopeSearch(scope) || "").trim()) n += 1;
    return n;
  }

  function toggleMultiFilter(scope, group, val) {
    const f = getScopeFilters(scope);
    if (!f || !Array.isArray(f[group])) return;
    if (val === "All") {
      f[group] = [];
      return;
    }
    const idx = f[group].indexOf(val);
    if (idx >= 0) f[group].splice(idx, 1);
    else f[group].push(val);
  }

  function clearAllScopeFilters(scope) {
    if (scope === "roster") {
      state.rosterFilters = { universe: [], alignment: [], tier: [] };
      state.search = "";
      const inp = document.getElementById("search-input");
      const clr = document.getElementById("search-clear");
      if (inp) inp.value = "";
      if (clr) clr.classList.remove("visible");
      syncMultiFilterUI("roster");
      renderRoster();
    } else if (scope === "rankings") {
      state.rankFilters = { universe: [], alignment: [], tier: [] };
      state.rankSearch = "";
      const inp = document.getElementById("rank-search-input");
      const clr = document.getElementById("rank-search-clear");
      if (inp) inp.value = "";
      if (clr) clr.classList.remove("visible");
      syncMultiFilterUI("rankings");
      renderRankings();
    } else if (scope === "weapons") {
      state.weaponFilters = { universe: [], type: [], powerTier: [] };
      state.weaponSearch = "";
      const inp = document.getElementById("weapon-search-input");
      const clr = document.getElementById("weapon-search-clear");
      if (inp) inp.value = "";
      if (clr) clr.classList.remove("visible");
      syncMultiFilterUI("weapons");
      renderWeapons();
    }
  }

  function charMatchesTierPick(c, pick, mode) {
    const t = mode === "peak" ? (c.peakTier || c.tier) : c.tier;
    if (pick === "Cosmic / Outerversal") {
      return mode === "peak"
        ? Boolean(c.isPeakCosmicOuterversal || c.isCosmicOuterversal)
        : Boolean(c.isCosmicOuterversal);
    }
    return t === pick;
  }

  function matchesCharMultiFilters(c, filters, mode) {
    if (filters.universe.length && !filters.universe.includes(c.universe)) return false;
    if (filters.alignment.length && !filters.alignment.includes(c.alignment)) return false;
    if (filters.tier.length && !filters.tier.some((pick) => charMatchesTierPick(c, pick, mode))) return false;
    return true;
  }

  function matchesWeaponMultiFilters(w, filters) {
    if (filters.universe.length && !filters.universe.includes(w.universe)) return false;
    if (filters.type.length) {
      const ok = filters.type.some((t) => w.type === t || (w.tags || []).includes(t));
      if (!ok) return false;
    }
    if (filters.powerTier.length && !filters.powerTier.includes(w.powerTier)) return false;
    return true;
  }

  function syncMultiFilterUI(scope) {
    const f = getScopeFilters(scope);
    document.querySelectorAll(`.mf-chip[data-mf-scope="${scope}"]`).forEach((btn) => {
      const grp = btn.dataset.mfGroup;
      const val = btn.dataset.val;
      const arr = f[grp] || [];
      const active = val === "All" ? arr.length === 0 : arr.includes(val);
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const badgeId =
      scope === "roster"
        ? "roster-mf-count"
        : scope === "rankings"
        ? "rank-mf-count"
        : "weapon-mf-count";
    const badge = document.getElementById(badgeId);
    if (badge) {
      const cnt = countActiveFilters(scope);
      badge.textContent = String(cnt);
      badge.hidden = cnt === 0;
    }

    const pillsId =
      scope === "roster"
        ? "roster-active-pills"
        : scope === "rankings"
        ? "rank-active-pills"
        : "weapon-active-pills";
    const pillsWrap = document.getElementById(pillsId);
    if (!pillsWrap) return;

    const pills = [];
    Object.keys(f).forEach((grp) => {
      (f[grp] || []).forEach((val) => {
        pills.push(`
          <button type="button" class="mf-pill" data-mf-remove="${escapeHtml(scope)}" data-mf-group="${escapeHtml(grp)}" data-val="${escapeHtml(val)}" title="Remove ${escapeHtml(val)} filter">
            <span>${escapeHtml(val)}</span>
            <span class="mf-x" aria-hidden="true">×</span>
          </button>`);
      });
    });

    const searchQ = String(getScopeSearch(scope) || "").trim();
    if (searchQ) {
      pills.push(`
        <button type="button" class="mf-pill" data-mf-remove="${escapeHtml(scope)}" data-mf-group="__search__" data-val="" title="Clear search filter">
          <span>Search: "${escapeHtml(searchQ)}"</span>
          <span class="mf-x" aria-hidden="true">×</span>
        </button>`);
    }

    if (pills.length) {
      pills.push(`
        <button type="button" class="mf-clear-btn" data-mf-clear="${escapeHtml(scope)}">Clear All Filters</button>`);
    }

    pillsWrap.innerHTML = pills.join("");
  }

  /* -------------------- Render Character Roster -------------------- */
  function getFilteredCharacters() {
    const q = state.search.trim().toLowerCase();
    let list = CHARACTERS.filter((c) => {
      if (!matchesCharMultiFilters(c, state.rosterFilters, "base")) return false;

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
    syncMultiFilterUI("roster");

    const countEl = document.getElementById("roster-count");
    if (countEl) {
      countEl.innerHTML = `Showing <strong>${list.length}</strong> ${list.length === 1 ? "result" : "results"} <span style="color:var(--text-muted);">(of ${CHARACTERS.length})</span>`;
    }

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No characters match these filters</h3>
          <p>No characters match these filters — try removing a filter or clearing your search.</p>
          <button type="button" class="btn btn-secondary btn-sm" data-mf-clear="roster">Reset All Filters</button>
        </div>`;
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
  function getEffectiveTier(c, mode) {
    return mode === "peak" ? (c.peakTier || c.tier) : c.tier;
  }

  function getEffectiveTierRank(c, mode) {
    return mode === "peak" ? (c.peakTierRank || c.tierRank || 6) : (c.tierRank || 6);
  }

  function isCosmicOuterversal(c, mode) {
    return mode === "peak"
      ? Boolean(c.isPeakCosmicOuterversal || c.isCosmicOuterversal)
      : Boolean(c.isCosmicOuterversal);
  }

  function tierPillClass(tier) {
    if (tier === "Boundless / Omniversal") return "badge-tier-boundless";
    if (tier === "Outerversal") return "badge-tier-outerversal";
    if (tier === "Multiversal") return "badge-tier-multiversal";
    if (tier === "Universal") return "badge-tier-universal";
    if (tier === "Planetary") return "badge-tier-planetary";
    return "badge-tier-street";
  }

  function matchesRankTierFilter(c, mode, filterVal) {
    if (!filterVal || filterVal === "All") return true;
    const t = getEffectiveTier(c, mode);
    if (filterVal === "Cosmic / Outerversal") {
      return isCosmicOuterversal(c, mode);
    }
    if (filterVal === "Multiversal") return t === "Multiversal";
    if (filterVal === "Universal") return t === "Universal";
    if (filterVal === "Planetary / Street") {
      return t === "Planetary" || t === "Street Level";
    }
    return true;
  }

  function renderRankings() {
    const tbody = document.getElementById("rankings-tbody");
    const countEl = document.getElementById("rankings-count");
    const mode = state.rankMode;
    const q = (state.rankSearch || "").trim().toLowerCase();

    syncMultiFilterUI("rankings");

    const rows = CHARACTERS.filter((c) => {
      if (!matchesCharMultiFilters(c, state.rankFilters, mode)) return false;
      if (!q) return true;
      const hay = `${c.name} ${c.alias} ${c.universe} ${c.alignment} ${getEffectiveTier(c, mode)} ${c.strongestForm.name}`.toLowerCase();
      return hay.includes(q);
    })
      .map((c) => ({
        char: c,
        stats: getStats(c, mode),
        score: getOverallScore(c, mode),
        tier: getEffectiveTier(c, mode),
        tierRank: getEffectiveTierRank(c, mode),
        cosmicBadge: isCosmicOuterversal(c, mode)
      }))
      .sort((a, b) => {
        const sortBy = state.rankSort || "score-desc";
        if (sortBy === "score-asc") {
          return a.score - b.score || a.char.name.localeCompare(b.char.name);
        }
        if (sortBy === "tier-desc") {
          return a.tierRank - b.tierRank || b.score - a.score || a.char.name.localeCompare(b.char.name);
        }
        if (sortBy === "universe") {
          if (a.char.universe !== b.char.universe) {
            return a.char.universe.localeCompare(b.char.universe);
          }
          return b.score - a.score;
        }
        if (sortBy === "alpha") {
          return a.char.name.localeCompare(b.char.name);
        }
        return b.score - a.score || a.tierRank - b.tierRank;
      });

    if (countEl) {
      countEl.innerHTML = `Showing <strong>${rows.length}</strong> ${rows.length === 1 ? "result" : "results"} <span style="color:var(--text-muted);">(of ${CHARACTERS.length})</span>`;
    }

    if (!rows.length) {
      tbody.innerHTML = `
        <tr>
          <td colspan="12" style="text-align:center; padding:38px 20px;">
            <p style="color:var(--text-secondary); margin:0 0 12px;">No characters match these filters — try removing a filter or clearing your search.</p>
            <button type="button" class="btn btn-secondary btn-sm" data-mf-clear="rankings">Reset All Filters</button>
          </td>
        </tr>`;
      return;
    }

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
        const cosmicTag = r.cosmicBadge
          ? `<span class="badge-cosmic-outerversal is-compact" title="Cosmic / Outerversal Tier">✦ Cosmic / Outerversal Tier</span>`
          : "";

        return `
        <tr data-action="open-detail" data-id="${escapeHtml(r.char.id)}" title="Click to view ${escapeHtml(r.char.name)}'s full profile">
          <td><span class="rank-num ${rankCls}">${rank}</span></td>
          <td>
            <div class="rank-char">
              <img class="rank-avatar" src="${escapeHtml(r.char.imageUrl)}" alt="${escapeHtml(r.char.name)}" loading="lazy" data-char-id="${escapeHtml(r.char.id)}">
              <div class="rank-char-info">
                <div class="rank-name-row">
                  <strong>${escapeHtml(r.char.name)}</strong>
                  ${cosmicTag}
                </div>
                <span>${escapeHtml(subText)}</span>
              </div>
            </div>
          </td>
          <td><span class="badge-tier-pill ${tierPillClass(r.tier)}">${escapeHtml(r.tier)}</span></td>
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

  /* -------------------- Live Battle Polls (Cloud Firestore) -------------------- */
  function prefersReducedMotionPoll() {
    try {
      return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch {
      return false;
    }
  }

  function getSortedGlobalLeaderboard() {
    const entries = CHARACTERS.map((c) => getLeaderboardEntry(c));
    entries.sort((a, b) => (b.votes - a.votes) || a.char.name.localeCompare(b.char.name));

    let rank = 0;
    const leaderVotes = entries.length ? Math.max(1, entries[0].votes) : 1;
    const totalVotes = entries.reduce((sum, e) => sum + e.votes, 0);

    return {
      leaderVotes,
      totalVotes,
      items: entries.map((e, idx) => {
        if (idx === 0 || e.votes !== entries[idx - 1].votes) {
          rank = idx + 1;
        }
        return {
          ...e,
          rank,
          position: idx + 1,
          sharePct: totalVotes > 0 ? Math.round((e.votes / leaderVotes) * 100) : 0
        };
      })
    };
  }

  async function handleLeaderboardVote(charId) {
    const char = getChar(charId);
    if (!char) return;

    const user = getAuthUser();
    if (!user) {
      openPollSignInModal();
      return;
    }
    if (state.lbBusyIds[charId]) return;
    state.lbBusyIds[charId] = true;
    renderPolls();

    try {
      const res = await window.DebateHub.castLeaderboardVote({
        charId: char.id,
        name: char.name,
        universe: char.universe
      });
      if (res && res.ok) {
        showToast(
          res.action === "voted"
            ? `Vote added for ${char.name}! (${formatNumber(res.votes)} total)`
            : `Vote removed from ${char.name}. (${formatNumber(res.votes)} total)`
        );
      }
    } finally {
      delete state.lbBusyIds[charId];
      renderHeroStats();
      renderPolls();
    }
  }

  function renderLeaderboardTierBadge(char) {
    const tier = getEffectiveTier(char, "base");
    const cls = tierPillClass(tier);
    const shortLabel = isCosmicOuterversal(char, "base")
      ? "✦ Cosmic / Outerversal"
      : tier;
    return `<span class="badge lb-tier-badge ${cls}">${escapeHtml(shortLabel)}</span>`;
  }

  function renderPodiumCardHtml(item, slotPos, user) {
    const c = item.char;
    const uniCls = universeClass(c.universe);
    const tierCls = slotPos === 1 ? "is-gold" : slotPos === 2 ? "is-silver" : "is-bronze";
    const crownHtml = slotPos === 1 ? `<span class="lb-crown" aria-hidden="true">👑</span>` : "";
    const isBusy = Boolean(state.lbBusyIds[c.id]);
    const voteLbl = isBusy ? "Saving…" : item.hasVoted ? "Voted ✓" : "Vote";
    const voteWord = item.votes === 1 ? "vote" : "votes";

    return `
      <article class="lb-podium-card ${tierCls} ${uniCls}" data-char-id="${escapeHtml(c.id)}">
        <div class="lb-podium-rank-badge ${tierCls}">
          ${crownHtml}<span>#${item.rank}</span>
        </div>
        <button type="button" class="lb-podium-portrait-btn" data-action="open-detail" data-id="${escapeHtml(c.id)}" aria-label="View ${escapeHtml(c.name)} profile">
          <img class="lb-podium-portrait" src="${escapeHtml(c.imageUrl)}" alt="${escapeHtml(c.name)}" data-char-id="${escapeHtml(c.id)}">
        </button>
        <div class="lb-podium-info">
          <button type="button" class="lb-podium-name-btn" data-action="open-detail" data-id="${escapeHtml(c.id)}">${escapeHtml(c.name)}</button>
          <div class="lb-badges-row is-centered">
            <span class="badge ${universeBadgeClass(c.universe)} lb-uni-badge">${escapeHtml(c.universe)}</span>
            ${renderLeaderboardTierBadge(c)}
          </div>
        </div>
        <div class="lb-podium-votes">
          <strong>${formatNumber(item.votes)}</strong>
          <span>${voteWord}</span>
        </div>
        <button type="button"
          class="lb-vote-btn ${uniCls} ${item.hasVoted ? "is-voted" : ""}"
          data-action="lb-vote" data-id="${escapeHtml(c.id)}"
          ${isBusy ? "disabled" : ""}
          aria-pressed="${item.hasVoted ? "true" : "false"}"
          title="${user ? (item.hasVoted ? "Click to remove your vote" : "Cast your vote") : "Sign in with Google to vote"}">
          ${voteLbl}
        </button>
      </article>`;
  }

  function createLeaderboardRowEl(item, user) {
    const c = item.char;
    const uniCls = universeClass(c.universe);
    const rankCls = item.rank === 1 ? "is-gold" : item.rank === 2 ? "is-silver" : item.rank === 3 ? "is-bronze" : "";
    const isBusy = Boolean(state.lbBusyIds[c.id]);
    const voteWord = item.votes === 1 ? "vote" : "votes";

    const row = document.createElement("div");
    row.className = `lb-row ${uniCls} ${rankCls}`;
    row.setAttribute("role", "listitem");
    row.dataset.charId = c.id;
    row.innerHTML = `
      <div class="lb-cell-rank">
        <span class="lb-rank-badge ${rankCls}" data-role="rank">#${item.rank}</span>
        <span class="lb-delta" data-role="delta" aria-hidden="true"></span>
      </div>
      <div class="lb-cell-char">
        <button type="button" class="lb-char-btn" data-action="open-detail" data-id="${escapeHtml(c.id)}">
          <img class="lb-thumb" src="${escapeHtml(c.imageUrl)}" alt="${escapeHtml(c.name)}" loading="lazy" data-char-id="${escapeHtml(c.id)}">
          <span class="lb-char-meta">
            <span class="lb-char-name">${escapeHtml(c.name)}</span>
            <span class="lb-badges-row">
              <span class="badge ${universeBadgeClass(c.universe)} lb-row-uni">${escapeHtml(c.universe)}</span>
              ${renderLeaderboardTierBadge(c)}
            </span>
          </span>
        </button>
      </div>
      <div class="lb-cell-votes">
        <strong data-role="votes">${formatNumber(item.votes)}</strong>
        <span data-role="vote-word">${voteWord}</span>
      </div>
      <div class="lb-cell-bar">
        <div class="lb-bar-track" aria-hidden="true">
          <span class="lb-bar-fill ${uniCls} ${rankCls}" data-role="bar" style="width:${item.sharePct}%;"></span>
        </div>
        <span class="lb-bar-pct" data-role="pct">${item.sharePct}%</span>
      </div>
      <div class="lb-cell-action">
        <button type="button"
          class="lb-vote-btn lb-vote-btn--row ${uniCls} ${item.hasVoted ? "is-voted" : ""}"
          data-action="lb-vote" data-id="${escapeHtml(c.id)}"
          data-role="vote-btn"
          ${isBusy ? "disabled" : ""}
          aria-pressed="${item.hasVoted ? "true" : "false"}">
          ${isBusy ? "Saving…" : item.hasVoted ? "Voted ✓" : "Vote"}
        </button>
      </div>`;
    return row;
  }

  function renderPolls() {
    const podiumEl = document.getElementById("lb-podium");
    const rowsEl = document.getElementById("lb-rows");
    const bannerEl = document.getElementById("polls-auth-banner");
    const toggleBtn = document.getElementById("lb-toggle-all-btn");
    const toggleWrap = document.getElementById("lb-toggle-wrap");
    const summaryEl = document.getElementById("polls-user-summary");
    if (!podiumEl || !rowsEl) return;

    const user = getAuthUser();
    const lbError = (window.DebateHub && typeof window.DebateHub.getLeaderboardError === "function")
      ? window.DebateHub.getLeaderboardError()
      : "";
    const authReady = (window.DebateHub && typeof window.DebateHub.isAuthReady === "function")
      ? window.DebateHub.isAuthReady()
      : true;
    const isConfigured = (window.DebateHub && typeof window.DebateHub.isFirebaseConfigured === "function")
      ? window.DebateHub.isFirebaseConfigured()
      : true;

    const { items, totalVotes } = getSortedGlobalLeaderboard();
    const userVotedCount = items.filter((it) => it.hasVoted).length;

    if (summaryEl) {
      summaryEl.textContent = user
        ? `${formatNumber(totalVotes)} total votes · ${userVotedCount} voted by you`
        : `${formatNumber(totalVotes)} total votes · ${CHARACTERS.length} fighters`;
    }

    if (bannerEl) {
      const errorHtml = lbError
        ? `<div class="fb-error-state lb-firestore-note" role="alert">${escapeHtml(lbError)}</div>`
        : "";
      if (!user) {
        const loading = isConfigured && !authReady;
        bannerEl.innerHTML = `
          <div class="poll-signin-banner">
            <div class="poll-signin-copy">
              <strong>Sign in with Google to vote on the Global Leaderboard</strong>
              <span>100% real Firestore votes only — zero dummy counts. Rankings auto-sort live across all devices.</span>
            </div>
            <button type="button" class="fb-google-btn fb-google-btn--compact" data-fb-signin-trigger="1" ${loading ? "disabled" : ""}>
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.25-.95 2.31-2.02 3.02l3.27 2.54c1.91-1.76 3.01-4.35 3.01-7.43 0-.72-.06-1.41-.19-2.08H12z"/>
                <path fill="#4285F4" d="M12 22c2.7 0 4.96-.9 6.62-2.44l-3.27-2.54c-.9.6-2.06.96-3.35.96-2.58 0-4.77-1.74-5.55-4.08H3.07v2.62C4.72 19.8 8.09 22 12 22z"/>
                <path fill="#FBBC05" d="M6.45 13.9A5.99 5.99 0 0 1 6.13 12c0-.66.11-1.3.32-1.9V7.48H3.07A9.99 9.99 0 0 0 2 12c0 1.61.39 3.14 1.07 4.52l3.38-2.62z"/>
                <path fill="#34A853" d="M12 6.02c1.47 0 2.79.51 3.83 1.5l2.87-2.87C16.95 2.99 14.7 2 12 2 8.09 2 4.72 4.2 3.07 7.48l3.38 2.62c.78-2.34 2.97-4.08 5.55-4.08z"/>
              </svg>
              <span>${loading ? "Loading Auth..." : "Sign in with Google"}</span>
            </button>
          </div>
          ${errorHtml}`;
      } else {
        const first = String(user.displayName || user.email || "Fan").split(/[\s@]+/)[0];
        bannerEl.innerHTML = `
          <div class="poll-signedin-bar">
            <span class="live-dot" aria-hidden="true"></span>
            <span>Signed in as <strong>${escapeHtml(first)}</strong> · Click <strong>Vote</strong> on any character (click again to undo). Real Firestore votes only!</span>
          </div>
          ${errorHtml}`;
      }
    }

    // 1. Render Top 3 Podium (always reflects true Global Top 3!)
    const top3 = items.slice(0, 3);
    if (top3.length >= 3) {
      // Visual Olympic podium order on desktop via CSS order: #2 left, #1 center, #3 right
      podiumEl.innerHTML = `
        ${renderPodiumCardHtml(top3[1], 2, user)}
        ${renderPodiumCardHtml(top3[0], 1, user)}
        ${renderPodiumCardHtml(top3[2], 3, user)}
      `;
      bindAllFallbackImages(podiumEl);
    }

    // 2. Filter & slice rows for Ranked Table (#1–#10 default, or All / Search)
    const q = state.lbSearch.trim().toLowerCase();
    const filtered = items.filter((it) => {
      if (state.lbUniverse !== "All" && it.char.universe !== state.lbUniverse) return false;
      if (!q) return true;
      return `${it.char.name} ${it.char.alias} ${it.char.universe} ${it.char.alignment}`.toLowerCase().includes(q);
    });

    const visibleItems = (state.lbShowAll || q) ? filtered : filtered.slice(0, 10);

    // Toggle button state
    if (toggleWrap && toggleBtn) {
      const canToggle = !q && filtered.length > 10;
      toggleWrap.hidden = !canToggle;
      if (canToggle) {
        toggleBtn.setAttribute("aria-expanded", state.lbShowAll ? "true" : "false");
        toggleBtn.textContent = state.lbShowAll
          ? "Show Top 10 Only ↑"
          : `View All ${filtered.length} Characters ↓`;
      }
    }

    // 3. In-place FLIP update + green/red rank-change flash!
    const reduceMotion = prefersReducedMotionPoll();
    const existingRows = Array.from(rowsEl.querySelectorAll(".lb-row"));
    const firstTops = {};
    const existingById = {};
    existingRows.forEach((el) => {
      existingById[el.dataset.charId] = el;
      firstTops[el.dataset.charId] = el.getBoundingClientRect().top;
    });

    const prevOrder = existingRows.map((el) => el.dataset.charId).join(",");
    const nextOrder = visibleItems.map((it) => it.char.id).join(",");

    if (!visibleItems.length) {
      rowsEl.innerHTML = `<div class="lb-empty">No characters match "${escapeHtml(state.lbSearch)}". Try clearing your search.</div>`;
    } else {
      const hasPrevRanks = Object.keys(state.lbPrevRanks).length > 0;
      const keepIds = new Set(visibleItems.map((it) => it.char.id));

      // Remove empty state node if present
      const emptyNode = rowsEl.querySelector(".lb-empty");
      if (emptyNode) emptyNode.remove();

      // Remove rows no longer visible
      existingRows.forEach((el) => {
        if (!keepIds.has(el.dataset.charId)) el.remove();
      });

      const createdImgs = [];
      visibleItems.forEach((item) => {
        const id = item.char.id;
        let row = existingById[id];
        const prevPos = state.lbPrevRanks[id];
        const movedUp = hasPrevRanks && typeof prevPos === "number" && item.position < prevPos;
        const movedDown = hasPrevRanks && typeof prevPos === "number" && item.position > prevPos;

        if (!row) {
          row = createLeaderboardRowEl(item, user);
          rowsEl.appendChild(row);
          const img = row.querySelector("img");
          if (img) createdImgs.push({ img, char: item.char });
        } else {
          const uniCls = universeClass(item.char.universe);
          const rankCls = item.rank === 1 ? "is-gold" : item.rank === 2 ? "is-silver" : item.rank === 3 ? "is-bronze" : "";
          const isBusy = Boolean(state.lbBusyIds[id]);
          const voteWord = item.votes === 1 ? "vote" : "votes";

          row.classList.remove("is-gold", "is-silver", "is-bronze");
          if (rankCls) row.classList.add(rankCls);

          const rankEl = row.querySelector("[data-role='rank']");
          if (rankEl) {
            rankEl.textContent = `#${item.rank}`;
            rankEl.className = `lb-rank-badge ${rankCls}`;
          }

          const votesEl = row.querySelector("[data-role='votes']");
          if (votesEl) votesEl.textContent = formatNumber(item.votes);
          const wordEl = row.querySelector("[data-role='vote-word']");
          if (wordEl) wordEl.textContent = voteWord;

          const barEl = row.querySelector("[data-role='bar']");
          if (barEl) {
            barEl.style.width = `${item.sharePct}%`;
            barEl.className = `lb-bar-fill ${uniCls} ${rankCls}`;
          }

          const pctEl = row.querySelector("[data-role='pct']");
          if (pctEl) pctEl.textContent = `${item.sharePct}%`;

          const btnEl = row.querySelector("[data-role='vote-btn']");
          if (btnEl) {
            btnEl.disabled = isBusy;
            btnEl.classList.toggle("is-voted", item.hasVoted);
            btnEl.setAttribute("aria-pressed", item.hasVoted ? "true" : "false");
            btnEl.textContent = isBusy ? "Saving…" : item.hasVoted ? "Voted ✓" : "Vote";
          }

          // Move DOM node into sorted slot
          rowsEl.appendChild(row);
        }

        // Trigger green/red rank-change flash & ▲ / ▼ indicator
        if (movedUp || movedDown) {
          const deltaEl = row.querySelector("[data-role='delta']");
          if (deltaEl) {
            deltaEl.textContent = movedUp ? "▲" : "▼";
            deltaEl.className = `lb-delta ${movedUp ? "is-up" : "is-down"}`;
          }
          if (!reduceMotion) {
            row.classList.remove("flash-up", "flash-down");
            void row.offsetWidth;
            row.classList.add(movedUp ? "flash-up" : "flash-down");
            if (row._flashTimer) clearTimeout(row._flashTimer);
            row._flashTimer = setTimeout(() => {
              row.classList.remove("flash-up", "flash-down");
              if (deltaEl) deltaEl.textContent = "";
              row._flashTimer = null;
            }, 1300);
          }
        }
      });

      if (createdImgs.length) {
        bindAllFallbackImages(rowsEl);
      }

      // FLIP slide animation for rows that swapped vertical positions
      if (!reduceMotion && prevOrder && prevOrder !== nextOrder && rowsEl.offsetParent !== null) {
        visibleItems.forEach((item) => {
          const id = item.char.id;
          const row = existingById[id];
          if (!row || typeof firstTops[id] !== "number") return;
          const lastTop = row.getBoundingClientRect().top;
          const dy = firstTops[id] - lastTop;
          if (Math.abs(dy) > 1) {
            if (row._flipTimer) {
              clearTimeout(row._flipTimer);
              row._flipTimer = null;
            }
            row.style.transition = "none";
            row.style.transform = `translate3d(0, ${dy}px, 0)`;
            row.classList.add("is-reordering");
            void row.offsetHeight;
            requestAnimationFrame(() => {
              row.style.transition = "transform 0.52s cubic-bezier(0.22, 1, 0.36, 1)";
              row.style.transform = "translate3d(0, 0, 0)";
              row._flipTimer = setTimeout(() => {
                row.classList.remove("is-reordering");
                row.style.transition = "";
                row.style.transform = "";
                row._flipTimer = null;
              }, 580);
            });
          }
        });
      }
    }

    // Store global rank snapshot for next update's ▲/▼ delta & green/red flash
    const nextRanks = {};
    items.forEach((it) => {
      nextRanks[it.char.id] = it.position;
    });
    state.lbPrevRanks = nextRanks;

    // Update Home hero counter live too
    const statVotesEl = document.getElementById("stat-total-votes");
    if (statVotesEl) statVotesEl.textContent = formatNumber(totalVotes);
  }

  function bindLeaderboardEvents() {
    const uniGroup = document.getElementById("lb-universe-group");
    if (uniGroup) {
      uniGroup.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-lb-uni]");
        if (!btn) return;
        state.lbUniverse = btn.dataset.lbUni;
        uniGroup.querySelectorAll("[data-lb-uni]").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        renderPolls();
      });
    }

    const searchInput = document.getElementById("lb-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.lbSearch = e.target.value;
        renderPolls();
      });
    }

    const toggleBtn = document.getElementById("lb-toggle-all-btn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        state.lbShowAll = !state.lbShowAll;
        renderPolls();
      });
    }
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
      if (st.filter === "Cosmic / Entity" && c.alignment !== "Cosmic / Entity") return false;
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

  function triggerVsClash() {
    if (window.VsClash && typeof window.VsClash.play === "function") {
      const left = getChar(state.arenaLeftId);
      const right = getChar(state.arenaRightId);
      if (left && right) {
        window.VsClash.play(left, right, { mode: state.arenaMode });
      }
    }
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
    triggerVsClash();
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
        docId: featured.id,
        inverted,
        leftVotes: inverted ? counts.right : counts.left,
        rightVotes: inverted ? counts.left : counts.right,
        total: counts.total,
        realTotal: counts.realTotal,
        leftPct: inverted ? counts.rightPct : counts.leftPct,
        rightPct: inverted ? counts.leftPct : counts.rightPct,
        myChoice: counts.myVote
          ? inverted
            ? counts.myVote === "left"
              ? "right"
              : "left"
            : counts.myVote
          : null,
        label: "Synced live with Featured Poll"
      };
    }

    const pairKey = getCustomPairKey(left.id, right.id);
    const [sortedFirst] = [left.id, right.id].sort();
    const isLeftFirst = left.id === sortedFirst;
    const seed = seedDeterministicVotes(pairKey);
    const doc = getPollDoc(pairKey);
    const voters = (doc && doc.voters) ? doc.voters : getPollVotersMap(pairKey);
    const values = Object.values(voters);
    const votersCountA = values.filter((v) => v === "A" || v === "left").length;
    const votersCountB = values.filter((v) => v === "B" || v === "right").length;

    const hasFirestoreCounts = Boolean(doc && doc.hasCounts);
    const votesFirst = hasFirestoreCounts ? doc.votesA : (seed.a + votersCountA);
    const votesSecond = hasFirestoreCounts ? doc.votesB : (seed.b + votersCountB);

    const user = getAuthUser();
    const myFirstOrSecond = user ? normalizeChoiceToSide(voters[user.uid]) : null; // "left" = first, "right" = second

    const leftVotes = isLeftFirst ? votesFirst : votesSecond;
    const rightVotes = isLeftFirst ? votesSecond : votesFirst;
    const total = leftVotes + rightVotes;
    const leftPct = total ? Math.round((leftVotes / total) * 100) : 50;
    const rightPct = 100 - leftPct;

    let myChoice = null;
    if (myFirstOrSecond) {
      myChoice = isLeftFirst
        ? myFirstOrSecond
        : myFirstOrSecond === "left" ? "right" : "left";
    }

    return {
      type: "custom",
      pairKey,
      docId: pairKey,
      isLeftFirst,
      leftVotes,
      rightVotes,
      total,
      realTotal: votersCountA + votersCountB,
      leftPct,
      rightPct,
      myChoice,
      label: "Custom Arena Poll · live Firestore"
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
            <img src="${escapeHtml(mode === "peak" && left.strongestForm && left.strongestForm.imageUrl ? left.strongestForm.imageUrl : left.imageUrl)}" alt="${escapeHtml(mode === "peak" ? left.strongestForm.name : left.name)}" data-char-id="${escapeHtml(left.id)}">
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
            <img src="${escapeHtml(mode === "peak" && right.strongestForm && right.strongestForm.imageUrl ? right.strongestForm.imageUrl : right.imageUrl)}" alt="${escapeHtml(mode === "peak" ? right.strongestForm.name : right.name)}" data-char-id="${escapeHtml(right.id)}">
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
          <div class="arena-vote-head">
            <h5>Who Wins This Fight? Vote!</h5>
            ${voteData.myChoice
              ? `<span class="badge badge-tier poll-voted-badge">You voted for ${escapeHtml(voteData.myChoice === "left" ? left.name : right.name)}</span>`
              : !getAuthUser()
              ? `<span class="arena-vote-signin-note">Sign in with Google to vote</span>`
              : ""}
          </div>
          <div class="arena-vote-btns">
            <button type="button"
              class="arena-vote-btn ${universeClass(left.universe)} ${voteData.myChoice === "left" ? "selected" : ""}"
              data-action="arena-vote" data-side="left"
              ${getAuthUser() && (voteData.myChoice === "left" || state.votingBusyIds[voteData.docId]) ? "disabled" : ""}>
              ${voteData.myChoice === "left" ? "✓ " : ""}${escapeHtml(left.name)}
            </button>
            <button type="button"
              class="arena-vote-btn ${universeClass(right.universe)} ${voteData.myChoice === "right" ? "selected" : ""}"
              data-action="arena-vote" data-side="right"
              ${getAuthUser() && (voteData.myChoice === "right" || state.votingBusyIds[voteData.docId]) ? "disabled" : ""}>
              ${voteData.myChoice === "right" ? "✓ " : ""}${escapeHtml(right.name)}
            </button>
          </div>
          <div class="poll-bar-track">
            <div class="poll-bar-fill ${universeClass(left.universe)}" style="width:${voteData.leftPct}%;"></div>
            <div class="poll-bar-fill ${universeClass(right.universe)}" style="width:${voteData.rightPct}%;"></div>
          </div>
          <div class="arena-vote-meta">
            <span>${voteData.leftPct}% (${formatNumber(voteData.leftVotes)}) · ${voteData.rightPct}% (${formatNumber(voteData.rightVotes)})</span>
            <span>${escapeHtml(voteData.label)}${voteData.realTotal ? ` (+${voteData.realTotal} verified)` : ""}</span>
          </div>
        </div>
      </div>
      <div id="arena-debate-mount" class="arena-debate-wrap"></div>
    `;

    bindAllFallbackImages(stage);

    if (window.DebateHub) {
      const pairKey = [left.id, right.id].sort().join("__");
      const slug = window.DebateHub.makeSideSlug;
      window.DebateHub.mountThread(document.getElementById("arena-debate-mount"), {
        mountId: "arena-matchup",
        topicKey: `compare:${pairKey}`,
        topicType: "compare",
        topicTitle: `${left.name} vs ${right.name}${state.arenaMode === "peak" ? " (Peak Forms)" : ""}`,
        topicMeta: { leftId: left.id, rightId: right.id, mode: state.arenaMode },
        heading: `Debate: ${left.name} vs ${right.name}`,
        sideOptions: [slug(left.name), slug(right.name), "#Draw"],
        placeholder: `Who wins between ${left.name} and ${right.name} — and why?`
      });
    }
  }

  async function handleArenaVote(side) {
    const user = getAuthUser();
    if (!user) {
      openPollSignInModal();
      return;
    }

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
      await castFeaturedVote(featured.id, targetSide);
      return;
    }

    const pairKey = getCustomPairKey(left.id, right.id);
    const sorted = [left.id, right.id].sort();
    const isLeftFirst = left.id === sorted[0];
    const firstChar = isLeftFirst ? left : right;
    const secondChar = isLeftFirst ? right : left;
    const seed = seedDeterministicVotes(pairKey);
    const choice = isLeftFirst
      ? (side === "left" ? "A" : "B")
      : (side === "left" ? "B" : "A");

    const chosen = side === "left" ? left : right;
    const voteData = getArenaVoteData(left, right);
    if (voteData.myChoice === side) {
      showToast(`You already voted for ${chosen.name}.`);
      return;
    }

    if (state.votingBusyIds[pairKey]) return;
    state.votingBusyIds[pairKey] = true;
    renderArena();

    try {
      const res = await window.DebateHub.castPollVote({
        docId: pairKey,
        choice,
        optionA: firstChar.name,
        optionB: secondChar.name,
        seedA: seed.a,
        seedB: seed.b
      });
      if (res && res.ok) {
        showToast(voteData.myChoice ? `Vote switched to ${chosen.name}!` : `Arena vote saved for ${chosen.name}!`);
      }
    } finally {
      delete state.votingBusyIds[pairKey];
      renderArena();
    }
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
              <span class="badge badge-tier-pill ${tierPillClass(c.tier)}">${escapeHtml(c.tier)}</span>
              ${
                c.isCosmicOuterversal || c.isPeakCosmicOuterversal
                  ? `<span class="badge-cosmic-outerversal">✦ Cosmic / Outerversal Tier</span>`
                  : ""
              }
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
              <div class="strongest-title-group">
                ${c.strongestForm.imageUrl ? `<img class="strongest-portrait" src="${escapeHtml(c.strongestForm.imageUrl)}" alt="${escapeHtml(c.strongestForm.name)}" loading="lazy">` : ""}
                <div>
                  <span class="badge badge-tier">Most Powerful Version</span>
                  <h4>${escapeHtml(c.strongestForm.name)}</h4>
                  <div class="strongest-source">Key Comic / Arc: ${escapeHtml(c.strongestForm.source)}</div>
                </div>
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

        <!-- Live Character Debate Thread -->
        <div id="detail-debate-mount" class="modal-debate-wrap"></div>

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
    if (window.DebateHub) {
      const slug = window.DebateHub.makeSideSlug;
      window.DebateHub.mountThread(document.getElementById("detail-debate-mount"), {
        mountId: "char-modal",
        topicKey: `char:${c.id}`,
        topicType: "character",
        topicTitle: c.name,
        topicMeta: { charId: c.id },
        heading: `Debate ${c.name}: Feats, Origin & Peak Form`,
        sideOptions: [slug(c.name), `#Team${c.universe}`, "#PeakForm", "#Neutral"],
        placeholder: `Share your take on ${c.name}'s feats, scaling, or strongest form...`,
        compact: true
      });
    }
    openModal("detail-modal");
    document.getElementById("detail-modal-dialog").scrollTop = 0;
    if (window.IntroStunts && typeof window.IntroStunts.showCameo === "function") {
      window.IntroStunts.showCameo(c);
    }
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
    if (id === "detail-modal" && window.IntroStunts && typeof window.IntroStunts.clearCameo === "function") {
      window.IntroStunts.clearCameo();
    }
    if ((id === "detail-modal" || id === "weapon-modal") && window.DebateHub && typeof window.DebateHub.unmountProfileComments === "function") {
      window.DebateHub.unmountProfileComments();
    }
    if (!document.querySelector(".modal-backdrop.open")) {
      document.body.classList.remove("modal-open");
    }
  }

  /* -------------------- Multi-View Hash Router -------------------- */
  const VALID_ROUTES = ["home", "heroes", "villains", "roster", "weapons", "rankings", "polls", "inspired", "debates", "compare", "comments"];

  function applyRoute(rawRoute, updateHash) {
    let clean = String(rawRoute || "home").replace(/^#/, "").toLowerCase();
    if (clean === "comments") clean = "debates";
    const route = VALID_ROUTES.includes(clean) ? clean : "home";

    // Map heroes/villains/roster all to the roster view with smart pre-filtering
    const viewName = ["heroes", "villains", "roster"].includes(route) ? "roster" : route;

    document.querySelectorAll(".app-view").forEach((el) => {
      const match = el.dataset.view === viewName;
      el.hidden = !match;
      el.classList.toggle("is-active", match);
    });

    if (route === "heroes") {
      if (!state._skipRoutePreset) {
        state.rosterFilters = { universe: [], alignment: ["Hero"], tier: [] };
      }
      document.getElementById("roster-kicker").textContent = "Champions of Earth & Cosmos";
      document.getElementById("roster-heading").textContent = "Heroes Roster";
      document.getElementById("roster-subtitle").textContent = "Combine Universe, Alignment, and Power Tier filters below to explore Marvel & DC champions.";
      renderRoster();
    } else if (route === "villains") {
      if (!state._skipRoutePreset) {
        state.rosterFilters = { universe: [], alignment: ["Villain"], tier: [] };
      }
      document.getElementById("roster-kicker").textContent = "Tyrants, Masterminds & Threats";
      document.getElementById("roster-heading").textContent = "Villains Roster";
      document.getElementById("roster-subtitle").textContent = "Combine Universe, Alignment, and Power Tier filters below to inspect tyrants and cosmic threats.";
      renderRoster();
    } else if (route === "roster") {
      if (!state._skipRoutePreset) {
        state.rosterFilters = { universe: [], alignment: [], tier: [] };
      }
      document.getElementById("roster-kicker").textContent = "Multiverse Roster";
      document.getElementById("roster-heading").textContent = "Heroes & Villains";
      document.getElementById("roster-subtitle").textContent = "Click any fighter card to inspect origin lore, key comic issues, essential media appearances, verified sources, powers tables, and peak multiversal forms.";
      renderRoster();
    }
    state._skipRoutePreset = false;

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

    if (viewName === "debates" && window.DebateHub && typeof window.DebateHub.onRouteChange === "function") {
      window.DebateHub.onRouteChange(route);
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

    // Unified Multi-Filter panel chip toggles (Roster, Rankings, Weapons)
    document.addEventListener("click", (e) => {
      const chip = e.target.closest(".mf-chip[data-mf-scope]");
      if (chip) {
        const scope = chip.dataset.mfScope;
        toggleMultiFilter(scope, chip.dataset.mfGroup, chip.dataset.val);
        if (scope === "roster") renderRoster();
        else if (scope === "rankings") renderRankings();
        else if (scope === "weapons") renderWeapons();
        return;
      }

      const toggleBtn = e.target.closest("[data-mf-toggle]");
      if (toggleBtn) {
        const panel = document.getElementById(toggleBtn.dataset.mfToggle);
        if (panel) {
          const collapsed = panel.classList.toggle("is-collapsed");
          toggleBtn.setAttribute("aria-expanded", String(!collapsed));
        }
        return;
      }

      const removePill = e.target.closest("[data-mf-remove]");
      if (removePill) {
        const scope = removePill.dataset.mfRemove;
        const grp = removePill.dataset.mfGroup;
        const val = removePill.dataset.val;
        if (grp === "__search__") {
          if (scope === "roster") {
            state.search = "";
            const i = document.getElementById("search-input");
            const c = document.getElementById("search-clear");
            if (i) i.value = "";
            if (c) c.classList.remove("visible");
          } else if (scope === "rankings") {
            state.rankSearch = "";
            const i = document.getElementById("rank-search-input");
            const c = document.getElementById("rank-search-clear");
            if (i) i.value = "";
            if (c) c.classList.remove("visible");
          } else if (scope === "weapons") {
            state.weaponSearch = "";
            const i = document.getElementById("weapon-search-input");
            const c = document.getElementById("weapon-search-clear");
            if (i) i.value = "";
            if (c) c.classList.remove("visible");
          }
        } else {
          const f = getScopeFilters(scope);
          if (f && Array.isArray(f[grp])) {
            f[grp] = f[grp].filter((v) => v !== val);
          }
        }
        if (scope === "roster") renderRoster();
        else if (scope === "rankings") renderRankings();
        else if (scope === "weapons") renderWeapons();
        return;
      }

      const clearBtn = e.target.closest("[data-mf-clear]");
      if (clearBtn) {
        clearAllScopeFilters(clearBtn.dataset.mfClear);
        return;
      }

      const quickBtn = e.target.closest("[data-quick-mf]");
      if (quickBtn) {
        const preset = quickBtn.dataset.quickMf;
        if (preset === "dc-villain-cosmic") {
          state.rosterFilters = { universe: ["DC"], alignment: ["Villain"], tier: ["Cosmic / Outerversal"] };
          state._skipRoutePreset = true;
          applyRoute("roster", true);
        } else if (preset === "dc-villain-multi") {
          state.rosterFilters = { universe: ["DC"], alignment: ["Villain"], tier: ["Multiversal"] };
          state._skipRoutePreset = true;
          applyRoute("roster", true);
        } else if (preset === "marvel-hero-anti") {
          state.rosterFilters = { universe: ["Marvel"], alignment: ["Hero", "Antihero / Ally"], tier: [] };
          state._skipRoutePreset = true;
          applyRoute("roster", true);
        } else if (preset === "all-boundless") {
          state.rankFilters = { universe: [], alignment: [], tier: ["Boundless / Omniversal"] };
          renderRankings();
          applyRoute("rankings", true);
        } else if (preset === "marvel-cosmic-weapons") {
          state.weaponFilters = { universe: ["Marvel"], type: ["Cosmic"], powerTier: [] };
          renderWeapons();
          applyRoute("weapons", true);
        }
        return;
      }
    });

    // Sort dropdown
    document.getElementById("sort-select").addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderRoster();
    });

    // Rankings search input
    const rankSearchInput = document.getElementById("rank-search-input");
    const rankSearchClear = document.getElementById("rank-search-clear");
    if (rankSearchInput && rankSearchClear) {
      rankSearchInput.addEventListener("input", () => {
        state.rankSearch = rankSearchInput.value;
        rankSearchClear.classList.toggle("visible", state.rankSearch.length > 0);
        renderRankings();
      });
      rankSearchClear.addEventListener("click", () => {
        state.rankSearch = "";
        rankSearchInput.value = "";
        rankSearchClear.classList.remove("visible");
        rankSearchInput.focus();
        renderRankings();
      });
    }

    // Ranking form toggle & sort controls
    document.querySelectorAll("[data-rank-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.rankMode = btn.dataset.rankMode;
        document.querySelectorAll("[data-rank-mode]").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        renderRankings();
      });
    });

    const rankSortSel = document.getElementById("rank-sort-select");
    if (rankSortSel) {
      rankSortSel.addEventListener("change", () => {
        state.rankSort = rankSortSel.value;
        renderRankings();
      });
    }

    // Collapse multi-filter panels cleanly by default on mobile screens
    if (window.innerWidth <= 820) {
      ["roster-mf-panel", "weapon-mf-panel", "rank-mf-panel"].forEach((id) => {
        const panel = document.getElementById(id);
        const btn = document.querySelector(`[data-mf-toggle="${id}"]`);
        if (panel) panel.classList.add("is-collapsed");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    }

    // Arena controls (combobox inputs are bound in populateArenaDropdowns)

    const fightBtn = document.getElementById("arena-fight-btn");
    if (fightBtn) {
      fightBtn.addEventListener("click", () => {
        renderArena();
        triggerVsClash();
      });
    }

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
      triggerVsClash();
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

    const pollModalClose = document.getElementById("poll-signin-modal-close");
    const pollModalCancel = document.getElementById("poll-signin-modal-cancel");
    if (pollModalClose) pollModalClose.addEventListener("click", closePollSignInModal);
    if (pollModalCancel) pollModalCancel.addEventListener("click", closePollSignInModal);

    ["detail-modal", "picker-modal", "poll-signin-modal"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("click", (e) => {
          if (e.target.id === id) {
            if (id === "poll-signin-modal") closePollSignInModal();
            else closeModal(id);
          }
        });
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal("detail-modal");
        closeModal("picker-modal");
        closePollSignInModal();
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
        case "lb-vote":
          handleLeaderboardVote(target.dataset.id);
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
          triggerVsClash();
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
          triggerVsClash();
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
          triggerVsClash();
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

  function weaponTierPillClass(tier) {
    if (tier === "Omniversal / Cosmic") return "badge-tier-boundless";
    if (tier === "Universal") return "badge-tier-multiversal";
    return "badge-tier-planetary";
  }

  function getFilteredWeapons() {
    const q = state.weaponSearch.trim().toLowerCase();
    return WEAPONS.filter((w) => {
      if (!matchesWeaponMultiFilters(w, state.weaponFilters)) return false;

      if (!q) return true;
      const hay = [
        w.name,
        w.universe,
        w.type,
        w.powerTier || "",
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
    syncMultiFilterUI("weapons");

    if (countEl) {
      countEl.innerHTML = `Showing <strong>${list.length}</strong> ${list.length === 1 ? "result" : "results"} <span style="color:var(--text-muted);">(of ${WEAPONS.length})</span>`;
    }

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No weapons match these filters</h3>
          <p>No weapons match these filters — try removing a filter or clearing your search.</p>
          <button type="button" class="btn btn-secondary btn-sm" data-mf-clear="weapons">Reset All Filters</button>
        </div>`;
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
            <span class="weapon-tier-pill ${weaponTierPillClass(w.powerTier)}">${escapeHtml(w.powerTier || "Universal")}</span>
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

        <!-- Live Weapon Debate Thread -->
        <div id="weapon-debate-mount" class="modal-debate-wrap"></div>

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
    if (window.DebateHub) {
      const slug = window.DebateHub.makeSideSlug;
      window.DebateHub.mountThread(document.getElementById("weapon-debate-mount"), {
        mountId: "weapon-modal",
        topicKey: `weapon:${w.id}`,
        topicType: "weapon",
        topicTitle: w.name,
        topicMeta: { weaponId: w.id },
        heading: `Debate ${w.name}: Power, Origin & Wielders`,
        sideOptions: [slug(w.name), "#MostOP", `#Team${w.universe}`, "#Neutral"],
        placeholder: `Share your take on ${w.name}'s greatest feats or who wields it best...`,
        compact: true
      });
    }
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
  function bindPollDebateEvents() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action='poll-debate-toggle']");
      if (!btn) return;
      const pollId = btn.dataset.pollId;
      const poll = POLLS.find((p) => p.id === pollId);
      const drawer = document.getElementById(`poll-debate-${pollId}`);
      if (!poll || !drawer) return;

      const isOpen = !drawer.hidden;
      if (isOpen) {
        drawer.hidden = true;
        btn.setAttribute("aria-expanded", "false");
        btn.classList.remove("is-open");
      } else {
        drawer.hidden = false;
        btn.setAttribute("aria-expanded", "true");
        btn.classList.add("is-open");
        if (window.DebateHub) {
          const left = getChar(poll.leftId);
          const right = getChar(poll.rightId);
          const slug = window.DebateHub.makeSideSlug;
          window.DebateHub.mountThread(drawer, {
            mountId: `poll-${poll.id}`,
            topicKey: `poll:${poll.id}`,
            topicType: "poll",
            topicTitle: poll.title,
            topicMeta: { pollId: poll.id, leftId: poll.leftId, rightId: poll.rightId },
            heading: `Debate: ${poll.title}`,
            sideOptions: [slug(left.name), slug(right.name), "#Draw"],
            placeholder: `Defend your vote: ${poll.leftLabel} vs ${poll.rightLabel}!`,
            compact: true
          });
        }
      }
    });
  }

  /* -------------------- Inspired / Copycats View -------------------- */
  function renderInspired() {
    const grid = document.getElementById("inspired-grid");
    const countEl = document.getElementById("inspired-count");
    const pillEl = document.getElementById("inspired-count-pill");
    const hubEl = document.getElementById("hub-inspired-count");
    const mentionsEl = document.getElementById("inspired-honorable");
    if (!grid) return;

    // Strictly keep only pairs where BOTH characters exist in the roster
    const validPairs = INSPIRED_PAIRS.filter((p) => getChar(p.original.id) && getChar(p.inspired.id));
    if (pillEl) pillEl.textContent = `${validPairs.length} verified pairings`;
    if (hubEl) hubEl.textContent = `${validPairs.length} pairings →`;

    const f = state.inspiredFilter || "All";
    const filtered = validPairs.filter((p) => {
      if (f === "All") return true;
      if (f === "DC → Marvel" || f === "Marvel → DC") return p.direction === f;
      return p.relationType === f;
    });

    if (countEl) {
      countEl.innerHTML = `Showing <strong>${filtered.length}</strong> of <strong>${validPairs.length}</strong> pairings` +
        (f !== "All" ? ` · Filter: <strong>${escapeHtml(f)}</strong>` : "");
    }

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;">
          <h3>No pairings matched</h3>
          <p>Try switching back to All Pairs.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="inspired-reset-btn">Show All Pairs</button>
        </div>`;
      const rb = document.getElementById("inspired-reset-btn");
      if (rb) {
        rb.addEventListener("click", () => {
          state.inspiredFilter = "All";
          document.querySelectorAll("#inspired-filter-group .filter-btn").forEach((b) =>
            b.classList.toggle("active", b.dataset.inspiredFilter === "All")
          );
          renderInspired();
        });
      }
      return;
    }

    grid.innerHTML = filtered
      .map((p) => {
        const origChar = getChar(p.original.id);
        const inspChar = getChar(p.inspired.id);
        const dirCls = p.direction === "DC → Marvel" ? "is-dc-to-marvel" : "is-marvel-to-dc";
        const yearGap = Math.max(0, (p.inspired.year || 0) - (p.original.year || 0));

        return `
        <article class="inspired-card" data-pair-id="${escapeHtml(p.id)}">
          <div class="inspired-card-top">
            <span class="inspired-dir-badge ${dirCls}">${escapeHtml(p.direction)}</span>
            <span class="inspired-rel-badge">${escapeHtml(p.relationType)}</span>
          </div>

          <div class="inspired-matchup">
            <button type="button" class="inspired-fighter ${universeClass(origChar.universe)}" data-action="open-detail" data-id="${escapeHtml(origChar.id)}" title="Open ${escapeHtml(origChar.name)}'s full profile">
              <span class="inspired-role-tag is-original">★ Came First</span>
              <span class="inspired-portrait-wrap">
                <img src="${escapeHtml(origChar.imageUrl)}" alt="${escapeHtml(origChar.name)} portrait" loading="lazy" data-char-id="${escapeHtml(origChar.id)}">
              </span>
              <h3 class="inspired-name">${escapeHtml(origChar.name)}</h3>
              <div class="inspired-meta-badges">
                <span class="badge ${universeBadgeClass(origChar.universe)}">${escapeHtml(origChar.universe)}</span>
                <span class="inspired-year-pill">${escapeHtml(p.original.year)}</span>
              </div>
              <span class="inspired-issue">${escapeHtml(p.original.firstAppearance)}</span>
            </button>

            <div class="inspired-center" aria-hidden="true">
              <span class="inspired-arrow-pill">→</span>
              <span class="inspired-gap-yrs">+${yearGap} yr${yearGap === 1 ? "" : "s"}</span>
            </div>

            <button type="button" class="inspired-fighter ${universeClass(inspChar.universe)}" data-action="open-detail" data-id="${escapeHtml(inspChar.id)}" title="Open ${escapeHtml(inspChar.name)}'s full profile">
              <span class="inspired-role-tag">Inspired / Parallel</span>
              <span class="inspired-portrait-wrap">
                <img src="${escapeHtml(inspChar.imageUrl)}" alt="${escapeHtml(inspChar.name)} portrait" loading="lazy" data-char-id="${escapeHtml(inspChar.id)}">
              </span>
              <h3 class="inspired-name">${escapeHtml(inspChar.name)}</h3>
              <div class="inspired-meta-badges">
                <span class="badge ${universeBadgeClass(inspChar.universe)}">${escapeHtml(inspChar.universe)}</span>
                <span class="inspired-year-pill">${escapeHtml(p.inspired.year)}</span>
              </div>
              <span class="inspired-issue">${escapeHtml(p.inspired.firstAppearance)}</span>
            </button>
          </div>

          <p class="inspired-summary">${escapeHtml(p.summary)}</p>

          <div class="inspired-card-foot">
            <div class="inspired-foot-links">
              <span>${escapeHtml(p.original.year)} → ${escapeHtml(p.inspired.year)}</span>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-action="inspired-compare" data-left="${escapeHtml(origChar.id)}" data-right="${escapeHtml(inspChar.id)}">
              Compare Them →
            </button>
          </div>
        </article>`;
      })
      .join("");

    if (mentionsEl && INSPIRED_MENTIONS.length) {
      mentionsEl.innerHTML = `
        <h3>Notable Non-Roster Parallels (Honorable Mentions)</h3>
        <ul>
          ${INSPIRED_MENTIONS.map((m) => `<li>${escapeHtml(m)}</li>`).join("")}
        </ul>`;
    }

    bindAllFallbackImages(grid);
  }

  function bindInspiredEvents() {
    const group = document.getElementById("inspired-filter-group");
    if (group) {
      group.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-inspired-filter]");
        if (!btn) return;
        state.inspiredFilter = btn.dataset.inspiredFilter;
        group.querySelectorAll("[data-inspired-filter]").forEach((b) =>
          b.classList.toggle("active", b === btn)
        );
        renderInspired();
      });
    }

    document.addEventListener("click", (e) => {
      const cmpBtn = e.target.closest("[data-action='inspired-compare']");
      if (!cmpBtn) return;
      const leftId = cmpBtn.dataset.left;
      const rightId = cmpBtn.dataset.right;
      if (leftId && rightId && window.BattleHubActions) {
        window.BattleHubActions.openArena(leftId, rightId, "base");
        showToast("Loaded both fighters into Comparison Arena!");
      }
    });
  }

  function init() {
    window.showBattleHubToast = showToast;
    window.BattleHubActions = {
      openCharacter: (id) => openDetailModal(id),
      openWeapon: (id) => openWeaponModal(id),
      openArena: (left, right, mode) => {
        if (left) state.arenaLeftId = left;
        if (right) state.arenaRightId = right;
        if (mode) state.arenaMode = mode;
        state.pinnedIds = [state.arenaLeftId, state.arenaRightId];
        syncArenaDropdowns();
        updateCompareCountBadges();
        renderRoster();
        renderArena();
        jumpToCompare(true);
        triggerVsClash();
      },
      goToRoute: (r) => applyRoute(r, true)
    };

    renderHeroStats();
    populateArenaDropdowns();
    updateCompareCountBadges();
    renderRoster();
    renderRankings();
    renderWeapons();
    renderPolls();
    renderInspired();
    renderArena();
    bindEvents();
    bindWeaponEvents();
    bindInspiredEvents();
    bindPollDebateEvents();
    bindLeaderboardEvents();

    window.onBattleHubPollsUpdate = () => {
      renderArena();
    };
    window.onBattleHubLeaderboardUpdate = () => {
      renderHeroStats();
      renderPolls();
    };
    window.onBattleHubAuthUpdate = () => {
      renderHeroStats();
      renderPolls();
      renderArena();
    };

    if (window.DebateHub && typeof window.DebateHub.refresh === "function") {
      window.DebateHub.refresh();
    }
    if (window.DebateHub && typeof window.DebateHub.refreshHeader === "function") {
      window.DebateHub.refreshHeader();
    }

    applyRoute(window.location.hash || "home", false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
