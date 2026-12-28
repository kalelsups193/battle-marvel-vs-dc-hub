/* ==========================================================================
   MARVEL vs DC BATTLE HUB — LEGENDARY WEAPON SVG ARTWORK & FALLBACK GENERATOR
   ========================================================================== */

(function (global) {
  function escapeXml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function weaponEmblem(emblem, primary, secondary, accent) {
    switch (emblem) {
      case "mjolnir":
        return `<g transform="translate(300 306) rotate(-24)" filter="url(#wglow)">
          <rect x="-15" y="18" width="30" height="126" rx="8" fill="#78350f" stroke="${accent}" stroke-width="4"/>
          <rect x="-92" y="-76" width="184" height="108" rx="14" fill="#94a3b8" stroke="#f8fafc" stroke-width="6"/>
          <rect x="-68" y="-54" width="136" height="64" rx="6" fill="#475569" stroke="${primary}" stroke-width="3"/>
          <circle cx="0" cy="-22" r="19" fill="none" stroke="${primary}" stroke-width="4"/>
        </g>`;
      case "stormbreaker":
        return `<g transform="translate(300 306) rotate(-26)" filter="url(#wglow)">
          <path d="M-12,-46 C10,12 -14,72 6,154" fill="none" stroke="#854d0e" stroke-width="22" stroke-linecap="round"/>
          <rect x="-56" y="-82" width="112" height="58" rx="10" fill="#94a3b8" stroke="#f8fafc" stroke-width="5"/>
          <path d="M56,-98 C126,-80 128,8 56,28 L50,-28 Z" fill="#cbd5e1" stroke="${primary}" stroke-width="5"/>
          <polygon points="-56,-76 -92,-62 -92,-44 -56,-30" fill="#cbd5e1" stroke="${secondary}" stroke-width="4"/>
        </g>`;
      case "gauntlet":
        return `<g transform="translate(300 310)" filter="url(#wglow)">
          <polygon points="0,-142 126,-48 80,122 -80,122 -126,-48" fill="#2b1e08" stroke="${primary}" stroke-width="10"/>
          <circle cx="0" cy="0" r="32" fill="#facc15" stroke="#fff" stroke-width="4"/>
          <circle cx="-66" cy="-58" r="20" fill="#3b82f6" stroke="#fff" stroke-width="3"/>
          <circle cx="-22" cy="-82" r="20" fill="#a855f7" stroke="#fff" stroke-width="3"/>
          <circle cx="24" cy="-82" r="20" fill="#ef4444" stroke="#fff" stroke-width="3"/>
          <circle cx="68" cy="-58" r="20" fill="#f97316" stroke="#fff" stroke-width="3"/>
          <circle cx="0" cy="76" r="22" fill="#22c55e" stroke="#fff" stroke-width="3"/>
        </g>`;
      case "necrosword":
      case "twilight-blade":
      case "ebony-sword":
      case "hofund":
      case "super-sword":
        return `<g transform="translate(300 310) rotate(-36)" filter="url(#wglow)">
          <polygon points="0,-168 24,-108 18,48 -18,48 -24,-108" fill="${accent}" stroke="${primary}" stroke-width="6"/>
          <line x1="0" y1="-152" x2="0" y2="44" stroke="${primary}" stroke-width="5"/>
          <rect x="-66" y="46" width="132" height="22" rx="8" fill="${secondary}" stroke="${accent}" stroke-width="4"/>
          <rect x="-12" y="68" width="24" height="72" rx="6" fill="#1e293b" stroke="${accent}" stroke-width="3"/>
          <circle cx="0" cy="148" r="14" fill="${primary}" stroke="${accent}" stroke-width="3"/>
        </g>`;
      case "nullifier":
        return `<g transform="translate(300 310)" filter="url(#wglow)">
          <rect x="-86" y="-44" width="172" height="88" rx="18" fill="#1e293b" stroke="${primary}" stroke-width="7"/>
          <rect x="-62" y="-22" width="124" height="44" rx="10" fill="#061420" stroke="${accent}" stroke-width="3"/>
          <circle cx="-26" cy="0" r="16" fill="${primary}"/>
          <rect x="14" y="-8" width="38" height="16" rx="4" fill="${accent}"/>
          <line x1="86" y1="0" x2="154" y2="0" stroke="${accent}" stroke-width="6" stroke-linecap="round"/>
        </g>`;
      case "cube":
        return `<g transform="translate(300 310)" filter="url(#wglow)">
          <polygon points="0,-136 118,-68 118,68 0,136 -118,68 -118,-68" fill="${secondary}" fill-opacity="0.32" stroke="${primary}" stroke-width="8"/>
          <polygon points="0,-136 118,-68 0,0 -118,-68" fill="${accent}" fill-opacity="0.38"/>
          <line x1="0" y1="0" x2="0" y2="136" stroke="${accent}" stroke-width="6"/>
          <line x1="0" y1="0" x2="118" y2="-68" stroke="${accent}" stroke-width="6"/>
          <line x1="0" y1="0" x2="-118" y2="-68" stroke="${accent}" stroke-width="6"/>
          <circle cx="0" cy="0" r="22" fill="#e0f2fe"/>
        </g>`;
      case "heart-star":
        return `<g transform="translate(300 310)" filter="url(#wglow)">
          <circle cx="0" cy="0" r="142" fill="${secondary}" opacity="0.24" stroke="${primary}" stroke-width="6"/>
          <polygon points="0,-128 32,-34 128,0 32,34 0,128 -32,34 -128,0 -32,-34" fill="${accent}"/>
          <circle cx="0" cy="0" r="46" fill="${primary}" stroke="#fff" stroke-width="6"/>
        </g>`;
      case "rings-ten":
        return `<g transform="translate(300 310)" filter="url(#wglow)">
          ${[0,1,2,3,4,5,6,7,8,9].map((i) => {
            const a = (i * 36) * Math.PI / 180;
            return `<circle cx="${(Math.cos(a)*106).toFixed(1)}" cy="${(Math.sin(a)*106).toFixed(1)}" r="22" fill="none" stroke="${accent}" stroke-width="8"/>`;
          }).join("")}
          <circle cx="0" cy="0" r="44" fill="${primary}" opacity="0.36" stroke="${secondary}" stroke-width="6"/>
        </g>`;
      case "frost-box":
        return `<g transform="translate(300 310)" filter="url(#wglow)">
          <rect x="-112" y="-76" width="224" height="152" rx="14" fill="#082f49" stroke="${primary}" stroke-width="9"/>
          <rect x="-120" y="-88" width="240" height="44" rx="10" fill="#0284c7" stroke="${accent}" stroke-width="5"/>
          <polygon points="0,-24 22,12 0,48 -22,12" fill="${accent}"/>
          <line x1="-112" y1="-44" x2="112" y2="-44" stroke="${accent}" stroke-width="4"/>
        </g>`;
      case "omega":
        return `<g transform="translate(300 310)" filter="url(#wglow)">
          <polygon points="0,-142 134,-68 134,68 0,142 -134,68 -134,-68" fill="#180608" stroke="${primary}" stroke-width="8"/>
          <path d="M-116,66 L-42,66 C-84,18 -94,-70 0,-94 C94,-70 84,18 42,66 L116,66 L116,96 L16,96 L16,58 C48,28 54,-40 0,-54 C-54,-40 -48,28 -16,58 L-16,96 L-116,96 Z" fill="${primary}" stroke="${accent}" stroke-width="4"/>
        </g>`;
      case "mother-box":
        return `<g transform="translate(300 310)" filter="url(#wglow)">
          <rect x="-98" y="-128" width="196" height="256" rx="18" fill="#0f172a" stroke="${primary}" stroke-width="9"/>
          <circle cx="0" cy="-24" r="54" fill="${secondary}" fill-opacity="0.28" stroke="${accent}" stroke-width="6"/>
          <line x1="-58" y1="68" x2="58" y2="68" stroke="${accent}" stroke-width="8"/>
          <circle cx="-36" cy="100" r="10" fill="${primary}"/>
          <circle cx="0" cy="100" r="10" fill="${secondary}"/>
          <circle cx="36" cy="100" r="10" fill="${accent}"/>
        </g>`;
      case "lantern":
        return `<g transform="translate(300 310)" filter="url(#wglow)">
          <circle cx="0" cy="0" r="142" fill="${primary}" opacity="0.16" stroke="${primary}" stroke-width="8"/>
          <rect x="-86" y="-86" width="172" height="22" rx="6" fill="${primary}"/>
          <rect x="-86" y="64" width="172" height="22" rx="6" fill="${primary}"/>
          <circle cx="0" cy="0" r="58" fill="none" stroke="${accent}" stroke-width="20"/>
        </g>`;
      case "miracle-orb":
        return `<g transform="translate(300 310)" filter="url(#wglow)">
          <circle cx="0" cy="0" r="134" fill="none" stroke="${secondary}" stroke-width="5" stroke-dasharray="14 10"/>
          <polygon points="0,-118 102,-38 64,98 -64,98 -102,-38" fill="${primary}" fill-opacity="0.24" stroke="${primary}" stroke-width="8"/>
          <circle cx="0" cy="0" r="46" fill="${accent}" stroke="#fff" stroke-width="6"/>
        </g>`;
      case "spear":
      case "cosmic-staff":
        return `<g transform="translate(300 310) rotate(-32)" filter="url(#wglow)">
          <rect x="-10" y="-44" width="20" height="214" rx="8" fill="#475569" stroke="${accent}" stroke-width="3"/>
          <polygon points="0,-172 36,-72 0,-36 -36,-72" fill="${primary}" stroke="${accent}" stroke-width="6"/>
          <circle cx="0" cy="-76" r="16" fill="#fff"/>
        </g>`;
      case "lasso-sword":
        return `<g transform="translate(300 310)" filter="url(#wglow)">
          <ellipse cx="0" cy="14" rx="118" ry="86" fill="none" stroke="${primary}" stroke-width="18" stroke-dasharray="40 12"/>
          <g transform="rotate(-38)">
            <polygon points="0,-152 20,-102 14,52 -14,52 -20,-102" fill="#e2e8f0" stroke="${secondary}" stroke-width="5"/>
            <rect x="-48" y="50" width="96" height="18" rx="6" fill="${primary}"/>
          </g>
        </g>`;
      case "mobius":
        return `<g transform="translate(300 310)" filter="url(#wglow)">
          <path d="M-136,0 C-136,-88 -24,-88 0,0 C24,88 136,88 136,0 C136,-88 24,-88 0,0 C-24,88 -136,88 -136,0 Z" fill="none" stroke="${primary}" stroke-width="20"/>
          <circle cx="0" cy="0" r="24" fill="${accent}" stroke="#0b0d14" stroke-width="4"/>
        </g>`;
      case "bullet":
        return `<g transform="translate(300 310) rotate(-32)" filter="url(#wglow)">
          <path d="M-38,108 L-38,-24 C-38,-108 0,-156 0,-156 C0,-156 38,-108 38,-24 L38,108 Z" fill="${primary}" stroke="${accent}" stroke-width="6"/>
          <rect x="-42" y="42" width="84" height="22" fill="${secondary}"/>
          <rect x="-42" y="96" width="84" height="26" rx="4" fill="#334155"/>
        </g>`;
      case "trident":
        return `<g transform="translate(300 310)" filter="url(#wglow)">
          <path d="M0,144 L0,-116 M-84,-102 L-84,-10 C-84,32 -32,46 0,46 C32,46 84,32 84,-10 L84,-102" fill="none" stroke="${accent}" stroke-width="18" stroke-linecap="round"/>
          <polygon points="0,-148 22,-96 -22,-96" fill="${accent}"/>
          <polygon points="-84,-136 -64,-88 -104,-88" fill="${accent}"/>
          <polygon points="84,-136 104,-88 64,-88" fill="${accent}"/>
        </g>`;
      case "mace":
      default:
        return `<g transform="translate(300 310) rotate(-30)" filter="url(#wglow)">
          <rect x="-12" y="-12" width="24" height="164" rx="8" fill="#475569" stroke="${accent}" stroke-width="3"/>
          <circle cx="0" cy="-54" r="56" fill="${primary}" stroke="${accent}" stroke-width="6"/>
          ${[0,45,90,135,180,225,270,315].map((deg) => {
            const r = deg * Math.PI / 180;
            const x1 = Math.cos(r)*48, y1 = -54 + Math.sin(r)*48;
            const x2 = Math.cos(r)*92, y2 = -54 + Math.sin(r)*92;
            return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${accent}" stroke-width="14" stroke-linecap="round"/>`;
          }).join("")}
        </g>`;
    }
  }

  function buildWeaponSvg(weapon) {
    const t = weapon.theme || {};
    const primary = t.primary || "#f5b841";
    const secondary = t.secondary || "#0476f2";
    const accent = t.accent || "#fef08a";
    const bgDark = t.bgDark || "#090b12";
    const safeId = escapeXml(weapon.id || "weapon").replace(/[^a-zA-Z0-9_-]/g, "");

    let rays = "";
    for (let i = 0; i < 14; i++) {
      const a1 = (i * (360 / 14) - 4) * (Math.PI / 180);
      const a2 = (i * (360 / 14) + 4) * (Math.PI / 180);
      const x1 = (300 + Math.cos(a1) * 520).toFixed(1);
      const y1 = (310 + Math.sin(a1) * 520).toFixed(1);
      const x2 = (300 + Math.cos(a2) * 520).toFixed(1);
      const y2 = (310 + Math.sin(a2) * 520).toFixed(1);
      rays += `<polygon points="300,310 ${x1},${y1} ${x2},${y2}" fill="${i % 2 === 0 ? primary : secondary}" opacity="0.09"/>`;
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 620" width="600" height="620">
  <defs>
    <radialGradient id="wbg-${safeId}" cx="50%" cy="50%" r="72%">
      <stop offset="0%" stop-color="${primary}" stop-opacity="0.48"/>
      <stop offset="52%" stop-color="${bgDark}" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#050609" stop-opacity="1"/>
    </radialGradient>
    <pattern id="wdots-${safeId}" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="1.4" fill="#ffffff" opacity="0.08"/>
    </pattern>
    <filter id="wglow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="11" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <rect width="600" height="620" fill="${bgDark}"/>
  <rect width="600" height="620" fill="url(#wbg-${safeId})"/>
  ${rays}
  <rect width="600" height="620" fill="url(#wdots-${safeId})"/>
  <circle cx="300" cy="310" r="218" fill="none" stroke="${primary}" stroke-width="2" opacity="0.25"/>
  <circle cx="300" cy="310" r="188" fill="none" stroke="${accent}" stroke-width="1.5" stroke-dasharray="10 14" opacity="0.32"/>
  ${weaponEmblem(t.emblem, primary, secondary, accent)}
  <rect x="14" y="14" width="572" height="592" rx="18" fill="none" stroke="${primary}" stroke-width="2.2" opacity="0.44"/>
</svg>`;
  }

  function buildFallbackWeaponDataUri(weapon) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(buildWeaponSvg(weapon));
  }

  function bindWeaponImageFallback(imgEl, weapon) {
    if (!imgEl || !weapon) return;
    imgEl.dataset.fallbackApplied = "false";
    imgEl.addEventListener("error", function () {
      if (imgEl.dataset.fallbackApplied === "true") return;
      imgEl.dataset.fallbackApplied = "true";
      imgEl.src = buildFallbackWeaponDataUri(weapon);
      imgEl.classList.add("is-fallback-art");
    });
  }

  global.BATTLE_HUB_WEAPON_PORTRAITS = {
    buildWeaponSvg,
    buildFallbackWeaponDataUri,
    bindWeaponImageFallback
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { buildWeaponSvg, buildFallbackWeaponDataUri };
  }
})(typeof window !== "undefined" ? window : globalThis);
