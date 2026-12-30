/* ==========================================================================
   MARVEL vs DC BATTLE HUB — DEBATES & COMMENTS ENGINE (LOCALSTORAGE ONLY)
   --------------------------------------------------------------------------
   100% Pure Client-Side JavaScript — NO Firebase, NO Firestore, NO Login.

   Storage:
   - Versioned key: `battlehub_debates_v1`
   - Default seed debates are written ONLY when `battlehub_debates_v1` does
     not exist yet in localStorage (or is corrupted/unparseable JSON).
     Deleting all comments stores `[]` and will NOT re-seed on refresh.
   - Every post, reply, upvote toggle, edit, and delete immediately writes
     to localStorage, then re-renders straight from saved data.
   - Every comment/debate stores:
       { id, topicKey, topicType, topicTitle, topicMeta, author, sideTag,
         text, timestamp, updatedAt, likes, likedByMe, isUser, replies: [...] }
   - Every nested reply stores:
       { id, author, sideTag, text, timestamp, updatedAt, likes, likedByMe, isUser }
   - All user-submitted text is strictly HTML-escaped to prevent XSS.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY_DEBATES = "battlehub_debates_v1";
  const STORAGE_KEY_NAME = "battlehub_display_name_v1";
  const MAX_COMMENT_LEN = 800;
  const MAX_NAME_LEN = 40;

  /* -------------------- Default Seed Debates (first load only) -------------------- */
  function createSeedDebates() {
    const now = Date.now();
    const min = 60 * 1000;
    const hr = 60 * min;

    return [
      {
        id: "seed-d1",
        topicKey: "compare:doctor-doom__superman",
        topicType: "compare",
        topicTitle: "Superman vs Doctor Doom (Peak Forms)",
        topicMeta: { leftId: "superman", rightId: "doctor-doom", mode: "peak" },
        author: "LatveriaForever",
        sideTag: "#TeamDoctorDoom",
        text: "God Emperor Doom absorbed the Beyonders' power and ripped Thanos' spine out in a single move. Even against Cosmic Armor Superman, Doom's prep and control over Battleworld make this an insane matchup.",
        timestamp: now - 14 * min,
        updatedAt: null,
        likes: 37,
        likedByMe: false,
        isUser: false,
        replies: [
          {
            id: "seed-d1-r1",
            author: "KryptonChronicle",
            sideTag: "#TeamSuperman",
            text: "Respect to Doom, but Cosmic Armor Superman isn't just a powerhouse—he's a literal narrative machine built to adapt instantly to any threat trying to erase the story itself. That puts him a tier above Battleworld.",
            timestamp: now - 6 * min,
            updatedAt: null,
            likes: 21,
            likedByMe: false,
            isUser: false
          },
          {
            id: "seed-d1-r2",
            author: "MultiverseJudge",
            sideTag: "#Draw",
            text: "It comes down to the rules of the arena: Molecule Man empowered Doom could rewrite physics, while Thought Robot rewrites plot outcomes. Pure stalemate until one writer picks a winner!",
            timestamp: now - 2 * min,
            updatedAt: null,
            likes: 12,
            likedByMe: false,
            isUser: false
          }
        ]
      },
      {
        id: "seed-d2",
        topicKey: "poll:poll-sentry-vs-superman",
        topicType: "poll",
        topicTitle: "Sentry vs Superman",
        topicMeta: { leftId: "sentry", rightId: "superman", pollId: "poll-sentry-vs-superman" },
        author: "MultiverseJudge",
        sideTag: "#TeamSuperman",
        text: "Void-Merged Sentry vs Superman comes down to mental stability vs yellow-sun endurance. Under a yellow or blue sun Clark holds the line—Robert's molecular control makes round 1 terrifying, though.",
        timestamp: now - 5 * hr,
        updatedAt: null,
        likes: 42,
        likedByMe: false,
        isUser: false,
        replies: [
          {
            id: "seed-d2-r1",
            author: "GoldenSentryFan",
            sideTag: "#TeamSentry",
            text: "If it's stable Merged Sentry with zero self-doubt, he ripped Ares apart and stalemated World Breaker Hulk while holding back. You can't knock him out permanently either.",
            timestamp: now - 4 * hr,
            updatedAt: null,
            likes: 19,
            likedByMe: false,
            isUser: false
          }
        ]
      },
      {
        id: "seed-d3",
        topicKey: "char:darkseid",
        topicType: "character",
        topicTitle: "Darkseid",
        topicMeta: { charId: "darkseid" },
        author: "OmegaVector",
        sideTag: "#TeamDC",
        text: "True Form Darkseid literally dragged the Multiverse down just by falling backward in Final Crisis. Most movie fans only know his avatars!",
        timestamp: now - 18 * hr,
        updatedAt: null,
        likes: 31,
        likedByMe: false,
        isUser: false,
        replies: []
      },
      {
        id: "seed-d4",
        topicKey: "weapon:all-black-necrosword",
        topicType: "weapon",
        topicTitle: "All-Black the Necrosword",
        topicMeta: { weaponId: "all-black-necrosword" },
        author: "KingInBlackLore",
        sideTag: "#MostOP",
        text: "Beheading a Celestial at the dawn of creation and turning its skull into Knowhere is still one of the coldest weapon origin feats in Marvel history.",
        timestamp: now - 26 * hr,
        updatedAt: null,
        likes: 24,
        likedByMe: false,
        isUser: false,
        replies: []
      },
      {
        id: "seed-d5",
        topicKey: "poll:poll-deadpool-vs-deathstroke",
        topicType: "poll",
        topicTitle: "Deadpool vs Deathstroke",
        topicMeta: { leftId: "deadpool", rightId: "deathstroke", pollId: "poll-deadpool-vs-deathstroke" },
        author: "GothamDetective",
        sideTag: "#TeamDeathstroke",
        text: "Deadpool wins the comedy roast, Deathstroke takes Round 1 with strategy and Ikon armor—though Wade's healing factor turns an all-out fight to KO into chaos.",
        timestamp: now - 34 * hr,
        updatedAt: null,
        likes: 29,
        likedByMe: false,
        isUser: false,
        replies: []
      },
      {
        id: "seed-d6",
        topicKey: "char:batman",
        topicType: "character",
        topicTitle: "Batman",
        topicMeta: { charId: "batman" },
        author: "WayneTechAnalyst",
        sideTag: "#TeamBatman",
        text: "People joke about prep time, but the Final Batsuit rewriting minds on a cellular level proves Bruce really belongs in Justice League cosmic-tier conversations.",
        timestamp: now - 48 * hr,
        updatedAt: null,
        likes: 18,
        likedByMe: false,
        isUser: false,
        replies: []
      }
    ];
  }

  /* -------------------- Safe localStorage Helpers -------------------- */
  function normalizeReply(r) {
    if (!r || typeof r !== "object") return null;
    const text = String(r.text || "").trim();
    if (!text) return null;
    return {
      id: String(r.id || `rep-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`),
      author: String(r.author || r.authorName || "Anonymous Fan").trim().slice(0, MAX_NAME_LEN) || "Anonymous Fan",
      sideTag: String(r.sideTag || "").trim().slice(0, 28),
      text: text.slice(0, MAX_COMMENT_LEN),
      timestamp: Number(r.timestamp || r.createdAt) || Date.now(),
      updatedAt: r.updatedAt ? Number(r.updatedAt) : null,
      likes: Math.max(0, Number(r.likes) || 0),
      likedByMe: Boolean(r.likedByMe),
      isUser: Boolean(r.isUser)
    };
  }

  function normalizeComment(c) {
    if (!c || typeof c !== "object") return null;
    const text = String(c.text || "").trim();
    if (!text) return null;
    const rawReplies = Array.isArray(c.replies) ? c.replies : [];
    return {
      id: String(c.id || `post-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`),
      topicKey: String(c.topicKey || "general:multiverse"),
      topicType: String(c.topicType || "general"),
      topicTitle: String(c.topicTitle || "General Marvel vs DC Debate"),
      topicMeta: c.topicMeta && typeof c.topicMeta === "object" ? c.topicMeta : {},
      author: String(c.author || c.authorName || "Anonymous Fan").trim().slice(0, MAX_NAME_LEN) || "Anonymous Fan",
      sideTag: String(c.sideTag || "").trim().slice(0, 28),
      text: text.slice(0, MAX_COMMENT_LEN),
      timestamp: Number(c.timestamp || c.createdAt) || Date.now(),
      updatedAt: c.updatedAt ? Number(c.updatedAt) : null,
      likes: Math.max(0, Number(c.likes) || 0),
      likedByMe: Boolean(c.likedByMe),
      isUser: Boolean(c.isUser),
      replies: rawReplies.map(normalizeReply).filter(Boolean)
    };
  }

  function loadDebatesFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_DEBATES);
      if (raw === null) {
        // First time visitor: seed defaults once and persist immediately
        const seeded = createSeedDebates();
        saveDebatesToStorage(seeded);
        return seeded;
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        throw new Error("Stored debates payload is not an array");
      }
      return parsed.map(normalizeComment).filter(Boolean);
    } catch (err) {
      console.warn("Recovered from corrupted localStorage debates data:", err);
      const seeded = createSeedDebates();
      saveDebatesToStorage(seeded);
      return seeded;
    }
  }

  function saveDebatesToStorage(list) {
    try {
      localStorage.setItem(STORAGE_KEY_DEBATES, JSON.stringify(list));
      return true;
    } catch (err) {
      console.warn("Failed to write debates to localStorage:", err);
      return false;
    }
  }

  function loadSavedName() {
    try {
      return (localStorage.getItem(STORAGE_KEY_NAME) || "").trim().slice(0, MAX_NAME_LEN);
    } catch {
      return "";
    }
  }

  function saveName(name) {
    try {
      const clean = String(name || "").trim().slice(0, MAX_NAME_LEN);
      if (clean && clean !== "Anonymous Fan") {
        localStorage.setItem(STORAGE_KEY_NAME, clean);
      } else {
        localStorage.removeItem(STORAGE_KEY_NAME);
      }
    } catch {
      // Ignore storage errors
    }
  }

  function makeId(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  }

  /* -------------------- Module State -------------------- */
  const state = {
    debates: loadDebatesFromStorage(),
    displayName: loadSavedName(),
    arenaTopicFilter: "all",
    arenaSort: "newest",
    arenaSearch: "",
    activeReplyFor: {}, // { [mountId]: commentId }
    activeEditTarget: null, // { commentId, replyId: null | string }
    confirmDeleteTarget: null, // { commentId, replyId: null | string }
    selectedSideByMount: {}, // { [mountId]: sideTag }
    arenaNewTopicKey: "general:multiverse",
    arenaNewTopicType: "general",
    arenaNewTopicTitle: "General Marvel vs DC Debate",
    formErrors: {}, // { [errorKey]: message }
    mountedThreads: new Map()
  };

  function commitAndRender() {
    saveDebatesToStorage(state.debates);
    renderAll();
  }

  /* -------------------- Safe Formatting Helpers -------------------- */
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function makeSideSlug(label) {
    const raw = String(label || "")
      .replace(/\([^)]*\)/g, "")
      .replace(/^(the|a|an)\s+/i, "")
      .trim();
    const words = raw.split(/\s+/).map((w) => w.replace(/[^a-zA-Z0-9]/g, "")).filter(Boolean);
    if (!words.length) return "#Neutral";
    let slug = "";
    for (const w of words) {
      if ((slug + w).length <= 16) slug += w;
      else break;
    }
    if (!slug) slug = words[0].slice(0, 16);
    if (/^all-black/i.test(raw)) slug = "AllBlack";
    return `#Team${slug}`;
  }

  function formatRelativeTime(ts) {
    if (!ts) return "just now";
    const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diffSec < 45) return "just now";
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin} min${diffMin === 1 ? "" : "s"} ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    const diffDay = Math.floor(diffHr / 24);
    if (diffDay < 30) return `${diffDay}d ago`;
    return new Date(ts).toLocaleDateString();
  }

  function getInitials(name) {
    const parts = String(name || "A").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "AF";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function toast(msg) {
    if (typeof window.showBattleHubToast === "function") {
      window.showBattleHubToast(msg);
      return;
    }
    const wrap = document.getElementById("toast-container");
    if (!wrap) return;
    wrap.innerHTML = "";
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.2s ease";
      setTimeout(() => el.remove(), 220);
    }, 2400);
  }

  function getSidePillClass(sideTag) {
    const t = String(sideTag || "").toLowerCase();
    if (!t) return "";
    if (t.includes("marvel") || t.includes("doom") || t.includes("sentry") || t.includes("thor") || t.includes("iron") || t.includes("spider") || t.includes("deadpool") || t.includes("galactus") || t.includes("hulk") || t.includes("scarlet") || t.includes("knull") || t.includes("wolverine") || t.includes("magneto") || t.includes("thanos") || t.includes("mjolnir") || t.includes("stormbreaker") || t.includes("allblack")) {
      return "side-marvel";
    }
    if (t.includes("dc") || t.includes("superman") || t.includes("batman") || t.includes("darkseid") || t.includes("wonder") || t.includes("flash") || t.includes("deathstroke") || t.includes("joker") || t.includes("lex") || t.includes("greenlantern") || t.includes("aquaman") || t.includes("fate") || t.includes("mobius") || t.includes("antilife")) {
      return "side-dc";
    }
    return "side-gold";
  }

  function renderAvatar(author, sideTag) {
    const sideLower = String(sideTag || "").toLowerCase();
    const cls = sideLower.includes("marvel") || sideLower.includes("doom") || sideLower.includes("sentry") || sideLower.includes("thor") || sideLower.includes("iron") || sideLower.includes("spider") || sideLower.includes("deadpool") || sideLower.includes("allblack")
      ? "is-marvel"
      : sideLower.includes("dc") || sideLower.includes("superman") || sideLower.includes("batman") || sideLower.includes("darkseid") || sideLower.includes("deathstroke")
      ? "is-dc"
      : "";
    return `<span class="db-avatar-fallback ${cls}" aria-hidden="true">${escapeHtml(getInitials(author))}</span>`;
  }

  /* -------------------- CRUD Operations (all persist to localStorage) -------------------- */
  function addDebateComment({ topicKey, topicType, topicTitle, topicMeta, sideTag, author, text }) {
    const cleanText = String(text || "").trim().slice(0, MAX_COMMENT_LEN);
    if (!cleanText) return { ok: false, error: "Please write a comment or debate take before posting." };

    const rawAuthor = String(author || "").trim().slice(0, MAX_NAME_LEN);
    const cleanAuthor = rawAuthor || "Anonymous Fan";
    state.displayName = rawAuthor;
    saveName(rawAuthor);

    const newItem = {
      id: makeId("post"),
      topicKey: String(topicKey || "general:multiverse"),
      topicType: String(topicType || "general"),
      topicTitle: String(topicTitle || "General Marvel vs DC Debate"),
      topicMeta: topicMeta && typeof topicMeta === "object" ? topicMeta : {},
      author: cleanAuthor,
      sideTag: String(sideTag || "").trim().slice(0, 28),
      text: cleanText,
      timestamp: Date.now(),
      updatedAt: null,
      likes: 0,
      likedByMe: false,
      isUser: true,
      replies: []
    };

    state.debates.unshift(newItem);
    commitAndRender();
    toast("Posted! Saved in your browser.");
    return { ok: true, item: newItem };
  }

  function addReply(commentId, { sideTag, author, text }) {
    const parent = state.debates.find((c) => c.id === commentId);
    if (!parent) return { ok: false, error: "Original comment not found." };

    const cleanText = String(text || "").trim().slice(0, MAX_COMMENT_LEN);
    if (!cleanText) return { ok: false, error: "Please write a reply before posting." };

    const rawAuthor = String(author || "").trim().slice(0, MAX_NAME_LEN);
    const cleanAuthor = rawAuthor || "Anonymous Fan";
    state.displayName = rawAuthor;
    saveName(rawAuthor);

    if (!Array.isArray(parent.replies)) parent.replies = [];
    parent.replies.push({
      id: makeId("rep"),
      author: cleanAuthor,
      sideTag: String(sideTag || "").trim().slice(0, 28),
      text: cleanText,
      timestamp: Date.now(),
      updatedAt: null,
      likes: 0,
      likedByMe: false,
      isUser: true
    });

    commitAndRender();
    toast("Reply posted! Saved in your browser.");
    return { ok: true };
  }

  function toggleLike(commentId, replyId) {
    const parent = state.debates.find((c) => c.id === commentId);
    if (!parent) return;
    const target = replyId
      ? (parent.replies || []).find((r) => r.id === replyId)
      : parent;
    if (!target) return;

    if (target.likedByMe) {
      target.likedByMe = false;
      target.likes = Math.max(0, (Number(target.likes) || 0) - 1);
    } else {
      target.likedByMe = true;
      target.likes = (Number(target.likes) || 0) + 1;
    }
    commitAndRender();
  }

  function editEntry(commentId, replyId, newText) {
    const parent = state.debates.find((c) => c.id === commentId);
    if (!parent) return { ok: false, error: "Comment not found." };
    const target = replyId
      ? (parent.replies || []).find((r) => r.id === replyId)
      : parent;
    if (!target || !target.isUser) return { ok: false, error: "You can only edit your own posts." };

    const cleanText = String(newText || "").trim().slice(0, MAX_COMMENT_LEN);
    if (!cleanText) return { ok: false, error: "Message cannot be empty." };

    target.text = cleanText;
    target.updatedAt = Date.now();
    state.activeEditTarget = null;
    commitAndRender();
    toast("Post updated.");
    return { ok: true };
  }

  function deleteEntry(commentId, replyId) {
    if (replyId) {
      const parent = state.debates.find((c) => c.id === commentId);
      if (parent && Array.isArray(parent.replies)) {
        parent.replies = parent.replies.filter((r) => r.id !== replyId);
      }
    } else {
      state.debates = state.debates.filter((c) => c.id !== commentId);
    }
    state.confirmDeleteTarget = null;
    commitAndRender();
    toast(replyId ? "Reply deleted." : "Post deleted.");
  }

  /* -------------------- Query & Sorting -------------------- */
  function getTotals() {
    const roots = state.debates.length;
    const replies = state.debates.reduce((acc, c) => acc + (Array.isArray(c.replies) ? c.replies.length : 0), 0);
    return { roots, replies, total: roots + replies };
  }

  function getThreadStats(topicKey) {
    const roots = state.debates.filter((c) => c.topicKey === topicKey);
    const replies = roots.reduce((acc, c) => acc + (Array.isArray(c.replies) ? c.replies.length : 0), 0);
    return { roots: roots.length, replies, total: roots.length + replies };
  }

  function sortDebates(list, sortKey) {
    return [...list].sort((a, b) => {
      if (sortKey === "upvotes") {
        return (b.likes - a.likes) || (b.timestamp - a.timestamp);
      }
      if (sortKey === "debated") {
        const ra = Array.isArray(a.replies) ? a.replies.length : 0;
        const rb = Array.isArray(b.replies) ? b.replies.length : 0;
        return (rb - ra) || (b.likes - a.likes) || (b.timestamp - a.timestamp);
      }
      return b.timestamp - a.timestamp;
    });
  }

  /* -------------------- Renderers -------------------- */
  function isTargetMatch(target, commentId, replyId) {
    return Boolean(
      target &&
      target.commentId === commentId &&
      (target.replyId || null) === (replyId || null)
    );
  }

  function renderReplyCard(r, parentId, mountId) {
    const isEditing = isTargetMatch(state.activeEditTarget, parentId, r.id);
    const isConfirmDelete = isTargetMatch(state.confirmDeleteTarget, parentId, r.id);
    const editErrKey = `edit:${parentId}:${r.id}`;
    const editErr = state.formErrors[editErrKey] || "";

    const bodyHtml = isEditing
      ? `
        <form class="db-edit-form" data-debate-form="edit" data-comment-id="${escapeHtml(parentId)}" data-reply-id="${escapeHtml(r.id)}" novalidate>
          <textarea class="db-textarea" rows="2" maxlength="${MAX_COMMENT_LEN}">${escapeHtml(r.text)}</textarea>
          ${editErr ? `<p class="db-form-error" role="alert">${escapeHtml(editErr)}</p>` : ""}
          <div class="db-inline-form-actions">
            <button type="submit" class="btn btn-primary btn-sm">Save Edit</button>
            <button type="button" class="btn btn-secondary btn-sm" data-debate-action="cancel-edit">Cancel</button>
          </div>
        </form>`
      : `<p class="db-body">${escapeHtml(r.text)}</p>`;

    return `
      <article class="db-comment is-reply" data-comment-id="${escapeHtml(parentId)}" data-reply-id="${escapeHtml(r.id)}">
        <div class="db-comment-head">
          <div class="db-author-row">
            ${renderAvatar(r.author, r.sideTag)}
            <div class="db-author-meta">
              <div class="db-author-name-line">
                <span class="db-author-name">${escapeHtml(r.author)}</span>
                ${r.isUser ? `<span class="db-you-tag">You</span>` : ""}
              </div>
              <span class="db-time">${escapeHtml(formatRelativeTime(r.timestamp))}${r.updatedAt ? " · edited" : ""}</span>
            </div>
          </div>
          <div class="db-card-tags">
            ${r.sideTag ? `<span class="db-side-pill ${getSidePillClass(r.sideTag)}">${escapeHtml(r.sideTag)}</span>` : ""}
          </div>
        </div>

        ${bodyHtml}

        <div class="db-actions-bar">
          <button type="button"
            class="db-action-btn db-upvote-btn ${r.likedByMe ? "is-upvoted" : ""}"
            data-debate-action="upvote"
            data-comment-id="${escapeHtml(parentId)}"
            data-reply-id="${escapeHtml(r.id)}"
            aria-pressed="${Boolean(r.likedByMe)}">
            <span aria-hidden="true">${r.likedByMe ? "▲" : "△"}</span>
            <span>${Number(r.likes) || 0}</span>
          </button>

          ${
            r.isUser && !isEditing && !isConfirmDelete
              ? `<button type="button" class="db-action-btn" data-debate-action="start-edit" data-comment-id="${escapeHtml(parentId)}" data-reply-id="${escapeHtml(r.id)}">Edit</button>
                 <button type="button" class="db-action-btn is-danger" data-debate-action="ask-delete" data-comment-id="${escapeHtml(parentId)}" data-reply-id="${escapeHtml(r.id)}">Delete</button>`
              : ""
          }

          ${
            isConfirmDelete
              ? `<span class="db-confirm-delete">
                   Delete?
                   <button type="button" class="db-action-btn is-danger" data-debate-action="confirm-delete" data-comment-id="${escapeHtml(parentId)}" data-reply-id="${escapeHtml(r.id)}">Yes</button>
                   <button type="button" class="db-action-btn" data-debate-action="cancel-delete">No</button>
                 </span>`
              : ""
          }
        </div>
      </article>`;
  }

  function renderCommentCard(cm, opts) {
    const { mountId, showTopicBadge = false, sideOptions = [] } = opts;
    const replies = Array.isArray(cm.replies) ? cm.replies : [];
    const isEditing = isTargetMatch(state.activeEditTarget, cm.id, null);
    const isConfirmDelete = isTargetMatch(state.confirmDeleteTarget, cm.id, null);
    const isReplyingHere = state.activeReplyFor[mountId] === cm.id;
    const editErr = state.formErrors[`edit:${cm.id}:`] || "";
    const replyErr = state.formErrors[`reply:${mountId}:${cm.id}`] || "";

    const topicTypeLabel = {
      compare: "Arena",
      poll: "Poll",
      character: "Fighter",
      weapon: "Weapon",
      general: "General"
    }[cm.topicType] || "Debate";

    const topicBadgeHtml =
      showTopicBadge && cm.topicTitle
        ? `<button type="button" class="db-topic-link" data-debate-action="jump-topic" data-topic-type="${escapeHtml(cm.topicType)}" data-char-id="${escapeHtml((cm.topicMeta && cm.topicMeta.charId) || "")}" data-weapon-id="${escapeHtml((cm.topicMeta && cm.topicMeta.weaponId) || "")}" data-left-id="${escapeHtml((cm.topicMeta && cm.topicMeta.leftId) || "")}" data-right-id="${escapeHtml((cm.topicMeta && cm.topicMeta.rightId) || "")}" data-mode="${escapeHtml((cm.topicMeta && cm.topicMeta.mode) || "base")}" title="Jump to ${escapeHtml(cm.topicTitle)}">
            <span class="db-topic-kind">${escapeHtml(topicTypeLabel)}</span>
            ${escapeHtml(cm.topicTitle)} →
           </button>`
        : "";

    const bodyHtml = isEditing
      ? `
        <form class="db-edit-form" data-debate-form="edit" data-comment-id="${escapeHtml(cm.id)}" novalidate>
          <textarea class="db-textarea" rows="3" maxlength="${MAX_COMMENT_LEN}">${escapeHtml(cm.text)}</textarea>
          ${editErr ? `<p class="db-form-error" role="alert">${escapeHtml(editErr)}</p>` : ""}
          <div class="db-inline-form-actions">
            <button type="submit" class="btn btn-primary btn-sm">Save Edit</button>
            <button type="button" class="btn btn-secondary btn-sm" data-debate-action="cancel-edit">Cancel</button>
          </div>
        </form>`
      : `<p class="db-body">${escapeHtml(cm.text)}</p>`;

    const replyBoxHtml = isReplyingHere
      ? `
        <form class="db-reply-form" data-debate-form="reply" data-mount-id="${escapeHtml(mountId)}" data-comment-id="${escapeHtml(cm.id)}" novalidate>
          <div class="db-reply-head">
            <span>Replying to <strong>${escapeHtml(cm.author)}</strong></span>
            ${
              sideOptions.length
                ? `<select class="db-mini-select" name="sideTag" aria-label="Optional side tag">
                     <option value="">No side tag</option>
                     ${sideOptions.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("")}
                   </select>`
                : ""
            }
          </div>
          <input type="text" class="db-name-input" name="author" maxlength="${MAX_NAME_LEN}" value="${escapeHtml(state.displayName)}" placeholder="Name (optional — defaults to Anonymous Fan)">
          <textarea class="db-textarea" rows="2" maxlength="${MAX_COMMENT_LEN}" placeholder="Write your counter-argument or reply..."></textarea>
          ${replyErr ? `<p class="db-form-error" role="alert">${escapeHtml(replyErr)}</p>` : ""}
          <div class="db-inline-form-actions">
            <button type="submit" class="btn btn-primary btn-sm">Post Reply</button>
            <button type="button" class="btn btn-secondary btn-sm" data-debate-action="cancel-reply" data-mount-id="${escapeHtml(mountId)}">Cancel</button>
          </div>
        </form>`
      : "";

    const repliesHtml = replies.length
      ? `<div class="db-replies-list">
           ${replies.map((r) => renderReplyCard(r, cm.id, mountId)).join("")}
         </div>`
      : "";

    return `
      <article class="db-comment" data-comment-id="${escapeHtml(cm.id)}">
        <div class="db-comment-head">
          <div class="db-author-row">
            ${renderAvatar(cm.author, cm.sideTag)}
            <div class="db-author-meta">
              <div class="db-author-name-line">
                <span class="db-author-name">${escapeHtml(cm.author)}</span>
                ${cm.isUser ? `<span class="db-you-tag">You</span>` : ""}
              </div>
              <span class="db-time">${escapeHtml(formatRelativeTime(cm.timestamp))}${cm.updatedAt ? " · edited" : ""}</span>
            </div>
          </div>
          <div class="db-card-tags">
            ${cm.sideTag ? `<span class="db-side-pill ${getSidePillClass(cm.sideTag)}">${escapeHtml(cm.sideTag)}</span>` : ""}
            ${topicBadgeHtml}
          </div>
        </div>

        ${bodyHtml}

        <div class="db-actions-bar">
          <button type="button"
            class="db-action-btn db-upvote-btn ${cm.likedByMe ? "is-upvoted" : ""}"
            data-debate-action="upvote"
            data-comment-id="${escapeHtml(cm.id)}"
            aria-pressed="${Boolean(cm.likedByMe)}">
            <span aria-hidden="true">${cm.likedByMe ? "▲" : "△"}</span>
            <span>${Number(cm.likes) || 0}</span>
          </button>

          <button type="button"
            class="db-action-btn"
            data-debate-action="open-reply"
            data-mount-id="${escapeHtml(mountId)}"
            data-comment-id="${escapeHtml(cm.id)}">
            💬 Reply${replies.length ? ` (${replies.length})` : ""}
          </button>

          ${
            cm.isUser && !isEditing && !isConfirmDelete
              ? `<button type="button" class="db-action-btn" data-debate-action="start-edit" data-comment-id="${escapeHtml(cm.id)}">Edit</button>
                 <button type="button" class="db-action-btn is-danger" data-debate-action="ask-delete" data-comment-id="${escapeHtml(cm.id)}">Delete</button>`
              : ""
          }

          ${
            isConfirmDelete
              ? `<span class="db-confirm-delete">
                   Delete?
                   <button type="button" class="db-action-btn is-danger" data-debate-action="confirm-delete" data-comment-id="${escapeHtml(cm.id)}">Yes</button>
                   <button type="button" class="db-action-btn" data-debate-action="cancel-delete">No</button>
                 </span>`
              : ""
          }

          ${!cm.isUser ? `<span class="db-showcase-lbl">Featured Take</span>` : ""}
        </div>

        ${replyBoxHtml}
        ${repliesHtml}
      </article>`;
  }

  function renderMountedThread(mountId) {
    const entry = state.mountedThreads.get(mountId);
    if (!entry || !entry.el || !document.body.contains(entry.el)) {
      if (entry && !document.body.contains(entry.el)) state.mountedThreads.delete(mountId);
      return;
    }

    const { el, opts } = entry;
    const {
      topicKey,
      topicTitle,
      sideOptions = ["#TeamMarvel", "#TeamDC", "#Neutral"],
      heading = "Community Debate",
      placeholder = "Share your take on feats, scaling, or who wins and why...",
      compact = false
    } = opts;

    const matching = state.debates.filter((c) => c.topicKey === topicKey);
    const totalCount = matching.reduce((acc, c) => acc + 1 + (Array.isArray(c.replies) ? c.replies.length : 0), 0);
    const sorted = sortDebates(matching, entry.sort || "newest");
    const selectedSide = state.selectedSideByMount[mountId] || "";
    const errMsg = state.formErrors[`post:${mountId}`] || "";

    el.innerHTML = `
      <div class="db-thread-shell ${compact ? "is-compact" : ""}" data-mount-id="${escapeHtml(mountId)}">
        <div class="db-thread-head">
          <div>
            <span class="db-thread-kicker">Community Debate Thread</span>
            <h4 class="db-thread-title">${escapeHtml(heading)}</h4>
          </div>
          <div class="db-thread-head-right">
            <span class="db-count-badge">${totalCount} ${totalCount === 1 ? "take" : "takes"}</span>
            <select class="db-mini-select" data-debate-sort-mount="${escapeHtml(mountId)}" aria-label="Sort debate comments">
              <option value="newest" ${(entry.sort || "newest") === "newest" ? "selected" : ""}>Newest</option>
              <option value="upvotes" ${entry.sort === "upvotes" ? "selected" : ""}>Most Upvoted</option>
              <option value="debated" ${entry.sort === "debated" ? "selected" : ""}>Most Debated</option>
            </select>
          </div>
        </div>

        <form class="db-composer" data-debate-form="post" data-mount-id="${escapeHtml(mountId)}" novalidate>
          <input
            type="text"
            class="db-name-input"
            name="author"
            maxlength="${MAX_NAME_LEN}"
            value="${escapeHtml(state.displayName)}"
            placeholder="Name (optional — defaults to Anonymous Fan)"
            aria-label="Your name"
          >
          ${
            sideOptions.length
              ? `<div class="db-side-picker" role="group" aria-label="Pick a side tag (optional)">
                   <span class="db-side-picker-lbl">Pick a side:</span>
                   ${sideOptions
                     .map(
                       (tag) => `
                       <button type="button"
                         class="db-side-chip ${selectedSide === tag ? "is-selected" : ""} ${getSidePillClass(tag)}"
                         data-debate-action="pick-side"
                         data-mount-id="${escapeHtml(mountId)}"
                         data-side="${escapeHtml(tag)}"
                         aria-pressed="${selectedSide === tag}">
                         ${escapeHtml(tag)}
                       </button>`
                     )
                     .join("")}
                 </div>`
              : ""
          }
          <textarea
            class="db-textarea"
            rows="${compact ? 2 : 3}"
            maxlength="${MAX_COMMENT_LEN}"
            placeholder="${escapeHtml(placeholder)}"
            aria-label="Your comment or debate take"
          ></textarea>
          ${errMsg ? `<p class="db-form-error" role="alert">${escapeHtml(errMsg)}</p>` : ""}
          <div class="db-composer-foot">
            <span class="db-composer-meta">Saved locally in your browser · no login needed</span>
            <button type="submit" class="btn btn-primary btn-sm">Post</button>
          </div>
        </form>

        <div class="db-comments-list">
          ${
            sorted.length
              ? sorted.map((cm) => renderCommentCard(cm, { mountId, showTopicBadge: false, sideOptions })).join("")
              : `<div class="db-empty">No takes on ${escapeHtml(topicTitle || "this topic")} yet. Be the first to post!</div>`
          }
        </div>
      </div>`;
  }

  function renderDebateArena() {
    const root = document.getElementById("debate-arena-root");
    const countPill = document.getElementById("debates-count-pill");
    const hubCount = document.getElementById("hub-comments-count");
    const totals = getTotals();

    if (countPill) {
      countPill.textContent = `${totals.roots} ${totals.roots === 1 ? "debate" : "debates"} · ${totals.replies} ${totals.replies === 1 ? "reply" : "replies"}`;
    }
    if (hubCount) {
      hubCount.textContent = `${totals.total} ${totals.total === 1 ? "take" : "takes"} →`;
    }
    if (!root) return;

    const q = state.arenaSearch.trim().toLowerCase();
    const filtered = state.debates.filter((cm) => {
      if (state.arenaTopicFilter !== "all" && cm.topicType !== state.arenaTopicFilter) return false;
      if (!q) return true;
      const replyMatch = (cm.replies || []).some(
        (r) =>
          r.text.toLowerCase().includes(q) ||
          r.author.toLowerCase().includes(q) ||
          r.sideTag.toLowerCase().includes(q)
      );
      return (
        cm.text.toLowerCase().includes(q) ||
        cm.author.toLowerCase().includes(q) ||
        cm.topicTitle.toLowerCase().includes(q) ||
        cm.sideTag.toLowerCase().includes(q) ||
        replyMatch
      );
    });

    const sorted = sortDebates(filtered, state.arenaSort);
    const mountId = "arena-global";
    const selectedSide = state.selectedSideByMount[mountId] || "";
    const globalSideOptions = ["#TeamMarvel", "#TeamDC", "#TeamSuperman", "#TeamDoctorDoom", "#Draw", "#Neutral"];
    const errMsg = state.formErrors[`post:${mountId}`] || "";

    root.innerHTML = `
      <div class="db-arena-grid">
        <aside class="db-arena-sidebar">
          <div class="db-composer-card">
            <h2 class="db-card-heading">Start a Debate</h2>
            <p class="db-card-sub">No login needed—drop your name (optional) and share your take. Posts save right in your browser.</p>

            <form class="db-composer" data-debate-form="post" data-mount-id="${mountId}" novalidate>
              <div class="form-field">
                <label class="form-label" for="arena-author-name">Name <span style="font-weight:400; color:var(--text-muted);">(optional)</span></label>
                <input
                  type="text"
                  id="arena-author-name"
                  class="db-name-input"
                  name="author"
                  maxlength="${MAX_NAME_LEN}"
                  value="${escapeHtml(state.displayName)}"
                  placeholder="Anonymous Fan"
                >
              </div>

              <div class="form-field">
                <label class="form-label" for="arena-topic-select">Debate Topic</label>
                <select id="arena-topic-select" class="select-control" style="width:100%;">
                  <option value="general:multiverse|general|General Marvel vs DC Debate" ${state.arenaNewTopicKey === "general:multiverse" ? "selected" : ""}>General Marvel vs DC</option>
                  <option value="compare:doctor-doom__superman|compare|Superman vs Doctor Doom (Peak Forms)" ${state.arenaNewTopicKey === "compare:doctor-doom__superman" ? "selected" : ""}>Superman vs Doctor Doom</option>
                  <option value="poll:poll-sentry-vs-superman|poll|Sentry vs Superman" ${state.arenaNewTopicKey === "poll:poll-sentry-vs-superman" ? "selected" : ""}>Sentry vs Superman</option>
                  <option value="poll:poll-galactus-vs-darkseid|poll|Galactus vs Darkseid" ${state.arenaNewTopicKey === "poll:poll-galactus-vs-darkseid" ? "selected" : ""}>Galactus vs Darkseid</option>
                  <option value="poll:poll-deadpool-vs-deathstroke|poll|Deadpool vs Deathstroke" ${state.arenaNewTopicKey === "poll:poll-deadpool-vs-deathstroke" ? "selected" : ""}>Deadpool vs Deathstroke</option>
                  <option value="char:thor|character|Thor" ${state.arenaNewTopicKey === "char:thor" ? "selected" : ""}>Character: Thor</option>
                  <option value="char:batman|character|Batman" ${state.arenaNewTopicKey === "char:batman" ? "selected" : ""}>Character: Batman</option>
                  <option value="weapon:infinity-gauntlet|weapon|The Infinity Gauntlet" ${state.arenaNewTopicKey === "weapon:infinity-gauntlet" ? "selected" : ""}>Weapon: Infinity Gauntlet</option>
                </select>
              </div>

              <div class="db-side-picker" role="group" aria-label="Optional side tag">
                <span class="db-side-picker-lbl">Pick a side (optional):</span>
                ${globalSideOptions
                  .map(
                    (tag) => `
                    <button type="button"
                      class="db-side-chip ${selectedSide === tag ? "is-selected" : ""} ${getSidePillClass(tag)}"
                      data-debate-action="pick-side"
                      data-mount-id="${mountId}"
                      data-side="${escapeHtml(tag)}"
                      aria-pressed="${selectedSide === tag}">
                      ${escapeHtml(tag)}
                    </button>`
                  )
                  .join("")}
              </div>

              <textarea
                id="arena-comment-text"
                class="db-textarea"
                rows="4"
                maxlength="${MAX_COMMENT_LEN}"
                placeholder="Who wins and why? Mention peak forms, comic issues, or matchups..."
              ></textarea>

              ${errMsg ? `<p class="db-form-error" role="alert">${escapeHtml(errMsg)}</p>` : ""}

              <button type="submit" class="btn btn-primary" style="width:100%;">Post Debate</button>
            </form>
          </div>
        </aside>

        <div class="db-arena-feed">
          <div class="db-arena-toolbar">
            <div class="filter-group" role="group" aria-label="Filter debates by topic">
              ${[
                ["all", "All Debates"],
                ["compare", "Arena"],
                ["poll", "Polls"],
                ["character", "Characters"],
                ["weapon", "Weapons"],
                ["general", "General"]
              ]
                .map(
                  ([key, lbl]) => `
                  <button type="button" class="filter-btn ${state.arenaTopicFilter === key ? "active" : ""}" data-debate-action="filter-topic" data-topic-filter="${key}">${lbl}</button>`
                )
                .join("")}
            </div>

            <div class="db-feed-controls">
              <input type="search" id="db-arena-search-input" class="search-input db-search" value="${escapeHtml(state.arenaSearch)}" placeholder="Search debates, fighters, #Team...">
              <div class="segmented" role="group" aria-label="Sort debates">
                <button type="button" class="seg-btn ${state.arenaSort === "newest" ? "active" : ""}" data-debate-action="sort-arena" data-sort="newest">Newest</button>
                <button type="button" class="seg-btn ${state.arenaSort === "upvotes" ? "active" : ""}" data-debate-action="sort-arena" data-sort="upvotes">Most Upvoted</button>
                <button type="button" class="seg-btn ${state.arenaSort === "debated" ? "active" : ""}" data-debate-action="sort-arena" data-sort="debated">Most Debated</button>
              </div>
            </div>
          </div>

          <div class="db-comments-list">
            ${
              sorted.length
                ? sorted
                    .map((cm) =>
                      renderCommentCard(cm, {
                        mountId,
                        showTopicBadge: true,
                        sideOptions: globalSideOptions
                      })
                    )
                    .join("")
                : `<div class="empty-state" style="padding:40px 20px;">
                     <h3>No Matching Debates</h3>
                     <p>Try clearing your filter or search query—or post the first take!</p>
                   </div>`
            }
          </div>
        </div>
      </div>`;

    const searchInput = document.getElementById("db-arena-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.arenaSearch = searchInput.value;
        const pos = searchInput.selectionStart;
        renderDebateArena();
        const next = document.getElementById("db-arena-search-input");
        if (next) {
          next.focus();
          try { next.setSelectionRange(pos, pos); } catch {}
        }
      });
    }

    const topicSel = document.getElementById("arena-topic-select");
    if (topicSel) {
      topicSel.addEventListener("change", () => {
        const [key, type, title] = topicSel.value.split("|");
        state.arenaNewTopicKey = key;
        state.arenaNewTopicType = type;
        state.arenaNewTopicTitle = title;
      });
    }
  }

  function renderAll() {
    renderDebateArena();
    state.mountedThreads.forEach((_, mountId) => renderMountedThread(mountId));
    document.querySelectorAll("[data-poll-debate-count]").forEach((el) => {
      const key = el.dataset.pollDebateCount;
      const stats = getThreadStats(key);
      el.textContent = `💬 ${stats.total} ${stats.total === 1 ? "take" : "takes"}`;
    });
  }

  /* -------------------- Global Delegated Events -------------------- */
  function bindEvents() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-debate-action]");
      if (!btn) return;
      const action = btn.dataset.debateAction;

      if (action === "pick-side") {
        const mId = btn.dataset.mountId;
        const tag = btn.dataset.side;
        state.selectedSideByMount[mId] = state.selectedSideByMount[mId] === tag ? "" : tag;
        const form = btn.closest("[data-debate-form]");
        if (form) {
          form.querySelectorAll("[data-debate-action='pick-side']").forEach((chip) => {
            const active = chip.dataset.side === state.selectedSideByMount[mId];
            chip.classList.toggle("is-selected", active);
            chip.setAttribute("aria-pressed", String(active));
          });
        }
      } else if (action === "upvote") {
        toggleLike(btn.dataset.commentId, btn.dataset.replyId || null);
      } else if (action === "open-reply") {
        const mId = btn.dataset.mountId;
        state.activeReplyFor[mId] = btn.dataset.commentId;
        delete state.formErrors[`reply:${mId}:${btn.dataset.commentId}`];
        if (mId === "arena-global") renderDebateArena();
        else renderMountedThread(mId);
      } else if (action === "cancel-reply") {
        const mId = btn.dataset.mountId;
        delete state.activeReplyFor[mId];
        renderAll();
      } else if (action === "start-edit") {
        const replyId = btn.dataset.replyId || null;
        state.activeEditTarget = { commentId: btn.dataset.commentId, replyId };
        state.confirmDeleteTarget = null;
        delete state.formErrors[`edit:${btn.dataset.commentId}:${replyId || ""}`];
        renderAll();
      } else if (action === "cancel-edit") {
        state.activeEditTarget = null;
        renderAll();
      } else if (action === "ask-delete") {
        state.confirmDeleteTarget = { commentId: btn.dataset.commentId, replyId: btn.dataset.replyId || null };
        renderAll();
      } else if (action === "cancel-delete") {
        state.confirmDeleteTarget = null;
        renderAll();
      } else if (action === "confirm-delete") {
        deleteEntry(btn.dataset.commentId, btn.dataset.replyId || null);
      } else if (action === "filter-topic") {
        state.arenaTopicFilter = btn.dataset.topicFilter;
        renderDebateArena();
      } else if (action === "sort-arena") {
        state.arenaSort = btn.dataset.sort;
        renderDebateArena();
      } else if (action === "jump-topic") {
        const type = btn.dataset.topicType;
        if (type === "character" && btn.dataset.charId && window.BattleHubActions) {
          window.BattleHubActions.openCharacter(btn.dataset.charId);
        } else if (type === "weapon" && btn.dataset.weaponId && window.BattleHubActions) {
          window.BattleHubActions.openWeapon(btn.dataset.weaponId);
        } else if (type === "compare" && btn.dataset.leftId && btn.dataset.rightId && window.BattleHubActions) {
          window.BattleHubActions.openArena(btn.dataset.leftId, btn.dataset.rightId, btn.dataset.mode || "base");
        } else if (type === "poll" && window.BattleHubActions) {
          window.BattleHubActions.goToRoute("polls");
        }
      }
    });

    document.addEventListener("change", (e) => {
      const sortSel = e.target.closest("[data-debate-sort-mount]");
      if (sortSel) {
        const mId = sortSel.dataset.debateSortMount;
        const entry = state.mountedThreads.get(mId);
        if (entry) {
          entry.sort = sortSel.value;
          renderMountedThread(mId);
        }
      }
    });

    document.addEventListener("submit", (e) => {
      const form = e.target.closest("[data-debate-form]");
      if (!form) return;
      e.preventDefault();

      const mode = form.dataset.debateForm;
      const textarea = form.querySelector("textarea");
      const nameInput = form.querySelector('input[name="author"]');
      const text = textarea ? textarea.value : "";
      const author = nameInput ? nameInput.value : state.displayName;

      if (mode === "post") {
        const mId = form.dataset.mountId;
        let topicKey = state.arenaNewTopicKey;
        let topicType = state.arenaNewTopicType;
        let topicTitle = state.arenaNewTopicTitle;
        let topicMeta = {};

        if (mId !== "arena-global") {
          const entry = state.mountedThreads.get(mId);
          if (!entry) return;
          topicKey = entry.opts.topicKey;
          topicType = entry.opts.topicType;
          topicTitle = entry.opts.topicTitle;
          topicMeta = entry.opts.topicMeta || {};
        }

        const res = addDebateComment({
          topicKey,
          topicType,
          topicTitle,
          topicMeta,
          sideTag: state.selectedSideByMount[mId] || "",
          author,
          text
        });

        if (!res.ok) {
          state.formErrors[`post:${mId}`] = res.error;
          if (mId === "arena-global") renderDebateArena();
          else renderMountedThread(mId);
          return;
        }
        delete state.formErrors[`post:${mId}`];
        state.selectedSideByMount[mId] = "";
        renderAll();
      } else if (mode === "reply") {
        const mId = form.dataset.mountId;
        const commentId = form.dataset.commentId;
        const sideSel = form.querySelector('select[name="sideTag"]');
        const res = addReply(commentId, {
          sideTag: sideSel ? sideSel.value : "",
          author,
          text
        });
        if (!res.ok) {
          state.formErrors[`reply:${mId}:${commentId}`] = res.error;
          if (mId === "arena-global") renderDebateArena();
          else renderMountedThread(mId);
          return;
        }
        delete state.formErrors[`reply:${mId}:${commentId}`];
        delete state.activeReplyFor[mId];
        renderAll();
      } else if (mode === "edit") {
        const commentId = form.dataset.commentId;
        const replyId = form.dataset.replyId || null;
        const res = editEntry(commentId, replyId, text);
        if (!res.ok) {
          state.formErrors[`edit:${commentId}:${replyId || ""}`] = res.error;
          renderAll();
          return;
        }
        delete state.formErrors[`edit:${commentId}:${replyId || ""}`];
        renderAll();
      }
    });

    // Sync across multiple open tabs of the same browser
    window.addEventListener("storage", (e) => {
      if (e.key === STORAGE_KEY_DEBATES) {
        state.debates = loadDebatesFromStorage();
        renderAll();
      }
    });
  }

  /* -------------------- Public API for app.js -------------------- */
  window.DebateHub = {
    mountThread(el, opts) {
      if (!el || !opts || !opts.topicKey) return;
      const mountId = opts.mountId || `mount-${opts.topicKey.replace(/[^a-zA-Z0-9_-]/g, "_")}`;
      state.mountedThreads.set(mountId, {
        el,
        opts: { ...opts, mountId },
        sort: (state.mountedThreads.get(mountId) || {}).sort || "newest"
      });
      renderMountedThread(mountId);
    },
    getThreadStats,
    getTotals,
    makeSideSlug,
    refresh: renderAll,
    STORAGE_KEY: STORAGE_KEY_DEBATES
  };

  function init() {
    bindEvents();
    renderAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
