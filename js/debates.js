/* ==========================================================================
   MARVEL vs DC BATTLE HUB — SEPARATED COMMENTS & DEBATE ARENA
   Firebase v10.14.1 Compat SDK — Google Sign-In + Cloud Firestore Real-Time
   --------------------------------------------------------------------------
   - Comments (`section: "comment"`) live strictly per Character/Weapon profile
     modal using `targetType` + `targetId` (Instagram / YouTube style).
   - Debates (`section: "debate"`) live in the dedicated Debate Arena (#debates)
     forum with categories, search, Side A vs Side B cards, full threads, and
     stance badges ("Team A" / "Team B" / "Neutral").
   - Anyone can READ; Google Sign-In is required to post, reply, or like.
   - Zero Disqus, zero AI chatbot, zero localStorage comment storage.
   ========================================================================== */

const firebaseConfig = {
  apiKey: "AIzaSyAEDamd5ATvYyr9ZcCMh8qjGBnLs4JYkvA",
  authDomain: "marvel-vs-dc-hub.firebaseapp.com",
  projectId: "marvel-vs-dc-hub",
  storageBucket: "marvel-vs-dc-hub.firebasestorage.app",
  messagingSenderId: "584540308455",
  appId: "1:584540308455:web:88648185f0e1b38a853342"
};

const COLLECTION_NAME = "comments";
const POLLS_COLLECTION = "polls";
const LEADERBOARD_COLLECTION = "leaderboard";
const MAX_TEXT_LEN = 2000;
const MAX_TITLE_LEN = 120;
const MAX_SIDE_LEN = 48;

