/* ==========================================================================
   MARVEL vs DC BATTLE HUB — MINIATURE SUPERHERO INTRO & PROFILE CAMEOS
   --------------------------------------------------------------------------
   - GPU-accelerated (transform + opacity), CSS/SVG-driven, pointer-events:none
   - Never blocks clicks, scrolling, or existing website features
   - Randomly picks Spider-Man, Batman (Bat-Signal -> entry), or Superman
     on every page load (~3.5s stunt + "Hey everyone!" comic bubble)
   - Discreet bottom-left Replay + Enable/Disable toggle saved in localStorage
   - Miniature "Hello!" avatar cameo whenever any Character Profile modal opens
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY_DISABLED = "battlehub_intro_disabled_v1";
  const STUNTS = ["spiderman", "batman", "superman"];
  const STUNT_DURATION_MS = 3550;
  const CAMEO_DURATION_MS = 1480;

  let activeStuntTimer = null;
  let activeCameoTimer = null;
  let lastStunt = null;

  /* -------------------- localStorage Preference Helpers -------------------- */
  function isIntroDisabled() {
    try {
      return localStorage.getItem(STORAGE_KEY_DISABLED) === "1";
    } catch {
      return false;
    }
  }

  function setIntroDisabled(disabled) {
    try {
      localStorage.setItem(STORAGE_KEY_DISABLED, disabled ? "1" : "0");
    } catch {
      // Ignore storage errors
    }
    syncControlButtons();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function notify(msg) {
    if (typeof window.showBattleHubToast === "function") {
      window.showBattleHubToast(msg, "info");
    }
  }

  function getGreetingForCharacter(c) {
    const align = String((c && c.alignment) || "").toLowerCase();
    if (align.includes("cosmic") || align.includes("entity")) {
      const lines = ["Greetings, mortal.", "Hello, traveler.", "Greetings!"];
      return { text: lines[Math.floor(Math.random() * lines.length)], theme: "cosmic" };
    }
    if (align.includes("villain")) {
      const lines = ["Hello...", "You dare?", "We meet again..."];
      return { text: lines[Math.floor(Math.random() * lines.length)], theme: "villain" };
    }
    const lines = ["Hello!", "Hey!", "Hey there!"];
    return { text: lines[Math.floor(Math.random() * lines.length)], theme: "hero" };
  }

  /* -------------------- Stylized Miniature SVG Artwork -------------------- */
  function spiderManSvg() {
    return `
      <svg class="stunt-svg" viewBox="0 0 96 112" width="84" height="98" aria-hidden="true">
        <!-- Shoulders/Arms (hanging upside down) -->
        <path d="M22 30 Q48 16 74 30 L68 58 Q48 64 28 58 Z" fill="#0d47a1" stroke="#080a10" stroke-width="3"/>
        <path d="M36 22 Q48 14 60 22 L56 54 L40 54 Z" fill="#e62429" stroke="#080a10" stroke-width="2.5"/>
        <!-- Mini Chest Emblem -->
        <circle cx="48" cy="36" r="4.5" fill="#111"/>
        <path d="M40 31 L48 36 L56 31 M40 41 L48 36 L56 41" stroke="#111" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <!-- Cute Hands waving -->
        <circle cx="19" cy="37" r="7" fill="#e62429" stroke="#080a10" stroke-width="2.5"/>
        <circle cx="77" cy="37" r="7" fill="#e62429" stroke="#080a10" stroke-width="2.5"/>
        <!-- Chibi Head (upside down) -->
        <ellipse cx="48" cy="74" rx="23" ry="26" fill="#e62429" stroke="#080a10" stroke-width="3"/>
        <!-- Web lines on mask -->
        <path d="M48 48 V100 M25 74 H71 M31 56 Q48 74 65 92 M65 56 Q48 74 31 92" stroke="rgba(10,12,18,0.45)" stroke-width="1.4" fill="none"/>
        <!-- Expressive white lenses (inverted smile feel) -->
        <path d="M29 73 Q37 64 45 73 Q37 83 29 73 Z" fill="#ffffff" stroke="#080a10" stroke-width="3"/>
        <path d="M51 73 Q59 64 67 73 Q59 83 51 73 Z" fill="#ffffff" stroke="#080a10" stroke-width="3"/>
      </svg>`;
  }

  function batSignalSvg() {
    return `
      <svg class="bat-signal-svg" viewBox="0 0 120 120" width="110" height="110" aria-hidden="true">
        <defs>
          <radialGradient id="batBeamGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fff9c4" stop-opacity="0.98"/>
            <stop offset="68%" stop-color="#f5c542" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.18"/>
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="52" fill="url(#batBeamGrad)"/>
        <circle cx="60" cy="60" r="44" fill="none" stroke="rgba(17,24,39,0.22)" stroke-width="2"/>
        <!-- Classic Bat Emblem -->
        <path d="M60 44 L64 52 L72 48 L75 56 Q87 50 96 58 Q84 62 79 72 Q71 67 66 75 Q62 71 60 79 Q58 71 54 75 Q49 67 41 72 Q36 62 24 58 Q33 50 45 56 L48 48 L56 52 Z" fill="#0b0d14"/>
      </svg>`;
  }

  function batmanSvg() {
    return `
      <svg class="stunt-svg" viewBox="0 0 120 112" width="104" height="96" aria-hidden="true">
        <!-- Fluttering Cape -->
        <path class="bat-cape" d="M22 46 Q6 68 10 92 Q28 80 38 92 Q50 78 60 94 Q70 78 82 92 Q92 80 110 92 Q114 68 98 46 L76 42 L44 42 Z" fill="#111827" stroke="#020617" stroke-width="2.6"/>
        <!-- Body -->
        <path d="M40 46 Q60 40 80 46 L75 78 Q60 82 45 78 Z" fill="#1f2937" stroke="#020617" stroke-width="2.6"/>
        <!-- Gold Utility Belt -->
        <rect x="44" y="68" width="32" height="6" rx="2.5" fill="#f5b841" stroke="#020617" stroke-width="1.5"/>
        <!-- Bat Chest Symbol -->
        <ellipse cx="60" cy="56" rx="10" ry="6" fill="#f5b841"/>
        <path d="M52 56 Q56 53 60 56 Q64 53 68 56 Q64 59 60 58 Q56 59 52 56 Z" fill="#0b0d14"/>
        <!-- Cowl & Ears -->
        <path d="M42 40 L40 16 L51 28 Q60 25 69 28 L80 16 L78 40 Q60 50 42 40 Z" fill="#0f172a" stroke="#020617" stroke-width="2.6"/>
        <!-- Glowing White Eyes -->
        <polygon points="48,33 56,35 50,38" fill="#f8fafc"/>
        <polygon points="72,33 64,35 70,38" fill="#f8fafc"/>
        <!-- Mouth -->
        <path d="M53 41 Q60 44 67 41" fill="#e5c1a1" stroke="#020617" stroke-width="1.5"/>
      </svg>`;
  }

  function supermanSvg() {
    return `
      <svg class="stunt-svg" viewBox="0 0 130 104" width="114" height="90" aria-hidden="true">
        <!-- Flowing Red Cape -->
        <path class="supes-cape" d="M56 38 Q22 24 6 44 Q18 58 6 70 Q34 74 62 56 Z" fill="#e62429" stroke="#7f1d1d" stroke-width="2.2"/>
        <!-- Flying Body (angled forward) -->
        <path d="M46 58 Q66 36 96 42 L90 60 Q68 68 46 66 Z" fill="#0476f2" stroke="#0a1628" stroke-width="2.4"/>
        <!-- Boots & Trunks -->
        <rect x="40" y="57" width="15" height="10" rx="4" fill="#e62429" stroke="#0a1628" stroke-width="2"/>
        <rect x="28" y="61" width="14" height="7" rx="3" fill="#e62429" stroke="#0a1628" stroke-width="2"/>
        <!-- Yellow Belt -->
        <rect x="52" y="54" width="6" height="12" rx="2" transform="rotate(-12 55 60)" fill="#f5b841"/>
        <!-- Diamond S Crest -->
        <polygon points="77,46 86,46 88,52 81,58 74,52" fill="#f5b841" stroke="#e62429" stroke-width="2"/>
        <!-- Outstretched Fist -->
        <circle cx="109" cy="39" r="6" fill="#f1c7a5" stroke="#0a1628" stroke-width="2"/>
        <line x1="91" y1="45" x2="104" y2="40" stroke="#0476f2" stroke-width="9" stroke-linecap="round"/>
        <!-- Head & Iconic Curl -->
        <circle cx="94" cy="34" r="14" fill="#f1c7a5" stroke="#0a1628" stroke-width="2.4"/>
        <path d="M81 32 Q84 18 98 19 Q107 20 107 30 Q99 25 91 27 Q88 30 92 31" fill="#0f172a"/>
        <!-- Smile & Eyes -->
        <circle cx="95" cy="33" r="1.8" fill="#0f172a"/>
        <circle cx="102" cy="33" r="1.8" fill="#0f172a"/>
        <path d="M94 39 Q99 42 103 38" stroke="#7c2d12" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      </svg>`;
  }

  /* -------------------- Overlay Stage Helpers -------------------- */
  function getStage() {
    let stage = document.getElementById("intro-stunt-stage");
    if (!stage) {
      stage = document.createElement("div");
      stage.id = "intro-stunt-stage";
      stage.className = "intro-stunt-stage";
      stage.setAttribute("aria-hidden", "true");
      document.body.appendChild(stage);
    }
    return stage;
  }

  function clearStunt() {
    if (activeStuntTimer) {
      clearTimeout(activeStuntTimer);
      activeStuntTimer = null;
    }
    const stage = document.getElementById("intro-stunt-stage");
    if (stage) stage.innerHTML = "";
  }

  function playStunt(forcedHero) {
    clearStunt();
    const stage = getStage();

    let hero = forcedHero;
    if (!STUNTS.includes(hero)) {
      const pool = STUNTS.length > 1 ? STUNTS.filter((h) => h !== lastStunt) : STUNTS;
      hero = pool[Math.floor(Math.random() * pool.length)];
    }
    lastStunt = hero;
    const greeting = Math.random() < 0.5 ? "Hey everyone!" : "Hi everyone!";

    if (hero === "spiderman") {
      stage.innerHTML = `
        <div class="stunt-spidey">
          <div class="spidey-web-line"></div>
          <div class="spidey-swing-wrap">
            ${spiderManSvg()}
            <div class="stunt-bubble bubble-marvel">${greeting}</div>
          </div>
        </div>`;
    } else if (hero === "batman") {
      stage.innerHTML = `
        <div class="stunt-batman">
          <div class="bat-signal-wrap">${batSignalSvg()}</div>
          <div class="batman-entry-wrap">
            <div class="bat-smoke-puff"></div>
            ${batmanSvg()}
            <div class="stunt-bubble bubble-batman">${greeting}</div>
          </div>
        </div>`;
    } else {
      stage.innerHTML = `
        <div class="stunt-superman">
          <div class="supes-trail"></div>
          <div class="supes-hero-wrap">
            ${supermanSvg()}
            <div class="stunt-bubble bubble-dc">${greeting}</div>
          </div>
        </div>`;
    }

    activeStuntTimer = setTimeout(clearStunt, STUNT_DURATION_MS);
    return hero;
  }

  /* -------------------- Profile Click "Hello!" Cameo -------------------- */
  function clearCameo() {
    if (activeCameoTimer) {
      clearTimeout(activeCameoTimer);
      activeCameoTimer = null;
    }
    const existing = document.getElementById("profile-cameo-popup");
    if (existing) existing.remove();
  }

  function showCameo(character) {
    if (!character) return;
    clearCameo();

    const greeting = getGreetingForCharacter(character);
    const name = String(character.name || "Hero");
    const imgUrl = String(character.imageUrl || "");
    const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "?";

    const cameo = document.createElement("div");
    cameo.id = "profile-cameo-popup";
    cameo.className = `profile-cameo is-${greeting.theme}`;
    cameo.setAttribute("aria-hidden", "true");
    cameo.innerHTML = `
      <div class="cameo-bubble">${escapeHtml(greeting.text)}</div>
      <div class="cameo-avatar-wrap">
        <img src="${escapeHtml(imgUrl)}" alt="" loading="eager" referrerpolicy="no-referrer">
        <span class="cameo-avatar-fallback" style="display:none;">${escapeHtml(initials)}</span>
      </div>`;

    const img = cameo.querySelector("img");
    const fallback = cameo.querySelector(".cameo-avatar-fallback");
    if (img) {
      img.addEventListener("error", () => {
        img.style.display = "none";
        if (fallback) fallback.style.display = "flex";
      });
    }

    document.body.appendChild(cameo);
    activeCameoTimer = setTimeout(clearCameo, CAMEO_DURATION_MS);
  }

  /* -------------------- Discreet Controls (Replay + Disable Toggle) -------------------- */
  function syncControlButtons() {
    const toggleBtn = document.getElementById("btn-toggle-intro");
    if (!toggleBtn) return;
    const disabled = isIntroDisabled();
    toggleBtn.classList.toggle("is-muted", disabled);
    toggleBtn.setAttribute("aria-pressed", String(disabled));
    toggleBtn.title = disabled ? "Opening intro disabled — click to enable" : "Disable opening intro on reload";
    toggleBtn.setAttribute("aria-label", disabled ? "Enable opening intro animation" : "Disable opening intro animation");
    const lbl = toggleBtn.querySelector(".intro-toggle-label");
    if (lbl) lbl.textContent = disabled ? "Intro Off" : "Intro On";
  }

  function bindControls() {
    const replayBtn = document.getElementById("btn-replay-intro");
    const toggleBtn = document.getElementById("btn-toggle-intro");

    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        const picked = playStunt();
        notify(`Replaying ${picked === "spiderman" ? "Spider-Man" : picked === "batman" ? "Batman" : "Superman"} intro!`);
      });
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const nextDisabled = !isIntroDisabled();
        setIntroDisabled(nextDisabled);
        if (nextDisabled) {
          clearStunt();
          notify("Opening intro turned off on future reloads.");
        } else {
          notify("Opening intro turned back on!");
        }
      });
    }

    syncControlButtons();
  }

  function init() {
    bindControls();
    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isIntroDisabled() && !prefersReduced) {
      // Slight delay so initial paint settles smoothly before the hero arrives
      setTimeout(() => playStunt(), 320);
    }
  }

  window.IntroStunts = {
    play: playStunt,
    clear: clearStunt,
    showCameo,
    clearCameo,
    isDisabled: isIntroDisabled,
    setDisabled: setIntroDisabled,
    STORAGE_KEY_DISABLED
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
