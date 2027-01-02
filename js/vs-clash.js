/* ==========================================================================
   MARVEL vs DC BATTLE HUB — CINEMATIC 2.5s "VS CLASH" FACE-OFF OVERLAY
   --------------------------------------------------------------------------
   - GPU-accelerated pure CSS keyframes/transforms (transform + opacity)
   - Dual diagonal split-screen slide-in (0.0s – 0.6s)
   - Metallic/neon VS slam + screen shake + lightning flash + 24 sparks (0.6s – 1.8s)
   - Smooth shatter/slide-out reveal (1.8s – 2.5s)
   - Skip button, click-anywhere-to-skip, Escape key, & prefers-reduced-motion
   - Responsive: Left-vs-Right on desktop/tablet, Top-vs-Bottom on mobile (<=680px)
   ========================================================================== */

(function () {
  "use strict";

  const TOTAL_DURATION_MS = 2500;
  const EXIT_START_MS = 1850;
  const SPARK_COUNT = 24;

  let activeOverlay = null;
  let exitTimer = null;
  let finishTimer = null;
  let activeKeyHandler = null;
  let prevBodyOverflow = "";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function prefersReducedMotion() {
    try {
      return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch {
      return false;
    }
  }

  function getFighterAura(c) {
    const align = String((c && c.alignment) || "").toLowerCase();
    const uni = String((c && c.universe) || "").toLowerCase();
    const tier = String((c && c.tier) || "").toLowerCase();

    if (align.includes("cosmic") || align.includes("entity") || tier.includes("boundless") || tier.includes("outerversal")) {
      return { primary: "#c084fc", secondary: "#f5b841", glow: "rgba(192, 132, 252, 0.72)", cls: "aura-cosmic" };
    }
    if (align.includes("villain")) {
      if (uni === "marvel") {
        return { primary: "#ef4444", secondary: "#a855f7", glow: "rgba(239, 68, 68, 0.72)", cls: "aura-villain-marvel" };
      }
      return { primary: "#a855f7", secondary: "#ef4444", glow: "rgba(168, 85, 247, 0.72)", cls: "aura-villain-dc" };
    }
    if (align.includes("antihero")) {
      return uni === "marvel"
        ? { primary: "#f97316", secondary: "#ef4444", glow: "rgba(249, 115, 22, 0.68)", cls: "aura-antihero" }
        : { primary: "#38bdf8", secondary: "#f59e0b", glow: "rgba(56, 189, 248, 0.68)", cls: "aura-antihero" };
    }
    if (uni === "marvel") {
      return { primary: "#e62429", secondary: "#f5c542", glow: "rgba(230, 36, 41, 0.72)", cls: "aura-marvel" };
    }
    return { primary: "#0476f2", secondary: "#f5c542", glow: "rgba(4, 118, 242, 0.75)", cls: "aura-dc" };
  }

  function getPowerTierLabel(c, mode) {
    if (mode === "peak" && c && c.strongestForm && c.strongestForm.powerScale) {
      return String(c.strongestForm.powerScale).split("/")[0].trim();
    }
    const raw = String((c && c.tier) || "Hero").trim();
    if (/boundless/i.test(raw)) return "Boundless / Omniversal";
    if (/outerversal/i.test(raw)) return "Outerversal";
    if (/multiversal/i.test(raw)) return "Multiversal";
    if (/cosmic|omega/i.test(raw)) return "Cosmic / Omega";
    if (/universal/i.test(raw)) return "Universal";
    if (/planetary/i.test(raw)) return "Planetary";
    if (/street/i.test(raw)) return "Street Level";
    return raw;
  }

  function buildTagline(left, right, mode) {
    if (mode === "peak") return "PEAK FORMS UNLEASHED — WHO PREVAILS?";
    const lTier = String((left && left.tier) || "").toLowerCase();
    const rTier = String((right && right.tier) || "").toLowerCase();
    const lAlign = String((left && left.alignment) || "").toLowerCase();
    const rAlign = String((right && right.alignment) || "").toLowerCase();

    if ((/outerversal|boundless|cosmic|multiversal/.test(lTier)) && (/outerversal|boundless|cosmic|multiversal/.test(rTier))) {
      return "MULTIVERSE-SHATTERING CLASH";
    }
    if (lAlign.includes("hero") && rAlign.includes("villain") || lAlign.includes("villain") && rAlign.includes("hero")) {
      return "LIGHT VS DARKNESS — WHO PREVAILS?";
    }
    if (lAlign.includes("villain") && rAlign.includes("villain")) {
      return "ONLY ONE TYRANT SURVIVES";
    }
    if (left.universe !== right.universe) {
      return "MARVEL VS DC — WHO PREVAILS?";
    }
    return "TITANS COLLIDE — WHO PREVAILS?";
  }

  function buildSparksHtml(leftColor, rightColor) {
    let html = "";
    for (let i = 0; i < SPARK_COUNT; i++) {
      const angle = (Math.PI * 2 * i) / SPARK_COUNT + ((i % 3) - 1) * 0.08;
      const dist = 110 + (i % 4) * 58;
      const sx = Math.round(Math.cos(angle) * dist);
      const sy = Math.round(Math.sin(angle) * dist);
      const size = 4 + (i % 3) * 3;
      const color = i % 3 === 0 ? "#ffffff" : i % 2 === 0 ? leftColor : rightColor;
      const delay = (i % 5) * 0.018;
      const rot = Math.round((angle * 180) / Math.PI);
      html += `<span class="vsc-spark" style="--sx:${sx}px;--sy:${sy}px;--sc:${color};--ss:${size}px;--sd:${delay}s;--sr:${rot}deg;"></span>`;
    }
    return html;
  }

  function lightningBoltSvg() {
    return `
      <svg class="vsc-lightning-svg" viewBox="0 0 1200 720" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <filter id="vsc-bolt-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <polyline class="vsc-bolt-path" filter="url(#vsc-bolt-glow)"
          points="700,0 622,155 660,180 582,360 638,386 558,560 598,582 505,720"
          fill="none" stroke="#ffffff" stroke-width="5" stroke-linejoin="round"/>
        <polyline class="vsc-bolt-path vsc-bolt-secondary" filter="url(#vsc-bolt-glow)"
          points="600,360 440,290 410,315 260,260"
          fill="none" stroke="#fde68a" stroke-width="3" stroke-linejoin="round"/>
        <polyline class="vsc-bolt-path vsc-bolt-secondary" filter="url(#vsc-bolt-glow)"
          points="600,360 760,415 795,392 945,445"
          fill="none" stroke="#93c5fd" stroke-width="3" stroke-linejoin="round"/>
      </svg>`;
  }

  function cleanup(immediate) {
    if (exitTimer) {
      clearTimeout(exitTimer);
      exitTimer = null;
    }
    if (finishTimer) {
      clearTimeout(finishTimer);
      finishTimer = null;
    }
    if (activeKeyHandler) {
      document.removeEventListener("keydown", activeKeyHandler);
      activeKeyHandler = null;
    }
    if (activeOverlay) {
      const node = activeOverlay;
      activeOverlay = null;
      if (immediate) {
        node.remove();
        document.body.style.overflow = prevBodyOverflow;
      } else {
        node.classList.add("is-exiting");
        setTimeout(() => {
          node.remove();
          if (!activeOverlay) document.body.style.overflow = prevBodyOverflow;
        }, 280);
      }
    }
  }

  function play(leftChar, rightChar, opts) {
    if (!leftChar || !rightChar) return;
    if (prefersReducedMotion()) return;

    const options = opts || {};
    const mode = options.mode === "peak" ? "peak" : "base";

    // Restart cleanly if user triggers a rapid new matchup
    cleanup(true);

    const auraL = getFighterAura(leftChar);
    const auraR = getFighterAura(rightChar);
    const tierL = getPowerTierLabel(leftChar, mode);
    const tierR = getPowerTierLabel(rightChar, mode);
    const leftName = mode === "peak" && leftChar.strongestForm ? leftChar.strongestForm.name : leftChar.name;
    const rightName = mode === "peak" && rightChar.strongestForm ? rightChar.strongestForm.name : rightChar.name;
    const leftImgUrl = mode === "peak" && leftChar.strongestForm && leftChar.strongestForm.imageUrl ? leftChar.strongestForm.imageUrl : leftChar.imageUrl;
    const rightImgUrl = mode === "peak" && rightChar.strongestForm && rightChar.strongestForm.imageUrl ? rightChar.strongestForm.imageUrl : rightChar.imageUrl;
    const tagline = buildTagline(leftChar, rightChar, mode);

    prevBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const overlay = document.createElement("div");
    overlay.className = "vs-clash-overlay";
    overlay.id = "vs-clash-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", `Battle Face-Off: ${leftChar.name} versus ${rightChar.name}`);
    overlay.style.setProperty("--vsc-left", auraL.primary);
    overlay.style.setProperty("--vsc-left-2", auraL.secondary);
    overlay.style.setProperty("--vsc-left-glow", auraL.glow);
    overlay.style.setProperty("--vsc-right", auraR.primary);
    overlay.style.setProperty("--vsc-right-2", auraR.secondary);
    overlay.style.setProperty("--vsc-right-glow", auraR.glow);

    overlay.innerHTML = `
      <div class="vsc-backdrop" aria-hidden="true"></div>
      <div class="vsc-stage">
        <!-- Left / Top Fighter Panel -->
        <div class="vsc-panel vsc-panel--left ${auraL.cls}">
          <div class="vsc-panel-inner">
            <img class="vsc-portrait" src="${escapeHtml(leftImgUrl)}" alt="${escapeHtml(leftName)}" data-side="left">
            <div class="vsc-panel-scrim"></div>
            <div class="vsc-aura-edge"></div>
            <div class="vsc-meta vsc-meta--left">
              <div class="vsc-badges">
                <span class="vsc-uni-badge is-${leftChar.universe.toLowerCase()}">${escapeHtml(leftChar.universe)}</span>
                <span class="vsc-tier-badge">${escapeHtml(tierL)}</span>
              </div>
              <div class="vsc-name">${escapeHtml(leftName)}</div>
              <div class="vsc-alias">${escapeHtml(leftChar.alias || "")}</div>
            </div>
          </div>
        </div>

        <!-- Right / Bottom Fighter Panel -->
        <div class="vsc-panel vsc-panel--right ${auraR.cls}">
          <div class="vsc-panel-inner">
            <img class="vsc-portrait" src="${escapeHtml(rightImgUrl)}" alt="${escapeHtml(rightName)}" data-side="right">
            <div class="vsc-panel-scrim"></div>
            <div class="vsc-aura-edge"></div>
            <div class="vsc-meta vsc-meta--right">
              <div class="vsc-badges">
                <span class="vsc-uni-badge is-${rightChar.universe.toLowerCase()}">${escapeHtml(rightChar.universe)}</span>
                <span class="vsc-tier-badge">${escapeHtml(tierR)}</span>
              </div>
              <div class="vsc-name">${escapeHtml(rightName)}</div>
              <div class="vsc-alias">${escapeHtml(rightChar.alias || "")}</div>
            </div>
          </div>
        </div>

        <!-- Impact Flash, Lightning Bolts & Sparks -->
        <div class="vsc-flash" aria-hidden="true"></div>
        ${lightningBoltSvg()}
        <div class="vsc-sparks" aria-hidden="true">${buildSparksHtml(auraL.primary, auraR.primary)}</div>

        <!-- Center Oversized VS Emblem & Tagline -->
        <div class="vsc-center-wrap" aria-hidden="true">
          <div class="vsc-vs-ring"></div>
          <div class="vsc-vs-emblem">
            <span class="vsc-vs-text">VS</span>
          </div>
          <div class="vsc-tagline">${escapeHtml(tagline)}</div>
        </div>
      </div>

      <button type="button" class="vsc-skip-btn" id="vsc-skip-btn" aria-label="Skip face-off animation">
        <span>Skip</span>
        <span aria-hidden="true">&times;</span>
      </button>
    `;

    // Bind image fallbacks using existing PORTRAITS helper
    if (window.PORTRAITS && typeof window.PORTRAITS.bindImageFallback === "function") {
      const leftImg = overlay.querySelector('.vsc-portrait[data-side="left"]');
      const rightImg = overlay.querySelector('.vsc-portrait[data-side="right"]');
      if (leftImg) window.PORTRAITS.bindImageFallback(leftImg, leftChar);
      if (rightImg) window.PORTRAITS.bindImageFallback(rightImg, rightChar);
    }

    // Click anywhere or Skip button dismisses immediately
    overlay.addEventListener("click", () => cleanup(false));

    activeKeyHandler = (e) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        cleanup(false);
      }
    };
    document.addEventListener("keydown", activeKeyHandler);

    document.body.appendChild(overlay);
    activeOverlay = overlay;

    // Trigger exit class at 1.85s (slides panels out smoothly over 0.65s -> done at 2.5s)
    exitTimer = setTimeout(() => {
      if (activeOverlay === overlay) {
        overlay.classList.add("is-exiting");
      }
    }, EXIT_START_MS);

    finishTimer = setTimeout(() => {
      if (activeOverlay === overlay) {
        cleanup(true);
      }
    }, TOTAL_DURATION_MS);
  }

  window.VsClash = {
    play,
    skip: () => cleanup(false)
  };
})();