(function () {
  "use strict";

  const DEBATE_CATEGORIES = [
    "Battle Matchup",
    "Power Scaling",
    "Movies & Series",
    "Comics Lore"
  ];

  /* -------------------- Suggested Matchup Prompts (Quick Launchers) -------------------- */
  const FEATURED_PROMPTS = [
    {
      id: "prompt-cas-doom",
      category: "Power Scaling",
      accent: "cosmic",
      title: "Cosmic Armor Superman vs God Emperor Doom — Who wins?",
      sideA: "Cosmic Armor Superman",
      sideB: "God Emperor Doom",
      summary: "Thought Robot's narrative adaptation versus Doom commanding the power of the Beyonders across Battleworld.",
      leftId: "superman",
      rightId: "doctor-doom",
      compareMode: "peak"
    },
    {
      id: "prompt-rkt-darkseid",
      category: "Battle Matchup",
      accent: "dc",
      title: "Rune King Thor vs True Form Darkseid",
      sideA: "Rune King Thor",
      sideB: "True Form Darkseid",
      summary: "All-Father omniscience beyond Those Who Sit Above in Shadow vs the Platonic shadow dragging down the multiverse.",
      leftId: "thor",
      rightId: "darkseid",
      compareMode: "peak"
    },
    {
      id: "prompt-presence-toaa",
      category: "Comics Lore",
      accent: "gold",
      title: "The Presence vs The One Above All",
      sideA: "The Presence (DC)",
      sideB: "The One Above All (Marvel)",
      summary: "Two supreme creators standing outside canon, reality, and story itself—is this a true eternal stalemate?",
      leftId: "the-presence",
      rightId: "the-one-above-all",
      compareMode: "peak"
    },
    {
      id: "prompt-sentry-superman",
      category: "Power Scaling",
      accent: "marvel",
      title: "Sentry (Void-Merged) vs Superman",
      sideA: "Void-Merged Sentry",
      sideB: "Superman",
      summary: "Unbound molecular manipulation and immortality vs yellow-sun endurance, speed, and unbreakable will.",
      leftId: "sentry",
      rightId: "superman",
      compareMode: "peak"
    },
    {
      id: "prompt-deadpool-deathstroke",
      category: "Battle Matchup",
      accent: "dc",
      title: "Deadpool vs Deathstroke — Strategy or Chaos?",
      sideA: "Deadpool",
      sideB: "Deathstroke",
      summary: "Slade's Ikon suit and tactical mastery against Wade's relentless healing factor and unpredictable combat style.",
      leftId: "deadpool",
      rightId: "deathstroke",
      compareMode: "base"
    },
    {
      id: "prompt-doomsday-secretwars",
      category: "Movies & Series",
      accent: "marvel",
      title: "Which Event Peaks Higher: Doomsday or Secret Wars?",
      sideA: "Avengers: Doomsday",
      sideB: "Avengers: Secret Wars",
      summary: "Doctor Doom's grand return and Battleworld setup versus the multiversal finale arriving in December 2027.",
      leftId: null,
      rightId: null
    }
  ];

  /* -------------------- Module State -------------------- */
  let fbApp = null;
  let fbAuth = null;
  let fbDb = null;
  let unsubscribeAuth = null;
  let unsubscribeAllComments = null;
  let unsubscribePolls = null;
  let unsubscribeLeaderboard = null;
  let firebaseInitialized = false;

  const state = {
    configured: false,
    authReady: false,
    currentUser: null,
    submitting: false,
    navMenuOpen: false,

    // Single real-time cache of all docs from `comments` collection
    allDocs: [],
    commentsLoaded: false,

    // Dedicated Debate Forum (`section === "debate"`)
    loadingDebates: false,
    debateError: "",
    debatesRaw: [], // Filtered client-side from allDocs
    debateCategory: "All", // All | Battle Matchup | Power Scaling | Movies & Series | Comics Lore
    debateSearch: "",
    debateSort: "newest", // newest | likes | replies
    activeDebateId: null, // null = list view, docId = full thread view
    replyStance: "sideA", // sideA | sideB | neutral
    debateReplyDraft: "",
    newDebateModalOpen: false,
    newDebateDraft: {
      title: "",
      sideA: "",
      sideB: "",
      category: "Battle Matchup",
      text: ""
    },

    // Active Per-Profile Comments (`section === "comment"`, scoped to targetId)
    profileTarget: null, // { mountEl, targetType: "character"|"weapon", targetId, title }
    loadingComments: false,
    commentError: "",
    profileComments: [], // Filtered client-side from allDocs
    commentSort: "newest", // newest | likes
    commentDraft: "",
    commentComposerFocused: false,
    openCommentReplyFor: null,
    commentReplyDrafts: {},

    // Live Battle Polls (`polls` collection — 1 user = 1 vote per poll, optionA/B + votesA/B + voters)
    pollsLoaded: false,
    pollsError: "",
    pollsData: {}, // { [docId]: { optionA, optionB, votesA, votesB, hasCounts, voters: { [uid]: "A" | "B" } } }
    pollsVoters: {}, // Kept in sync for backwards compatibility
    pollSeedAttemptedUid: null,

    // Real-Time Global Character Voting Leaderboard (`leaderboard` collection)
    leaderboardLoaded: false,
    leaderboardError: "",
    leaderboardData: {} // { [charId]: { characterId, name, universe, votes, voters: { [uid]: true } } }
  };

  /* -------------------- Helpers -------------------- */
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizePhotoUrl(url) {
    const t = String(url || "").trim();
    return /^https?:\/\//i.test(t) ? t : "";
  }

  function getInitials(name) {
    const parts = String(name || "Fan").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "F";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function formatHandle(name) {
    const clean = String(name || "fan").trim().replace(/\s+/g, "");
    return clean.startsWith("@") ? clean : `@${clean || "fan"}`;
  }

  function makeSideSlug(name) {
    const clean = String(name || "Fighter")
      .replace(/\([^)]*\)/g, "")
      .replace(/[^A-Za-z0-9]+/g, "");
    return `#Team${clean || "Fighter"}`;
  }

  function isFirebaseConfigured() {
    if (!firebaseConfig || typeof firebaseConfig !== "object") return false;
    const required = ["apiKey", "authDomain", "projectId", "appId"];
    return required.every((k) => {
      const v = String(firebaseConfig[k] || "").trim();
      return v.length > 0 && !v.startsWith("YOUR_");
    });
  }

  function isFirebaseSdkLoaded() {
    return (
      typeof window.firebase === "object" &&
      window.firebase !== null &&
      typeof window.firebase.initializeApp === "function" &&
      typeof window.firebase.auth === "function" &&
      typeof window.firebase.firestore === "function"
    );
  }

  function toast(msg, type) {
    if (typeof window.showBattleHubToast === "function") {
      window.showBattleHubToast(msg, type || "info");
    } else if (type === "error") {
      console.error("[DebateHub]", msg);
    } else {
      console.log("[DebateHub]", msg);
    }
  }

  function getTimestampMs(createdAt) {
    if (!createdAt) return Date.now();
    if (typeof createdAt.toMillis === "function") return createdAt.toMillis();
    if (typeof createdAt.seconds === "number") return createdAt.seconds * 1000;
    const n = Number(createdAt);
    return Number.isFinite(n) ? n : Date.now();
  }

  function formatRelativeTime(createdAt) {
    if (!createdAt) return "Just now";
    const diffSec = Math.max(0, Math.floor((Date.now() - getTimestampMs(createdAt)) / 1000));
    if (diffSec < 45) return "Just now";
    if (diffSec < 3600) {
      const m = Math.floor(diffSec / 60);
      return `${m}m ago`;
    }
    const h = Math.floor(diffSec / 3600);
    if (h < 24) return `${h}h ago`;
    const d = Math.floor(h / 24);
    if (d === 1) return "1d ago";
    if (d < 30) return `${d}d ago`;
    return new Date(getTimestampMs(createdAt)).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  function friendlyFirebaseError(err) {
    const code = err && err.code ? String(err.code) : "";
    if (code === "auth/popup-closed-by-user") return "Sign-in popup closed before completing.";
    if (code === "auth/popup-blocked") return "Popup blocked by your browser. Switching to redirect sign-in...";
    if (code === "auth/unauthorized-domain") {
      const host = (typeof window !== "undefined" && window.location && window.location.hostname)
        ? window.location.hostname
        : "this domain";
      return `Domain "${host}" isn't authorized in Firebase Auth. Add it under Authentication → Settings → Authorized domains.`;
    }
    if (code === "auth/invalid-api-key") return "Invalid Firebase API key. Check firebaseConfig in js/debates.js.";
    if (code === "permission-denied") {
      return "Firestore permission denied. Verify you are signed in (for posting/voting) and published the updated Firestore Security Rules.";
    }
    if (code === "failed-precondition") {
      return "Firestore query precondition failed (missing index or database not initialized). Refresh after enabling Cloud Firestore.";
    }
    if (code === "unavailable") return "Cloud Firestore is temporarily unreachable. Check your internet connection.";
    return (err && err.message) ? err.message : "Something went wrong talking to Firebase.";
  }

  function googleIconSvg() {
    return `<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.25-.95 2.31-2.02 3.02l3.27 2.54c1.91-1.76 3.01-4.35 3.01-7.43 0-.72-.06-1.41-.19-2.08H12z"/>
      <path fill="#4285F4" d="M12 22c2.7 0 4.96-.9 6.62-2.43l-3.27-2.54c-.9.6-2.05.96-3.35.96-2.58 0-4.76-1.74-5.54-4.08H3.08v2.57A9.99 9.99 0 0 0 12 22z"/>
      <path fill="#FBBC05" d="M6.46 13.91A5.99 5.99 0 0 1 6.14 12c0-.66.11-1.3.32-1.91V7.52H3.08A9.99 9.99 0 0 0 2 12c0 1.61.39 3.14 1.08 4.48l3.38-2.57z"/>
      <path fill="#34A853" d="M12 6.01c1.47 0 2.79.5 3.83 1.49l2.87-2.87C16.95 2.99 14.7 2 12 2a9.99 9.99 0 0 0-8.92 5.52l3.38 2.57C7.24 7.75 9.42 6.01 12 6.01z"/>
    </svg>`;
  }

  function renderAvatarHtml(photoUrl, name, sizeClass) {
    const safePhoto = sanitizePhotoUrl(photoUrl);
    const initials = escapeHtml(getInitials(name));
    if (safePhoto) {
      return `
        <span class="fb-avatar ${sizeClass || ""}">
          <img src="${escapeHtml(safePhoto)}" alt="${escapeHtml(name)}" referrerpolicy="no-referrer" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
          <span class="fb-avatar-fallback" style="display:none;">${initials}</span>
        </span>`;
    }
    return `
      <span class="fb-avatar ${sizeClass || ""}">
        <span class="fb-avatar-fallback">${initials}</span>
      </span>`;
  }

  function heartIconSvg(filled) {
    return filled
      ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`
      : `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
  }

  function trashIconSvg() {
    return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg>`;
  }

  function preserveFocus(container, fn) {
    const active = document.activeElement;
    const isInside = container && active && container.contains(active);
    const id = isInside && active.id ? active.id : null;
    const replyAttr = isInside && active.dataset ? active.dataset.cmtReplyInput : null;
    const selStart = isInside && typeof active.selectionStart === "number" ? active.selectionStart : null;
    const selEnd = isInside && typeof active.selectionEnd === "number" ? active.selectionEnd : null;

    fn();

    if (id) {
      const el = document.getElementById(id);
      if (el && !el.disabled) {
        el.focus();
        if (selStart !== null && selEnd !== null && typeof el.setSelectionRange === "function") {
          el.setSelectionRange(selStart, selEnd);
        }
      }
    } else if (replyAttr && container) {
      const el = container.querySelector(`[data-cmt-reply-input="${CSS.escape(replyAttr)}"]`);
      if (el && !el.disabled) {
        el.focus();
        if (selStart !== null && selEnd !== null && typeof el.setSelectionRange === "function") {
          el.setSelectionRange(selStart, selEnd);
        }
      }
    }
  }

  /* -------------------- Global Top-Navbar Auth Slot -------------------- */
  function getShortFirstName(user) {
    if (!user) return "Fan";
    const full = String(user.displayName || user.email || "Fan").trim();
    const first = full.split(/[\s@]+/)[0] || "Fan";
    return first.length > 14 ? first.slice(0, 13) + "…" : first;
  }

  function renderGlobalAuthHeader() {
    const slot = document.getElementById("global-auth-slot");
    if (!slot) return;

    if (state.currentUser) {
      const fullName = String(state.currentUser.displayName || "Signed-in Fan");
      const firstName = getShortFirstName(state.currentUser);
      const email = String(state.currentUser.email || "");
      slot.innerHTML = `
        <div class="nav-auth-profile" id="nav-auth-profile">
          <button type="button" class="nav-auth-user-btn ${state.navMenuOpen ? "is-open" : ""}" id="nav-auth-menu-btn" aria-expanded="${state.navMenuOpen ? "true" : "false"}" aria-haspopup="menu" aria-label="Account menu for ${escapeHtml(fullName)}">
            ${renderAvatarHtml(state.currentUser.photoURL, fullName, "nav-auth-avatar")}
            <span class="nav-auth-first-name">${escapeHtml(firstName)}</span>
            <svg class="nav-auth-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="nav-auth-dropdown ${state.navMenuOpen ? "is-open" : ""}" id="nav-auth-dropdown" role="menu">
            <div class="nav-auth-dropdown-head">
              ${renderAvatarHtml(state.currentUser.photoURL, fullName, "fb-avatar--sm")}
              <div class="nav-auth-dropdown-meta">
                <strong>${escapeHtml(fullName)}</strong>
                ${email ? `<span>${escapeHtml(email)}</span>` : `<span>Signed in with Google</span>`}
              </div>
            </div>
            <div class="nav-auth-dropdown-divider"></div>
            <button type="button" class="nav-auth-signout-btn" data-fb-signout-trigger="1" role="menuitem">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
              <span>Sign Out</span>
            </button>
          </div>
        </div>`;
      return;
    }

    const authLoading = state.configured && (!state.authReady || !firebaseInitialized);
    slot.innerHTML = `
      <button type="button" class="nav-google-btn" id="nav-signin-btn" data-fb-signin-trigger="1" ${authLoading ? "disabled" : ""} aria-label="${authLoading ? "Loading Authentication" : "Sign in with Google"}">
        ${googleIconSvg()}
        <span class="nav-google-label-full">${authLoading ? "Loading Auth..." : "Sign in with Google"}</span>
        <span class="nav-google-label-short">${authLoading ? "Loading…" : "Sign in"}</span>
      </button>`;
  }

  /* -------------------- Client-Side Sync from Single `comments` Stream -------------------- */
  function syncDerivedDocs() {
    // 1. Dedicated Debates (`section === "debate"` or legacy debate docs without profile target)
    state.debatesRaw = state.allDocs.filter((d) => {
      if (d.section === "debate") return true;
      if (d.section === "comment") return false;
      // Legacy fallback: docs with a debate title/debateId and no character/weapon target
      return Boolean((d.title || d.debateId) && !d.targetId && !d.topicKey);
    });

    // 2. Active Profile Comments (strictly scoped to current character or weapon)
    if (state.profileTarget && state.profileTarget.targetId) {
      const targetIdLower = String(state.profileTarget.targetId).toLowerCase();
      const targetType = String(state.profileTarget.targetType || "").toLowerCase();
      const legacyCharKey = `char:${targetIdLower}`;
      const legacyWeaponKey = `weapon:${targetIdLower}`;
      const legacyPrefixKey = `${targetType}:${targetIdLower}`;

      state.profileComments = state.allDocs.filter((d) => {
        if (d.section === "debate") return false;
        const docTargetId = d.targetId ? String(d.targetId).toLowerCase() : "";
        if (docTargetId) {
          if (docTargetId !== targetIdLower) return false;
          // If both specify targetType, match it so character vs weapon IDs never collide
          if (d.targetType && targetType && String(d.targetType).toLowerCase() !== targetType) {
            return false;
          }
          return true;
        }
        // Legacy fallback for older docs written with topicKey
        if (d.topicKey) {
          const tk = String(d.topicKey).toLowerCase();
          return tk === legacyPrefixKey || (targetType === "character" && tk === legacyCharKey) || (targetType === "weapon" && tk === legacyWeaponKey);
        }
        return false;
      });
    } else {
      state.profileComments = [];
    }
  }

  function notifyPollsUpdated() {
    if (typeof window.onBattleHubPollsUpdate === "function") {
      try {
        window.onBattleHubPollsUpdate();
      } catch (err) {
        console.error("[DebateHub] onBattleHubPollsUpdate error:", err);
      }
    }
  }

  function notifyAuthUpdated(user) {
    if (typeof window.onBattleHubAuthUpdate === "function") {
      try {
        window.onBattleHubAuthUpdate(user || null);
      } catch (err) {
        console.error("[DebateHub] onBattleHubAuthUpdate error:", err);
      }
    }
  }

  /* -------------------- Firebase Initialization (Compat SDK v10.14.1) -------------------- */
  function initFirebase() {
    state.configured = isFirebaseConfigured();
    if (!state.configured) {
      state.authReady = true;
      state.loadingDebates = false;
      state.loadingComments = false;
      state.pollsLoaded = true;
      renderGlobalAuthHeader();
      renderDebateArena();
      renderProfileComments();
      notifyPollsUpdated();
      return;
    }

    if (firebaseInitialized) return;

    if (!isFirebaseSdkLoaded()) {
      state.authReady = false;
      state.loadingDebates = false;
      state.loadingComments = false;
      state.pollsLoaded = false;
      const sdkErr = "Firebase compat scripts failed to load. Check your network connection or ad-blocker and refresh the page.";
      state.debateError = sdkErr;
      state.commentError = sdkErr;
      state.pollsError = sdkErr;
      console.error("[DebateHub]", sdkErr);
      renderGlobalAuthHeader();
      renderDebateArena();
      renderProfileComments();
      notifyPollsUpdated();
      return;
    }

    state.debateError = "";
    state.commentError = "";
    state.pollsError = "";
    state.loadingDebates = true;
    state.loadingComments = Boolean(state.profileTarget);
    renderGlobalAuthHeader();
    renderDebateArena();
    renderProfileComments();

    try {
      const firebase = window.firebase;
      fbApp = (firebase.apps && firebase.apps.length)
        ? firebase.app()
        : firebase.initializeApp(firebaseConfig);
      fbAuth = firebase.auth();
      fbDb = firebase.firestore();
      firebaseInitialized = true;

      fbAuth.getRedirectResult()
        .then((result) => {
          if (result && result.user) {
            toast("Signed in with Google! Comments, debates & live polls unlocked.", "success");
          }
        })
        .catch((err) => {
          if (err && err.code !== "auth/popup-closed-by-user") {
            console.error("[DebateHub] redirect result error:", err);
            toast(friendlyFirebaseError(err), "error");
          }
        });

      // 1. Persistent Auth listener -> syncs Global Header, Comments, Debates & Live Polls
      if (!unsubscribeAuth) {
        unsubscribeAuth = fbAuth.onAuthStateChanged((user) => {
          state.currentUser = user || null;
          if (!state.currentUser) {
            state.pollSeedAttemptedUid = null;
          }
          state.authReady = true;
          state.navMenuOpen = false;
          if (state.currentUser && typeof window.closePollSignInModal === "function") {
            window.closePollSignInModal();
          }
          renderGlobalAuthHeader();
          renderDebateArena();
          renderProfileComments();
          notifyAuthUpdated(state.currentUser);
          maybeSeedFeaturedPolls();
        });
      }

      // 2. Single persistent listener on `comments` collection (NO compound where, NO orderBy)
      //    Eliminates missing composite-index errors and keeps profile comments + debates instant.
      if (!unsubscribeAllComments) {
        unsubscribeAllComments = fbDb
          .collection(COLLECTION_NAME)
          .onSnapshot(
            (snapshot) => {
              state.commentsLoaded = true;
              state.loadingDebates = false;
              state.loadingComments = false;
              state.debateError = "";
              state.commentError = "";
              state.allDocs = snapshot.docs.map((docSnap) => normalizeDoc(docSnap));
              syncDerivedDocs();
              renderDebateArena();
              renderProfileComments();
            },
            (err) => {
              const msg = friendlyFirebaseError(err);
              console.error("[DebateHub] Firestore comments listener error:", err);
              state.commentsLoaded = false;
              state.loadingDebates = false;
              state.loadingComments = false;
              state.debateError = msg;
              state.commentError = msg;
              toast(msg, "error");
              renderDebateArena();
              renderProfileComments();
            }
          );
      }

      // 3. Single persistent listener on `polls` collection (Live Battle Polls real-time sync)
      //    Schema per doc: { optionA, optionB, votesA, votesB, voters: { [uid]: "A" | "B" } }
      if (!unsubscribePolls) {
        unsubscribePolls = fbDb
          .collection(POLLS_COLLECTION)
          .onSnapshot(
            (snapshot) => {
              const dataMap = {};
              const votersMap = {};
              snapshot.docs.forEach((docSnap) => {
                const norm = normalizePollDoc(docSnap);
                dataMap[docSnap.id] = norm;
                votersMap[docSnap.id] = norm.voters;
              });
              state.pollsData = dataMap;
              state.pollsVoters = votersMap;
              state.pollsLoaded = true;
              state.pollsError = "";
              notifyPollsUpdated();
              maybeSeedFeaturedPolls();
            },
            (err) => {
              const msg = friendlyFirebaseError(err);
              console.error("[DebateHub] Firestore polls listener error:", err);
              state.pollsLoaded = false;
              state.pollsError = msg;
              notifyPollsUpdated();
            }
          );
      }
      // 4. Single persistent listener on `leaderboard` collection (Real-Time Global Character Voting)
      if (!unsubscribeLeaderboard) {
        unsubscribeLeaderboard = fbDb
          .collection(LEADERBOARD_COLLECTION)
          .onSnapshot(
            (snapshot) => {
              const map = {};
              snapshot.docs.forEach((docSnap) => {
                const d = docSnap.data() || {};
                const rawVoters = (d.voters && typeof d.voters === "object") ? d.voters : {};
                const votesNum = (typeof d.votes === "number" && Number.isFinite(d.votes))
                  ? Math.max(0, Math.floor(d.votes))
                  : Object.keys(rawVoters).length;
                map[docSnap.id] = {
                  characterId: String(d.characterId || docSnap.id),
                  name: String(d.name || ""),
                  universe: String(d.universe || ""),
                  votes: votesNum,
                  voters: rawVoters
                };
              });
              state.leaderboardData = map;
              state.leaderboardLoaded = true;
              state.leaderboardError = "";
              if (typeof window.onBattleHubLeaderboardUpdate === "function") {
                try {
                  window.onBattleHubLeaderboardUpdate();
                } catch (err) {
                  console.error("[DebateHub] onBattleHubLeaderboardUpdate error:", err);
                }
              }
            },
            (err) => {
              const msg = friendlyFirebaseError(err);
              console.error("[DebateHub] Firestore leaderboard listener error:", err);
              state.leaderboardLoaded = false;
              state.leaderboardError = msg;
              if (typeof window.onBattleHubLeaderboardUpdate === "function") {
                try {
                  window.onBattleHubLeaderboardUpdate();
                } catch {}
              }
            }
          );
      }
    } catch (err) {
      const msg = `Could not initialize Firebase: ${friendlyFirebaseError(err)}`;
      console.error("[DebateHub]", msg, err);
      state.authReady = false;
      state.loadingDebates = false;
      state.loadingComments = false;
      state.debateError = msg;
      state.commentError = msg;
      state.pollsError = msg;
      state.leaderboardError = msg;
      renderGlobalAuthHeader();
      renderDebateArena();
      renderProfileComments();
      notifyPollsUpdated();
      if (typeof window.onBattleHubLeaderboardUpdate === "function") {
        try { window.onBattleHubLeaderboardUpdate(); } catch {}
      }
    }
  }

  function normalizeDoc(docSnap) {
    const d = docSnap.data() || {};
    let section = "";
    if (d.section === "comment" || d.section === "comments") section = "comment";
    else if (d.section === "debate" || d.section === "debates") section = "debate";
    else if (d.targetId || (d.topicKey && /^(char|weapon):/i.test(String(d.topicKey)))) section = "comment";
    else section = "debate";

    return {
      id: docSnap.id,
      text: String(d.text || ""),
      section,
      targetType: d.targetType || null,
      targetId: d.targetId || null,
      topicKey: d.topicKey || null,
      debateId: d.debateId || null,
      parentId: d.parentId || null,
      title: String(d.title || ""),
      sideA: String(d.sideA || "Side A"),
      sideB: String(d.sideB || "Side B"),
      category: String(d.category || "Battle Matchup"),
      stance: d.stance === "sideA" || d.stance === "sideB" ? d.stance : "neutral",
      authorName: String(d.authorName || "Marvel/DC Fan"),
      authorPhoto: sanitizePhotoUrl(d.authorPhoto),
      authorUid: String(d.authorUid || ""),
      likes: Array.isArray(d.likes) ? d.likes : [],
      createdAt: d.createdAt || null
    };
  }

  /* -------------------- Scoped Per-Profile Comment View Sync -------------------- */
  function unsubscribeCurrentProfileComments() {
    // Single persistent listener stays active; just clear the active target filter.
    state.loadingComments = false;
  }

  function subscribeProfileComments() {
    state.openCommentReplyFor = null;
    state.commentDraft = "";
    state.commentComposerFocused = false;
    state.commentReplyDrafts = {};

    if (!state.configured || !isFirebaseSdkLoaded()) {
      state.loadingComments = false;
      state.profileComments = [];
      renderProfileComments();
      return;
    }

    if (!state.commentsLoaded && !state.commentError) {
      state.loadingComments = true;
    } else {
      state.loadingComments = false;
    }

    syncDerivedDocs();
    renderProfileComments();
  }

  /* -------------------- Live Battle Polls (Cloud Firestore `runTransaction` + Auto-Seed) -------------------- */
  function normalizeVoteChoice(val) {
    if (val === "A" || val === "left") return "A";
    if (val === "B" || val === "right") return "B";
    return null;
  }

  function normalizePollDoc(docSnap) {
    const d = docSnap.data() || {};
    const rawVoters = (d.voters && typeof d.voters === "object") ? d.voters : {};
    const voters = {};
    Object.keys(rawVoters).forEach((uid) => {
      const c = normalizeVoteChoice(rawVoters[uid]);
      if (c) voters[uid] = c;
    });
    const hasA = typeof d.votesA === "number" && Number.isFinite(d.votesA);
    const hasB = typeof d.votesB === "number" && Number.isFinite(d.votesB);
    return {
      optionA: String(d.optionA || ""),
      optionB: String(d.optionB || ""),
      votesA: hasA ? Math.max(0, Math.floor(d.votesA)) : null,
      votesB: hasB ? Math.max(0, Math.floor(d.votesB)) : null,
      hasCounts: hasA && hasB,
      voters
    };
  }

  async function maybeSeedFeaturedPolls() {
    if (!state.currentUser || !state.pollsLoaded || !fbDb || !state.configured) return;
    if (state.pollSeedAttemptedUid === state.currentUser.uid) return;
    state.pollSeedAttemptedUid = state.currentUser.uid;

    const featured = (window.BATTLE_HUB_DATA && Array.isArray(window.BATTLE_HUB_DATA.featuredPolls))
      ? window.BATTLE_HUB_DATA.featuredPolls
      : [];
    const missing = featured.filter((p) => !state.pollsData[p.id] || !state.pollsData[p.id].hasCounts);
    if (!missing.length) return;

    const FieldValue = window.firebase.firestore.FieldValue;
    for (const poll of missing) {
      const cleanId = String(poll.id || "").replace(/[^a-zA-Z0-9_-]/g, "_");
      if (!cleanId) continue;
      const pollRef = fbDb.collection(POLLS_COLLECTION).doc(cleanId);
      const seedA = Math.max(0, Math.floor(Number(poll.seedVotes && poll.seedVotes.left) || 0));
      const seedB = Math.max(0, Math.floor(Number(poll.seedVotes && poll.seedVotes.right) || 0));
      try {
        await fbDb.runTransaction(async (tx) => {
          const snap = await tx.get(pollRef);
          if (!snap.exists) {
            tx.set(pollRef, {
              optionA: String(poll.leftLabel || "Fighter A"),
              optionB: String(poll.rightLabel || "Fighter B"),
              votesA: seedA,
              votesB: seedB,
              voters: {},
              updatedAt: FieldValue.serverTimestamp()
            });
            return;
          }
          // Upgrade legacy doc that only stored `voters` map without numeric `votesA` / `votesB`
          const d = snap.data() || {};
          if (typeof d.votesA !== "number" || typeof d.votesB !== "number") {
            const rawVoters = (d.voters && typeof d.voters === "object") ? d.voters : {};
            const normVoters = {};
            let extraA = 0;
            let extraB = 0;
            Object.keys(rawVoters).forEach((k) => {
              const c = normalizeVoteChoice(rawVoters[k]);
              if (c === "A") { normVoters[k] = "A"; extraA += 1; }
              else if (c === "B") { normVoters[k] = "B"; extraB += 1; }
            });
            tx.set(pollRef, {
              optionA: String(d.optionA || poll.leftLabel || "Fighter A"),
              optionB: String(d.optionB || poll.rightLabel || "Fighter B"),
              votesA: seedA + extraA,
              votesB: seedB + extraB,
              voters: normVoters,
              updatedAt: FieldValue.serverTimestamp()
            });
          }
        });
      } catch (err) {
        // Non-blocking: first vote transaction will also seed if needed
        console.warn("[DebateHub] poll auto-seed skipped for", cleanId, err && err.code);
      }
    }
  }

  async function castPollVote(docIdOrOpts, legacySide) {
    const opts = (docIdOrOpts && typeof docIdOrOpts === "object")
      ? docIdOrOpts
      : { docId: docIdOrOpts, choice: legacySide };

    if (!state.currentUser) {
      if (typeof window.openPollSignInModal === "function") {
        window.openPollSignInModal();
      } else {
        toast("Please sign in with Google to vote", "info");
      }
      return { ok: false, reason: "unauthenticated" };
    }
    if (!fbDb || !state.configured || !isFirebaseSdkLoaded()) {
      toast("Live Polls database is not ready yet. Please try again in a moment.", "error");
      return { ok: false, reason: "not-ready" };
    }

    const cleanDocId = String(opts.docId || "").replace(/[^a-zA-Z0-9_-]/g, "_");
    const safeChoice = normalizeVoteChoice(opts.choice);
    if (!cleanDocId || !safeChoice) return { ok: false, reason: "invalid" };

    const uid = state.currentUser.uid;
    const seedA = Math.max(0, Math.floor(Number(opts.seedA) || 0));
    const seedB = Math.max(0, Math.floor(Number(opts.seedB) || 0));
    const fallbackOptA = String(opts.optionA || "Option A");
    const fallbackOptB = String(opts.optionB || "Option B");
    const FieldValue = window.firebase.firestore.FieldValue;
    const pollRef = fbDb.collection(POLLS_COLLECTION).doc(cleanDocId);

    try {
      const txResult = await fbDb.runTransaction(async (tx) => {
        const snap = await tx.get(pollRef);

        let optionA = fallbackOptA;
        let optionB = fallbackOptB;
        let votesA = seedA;
        let votesB = seedB;
        const nextVoters = {};

        if (snap.exists) {
          const d = snap.data() || {};
          optionA = String(d.optionA || fallbackOptA);
          optionB = String(d.optionB || fallbackOptB);

          const rawVoters = (d.voters && typeof d.voters === "object") ? d.voters : {};
          let legacyCountA = 0;
          let legacyCountB = 0;
          Object.keys(rawVoters).forEach((k) => {
            const c = normalizeVoteChoice(rawVoters[k]);
            if (c === "A") { nextVoters[k] = "A"; legacyCountA += 1; }
            else if (c === "B") { nextVoters[k] = "B"; legacyCountB += 1; }
          });

          const hasCounts = typeof d.votesA === "number" && Number.isFinite(d.votesA)
            && typeof d.votesB === "number" && Number.isFinite(d.votesB);
          votesA = hasCounts ? Math.max(0, Math.floor(d.votesA)) : (seedA + legacyCountA);
          votesB = hasCounts ? Math.max(0, Math.floor(d.votesB)) : (seedB + legacyCountB);
        }

        const prevChoice = nextVoters[uid] || null;
        if (prevChoice === safeChoice) {
          return { duplicate: true, prevChoice };
        }

        if (prevChoice === "A") votesA = Math.max(0, votesA - 1);
        if (prevChoice === "B") votesB = Math.max(0, votesB - 1);

        if (safeChoice === "A") votesA += 1;
        if (safeChoice === "B") votesB += 1;

        nextVoters[uid] = safeChoice;

        tx.set(pollRef, {
          optionA,
          optionB,
          votesA,
          votesB,
          voters: nextVoters,
          updatedAt: FieldValue.serverTimestamp()
        });

        return { duplicate: false, prevChoice, votesA, votesB };
      });

      if (txResult && txResult.duplicate) {
        return { ok: false, reason: "duplicate" };
      }
      return { ok: true, prevChoice: txResult ? txResult.prevChoice : null };
    } catch (err) {
      console.error("[DebateHub] poll transaction error:", err);
      toast(friendlyFirebaseError(err), "error");
      return { ok: false, reason: "error", error: err };
    }
  }

  /* -------------------- Real-Time Global Leaderboard Vote (`runTransaction`) -------------------- */
  async function castLeaderboardVote(opts) {
    const cfg = opts || {};
    if (!state.currentUser) {
      if (typeof window.openPollSignInModal === "function") {
        window.openPollSignInModal();
      } else {
        toast("Please sign in with Google to vote", "info");
      }
      return { ok: false, reason: "unauthenticated" };
    }
    if (!fbDb || !state.configured || !isFirebaseSdkLoaded()) {
      toast("Leaderboard database is not ready yet. Please try again in a moment.", "error");
      return { ok: false, reason: "not-ready" };
    }

    const cleanId = String(cfg.charId || "").replace(/[^a-zA-Z0-9_-]/g, "_");
    if (!cleanId) return { ok: false, reason: "invalid" };

    const uid = state.currentUser.uid;
    const name = String(cfg.name || cleanId);
    const universe = cfg.universe === "DC" ? "DC" : "Marvel";
    const FieldValue = window.firebase.firestore.FieldValue;
    const docRef = fbDb.collection(LEADERBOARD_COLLECTION).doc(cleanId);

    try {
      const result = await fbDb.runTransaction(async (tx) => {
        const snap = await tx.get(docRef);
        let votes = 0;
        const nextVoters = {};

        if (snap.exists) {
          const d = snap.data() || {};
          const rawVoters = (d.voters && typeof d.voters === "object") ? d.voters : {};
          Object.keys(rawVoters).forEach((k) => {
            if (rawVoters[k] === true) nextVoters[k] = true;
          });
          votes = (typeof d.votes === "number" && Number.isFinite(d.votes))
            ? Math.max(0, Math.floor(d.votes))
            : Object.keys(nextVoters).length;
        }

        const alreadyVoted = nextVoters[uid] === true;
        if (alreadyVoted) {
          delete nextVoters[uid];
          votes = Math.max(0, votes - 1);
          tx.set(docRef, {
            characterId: cleanId,
            name,
            universe,
            votes,
            voters: nextVoters,
            updatedAt: FieldValue.serverTimestamp()
          });
          return { action: "removed", votes };
        }

        nextVoters[uid] = true;
        votes += 1;
        tx.set(docRef, {
          characterId: cleanId,
          name,
          universe,
          votes,
          voters: nextVoters,
          updatedAt: FieldValue.serverTimestamp()
        });
        return { action: "voted", votes };
      });

      return { ok: true, action: result.action, votes: result.votes };
    } catch (err) {
      console.error("[DebateHub] leaderboard vote transaction error:", err);
      toast(friendlyFirebaseError(err), "error");
      return { ok: false, reason: "error", error: err };
    }
  }

  /* -------------------- Auth Actions -------------------- */
  async function handleSignIn() {
    if (!state.configured) {
      toast("Paste your Firebase credentials into firebaseConfig at the top of js/debates.js first.", "error");
      return;
    }
    if (!firebaseInitialized) initFirebase();
    if (!fbAuth || !state.authReady || !isFirebaseSdkLoaded()) {
      toast("Loading Auth... please wait a moment and try again.", "info");
      return;
    }

    const provider = new window.firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });

    try {
      await fbAuth.signInWithPopup(provider);
      toast("Signed in with Google! Comments & debates unlocked.", "success");
    } catch (err) {
      const code = err && err.code ? String(err.code) : "";
      if (code === "auth/popup-blocked" || code === "auth/operation-not-supported-in-this-environment") {
        toast("Popup blocked — redirecting to Google Sign-In...", "info");
        try {
          await fbAuth.signInWithRedirect(provider);
        } catch (redirectErr) {
          toast(friendlyFirebaseError(redirectErr), "error");
        }
        return;
      }
      if (code !== "auth/popup-closed-by-user") {
        toast(friendlyFirebaseError(err), "error");
      }
    }
  }

  async function handleSignOut() {
    if (!fbAuth) return;
    try {
      await fbAuth.signOut();
      state.openCommentReplyFor = null;
      state.newDebateModalOpen = false;
      toast("Signed out.", "info");
    } catch (err) {
      toast(friendlyFirebaseError(err), "error");
    }
  }

  /* -------------------- Firestore Write Actions -------------------- */
  async function toggleLike(docId, listType) {
    if (!state.currentUser) {
      toast("Please sign in with Google to like or upvote.", "error");
      return;
    }
    if (!fbDb || !state.configured || !isFirebaseSdkLoaded()) return;

    const item = state.allDocs.find((c) => c.id === docId)
      || (listType === "comment" ? state.profileComments : state.debatesRaw).find((c) => c.id === docId);
    if (!item) return;

    const uid = state.currentUser.uid;
    const alreadyLiked = item.likes.includes(uid);
    const FieldValue = window.firebase.firestore.FieldValue;
    try {
      await fbDb.collection(COLLECTION_NAME).doc(docId).update({
        likes: alreadyLiked ? FieldValue.arrayRemove(uid) : FieldValue.arrayUnion(uid)
      });
    } catch (err) {
      console.error("[DebateHub] toggleLike error:", err);
      toast(friendlyFirebaseError(err), "error");
    }
  }

  async function deleteDocById(docId, listType) {
    if (!state.currentUser) {
      toast("Please sign in with Google first.", "error");
      return;
    }
    if (!fbDb || !state.configured || !isFirebaseSdkLoaded()) return;

    const item = state.allDocs.find((c) => c.id === docId)
      || (listType === "comment" ? state.profileComments : state.debatesRaw).find((c) => c.id === docId);
    if (!item || item.authorUid !== state.currentUser.uid) {
      toast("You can only delete your own posts.", "error");
      return;
    }

    if (!window.confirm("Delete this permanently? This cannot be undone.")) return;

    try {
      await fbDb.collection(COLLECTION_NAME).doc(docId).delete();
      if (state.activeDebateId === docId) {
        state.activeDebateId = null;
        renderDebateArena();
      }
      toast("Deleted.", "info");
    } catch (err) {
      toast(friendlyFirebaseError(err), "error");
    }
  }

  async function submitProfileComment({ text, parentId }) {
    if (!state.currentUser) {
      toast("Please sign in with Google to add a comment.", "error");
      return false;
    }
    if (!state.profileTarget || !fbDb || !state.configured) return false;

    const clean = String(text || "").trim();
    if (!clean) {
      toast("Please write a comment before posting.", "error");
      return false;
    }
    if (clean.length > MAX_TEXT_LEN) {
      toast(`Comment must be ${MAX_TEXT_LEN} characters or fewer.`, "error");
      return false;
    }

    state.submitting = true;
    renderProfileComments();
    try {
      await fbDb.collection(COLLECTION_NAME).add({
        section: "comment",
        targetType: state.profileTarget.targetType,
        targetId: state.profileTarget.targetId,
        parentId: parentId || null,
        text: clean,
        authorName: String(state.currentUser.displayName || "Marvel/DC Fan"),
        authorPhoto: sanitizePhotoUrl(state.currentUser.photoURL),
        authorUid: state.currentUser.uid,
        likes: [],
        createdAt: window.firebase.firestore.FieldValue.serverTimestamp()
      });
      toast(parentId ? "Reply posted!" : "Comment posted!", "success");
      return true;
    } catch (err) {
      toast(friendlyFirebaseError(err), "error");
      return false;
    } finally {
      state.submitting = false;
      renderProfileComments();
    }
  }

  async function submitNewDebate(draft) {
    if (!state.currentUser) {
      toast("Please sign in with Google to start a new debate.", "error");
      return false;
    }
    if (!fbDb || !state.configured) return false;

    const title = String(draft.title || "").trim();
    const sideA = String(draft.sideA || "").trim();
    const sideB = String(draft.sideB || "").trim();
    const text = String(draft.text || "").trim();
    const category = DEBATE_CATEGORIES.includes(draft.category) ? draft.category : "Battle Matchup";

    if (!title || !sideA || !sideB || !text) {
      toast("Please fill in the Debate Title, Side A, Side B, and opening argument.", "error");
      return false;
    }

    state.submitting = true;
    renderDebateArena();
    try {
      const ref = await fbDb.collection(COLLECTION_NAME).add({
        section: "debate",
        debateId: null,
        parentId: null,
        title: title.slice(0, MAX_TITLE_LEN),
        sideA: sideA.slice(0, MAX_SIDE_LEN),
        sideB: sideB.slice(0, MAX_SIDE_LEN),
        category,
        stance: "sideA",
        text: text.slice(0, MAX_TEXT_LEN),
        authorName: String(state.currentUser.displayName || "Marvel/DC Fan"),
        authorPhoto: sanitizePhotoUrl(state.currentUser.photoURL),
        authorUid: state.currentUser.uid,
        likes: [],
        createdAt: window.firebase.firestore.FieldValue.serverTimestamp()
      });
      state.newDebateModalOpen = false;
      state.newDebateDraft = { title: "", sideA: "", sideB: "", category: "Battle Matchup", text: "" };
      state.activeDebateId = ref.id;
      toast("Debate created!", "success");
      return true;
    } catch (err) {
      toast(friendlyFirebaseError(err), "error");
      return false;
    } finally {
      state.submitting = false;
      renderDebateArena();
    }
  }

  async function submitDebateReply(debateId, stance, text) {
    if (!state.currentUser) {
      toast("Please sign in with Google to post an argument.", "error");
      return false;
    }
    if (!fbDb || !state.configured || !debateId) return false;

    const clean = String(text || "").trim();
    if (!clean) {
      toast("Please write your argument before posting.", "error");
      return false;
    }

    const safeStance = stance === "sideA" || stance === "sideB" ? stance : "neutral";
    state.submitting = true;
    renderDebateArena();
    try {
      await fbDb.collection(COLLECTION_NAME).add({
        section: "debate",
        debateId,
        parentId: debateId,
        stance: safeStance,
        text: clean.slice(0, MAX_TEXT_LEN),
        authorName: String(state.currentUser.displayName || "Marvel/DC Fan"),
        authorPhoto: sanitizePhotoUrl(state.currentUser.photoURL),
        authorUid: state.currentUser.uid,
        likes: [],
        createdAt: window.firebase.firestore.FieldValue.serverTimestamp()
      });
      state.debateReplyDraft = "";
      toast("Argument posted!", "success");
      return true;
    } catch (err) {
      toast(friendlyFirebaseError(err), "error");
      return false;
    } finally {
      state.submitting = false;
      renderDebateArena();
    }
  }

  /* ==========================================================================
     PART 1: INSTAGRAM / YOUTUBE-STYLE PER-PROFILE COMMENTS
     ========================================================================== */
  function renderProfileCommentReplyHtml(reply) {
    const uid = state.currentUser ? state.currentUser.uid : "";
    const isOwner = Boolean(uid && reply.authorUid === uid);
    const liked = Boolean(uid && reply.likes.includes(uid));

    return `
      <div class="yt-reply-row" data-cmt-id="${escapeHtml(reply.id)}">
        ${renderAvatarHtml(reply.authorPhoto, reply.authorName, "fb-avatar--xs")}
        <div class="yt-cmt-body">
          <div class="yt-cmt-meta">
            <span class="yt-cmt-handle">${escapeHtml(formatHandle(reply.authorName))}</span>
            <span class="yt-cmt-time">${escapeHtml(formatRelativeTime(reply.createdAt))}</span>
            ${isOwner ? `<button type="button" class="yt-del-btn" data-cmt-delete="${escapeHtml(reply.id)}" title="Delete reply" aria-label="Delete reply">${trashIconSvg()}</button>` : ""}
          </div>
          <p class="yt-cmt-text">${escapeHtml(reply.text)}</p>
          <div class="yt-cmt-actions">
            <button type="button" class="yt-like-btn ${liked ? "is-liked" : ""}" data-cmt-like="${escapeHtml(reply.id)}" ${!state.currentUser ? 'title="Sign in with Google to like"' : ""}>
              ${heartIconSvg(liked)}
              <span>${reply.likes.length}</span>
            </button>
          </div>
        </div>
      </div>`;
  }

  function renderProfileCommentItemHtml(cmt, replies) {
    const uid = state.currentUser ? state.currentUser.uid : "";
    const isOwner = Boolean(uid && cmt.authorUid === uid);
    const liked = Boolean(uid && cmt.likes.includes(uid));
    const replyOpen = state.openCommentReplyFor === cmt.id;
    const replyDraft = state.commentReplyDrafts[cmt.id] || "";

    return `
      <article class="yt-cmt-item" data-cmt-id="${escapeHtml(cmt.id)}">
        ${renderAvatarHtml(cmt.authorPhoto, cmt.authorName, "fb-avatar--sm")}
        <div class="yt-cmt-body">
          <div class="yt-cmt-meta">
            <span class="yt-cmt-handle">${escapeHtml(formatHandle(cmt.authorName))}</span>
            <span class="yt-cmt-time">${escapeHtml(formatRelativeTime(cmt.createdAt))}</span>
            ${isOwner ? `<button type="button" class="yt-del-btn" data-cmt-delete="${escapeHtml(cmt.id)}" title="Delete comment" aria-label="Delete comment">${trashIconSvg()}</button>` : ""}
          </div>
          <p class="yt-cmt-text">${escapeHtml(cmt.text)}</p>
          <div class="yt-cmt-actions">
            <button type="button" class="yt-like-btn ${liked ? "is-liked" : ""}" data-cmt-like="${escapeHtml(cmt.id)}" ${!state.currentUser ? 'title="Sign in with Google to like"' : ""}>
              ${heartIconSvg(liked)}
              <span>${cmt.likes.length}</span>
            </button>
            <button type="button" class="yt-reply-btn" data-cmt-reply-toggle="${escapeHtml(cmt.id)}">
              Reply${replies.length ? ` (${replies.length})` : ""}
            </button>
          </div>

          ${
            replyOpen && state.currentUser
              ? `
              <form class="yt-reply-form" data-cmt-reply-form="${escapeHtml(cmt.id)}" novalidate>
                ${renderAvatarHtml(state.currentUser.photoURL, state.currentUser.displayName, "fb-avatar--xs")}
                <div class="yt-input-col">
                  <input type="text" class="yt-input" maxlength="${MAX_TEXT_LEN}" data-cmt-reply-input="${escapeHtml(cmt.id)}" value="${escapeHtml(replyDraft)}" placeholder="Reply to ${escapeHtml(formatHandle(cmt.authorName))}..." ${state.submitting ? "disabled" : ""}>
                  <div class="yt-input-actions">
                    <button type="button" class="yt-cancel-btn" data-cmt-reply-cancel="${escapeHtml(cmt.id)}">Cancel</button>
                    <button type="submit" class="yt-post-btn" ${state.submitting ? "disabled" : ""}>Reply</button>
                  </div>
                </div>
              </form>`
              : ""
          }

          ${
            replies.length
              ? `<div class="yt-replies-list">${replies.map((r) => renderProfileCommentReplyHtml(r)).join("")}</div>`
              : ""
          }
        </div>
      </article>`;
  }

  function renderProfileComments() {
    const target = state.profileTarget;
    if (!target || !target.mountEl) return;

    const mount = target.mountEl;
    if (!document.body.contains(mount)) return;

    preserveFocus(mount, () => {
      const topComments = state.profileComments.filter((c) => !c.parentId);
      const totalCount = state.profileComments.length;
      const repliesByParent = new Map();
      state.profileComments.forEach((c) => {
        if (!c.parentId) return;
        if (!repliesByParent.has(c.parentId)) repliesByParent.set(c.parentId, []);
        repliesByParent.get(c.parentId).push(c);
      });

      const sortedTop = topComments.slice().sort((a, b) => {
        if (state.commentSort === "likes") {
          const d = b.likes.length - a.likes.length;
          if (d !== 0) return d;
        }
        return getTimestampMs(b.createdAt) - getTimestampMs(a.createdAt);
      });

      const authLoading = state.configured && (!state.authReady || !firebaseInitialized);
      const composerHtml = state.currentUser
        ? `
          <form class="yt-composer" id="yt-comment-form" novalidate>
            ${renderAvatarHtml(state.currentUser.photoURL, state.currentUser.displayName, "fb-avatar--sm")}
            <div class="yt-input-col">
              <input
                type="text"
                id="yt-comment-input"
                class="yt-input"
                maxlength="${MAX_TEXT_LEN}"
                value="${escapeHtml(state.commentDraft)}"
                placeholder="Add a comment about ${escapeHtml(target.title)}..."
                aria-label="Add a comment about ${escapeHtml(target.title)}"
                ${state.submitting ? "disabled" : ""}
              >
              <div class="yt-input-actions ${state.commentComposerFocused || state.commentDraft.trim() ? "is-visible" : ""}">
                <button type="button" class="yt-cancel-btn" id="yt-comment-cancel">Cancel</button>
                <button type="submit" class="yt-post-btn" ${state.submitting ? "disabled" : ""}>${state.submitting ? "Posting…" : "Post"}</button>
              </div>
            </div>
          </form>`
        : `
          <div class="yt-signin-prompt">
            <span class="yt-signin-text">Sign in with Google to comment, reply, or like <strong>${escapeHtml(target.title)}</strong>'s profile.</span>
            <button type="button" class="fb-google-btn fb-google-btn--compact" data-fb-signin-trigger="1" ${authLoading ? "disabled" : ""}>
              ${googleIconSvg()}
              <span>${authLoading ? "Loading Auth..." : "Sign in with Google to add a comment"}</span>
            </button>
          </div>`;

      let listHtml = "";
      if (state.loadingComments) {
        listHtml = `<div class="yt-status-msg">Loading comments for ${escapeHtml(target.title)}…</div>`;
      } else if (state.commentError) {
        listHtml = `<div class="fb-error-state" role="alert">${escapeHtml(state.commentError)}</div>`;
      } else if (!sortedTop.length) {
        listHtml = `<div class="yt-status-msg">No comments on ${escapeHtml(target.title)} yet. Be the first to share a thought!</div>`;
      } else {
        listHtml = sortedTop
          .map((cmt) => {
            const reps = (repliesByParent.get(cmt.id) || []).slice().sort(
              (a, b) => getTimestampMs(a.createdAt) - getTimestampMs(b.createdAt)
            );
            return renderProfileCommentItemHtml(cmt, reps);
          })
          .join("");
      }

      mount.innerHTML = `
        <section class="yt-comments-section" aria-label="Comments on ${escapeHtml(target.title)}">
          <div class="yt-comments-head">
            <div class="yt-comments-title-row">
              <h3 class="yt-comments-heading">Comments</h3>
              <span class="yt-comments-count" id="yt-comments-count">${totalCount} ${totalCount === 1 ? "Comment" : "Comments"}</span>
            </div>
            <div class="yt-sort-group" role="group" aria-label="Sort comments">
              <button type="button" class="yt-sort-btn ${state.commentSort === "newest" ? "active" : ""}" data-cmt-sort="newest">Newest First</button>
              <button type="button" class="yt-sort-btn ${state.commentSort === "likes" ? "active" : ""}" data-cmt-sort="likes">Top Liked</button>
            </div>
          </div>

          ${composerHtml}

          <div class="yt-comments-list" aria-live="polite">
            ${listHtml}
          </div>
        </section>`;
    });
  }

  /* ==========================================================================
     PART 2: DEDICATED DEBATE ARENA FORUM (`#debates`)
     ========================================================================== */
  function getStanceMeta(debate, stance) {
    if (stance === "sideA") return { label: `Team A · ${debate.sideA}`, short: "Team A", cls: "is-side-a" };
    if (stance === "sideB") return { label: `Team B · ${debate.sideB}`, short: "Team B", cls: "is-side-b" };
    return { label: "Neutral", short: "Neutral", cls: "is-neutral" };
  }

  function renderAuthBarHtml() {
    if (state.currentUser) {
      const name = state.currentUser.displayName || "Signed-in Fan";
      return `
        <div class="fb-auth-user" id="fb-auth-user">
          ${renderAvatarHtml(state.currentUser.photoURL, name, "fb-avatar--sm")}
          <div class="fb-auth-user-meta">
            <span class="fb-auth-user-name">${escapeHtml(name)}</span>
            <span class="fb-auth-user-status">Signed in with Google</span>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="fb-signout-btn">Sign Out</button>
        </div>`;
    }
    const authLoading = state.configured && (!state.authReady || !firebaseInitialized);
    return `
      <button type="button" class="fb-google-btn" id="fb-signin-btn" data-fb-signin-trigger="1" ${authLoading ? "disabled" : ""}>
        ${googleIconSvg()}
        <span>${authLoading ? "Loading Auth..." : "Sign in with Google"}</span>
      </button>`;
  }

  function renderNewDebateModalHtml() {
    if (!state.newDebateModalOpen) return "";
    const d = state.newDebateDraft;
    const authLoading = state.configured && (!state.authReady || !firebaseInitialized);

    return `
      <div class="modal-backdrop open debate-create-backdrop" id="debate-create-modal" role="dialog" aria-modal="true" aria-labelledby="debate-create-title">
        <div class="modal-dialog modal-dialog--narrow debate-create-dialog">
          <button type="button" class="modal-close" id="debate-create-close" aria-label="Close new debate form">&times;</button>
          <div class="debate-create-inner">
            <span class="section-kicker">Debate Forum</span>
            <h2 id="debate-create-title" class="debate-create-heading">Start a New Debate</h2>

            ${
              !state.currentUser
                ? `
                <div class="fb-locked-composer">
                  <div class="fb-locked-copy">
                    <span class="fb-lock-icon" aria-hidden="true">🔒</span>
                    <div>
                      <strong>Google Sign-In required</strong>
                      <p>Please sign in with Google to start a new debate thread visible to everyone.</p>
                    </div>
                  </div>
                  <button type="button" class="fb-google-btn" data-fb-signin-trigger="1" ${authLoading ? "disabled" : ""}>
                    ${googleIconSvg()}
                    <span>${authLoading ? "Loading Auth..." : "Sign in with Google"}</span>
                  </button>
                </div>`
                : `
                <form id="new-debate-form" class="debate-create-form" novalidate>
                  <label class="df-field">
                    <span>Debate Title</span>
                    <input type="text" id="df-title" maxlength="${MAX_TITLE_LEN}" required value="${escapeHtml(d.title)}" placeholder="e.g., Cosmic Armor Superman vs God Emperor Doom — Who wins?">
                  </label>

                  <div class="df-sides-row">
                    <label class="df-field">
                      <span class="df-side-lbl is-a">Side A (Team A)</span>
                      <input type="text" id="df-side-a" maxlength="${MAX_SIDE_LEN}" required value="${escapeHtml(d.sideA)}" placeholder="e.g., Cosmic Armor Superman">
                    </label>
                    <label class="df-field">
                      <span class="df-side-lbl is-b">Side B (Team B)</span>
                      <input type="text" id="df-side-b" maxlength="${MAX_SIDE_LEN}" required value="${escapeHtml(d.sideB)}" placeholder="e.g., God Emperor Doom">
                    </label>
                  </div>

                  <label class="df-field">
                    <span>Category</span>
                    <select id="df-category" class="select-control">
                      ${DEBATE_CATEGORIES.map((cat) => `<option value="${escapeHtml(cat)}" ${d.category === cat ? "selected" : ""}>${escapeHtml(cat)}</option>`).join("")}
                    </select>
                  </label>

                  <label class="df-field">
                    <span>Opening Argument / Description</span>
                    <textarea id="df-text" class="fb-textarea" rows="4" maxlength="${MAX_TEXT_LEN}" required placeholder="Set the stakes, rules, or comic versions for this debate...">${escapeHtml(d.text)}</textarea>
                  </label>

                  <div class="df-actions">
                    <button type="button" class="btn btn-secondary btn-sm" id="debate-create-cancel">Cancel</button>
                    <button type="submit" class="btn btn-primary btn-sm" ${state.submitting ? "disabled" : ""}>${state.submitting ? "Publishing…" : "Publish Debate"}</button>
                  </div>
                </form>`
            }
          </div>
        </div>
      </div>`;
  }

  function renderDebateThreadView(debate, replies) {
    const uid = state.currentUser ? state.currentUser.uid : "";
    const isOwner = Boolean(uid && debate.authorUid === uid);
    const liked = Boolean(uid && debate.likes.includes(uid));

    const sideACount = replies.filter((r) => r.stance === "sideA").length;
    const sideBCount = replies.filter((r) => r.stance === "sideB").length;
    const totalVoted = sideACount + sideBCount;
    const pctA = totalVoted ? Math.round((sideACount / totalVoted) * 100) : 50;
    const pctB = totalVoted ? 100 - pctA : 50;

    const authLoading = state.configured && (!state.authReady || !firebaseInitialized);

    return `
      <div class="debate-thread-view">
        <button type="button" class="debate-back-btn" id="debate-back-btn">← Back to All Debates</button>

        <article class="debate-hero-card">
          <div class="debate-card-top">
            <span class="debate-cat-badge is-${escapeHtml(debate.category.toLowerCase().replace(/[^a-z]+/g, "-"))}">${escapeHtml(debate.category)}</span>
            <span class="fb-post-time">${escapeHtml(formatRelativeTime(debate.createdAt))}</span>
          </div>

          <h2 class="debate-hero-title">${escapeHtml(debate.title)}</h2>

          <div class="debate-vs-banner">
            <div class="debate-vs-side is-a">
              <span class="vs-team-tag">Team A</span>
              <strong>${escapeHtml(debate.sideA)}</strong>
              <span class="vs-count">${sideACount} ${sideACount === 1 ? "arg" : "args"}</span>
            </div>
            <span class="debate-vs-mid">VS</span>
            <div class="debate-vs-side is-b">
              <span class="vs-team-tag">Team B</span>
              <strong>${escapeHtml(debate.sideB)}</strong>
              <span class="vs-count">${sideBCount} ${sideBCount === 1 ? "arg" : "args"}</span>
            </div>
          </div>

          <div class="debate-split-bar" aria-label="Team A vs Team B argument split">
            <div class="split-fill is-a" style="width:${pctA}%"></div>
            <div class="split-fill is-b" style="width:${pctB}%"></div>
          </div>

          <div class="fb-post-head" style="margin-top:14px;">
            ${renderAvatarHtml(debate.authorPhoto, debate.authorName)}
            <div class="fb-post-author-wrap">
              <span class="fb-post-author">${escapeHtml(formatHandle(debate.authorName))}</span>
              <span class="fb-post-time">Started this debate · ${escapeHtml(formatRelativeTime(debate.createdAt))}</span>
            </div>
            ${isOwner ? `<button type="button" class="fb-delete-btn" data-debate-delete="${escapeHtml(debate.id)}">${trashIconSvg()} Delete</button>` : ""}
          </div>

          <p class="fb-post-text">${escapeHtml(debate.text)}</p>

          <div class="fb-post-actions">
            <button type="button" class="fb-action-btn ${liked ? "is-liked" : ""}" data-debate-like="${escapeHtml(debate.id)}">
              ▲ Upvote <span>${debate.likes.length}</span>
            </button>
            <span class="debate-meta-stat">💬 ${replies.length} ${replies.length === 1 ? "Argument" : "Arguments"}</span>
          </div>
        </article>

        <div class="debate-reply-box">
          <h3>Post Your Argument</h3>
          ${
            !state.currentUser
              ? `
              <div class="fb-locked-composer" style="margin-bottom:0;">
                <div class="fb-locked-copy">
                  <span class="fb-lock-icon" aria-hidden="true">🔒</span>
                  <div>
                    <strong>Sign in with Google to pick a side and join this debate</strong>
                    <p>Choose Team A (${escapeHtml(debate.sideA)}), Team B (${escapeHtml(debate.sideB)}), or Neutral.</p>
                  </div>
                </div>
                <button type="button" class="fb-google-btn" data-fb-signin-trigger="1" ${authLoading ? "disabled" : ""}>
                  ${googleIconSvg()}
                  <span>${authLoading ? "Loading Auth..." : "Sign in with Google"}</span>
                </button>
              </div>`
              : `
              <form id="debate-reply-form" data-debate-id="${escapeHtml(debate.id)}" novalidate>
                <div class="stance-picker" role="group" aria-label="Choose your stance">
                  <button type="button" class="stance-btn is-a ${state.replyStance === "sideA" ? "active" : ""}" data-pick-stance="sideA">Team A: ${escapeHtml(debate.sideA)}</button>
                  <button type="button" class="stance-btn is-b ${state.replyStance === "sideB" ? "active" : ""}" data-pick-stance="sideB">Team B: ${escapeHtml(debate.sideB)}</button>
                  <button type="button" class="stance-btn is-n ${state.replyStance === "neutral" ? "active" : ""}" data-pick-stance="neutral">Neutral</button>
                </div>
                <textarea id="debate-reply-text" class="fb-textarea" rows="3" maxlength="${MAX_TEXT_LEN}" placeholder="Present your feats, comic scans, or counter-argument..." ${state.submitting ? "disabled" : ""}>${escapeHtml(state.debateReplyDraft)}</textarea>
                <div class="fb-composer-foot">
                  <span class="fb-posting-as">Arguing as <strong>${escapeHtml(formatHandle(state.currentUser.displayName))}</strong></span>
                  <button type="submit" class="btn btn-primary btn-sm" ${state.submitting ? "disabled" : ""}>${state.submitting ? "Posting…" : "Post Argument"}</button>
                </div>
              </form>`
          }
        </div>

        <div class="debate-arguments-list">
          <h3>Arguments &amp; Counter-Arguments (${replies.length})</h3>
          ${
            !replies.length
              ? `<div class="fb-empty-state">No arguments yet. Pick a side and make the opening case!</div>`
              : replies.map((rep) => {
                  const repOwner = Boolean(uid && rep.authorUid === uid);
                  const repLiked = Boolean(uid && rep.likes.includes(uid));
                  const sm = getStanceMeta(debate, rep.stance);
                  return `
                    <article class="fb-post-card debate-arg-card ${sm.cls}">
                      <div class="fb-post-head">
                        ${renderAvatarHtml(rep.authorPhoto, rep.authorName, "fb-avatar--sm")}
                        <div class="fb-post-author-wrap">
                          <div class="fb-post-author-row">
                            <span class="fb-post-author">${escapeHtml(formatHandle(rep.authorName))}</span>
                            <span class="stance-badge ${sm.cls}">${escapeHtml(sm.short)}</span>
                          </div>
                          <span class="fb-post-time">${escapeHtml(formatRelativeTime(rep.createdAt))}</span>
                        </div>
                        ${repOwner ? `<button type="button" class="fb-delete-btn" data-debate-delete="${escapeHtml(rep.id)}">${trashIconSvg()} Delete</button>` : ""}
                      </div>
                      <p class="fb-post-text">${escapeHtml(rep.text)}</p>
                      <div class="fb-post-actions">
                        <button type="button" class="fb-action-btn ${repLiked ? "is-liked" : ""}" data-debate-like="${escapeHtml(rep.id)}">
                          ▲ Upvote <span>${rep.likes.length}</span>
                        </button>
                      </div>
                    </article>`;
                }).join("")
          }
        </div>
      </div>`;
  }

  function renderDebateArena() {
    const root = document.getElementById("debate-arena-root");
    if (!root) return;

    const threads = state.debatesRaw.filter((d) => !d.debateId && !d.parentId);
    const repliesByDebate = new Map();
    state.debatesRaw.forEach((d) => {
      const pid = d.debateId || d.parentId;
      if (!pid) return;
      if (!repliesByDebate.has(pid)) repliesByDebate.set(pid, []);
      repliesByDebate.get(pid).push(d);
    });

    const totalReplies = state.debatesRaw.length - threads.length;
    const countPill = document.getElementById("debates-count-pill");
    if (countPill) {
      countPill.textContent = `${threads.length} ${threads.length === 1 ? "debate" : "debates"} · ${totalReplies} ${totalReplies === 1 ? "argument" : "arguments"}`;
    }
    const hubCount = document.getElementById("hub-comments-count");
    if (hubCount) {
      hubCount.textContent = threads.length ? `${threads.length} debates →` : "Enter Arena →";
    }

    preserveFocus(root, () => {
      // Remove stale modal before re-render
      const existingModal = document.getElementById("debate-create-modal");
      if (existingModal) existingModal.remove();

      const headerBar = `
        <div class="debate-arena-topbar">
          <div class="debate-arena-topbar-left">
            <button type="button" class="btn btn-primary" id="open-new-debate-btn">+ Start New Debate</button>
            <span class="debate-arena-note">Profile comments now live directly inside each Character &amp; Weapon profile.</span>
          </div>
          <div class="fb-auth-slot">${renderAuthBarHtml()}</div>
        </div>`;

      // If inside a specific thread view
      if (state.activeDebateId) {
        const activeThread = threads.find((t) => t.id === state.activeDebateId);
        if (activeThread) {
          const reps = (repliesByDebate.get(activeThread.id) || []).slice().sort(
            (a, b) => getTimestampMs(a.createdAt) - getTimestampMs(b.createdAt)
          );
          root.innerHTML = `${headerBar}${renderDebateThreadView(activeThread, reps)}`;
          if (state.newDebateModalOpen) document.body.insertAdjacentHTML("beforeend", renderNewDebateModalHtml());
          return;
        }
        state.activeDebateId = null;
      }

      // Filter & Search debate threads
      const q = state.debateSearch.trim().toLowerCase();
      let filtered = threads.filter((t) => {
        if (state.debateCategory !== "All" && t.category !== state.debateCategory) return false;
        if (!q) return true;
        return `${t.title} ${t.sideA} ${t.sideB} ${t.text} ${t.category} ${t.authorName}`.toLowerCase().includes(q);
      });

      filtered.sort((a, b) => {
        if (state.debateSort === "likes") {
          const diff = b.likes.length - a.likes.length;
          if (diff !== 0) return diff;
        } else if (state.debateSort === "replies") {
          const diff = (repliesByDebate.get(b.id) || []).length - (repliesByDebate.get(a.id) || []).length;
          if (diff !== 0) return diff;
        }
        return getTimestampMs(b.createdAt) - getTimestampMs(a.createdAt);
      });

      let listHtml = "";
      if (state.loadingDebates) {
        listHtml = `<div class="fb-empty-state">Loading live debates from Cloud Firestore…</div>`;
      } else if (state.debateError) {
        listHtml = `<div class="fb-error-state" role="alert">${escapeHtml(state.debateError)}</div>`;
      } else if (!filtered.length) {
        listHtml = `
          <div class="fb-empty-state debate-empty-box">
            <p><strong>${threads.length ? "No debates match your filter or search." : "No live debate threads yet."}</strong></p>
            <p>${threads.length ? "Try clearing your search or choosing All Debates." : "Sign in with Google and click + Start New Debate — or launch one of the Suggested Prompts below!"}</p>
          </div>`;
      } else {
        listHtml = `
          <div class="debate-cards-grid">
            ${filtered.map((deb) => {
              const reps = repliesByDebate.get(deb.id) || [];
              const uid = state.currentUser ? state.currentUser.uid : "";
              const liked = Boolean(uid && deb.likes.includes(uid));
              const isOwner = Boolean(uid && deb.authorUid === uid);
              return `
                <article class="debate-forum-card" data-open-debate="${escapeHtml(deb.id)}">
                  <div class="debate-card-top">
                    <span class="debate-cat-badge is-${escapeHtml(deb.category.toLowerCase().replace(/[^a-z]+/g, "-"))}">${escapeHtml(deb.category)}</span>
                    <span class="fb-post-time">${escapeHtml(formatRelativeTime(deb.createdAt))}</span>
                  </div>
                  <h3 class="debate-forum-title">${escapeHtml(deb.title)}</h3>
                  <div class="debate-sides-preview">
                    <span class="side-pill is-a">${escapeHtml(deb.sideA)}</span>
                    <span class="vs-mini">VS</span>
                    <span class="side-pill is-b">${escapeHtml(deb.sideB)}</span>
                  </div>
                  <p class="debate-forum-excerpt">${escapeHtml(deb.text)}</p>
                  <div class="debate-forum-foot">
                    <div class="debate-author-mini">
                      ${renderAvatarHtml(deb.authorPhoto, deb.authorName, "fb-avatar--xs")}
                      <span>${escapeHtml(formatHandle(deb.authorName))}</span>
                    </div>
                    <div class="debate-foot-stats">
                      <button type="button" class="fb-action-btn ${liked ? "is-liked" : ""}" data-debate-like="${escapeHtml(deb.id)}">▲ ${deb.likes.length}</button>
                      <span class="debate-meta-stat">💬 ${reps.length}</span>
                      ${isOwner ? `<button type="button" class="yt-del-btn" data-debate-delete="${escapeHtml(deb.id)}" aria-label="Delete debate">${trashIconSvg()}</button>` : ""}
                    </div>
                  </div>
                </article>`;
            }).join("")}
          </div>`;
      }

      root.innerHTML = `
        ${headerBar}

        <div class="debate-toolbar">
          <div class="filter-group" role="group" aria-label="Filter debates by category">
            ${[
              ["All", "All Debates"],
              ["Battle Matchup", "Battle Matchups"],
              ["Power Scaling", "Power Scaling"],
              ["Movies & Series", "Movies & Series"],
              ["Comics Lore", "Comics Lore"]
            ].map(([val, lbl]) => `
              <button type="button" class="filter-pill ${state.debateCategory === val ? "active" : ""}" data-debate-cat="${escapeHtml(val)}">${escapeHtml(lbl)}</button>
            `).join("")}
          </div>

          <div class="debate-search-sort">
            <div class="search-box debate-search-box">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              <input type="search" id="debate-search-input" class="search-input" value="${escapeHtml(state.debateSearch)}" placeholder="Search debates, fighters, sides...">
            </div>
            <select id="debate-sort-select" class="select-control" aria-label="Sort debates">
              <option value="newest" ${state.debateSort === "newest" ? "selected" : ""}>Newest First</option>
              <option value="likes" ${state.debateSort === "likes" ? "selected" : ""}>Most Upvoted</option>
              <option value="replies" ${state.debateSort === "replies" ? "selected" : ""}>Most Replies</option>
            </select>
          </div>
        </div>

        ${listHtml}

        <div class="featured-debates-section debate-prompts-section">
          <div class="featured-debates-head">
            <div>
              <span class="section-kicker">Suggested Prompts</span>
              <h2 class="featured-debates-title">Launch a Classic Matchup Debate</h2>
            </div>
            <span class="featured-debates-note">Click any prompt to prefill the New Debate form.</span>
          </div>
          <div class="featured-debates-grid">
            ${FEATURED_PROMPTS.map((p) => {
              const cmpBtn = p.leftId && p.rightId
                ? `<button type="button" class="prompt-action-link" data-prompt-compare-left="${escapeHtml(p.leftId)}" data-prompt-compare-right="${escapeHtml(p.rightId)}" data-prompt-compare-mode="${escapeHtml(p.compareMode || "base")}">Compare Stats →</button>`
                : "";
              return `
                <article class="featured-debate-card is-${escapeHtml(p.accent)}">
                  <div class="prompt-card-top">
                    <span class="prompt-category-pill">${escapeHtml(p.category)}</span>
                  </div>
                  <h3 class="prompt-card-title">${escapeHtml(p.title)}</h3>
                  <div class="debate-sides-preview" style="margin-bottom:10px;">
                    <span class="side-pill is-a">${escapeHtml(p.sideA)}</span>
                    <span class="vs-mini">VS</span>
                    <span class="side-pill is-b">${escapeHtml(p.sideB)}</span>
                  </div>
                  <p class="prompt-card-summary">${escapeHtml(p.summary)}</p>
                  <div class="prompt-card-actions">
                    <button type="button" class="btn btn-primary btn-sm" data-launch-prompt="${escapeHtml(p.id)}">+ Launch Debate</button>
                    ${cmpBtn}
                  </div>
                </article>`;
            }).join("")}
          </div>
        </div>`;

      if (state.newDebateModalOpen) {
        document.body.insertAdjacentHTML("beforeend", renderNewDebateModalHtml());
      }
    });
  }

  /* -------------------- Mount Hook (Called by app.js) -------------------- */
  function mountThread(containerEl, opts) {
    if (!containerEl) return;
    const cfg = opts || {};

    // Per-Character or Per-Weapon profile -> mount real Instagram/YouTube Comments!
    if (cfg.topicType === "character" || cfg.topicType === "weapon") {
      const targetId = cfg.topicType === "character"
        ? (cfg.topicMeta && cfg.topicMeta.charId)
        : (cfg.topicMeta && cfg.topicMeta.weaponId);
      if (!targetId) return;

      state.profileTarget = {
        mountEl: containerEl,
        targetType: cfg.topicType,
        targetId: String(targetId),
        title: String(cfg.topicTitle || targetId)
      };
      subscribeProfileComments(state.profileTarget.targetId);
      return;
    }

    // Compare Arena or Poll Card -> compact launcher into the dedicated Debate Arena (#debates)
    const heading = cfg.heading || "Debate This Matchup";
    const leftId = cfg.topicMeta && cfg.topicMeta.leftId;
    const rightId = cfg.topicMeta && cfg.topicMeta.rightId;
    const title = cfg.topicTitle || heading;
    const parts = title.replace(/\s*\(Peak Forms\)\s*/i, "").split(/\s+vs\s+/i);
    const sideA = (parts[0] || "Side A").trim();
    const sideB = (parts[1] || "Side B").trim();

    containerEl.innerHTML = `
      <div class="fb-inline-cta ${cfg.compact ? "is-compact" : ""}">
        <div class="fb-inline-cta-copy">
          <span class="fb-inline-kicker">Dedicated Debate Arena</span>
          <h4>${escapeHtml(heading)}</h4>
          <p>Start or join a structured <strong>${escapeHtml(sideA)}</strong> vs <strong>${escapeHtml(sideB)}</strong> debate thread.</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm"
          data-open-debate-launch="${escapeHtml(title)}"
          data-launch-a="${escapeHtml(sideA)}"
          data-launch-b="${escapeHtml(sideB)}"
          data-launch-cat="Battle Matchup"
          data-launch-left="${escapeHtml(leftId || "")}"
          data-launch-right="${escapeHtml(rightId || "")}">
          Open Debate Arena →
        </button>
      </div>`;
  }

  /* -------------------- Event Delegation -------------------- */
  function bindEvents() {
    document.addEventListener("click", (e) => {
      // Global navbar profile dropdown toggle
      if (e.target.closest("#nav-auth-menu-btn")) {
        state.navMenuOpen = !state.navMenuOpen;
        renderGlobalAuthHeader();
        return;
      }

      // Close navbar dropdown when clicking outside
      if (state.navMenuOpen && !e.target.closest("#nav-auth-profile")) {
        state.navMenuOpen = false;
        renderGlobalAuthHeader();
      }

      // Auth triggers (global navbar, Comments, Debates, Polls)
      if (e.target.closest("[data-fb-signin-trigger]")) {
        handleSignIn();
        return;
      }
      if (e.target.closest("#fb-signout-btn") || e.target.closest("[data-fb-signout-trigger]")) {
        state.navMenuOpen = false;
        renderGlobalAuthHeader();
        handleSignOut();
        return;
      }

      // Open / Close New Debate modal
      if (e.target.closest("#open-new-debate-btn")) {
        state.newDebateModalOpen = true;
        renderDebateArena();
        return;
      }
      if (e.target.closest("#debate-create-close") || e.target.closest("#debate-create-cancel")) {
        state.newDebateModalOpen = false;
        renderDebateArena();
        return;
      }
      if (e.target.id === "debate-create-modal") {
        state.newDebateModalOpen = false;
        renderDebateArena();
        return;
      }

      // Launch from Suggested Prompt card
      const promptBtn = e.target.closest("[data-launch-prompt]");
      if (promptBtn) {
        const p = FEATURED_PROMPTS.find((x) => x.id === promptBtn.dataset.launchPrompt);
        if (p) {
          state.newDebateDraft = {
            title: p.title,
            sideA: p.sideA,
            sideB: p.sideB,
            category: p.category,
            text: p.summary
          };
          state.newDebateModalOpen = true;
          renderDebateArena();
        }
        return;
      }

      // Launch from Compare Arena or Poll Card
      const launchCta = e.target.closest("[data-open-debate-launch]");
      if (launchCta) {
        state.newDebateDraft = {
          title: launchCta.dataset.openDebateLaunch || "",
          sideA: launchCta.dataset.launchA || "",
          sideB: launchCta.dataset.launchB || "",
          category: launchCta.dataset.launchCat || "Battle Matchup",
          text: ""
        };
        state.activeDebateId = null;
        state.newDebateModalOpen = true;
        if (window.location.hash !== "#debates") {
          window.location.hash = "#debates";
        }
        renderDebateArena();
        return;
      }

      // Prompt Compare Stats link
      const cmpBtn = e.target.closest("[data-prompt-compare-left]");
      if (cmpBtn) {
        if (window.BattleHubActions && typeof window.BattleHubActions.openArena === "function") {
          window.BattleHubActions.openArena(
            cmpBtn.dataset.promptCompareLeft,
            cmpBtn.dataset.promptCompareRight,
            cmpBtn.dataset.promptCompareMode || "base"
          );
        } else {
          window.location.hash = "#compare";
        }
        return;
      }

      // Debate category filter chips
      const catBtn = e.target.closest("[data-debate-cat]");
      if (catBtn) {
        state.debateCategory = catBtn.dataset.debateCat || "All";
        renderDebateArena();
        return;
      }

      // Debate like / delete (stop propagation so card doesn't open)
      const debLike = e.target.closest("[data-debate-like]");
      if (debLike) {
        e.stopPropagation();
        toggleLike(debLike.dataset.debateLike, "debate");
        return;
      }
      const debDel = e.target.closest("[data-debate-delete]");
      if (debDel) {
        e.stopPropagation();
        deleteDocById(debDel.dataset.debateDelete, "debate");
        return;
      }

      // Open specific debate thread
      const openDebCard = e.target.closest("[data-open-debate]");
      if (openDebCard) {
        state.activeDebateId = openDebCard.dataset.openDebate;
        state.replyStance = "sideA";
        state.debateReplyDraft = "";
        renderDebateArena();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      // Back to all debates
      if (e.target.closest("#debate-back-btn")) {
        state.activeDebateId = null;
        renderDebateArena();
        return;
      }

      // Pick stance in thread composer
      const stanceBtn = e.target.closest("[data-pick-stance]");
      if (stanceBtn) {
        state.replyStance = stanceBtn.dataset.pickStance || "neutral";
        renderDebateArena();
        return;
      }

      // ---- Per-Profile Comments Events ----
      const cmtSortBtn = e.target.closest("[data-cmt-sort]");
      if (cmtSortBtn) {
        state.commentSort = cmtSortBtn.dataset.cmtSort === "likes" ? "likes" : "newest";
        renderProfileComments();
        return;
      }
      if (e.target.closest("#yt-comment-cancel")) {
        state.commentDraft = "";
        state.commentComposerFocused = false;
        renderProfileComments();
        return;
      }
      const cmtLike = e.target.closest("[data-cmt-like]");
      if (cmtLike) {
        toggleLike(cmtLike.dataset.cmtLike, "comment");
        return;
      }
      const cmtDel = e.target.closest("[data-cmt-delete]");
      if (cmtDel) {
        deleteDocById(cmtDel.dataset.cmtDelete, "comment");
        return;
      }
      const cmtRepToggle = e.target.closest("[data-cmt-reply-toggle]");
      if (cmtRepToggle) {
        if (!state.currentUser) {
          toast("Please sign in with Google to reply to comments.", "error");
          return;
        }
        const id = cmtRepToggle.dataset.cmtReplyToggle;
        state.openCommentReplyFor = state.openCommentReplyFor === id ? null : id;
        renderProfileComments();
        return;
      }
      const cmtRepCancel = e.target.closest("[data-cmt-reply-cancel]");
      if (cmtRepCancel) {
        state.openCommentReplyFor = null;
        renderProfileComments();
      }
    });

    document.addEventListener("focusin", (e) => {
      if (e.target && e.target.id === "yt-comment-input" && !state.commentComposerFocused) {
        state.commentComposerFocused = true;
        const actions = e.target.parentElement && e.target.parentElement.querySelector(".yt-input-actions");
        if (actions) actions.classList.add("is-visible");
      }
    });

    document.addEventListener("input", (e) => {
      const t = e.target;
      if (!t) return;
      if (t.id === "debate-search-input") {
        state.debateSearch = t.value;
        renderDebateArena();
      } else if (t.id === "debate-reply-text") {
        state.debateReplyDraft = t.value;
      } else if (t.id === "yt-comment-input") {
        state.commentDraft = t.value;
      } else if (t.dataset && t.dataset.cmtReplyInput) {
        state.commentReplyDrafts[t.dataset.cmtReplyInput] = t.value;
      } else if (t.id === "df-title") {
        state.newDebateDraft.title = t.value;
      } else if (t.id === "df-side-a") {
        state.newDebateDraft.sideA = t.value;
      } else if (t.id === "df-side-b") {
        state.newDebateDraft.sideB = t.value;
      } else if (t.id === "df-text") {
        state.newDebateDraft.text = t.value;
      }
    });

    document.addEventListener("change", (e) => {
      const t = e.target;
      if (!t) return;
      if (t.id === "debate-sort-select") {
        state.debateSort = t.value;
        renderDebateArena();
      } else if (t.id === "df-category") {
        state.newDebateDraft.category = t.value;
      }
    });

    document.addEventListener("submit", async (e) => {
      const form = e.target;
      if (!form) return;

      if (form.id === "new-debate-form") {
        e.preventDefault();
        await submitNewDebate(state.newDebateDraft);
        return;
      }
      if (form.id === "debate-reply-form") {
        e.preventDefault();
        await submitDebateReply(form.dataset.debateId, state.replyStance, state.debateReplyDraft);
        return;
      }
      if (form.id === "yt-comment-form") {
        e.preventDefault();
        const ok = await submitProfileComment({ text: state.commentDraft, parentId: null });
        if (ok) {
          state.commentDraft = "";
          state.commentComposerFocused = false;
          renderProfileComments();
        }
        return;
      }
      if (form.dataset && form.dataset.cmtReplyForm) {
        e.preventDefault();
        const pid = form.dataset.cmtReplyForm;
        const ok = await submitProfileComment({ text: state.commentReplyDrafts[pid] || "", parentId: pid });
        if (ok) {
          delete state.commentReplyDrafts[pid];
          state.openCommentReplyFor = null;
          renderProfileComments();
        }
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (state.newDebateModalOpen) {
          state.newDebateModalOpen = false;
          renderDebateArena();
        }
        if (state.navMenuOpen) {
          state.navMenuOpen = false;
          renderGlobalAuthHeader();
        }
      }
    });
  }

  function unmountProfileComments() {
    unsubscribeCurrentProfileComments();
    state.profileTarget = null;
    state.profileComments = [];
  }

  function onRouteChange(route) {
    const clean = String(route || "").replace(/^#/, "").toLowerCase();
    if (clean === "debates" || clean === "comments") {
      renderDebateArena();
    }
    if (state.navMenuOpen) {
      state.navMenuOpen = false;
      renderGlobalAuthHeader();
    }
  }

  function init() {
    bindEvents();
    renderGlobalAuthHeader();
    renderDebateArena();
    initFirebase();
  }

  window.DebateHub = {
    firebaseConfig,
    FEATURED_PROMPTS,
    DEBATE_CATEGORIES,
    mountThread,
    unmountProfileComments,
    onRouteChange,
    refresh: renderDebateArena,
    refreshHeader: renderGlobalAuthHeader,
    makeSideSlug,
    signIn: handleSignIn,
    signOut: handleSignOut,
    getCurrentUser: () => state.currentUser,
    isAuthReady: () => state.authReady,
    isFirebaseConfigured: () => state.configured,
    isPollsLoaded: () => state.pollsLoaded,
    getPollsError: () => state.pollsError,
    getPollData: (docId) => {
      const cleanDocId = String(docId || "").replace(/[^a-zA-Z0-9_-]/g, "_");
      return state.pollsData[cleanDocId] || null;
    },
    getPollVoters: (docId) => {
      const cleanDocId = String(docId || "").replace(/[^a-zA-Z0-9_-]/g, "_");
      return state.pollsVoters[cleanDocId] || {};
    },
    castPollVote,
    isLeaderboardLoaded: () => state.leaderboardLoaded,
    getLeaderboardError: () => state.leaderboardError,
    getLeaderboardData: (charId) => {
      const cleanId = String(charId || "").replace(/[^a-zA-Z0-9_-]/g, "_");
      return state.leaderboardData[cleanId] || null;
    },
    getLeaderboardMap: () => state.leaderboardData,
    castLeaderboardVote,
    getTotals: () => {
      const threads = state.debatesRaw.filter((d) => !d.debateId && !d.parentId).length;
      return { roots: threads, replies: state.debatesRaw.length - threads, total: threads };
    },
    getThreadStats: () => ({ roots: 0, replies: 0, total: 0 })
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
