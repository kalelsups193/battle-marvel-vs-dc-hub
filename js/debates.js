/* ==========================================================================
   MARVEL vs DC BATTLE HUB — COMMUNITY COMMENTS & DEBATES
   Firebase Authentication (Google Sign-In) + Cloud Firestore (Real-Time)
   --------------------------------------------------------------------------
   - Anyone can READ all comments and debates across all devices in real time.
   - Only SIGNED-IN users (Google Sign-In) can post, reply, upvote, or delete
     their own posts.
   - Zero localStorage comments, zero Disqus, zero AI chatbot.

   >>> FIREBASE CONFIGURATION — PASTE YOUR PROJECT CREDENTIALS BELOW <<<
   1. Open Firebase Console: https://console.firebase.google.com/
   2. Project Settings -> General -> Your apps -> Web app -> firebaseConfig
   3. Replace the placeholder strings below with your real values.
   4. Enable Google Sign-In (Auth -> Sign-in method) & add your live domain
      under Auth -> Settings -> Authorized domains.
   5. Create Cloud Firestore & paste the Security Rules from the setup guide.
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
const MAX_TEXT_LEN = 2000;

(function () {
  "use strict";

  /* -------------------- Featured Debate Prompts (Visual Topic Cards) -------------------- */
  const FEATURED_PROMPTS = [
    {
      id: "prompt-cas-doom",
      category: "Peak Multiversal",
      accent: "cosmic",
      title: "Cosmic Armor Superman vs God Emperor Doom — Who wins?",
      summary: "Thought Robot's narrative adaptation versus Doom commanding the power of the Beyonders across Battleworld.",
      tags: ["#TeamSuperman", "#TeamDoom"],
      leftId: "superman",
      rightId: "doctor-doom",
      compareMode: "peak"
    },
    {
      id: "prompt-rkt-darkseid",
      category: "God-Tier Clash",
      accent: "dc",
      title: "Rune King Thor vs True Form Darkseid",
      summary: "All-Father omniscience beyond Those Who Sit Above in Shadow vs the Platonic shadow dragging down the multiverse.",
      tags: ["#TeamThor", "#TeamDarkseid"],
      leftId: "thor",
      rightId: "darkseid",
      compareMode: "peak"
    },
    {
      id: "prompt-presence-toaa",
      category: "Boundless / Omniversal",
      accent: "gold",
      title: "The Presence vs The One Above All",
      summary: "Two supreme creators standing outside canon, reality, and story itself—is this a true eternal stalemate?",
      tags: ["#TeamDC", "#TeamMarvel"],
      leftId: "the-presence",
      rightId: "the-one-above-all",
      compareMode: "peak"
    },
    {
      id: "prompt-sentry-superman",
      category: "Powerhouse Debate",
      accent: "marvel",
      title: "Sentry (Void-Merged) vs Superman",
      summary: "Unbound molecular manipulation and immortality vs yellow-sun endurance, speed, and unbreakable will.",
      tags: ["#TeamSentry", "#TeamSuperman"],
      leftId: "sentry",
      rightId: "superman",
      compareMode: "peak"
    },
    {
      id: "prompt-deadpool-deathstroke",
      category: "Inspired Rivalry",
      accent: "dc",
      title: "Deadpool vs Deathstroke — Strategy or Chaos?",
      summary: "Slade's Ikon suit and tactical mastery against Wade's relentless healing factor and unpredictable combat style.",
      tags: ["#TeamDeadpool", "#TeamDeathstroke"],
      leftId: "deadpool",
      rightId: "deathstroke",
      compareMode: "base"
    },
    {
      id: "prompt-necrosword-gauntlet",
      category: "Legendary Weapons",
      accent: "marvel",
      title: "All-Black the Necrosword vs The Infinity Gauntlet",
      summary: "The first symbiote blade that slays gods and Celestials vs six singularities rewriting an entire universe.",
      tags: ["#Necrosword", "#InfinityGauntlet"],
      leftId: null,
      rightId: null,
      routeTarget: "weapons"
    }
  ];

  /* -------------------- Module State -------------------- */
  let fbApp = null;
  let fbAuth = null;
  let fbDb = null;
  let unsubscribeAuth = null;
  let unsubscribeSnapshot = null;
  let firebaseInitialized = false;

  const state = {
    configured: false,
    authReady: false,
    currentUser: null,
    submitting: false,
    loadingComments: false,
    firestoreError: "",
    comments: [], // Array of docs from Firestore `comments` collection
    sectionFilter: "all", // all | debate | comment
    composerSection: "debate", // debate | comment
    sortBy: "newest", // newest | likes
    draftText: "",
    openReplyFor: null,
    replyDrafts: {}, // { [parentId]: string }
    pendingTopicNote: null // { title, hint }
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

  function makeSideSlug(name) {
    const clean = String(name || "Fighter")
      .replace(/\([^)]*\)/g, "")
      .replace(/[^A-Za-z0-9]+/g, "");
    return `#Team${clean || "Fighter"}`;
  }

  function isMobileBrowser() {
    const ua = String(navigator.userAgent || "");
    return /Android|iPhone|iPad|iPod|Mobile|Opera Mini|IEMobile/i.test(ua);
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
      return `${m} min${m === 1 ? "" : "s"} ago`;
    }
    const h = Math.floor(diffSec / 3600);
    if (h < 24) return `${h}h ago`;
    const d = Math.floor(h / 24);
    if (d === 1) return "1 day ago";
    if (d < 30) return `${d} days ago`;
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
      return "This domain isn't authorized in Firebase Auth. Add it under Authentication → Settings → Authorized domains.";
    }
    if (code === "auth/invalid-api-key") return "Invalid Firebase API key. Check firebaseConfig in js/debates.js.";
    if (code === "permission-denied") {
      return "Firestore permission denied. Verify you are signed in and pasted the Firestore Security Rules.";
    }
    if (code === "unavailable") return "Cloud Firestore is temporarily unreachable. Check your internet connection.";
    return (err && err.message) ? err.message : "Something went wrong talking to Firebase.";
  }

  /* -------------------- Firebase Initialization (Compat SDK v10.14.1) -------------------- */
  function initFirebase() {
    state.configured = isFirebaseConfigured();
    if (!state.configured) {
      state.authReady = true;
      state.loadingComments = false;
      renderDebatesSection();
      return;
    }

    if (firebaseInitialized) return;

    if (!isFirebaseSdkLoaded()) {
      state.authReady = false;
      state.loadingComments = false;
      state.firestoreError = "Firebase compat scripts failed to load. Check your network connection or ad-blocker and refresh the page.";
      renderDebatesSection();
      return;
    }

    state.firestoreError = "";
    state.loadingComments = true;
    renderDebatesSection();

    try {
      const firebase = window.firebase;
      fbApp = (firebase.apps && firebase.apps.length)
        ? firebase.app()
        : firebase.initializeApp(firebaseConfig);
      fbAuth = firebase.auth();
      fbDb = firebase.firestore();
      firebaseInitialized = true;

      // Finish mobile redirect sign-in cleanly if returning from Google
      fbAuth.getRedirectResult()
        .then((result) => {
          if (result && result.user) {
            toast("Signed in with Google! Comments & debates unlocked.", "success");
          }
        })
        .catch((err) => {
          if (err && err.code !== "auth/popup-closed-by-user") {
            toast(friendlyFirebaseError(err), "error");
          }
        });

      // Persistent Auth listener (never torn down on hash tab switches)
      if (!unsubscribeAuth) {
        unsubscribeAuth = fbAuth.onAuthStateChanged((user) => {
          state.currentUser = user || null;
          state.authReady = true;
          renderDebatesSection();
        });
      }

      // Persistent real-time Firestore snapshot listener on `comments`
      if (!unsubscribeSnapshot) {
        unsubscribeSnapshot = fbDb
          .collection(COLLECTION_NAME)
          .orderBy("createdAt", "asc")
          .onSnapshot(
            (snapshot) => {
              state.loadingComments = false;
              state.firestoreError = "";
              state.comments = snapshot.docs.map((docSnap) => {
                const d = docSnap.data() || {};
                return {
                  id: docSnap.id,
                  text: String(d.text || ""),
                  section: d.section === "comment" ? "comment" : "debate",
                  parentId: d.parentId || null,
                  authorName: String(d.authorName || "Marvel/DC Fan"),
                  authorPhoto: sanitizePhotoUrl(d.authorPhoto),
                  authorUid: String(d.authorUid || ""),
                  likes: Array.isArray(d.likes) ? d.likes : [],
                  createdAt: d.createdAt || null
                };
              });
              renderDebatesSection();
            },
            (err) => {
              state.loadingComments = false;
              state.firestoreError = friendlyFirebaseError(err);
              toast(state.firestoreError, "error");
              renderDebatesSection();
            }
          );
      }
    } catch (err) {
      state.authReady = false;
      state.loadingComments = false;
      state.firestoreError = `Could not initialize Firebase: ${friendlyFirebaseError(err)}`;
      renderDebatesSection();
    }
  }

  /* -------------------- Auth Actions -------------------- */
  async function handleSignIn() {
    if (!state.configured) {
      toast("Paste your Firebase credentials into firebaseConfig at the top of js/debates.js first.", "error");
      return;
    }
    if (!firebaseInitialized) {
      initFirebase();
    }
    if (!fbAuth || !state.authReady || !isFirebaseSdkLoaded()) {
      toast("Loading Auth... please wait a moment and try again.", "info");
      return;
    }

    const provider = new window.firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });

    // Prefer redirect directly on mobile browsers where popups are often blocked
    if (isMobileBrowser()) {
      try {
        await fbAuth.signInWithRedirect(provider);
      } catch (err) {
        toast(friendlyFirebaseError(err), "error");
      }
      return;
    }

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
      state.openReplyFor = null;
      toast("Signed out.", "info");
    } catch (err) {
      toast(friendlyFirebaseError(err), "error");
    }
  }

  /* -------------------- Firestore Write Actions -------------------- */
  async function submitPost({ text, section, parentId }) {
    if (!state.currentUser) {
      toast("Please sign in with Google to join the debate or post a comment.", "error");
      return false;
    }
    if (!fbDb || !state.configured || !isFirebaseSdkLoaded()) {
      toast("Configure firebaseConfig in js/debates.js to save posts to Cloud Firestore.", "error");
      return false;
    }
    const cleanText = String(text || "").trim();
    if (!cleanText) {
      toast("Please write a message before posting.", "error");
      return false;
    }
    if (cleanText.length > MAX_TEXT_LEN) {
      toast(`Message must be ${MAX_TEXT_LEN} characters or fewer.`, "error");
      return false;
    }

    state.submitting = true;
    renderDebatesSection();
    try {
      await fbDb.collection(COLLECTION_NAME).add({
        text: cleanText,
        section: section === "comment" ? "comment" : "debate",
        parentId: parentId || null,
        authorName: String(state.currentUser.displayName || "Marvel/DC Fan"),
        authorPhoto: sanitizePhotoUrl(state.currentUser.photoURL),
        authorUid: state.currentUser.uid,
        likes: [],
        createdAt: window.firebase.firestore.FieldValue.serverTimestamp()
      });
      toast(parentId ? "Reply posted!" : section === "comment" ? "Comment posted!" : "Debate started!", "success");
      return true;
    } catch (err) {
      toast(friendlyFirebaseError(err), "error");
      return false;
    } finally {
      state.submitting = false;
      renderDebatesSection();
    }
  }

  async function toggleLike(docId) {
    if (!state.currentUser) {
      toast("Please sign in with Google to upvote comments or debates.", "error");
      return;
    }
    if (!fbDb || !state.configured || !isFirebaseSdkLoaded()) return;

    const item = state.comments.find((c) => c.id === docId);
    if (!item) return;

    const uid = state.currentUser.uid;
    const alreadyLiked = Array.isArray(item.likes) && item.likes.includes(uid);
    const FieldValue = window.firebase.firestore.FieldValue;

    try {
      await fbDb.collection(COLLECTION_NAME).doc(docId).update({
        likes: alreadyLiked ? FieldValue.arrayRemove(uid) : FieldValue.arrayUnion(uid)
      });
    } catch (err) {
      toast(friendlyFirebaseError(err), "error");
    }
  }

  async function deletePost(docId) {
    if (!state.currentUser) {
      toast("Please sign in with Google first.", "error");
      return;
    }
    if (!fbDb || !state.configured || !isFirebaseSdkLoaded()) return;

    const item = state.comments.find((c) => c.id === docId);
    if (!item || item.authorUid !== state.currentUser.uid) {
      toast("You can only delete your own posts.", "error");
      return;
    }

    if (!window.confirm("Delete this post permanently? This cannot be undone.")) return;

    try {
      await fbDb.collection(COLLECTION_NAME).doc(docId).delete();
      toast("Post deleted.", "info");
    } catch (err) {
      toast(friendlyFirebaseError(err), "error");
    }
  }

  /* -------------------- Rendering -------------------- */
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
      <button type="button" class="fb-google-btn" id="fb-signin-btn" ${authLoading ? "disabled" : ""}>
        ${googleIconSvg()}
        <span>${authLoading ? "Loading Auth..." : "Sign in with Google to Comment / Debate"}</span>
      </button>`;
  }

  function renderConfigBannerHtml() {
    if (state.configured) return "";
    return `
      <div class="fb-setup-banner" id="fb-setup-banner" role="note">
        <div class="fb-setup-icon" aria-hidden="true">🔥</div>
        <div class="fb-setup-body">
          <h4>Firebase Credentials Needed to Go Live</h4>
          <p>Paste your project's <code>firebaseConfig</code> object into the top of <code>js/debates.js</code> to activate Google Sign-In and real-time Cloud Firestore sync on the <code>comments</code> collection.</p>
          <p class="fb-setup-sub">While placeholders remain, posting is safely locked and zero failing network requests are fired.</p>
        </div>
      </div>`;
  }

  function renderComposerHtml() {
    const isLoggedIn = Boolean(state.currentUser);
    const topicBanner = state.pendingTopicNote
      ? `
        <div class="fb-topic-focus" id="fb-topic-focus">
          <div>
            <span class="fb-topic-kicker">Suggested Topic</span>
            <strong>${escapeHtml(state.pendingTopicNote.title)}</strong>
            ${state.pendingTopicNote.hint ? `<span class="fb-topic-hint">${escapeHtml(state.pendingTopicNote.hint)}</span>` : ""}
          </div>
          <button type="button" class="fb-topic-clear" id="fb-topic-clear" aria-label="Clear suggested topic">&times;</button>
        </div>`
      : "";

    if (!isLoggedIn) {
      const authLoading = state.configured && (!state.authReady || !firebaseInitialized);
      return `
        ${topicBanner}
        <div class="fb-locked-composer" id="fb-locked-composer" role="region" aria-label="Sign in required to post">
          <div class="fb-locked-copy">
            <span class="fb-lock-icon" aria-hidden="true">🔒</span>
            <div>
              <strong>Please sign in with Google to join the debate or post a comment</strong>
              <p>Everyone can read all comments and debates below. Sign in to post new threads, reply, or upvote arguments.</p>
            </div>
          </div>
          <button type="button" class="fb-google-btn" id="fb-signin-composer-btn" ${authLoading ? "disabled" : ""}>
            ${googleIconSvg()}
            <span>${authLoading ? "Loading Auth..." : "Sign in with Google"}</span>
          </button>
          <div class="fb-disabled-preview" aria-hidden="true">
            <textarea class="fb-textarea" rows="2" disabled placeholder="Please sign in with Google to join the debate or post a comment..."></textarea>
            <button type="button" class="btn btn-primary btn-sm" disabled>Post</button>
          </div>
        </div>`;
    }

    const placeholder = state.composerSection === "debate"
      ? "Start a debate — who wins, what feats matter, and why?"
      : "Share your thoughts on any Marvel or DC hero, villain, movie, or weapon...";

    return `
      ${topicBanner}
      <form class="fb-composer-form" id="fb-composer-form" novalidate>
        <div class="fb-composer-top">
          <div class="segmented" role="group" aria-label="Post type">
            <button type="button" class="seg-btn ${state.composerSection === "debate" ? "active" : ""}" data-fb-section="debate">⚔️ Debate</button>
            <button type="button" class="seg-btn ${state.composerSection === "comment" ? "active" : ""}" data-fb-section="comment">💬 Comment</button>
          </div>
          <span class="fb-char-count" id="fb-char-count">${state.draftText.length} / ${MAX_TEXT_LEN}</span>
        </div>
        <textarea
          id="fb-composer-text"
          class="fb-textarea"
          rows="3"
          maxlength="${MAX_TEXT_LEN}"
          placeholder="${escapeHtml(placeholder)}"
          aria-label="Write your comment or debate"
          ${state.submitting ? "disabled" : ""}
        >${escapeHtml(state.draftText)}</textarea>
        <div class="fb-composer-foot">
          <span class="fb-posting-as">Posting publicly as <strong>${escapeHtml(state.currentUser.displayName || "Marvel/DC Fan")}</strong></span>
          <button type="submit" class="btn btn-primary btn-sm" ${state.submitting ? "disabled" : ""}>
            ${state.submitting ? "Posting…" : state.composerSection === "debate" ? "Start Debate" : "Post Comment"}
          </button>
        </div>
      </form>`;
  }

  function renderReplyHtml(reply) {
    const uid = state.currentUser ? state.currentUser.uid : "";
    const isOwner = Boolean(uid && reply.authorUid === uid);
    const liked = Boolean(uid && reply.likes.includes(uid));

    return `
      <div class="fb-reply-item" data-doc-id="${escapeHtml(reply.id)}">
        <div class="fb-post-head">
          ${renderAvatarHtml(reply.authorPhoto, reply.authorName, "fb-avatar--xs")}
          <div class="fb-post-author-wrap">
            <span class="fb-post-author">${escapeHtml(reply.authorName)}</span>
            <span class="fb-post-time">${escapeHtml(formatRelativeTime(reply.createdAt))}</span>
          </div>
          ${isOwner ? `<button type="button" class="fb-delete-btn" data-fb-delete="${escapeHtml(reply.id)}" aria-label="Delete reply">Delete</button>` : ""}
        </div>
        <p class="fb-post-text">${escapeHtml(reply.text)}</p>
        <div class="fb-post-actions">
          <button
            type="button"
            class="fb-action-btn ${liked ? "is-liked" : ""}"
            data-fb-like="${escapeHtml(reply.id)}"
            ${!state.currentUser ? 'aria-disabled="true" title="Sign in with Google to upvote"' : ""}
          >
            ▲ <span>${reply.likes.length}</span>
          </button>
        </div>
      </div>`;
  }

  function renderPostCardHtml(post, replies) {
    const uid = state.currentUser ? state.currentUser.uid : "";
    const isOwner = Boolean(uid && post.authorUid === uid);
    const liked = Boolean(uid && post.likes.includes(uid));
    const isReplyOpen = state.openReplyFor === post.id;
    const replyDraft = state.replyDrafts[post.id] || "";
    const badgeCls = post.section === "debate" ? "is-debate" : "is-comment";
    const badgeTxt = post.section === "debate" ? "Debate" : "Comment";

    return `
      <article class="fb-post-card ${badgeCls}" data-doc-id="${escapeHtml(post.id)}">
        <div class="fb-post-head">
          ${renderAvatarHtml(post.authorPhoto, post.authorName)}
          <div class="fb-post-author-wrap">
            <div class="fb-post-author-row">
              <span class="fb-post-author">${escapeHtml(post.authorName)}</span>
              <span class="fb-section-badge ${badgeCls}">${badgeTxt}</span>
            </div>
            <span class="fb-post-time">${escapeHtml(formatRelativeTime(post.createdAt))}</span>
          </div>
          ${isOwner ? `<button type="button" class="fb-delete-btn" data-fb-delete="${escapeHtml(post.id)}" aria-label="Delete post">Delete</button>` : ""}
        </div>
        <p class="fb-post-text">${escapeHtml(post.text)}</p>
        <div class="fb-post-actions">
          <button
            type="button"
            class="fb-action-btn ${liked ? "is-liked" : ""}"
            data-fb-like="${escapeHtml(post.id)}"
            ${!state.currentUser ? 'aria-disabled="true" title="Sign in with Google to upvote"' : ""}
          >
            ▲ Upvote <span>${post.likes.length}</span>
          </button>
          <button
            type="button"
            class="fb-action-btn"
            data-fb-reply-toggle="${escapeHtml(post.id)}"
            ${!state.currentUser ? 'aria-disabled="true" title="Sign in with Google to reply"' : ""}
          >
            ↩ Reply${replies.length ? ` (${replies.length})` : ""}
          </button>
        </div>

        ${
          isReplyOpen && state.currentUser
            ? `
            <form class="fb-reply-form" data-fb-reply-form="${escapeHtml(post.id)}" novalidate>
              <textarea
                class="fb-textarea fb-textarea--reply"
                rows="2"
                maxlength="${MAX_TEXT_LEN}"
                data-fb-reply-input="${escapeHtml(post.id)}"
                placeholder="Write a reply to ${escapeHtml(post.authorName)}..."
                ${state.submitting ? "disabled" : ""}
              >${escapeHtml(replyDraft)}</textarea>
              <div class="fb-reply-form-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-fb-reply-cancel="${escapeHtml(post.id)}">Cancel</button>
                <button type="submit" class="btn btn-primary btn-sm" ${state.submitting ? "disabled" : ""}>Post Reply</button>
              </div>
            </form>`
            : ""
        }

        ${
          replies.length
            ? `<div class="fb-replies-list">${replies.map((r) => renderReplyHtml(r)).join("")}</div>`
            : ""
        }
      </article>`;
  }

  function renderPromptCardsHtml() {
    return FEATURED_PROMPTS.map((p) => {
      const compareBtn = p.leftId && p.rightId
        ? `<button type="button" class="prompt-action-link" data-prompt-compare-left="${escapeHtml(p.leftId)}" data-prompt-compare-right="${escapeHtml(p.rightId)}" data-prompt-compare-mode="${escapeHtml(p.compareMode || "base")}">Compare Stats →</button>`
        : `<button type="button" class="prompt-action-link" data-prompt-route="${escapeHtml(p.routeTarget || "weapons")}">Explore Weapons →</button>`;

      return `
        <article class="featured-debate-card is-${escapeHtml(p.accent)}">
          <div class="prompt-card-top">
            <span class="prompt-category-pill">${escapeHtml(p.category)}</span>
            <div class="prompt-tags">
              ${p.tags.map((t) => `<span class="prompt-tag">${escapeHtml(t)}</span>`).join("")}
            </div>
          </div>
          <h3 class="prompt-card-title">${escapeHtml(p.title)}</h3>
          <p class="prompt-card-summary">${escapeHtml(p.summary)}</p>
          <div class="prompt-card-actions">
            <button type="button" class="btn btn-primary btn-sm" data-prompt-discuss="${escapeHtml(p.id)}">Join Debate ↓</button>
            ${compareBtn}
          </div>
        </article>`;
    }).join("");
  }

  function renderFeedHtml() {
    if (state.loadingComments && state.configured) {
      return `<div class="fb-empty-state">Loading live comments &amp; debates from Cloud Firestore…</div>`;
    }
    if (state.firestoreError) {
      return `<div class="fb-error-state" role="alert">${escapeHtml(state.firestoreError)}</div>`;
    }
    if (!state.configured) {
      return `
        <div class="fb-empty-state">
          <p><strong>No live Firestore database connected yet.</strong></p>
          <p>Once you paste <code>firebaseConfig</code> into <code>js/debates.js</code>, all real-time comments, debates, replies, and upvotes from every device will appear right here automatically.</p>
        </div>`;
    }

    const topLevel = state.comments.filter((c) => !c.parentId);
    const repliesByParent = new Map();
    state.comments.forEach((c) => {
      if (!c.parentId) return;
      if (!repliesByParent.has(c.parentId)) repliesByParent.set(c.parentId, []);
      repliesByParent.get(c.parentId).push(c);
    });

    let filtered = topLevel.filter((c) =>
      state.sectionFilter === "all" ? true : c.section === state.sectionFilter
    );

    filtered.sort((a, b) => {
      if (state.sortBy === "likes") {
        const diff = b.likes.length - a.likes.length;
        if (diff !== 0) return diff;
      }
      return getTimestampMs(b.createdAt) - getTimestampMs(a.createdAt);
    });

    if (!filtered.length) {
      return `
        <div class="fb-empty-state">
          <p>No ${state.sectionFilter === "all" ? "comments or debates" : `${state.sectionFilter}s`} yet. Be the first to start the conversation!</p>
        </div>`;
    }

    return filtered
      .map((post) => {
        const reps = (repliesByParent.get(post.id) || []).slice().sort(
          (a, b) => getTimestampMs(a.createdAt) - getTimestampMs(b.createdAt)
        );
        return renderPostCardHtml(post, reps);
      })
      .join("");
  }

  function renderDebatesSection() {
    const root = document.getElementById("debate-arena-root");
    if (!root) return;

    const topCount = state.comments.filter((c) => !c.parentId).length;
    const replyCount = state.comments.filter((c) => Boolean(c.parentId)).length;
    const countPill = document.getElementById("debates-count-pill");
    if (countPill) {
      countPill.textContent = state.configured
        ? `Live Firestore · ${topCount} posts · ${replyCount} replies`
        : "Firebase Setup Ready · Auth Locked";
    }

    const hubCount = document.getElementById("hub-comments-count");
    if (hubCount) {
      hubCount.textContent = state.configured && state.comments.length
        ? `${state.comments.length} live posts →`
        : "Sign In & Debate →";
    }

    // Preserve active focus/cursor while re-rendering on live snapshot updates
    const activeEl = document.activeElement;
    const activeId = activeEl && activeEl.id ? activeEl.id : null;
    const activeReplyAttr = activeEl && activeEl.dataset ? activeEl.dataset.fbReplyInput : null;
    const selStart = activeEl && typeof activeEl.selectionStart === "number" ? activeEl.selectionStart : null;
    const selEnd = activeEl && typeof activeEl.selectionEnd === "number" ? activeEl.selectionEnd : null;

    root.innerHTML = `
      <div class="featured-debates-section">
        <div class="featured-debates-head">
          <div>
            <span class="section-kicker">Hot Matchups &amp; Prompts</span>
            <h2 class="featured-debates-title">Featured Debate Topics</h2>
          </div>
          <span class="featured-debates-note">Pick a topic below and drop your verdict in the live Firestore feed.</span>
        </div>
        <div class="featured-debates-grid">
          ${renderPromptCardsHtml()}
        </div>
      </div>

      <section class="fb-shell" id="fb-debates-shell" aria-label="Firebase community comments and debates">
        <div class="fb-shell-head">
          <div>
            <span class="section-kicker">Real-Time Cloud Firestore</span>
            <h2 class="fb-shell-title">Comments &amp; Debates</h2>
            <p class="fb-shell-sub">Everyone can read live arguments across any device. Google Sign-In is required to post, reply, or upvote.</p>
          </div>
          <div class="fb-auth-slot">
            ${renderAuthBarHtml()}
          </div>
        </div>

        ${renderConfigBannerHtml()}
        ${renderComposerHtml()}

        <div class="fb-feed-toolbar">
          <div class="filter-group" role="group" aria-label="Filter community posts">
            <button type="button" class="filter-pill ${state.sectionFilter === "all" ? "active" : ""}" data-fb-filter="all">All (${topCount})</button>
            <button type="button" class="filter-pill ${state.sectionFilter === "debate" ? "active" : ""}" data-fb-filter="debate">Debates</button>
            <button type="button" class="filter-pill ${state.sectionFilter === "comment" ? "active" : ""}" data-fb-filter="comment">Comments</button>
          </div>
          <div class="sort-wrap">
            <label for="fb-sort-select" class="sort-label">Sort:</label>
            <select id="fb-sort-select" class="select-control" aria-label="Sort comments and debates">
              <option value="newest" ${state.sortBy === "newest" ? "selected" : ""}>Newest First</option>
              <option value="likes" ${state.sortBy === "likes" ? "selected" : ""}>Most Upvoted</option>
            </select>
          </div>
        </div>

        <div class="fb-feed-list" id="fb-feed-list" aria-live="polite">
          ${renderFeedHtml()}
        </div>
      </section>
    `;

    // Restore focus if the user was actively typing when a snapshot arrived
    if (activeId === "fb-composer-text") {
      const ta = document.getElementById("fb-composer-text");
      if (ta && !ta.disabled) {
        ta.focus();
        if (selStart !== null && selEnd !== null) ta.setSelectionRange(selStart, selEnd);
      }
    } else if (activeReplyAttr) {
      const rta = root.querySelector(`[data-fb-reply-input="${CSS.escape(activeReplyAttr)}"]`);
      if (rta && !rta.disabled) {
        rta.focus();
        if (selStart !== null && selEnd !== null) rta.setSelectionRange(selStart, selEnd);
      }
    }
  }

  function scrollToComposer(topic) {
    if (topic) {
      state.pendingTopicNote = topic;
      state.composerSection = "debate";
      if (state.currentUser && !state.draftText.trim()) {
        state.draftText = `[${topic.title}] `;
      }
      renderDebatesSection();
    }
    const shell = document.getElementById("fb-debates-shell");
    if (shell) {
      shell.scrollIntoView({ behavior: "smooth", block: "start" });
      shell.classList.remove("is-highlighted");
      void shell.offsetWidth;
      shell.classList.add("is-highlighted");
    }
    if (state.currentUser) {
      setTimeout(() => {
        const ta = document.getElementById("fb-composer-text");
        if (ta) {
          ta.focus();
          ta.setSelectionRange(ta.value.length, ta.value.length);
        }
      }, 280);
    }
  }

  function closeOpenModals() {
    document.querySelectorAll(".modal-backdrop.open").forEach((m) => {
      m.classList.remove("open");
      m.setAttribute("aria-hidden", "true");
    });
    document.body.classList.remove("modal-open");
  }

  /* -------------------- Compact CTA Cards Inside Modals / Compare / Polls -------------------- */
  function mountThread(containerEl, opts) {
    if (!containerEl) return;
    const cfg = opts || {};
    const heading = cfg.heading || "Join the Live Debate";
    const title = cfg.topicTitle || heading;
    const hint = cfg.sideOptions && cfg.sideOptions.length
      ? `Suggested tags: ${cfg.sideOptions.slice(0, 3).join(" · ")}`
      : "Sign in with Google to post, reply, or upvote in real time.";

    containerEl.innerHTML = `
      <div class="fb-inline-cta ${cfg.compact ? "is-compact" : ""}">
        <div class="fb-inline-cta-copy">
          <span class="fb-inline-kicker">Firebase Auth + Firestore Live Feed</span>
          <h4>${escapeHtml(heading)}</h4>
          <p>${escapeHtml(hint)}</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-open-fb-topic="${escapeHtml(title)}" data-open-fb-hint="${escapeHtml(hint)}">
          Join Live Debate →
        </button>
      </div>`;
  }

  /* -------------------- Delegated Event Handlers -------------------- */
  function bindEvents() {
    document.addEventListener("click", (e) => {
      // Google Sign-In buttons
      if (e.target.closest("#fb-signin-btn") || e.target.closest("#fb-signin-composer-btn")) {
        handleSignIn();
        return;
      }
      if (e.target.closest("#fb-signout-btn")) {
        handleSignOut();
        return;
      }

      // Composer section toggle (Debate vs Comment)
      const secBtn = e.target.closest("[data-fb-section]");
      if (secBtn) {
        state.composerSection = secBtn.dataset.fbSection === "comment" ? "comment" : "debate";
        renderDebatesSection();
        return;
      }

      // Feed filter pills (All / Debates / Comments)
      const filterBtn = e.target.closest("[data-fb-filter]");
      if (filterBtn) {
        state.sectionFilter = filterBtn.dataset.fbFilter || "all";
        renderDebatesSection();
        return;
      }

      // Upvote button
      const likeBtn = e.target.closest("[data-fb-like]");
      if (likeBtn) {
        toggleLike(likeBtn.dataset.fbLike);
        return;
      }

      // Delete own post button
      const delBtn = e.target.closest("[data-fb-delete]");
      if (delBtn) {
        deletePost(delBtn.dataset.fbDelete);
        return;
      }

      // Reply toggle
      const repToggle = e.target.closest("[data-fb-reply-toggle]");
      if (repToggle) {
        if (!state.currentUser) {
          toast("Please sign in with Google to reply to comments or debates.", "error");
          return;
        }
        const id = repToggle.dataset.fbReplyToggle;
        state.openReplyFor = state.openReplyFor === id ? null : id;
        renderDebatesSection();
        return;
      }

      // Reply cancel
      const repCancel = e.target.closest("[data-fb-reply-cancel]");
      if (repCancel) {
        state.openReplyFor = null;
        renderDebatesSection();
        return;
      }

      // Clear suggested topic banner
      if (e.target.closest("#fb-topic-clear")) {
        state.pendingTopicNote = null;
        renderDebatesSection();
        return;
      }

      // Featured prompt "Join Debate"
      const discussBtn = e.target.closest("[data-prompt-discuss]");
      if (discussBtn) {
        const prompt = FEATURED_PROMPTS.find((p) => p.id === discussBtn.dataset.promptDiscuss);
        if (prompt) {
          scrollToComposer({
            title: prompt.title,
            hint: `Pick a side: ${prompt.tags.join(" vs ")}`
          });
        }
        return;
      }

      // Featured prompt "Compare Stats"
      const cmpBtn = e.target.closest("[data-prompt-compare-left]");
      if (cmpBtn) {
        const leftId = cmpBtn.dataset.promptCompareLeft;
        const rightId = cmpBtn.dataset.promptCompareRight;
        const mode = cmpBtn.dataset.promptCompareMode || "base";
        if (window.BattleHubActions && typeof window.BattleHubActions.openArena === "function") {
          window.BattleHubActions.openArena(leftId, rightId, mode);
        } else {
          window.location.hash = "#compare";
        }
        return;
      }

      // Featured prompt route jump (Weapons)
      const routeBtn = e.target.closest("[data-prompt-route]");
      if (routeBtn) {
        window.location.hash = `#${routeBtn.dataset.promptRoute}`;
        return;
      }

      // Inline modal / compare / poll CTA -> jump to #debates
      const jumpBtn = e.target.closest("[data-open-fb-topic]");
      if (jumpBtn) {
        closeOpenModals();
        const topic = {
          title: jumpBtn.dataset.openFbTopic || "General Marvel vs DC Debate",
          hint: jumpBtn.dataset.openFbHint || ""
        };
        if (window.location.hash !== "#debates") {
          window.location.hash = "#debates";
        }
        setTimeout(() => scrollToComposer(topic), 100);
      }
    });

    // Save draft text without losing it across live snapshot updates
    document.addEventListener("input", (e) => {
      if (e.target && e.target.id === "fb-composer-text") {
        state.draftText = e.target.value;
        const cnt = document.getElementById("fb-char-count");
        if (cnt) cnt.textContent = `${state.draftText.length} / ${MAX_TEXT_LEN}`;
      } else if (e.target && e.target.dataset && e.target.dataset.fbReplyInput) {
        state.replyDrafts[e.target.dataset.fbReplyInput] = e.target.value;
      }
    });

    document.addEventListener("change", (e) => {
      if (e.target && e.target.id === "fb-sort-select") {
        state.sortBy = e.target.value === "likes" ? "likes" : "newest";
        renderDebatesSection();
      }
    });

    document.addEventListener("submit", async (e) => {
      if (e.target && e.target.id === "fb-composer-form") {
        e.preventDefault();
        const ok = await submitPost({
          text: state.draftText,
          section: state.composerSection,
          parentId: null
        });
        if (ok) {
          state.draftText = "";
          state.pendingTopicNote = null;
          renderDebatesSection();
        }
        return;
      }

      if (e.target && e.target.dataset && e.target.dataset.fbReplyForm) {
        e.preventDefault();
        const parentId = e.target.dataset.fbReplyForm;
        const ok = await submitPost({
          text: state.replyDrafts[parentId] || "",
          section: "comment",
          parentId
        });
        if (ok) {
          delete state.replyDrafts[parentId];
          state.openReplyFor = null;
          renderDebatesSection();
        }
      }
    });
  }

  /* -------------------- Public API -------------------- */
  function onRouteChange(route) {
    const clean = String(route || "").replace(/^#/, "").toLowerCase();
    if (clean === "debates" || clean === "comments") {
      // Keep the existing auth/snapshot listeners alive — just ensure DOM is synced
      renderDebatesSection();
    }
  }

  function init() {
    bindEvents();
    renderDebatesSection();
    initFirebase();
  }

  window.DebateHub = {
    firebaseConfig,
    FEATURED_PROMPTS,
    mountThread,
    onRouteChange,
    refresh: renderDebatesSection,
    makeSideSlug,
    signIn: handleSignIn,
    signOut: handleSignOut,
    getTotals: () => {
      const roots = state.comments.filter((c) => !c.parentId).length;
      const replies = state.comments.length - roots;
      return { roots, replies, total: state.comments.length };
    },
    getThreadStats: () => ({ roots: 0, replies: 0, total: 0 })
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
