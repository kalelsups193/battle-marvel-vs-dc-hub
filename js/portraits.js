/* ==========================================================================
   MARVEL vs DC BATTLE HUB — STYLIZED COMIC PORTRAIT & FALLBACK GENERATOR
   --------------------------------------------------------------------------
   Renders high-resolution comic-style SVG artwork with halftone textures,
   dramatic lighting, and character-specific emblems. Used both to generate
   default portrait files under assets/characters/*.svg and as an automatic
   runtime fallback whenever any custom `imageUrl` fails to load.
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

  function emblemMarkup(emblem, primary, secondary, accent) {
    switch (emblem) {
      case "diamond-s":
        return `
          <g transform="translate(300 310)">
            <polygon points="0,-138 148,-46 112,72 0,152 -112,72 -148,-46" fill="${primary}" stroke="${accent}" stroke-width="10" filter="url(#glow)"/>
            <polygon points="0,-118 124,-40 94,58 0,126 -94,58 -124,-40" fill="${secondary}" opacity="0.92"/>
            <path d="M-54,-46 C-42,-82 48,-84 62,-44 C30,-48 -14,-52 -18,-26 C-22,2 66,-6 62,48 C56,94 -34,94 -64,54 L-32,32 C-14,56 26,56 26,34 C26,12 -58,20 -58,-30 Z" fill="${accent}" stroke="#0b0d14" stroke-width="5"/>
          </g>`;
      case "bat":
        return `
          <g transform="translate(300 310)">
            <ellipse cx="0" cy="0" rx="164" ry="110" fill="${secondary}" opacity="0.16"/>
            <ellipse cx="0" cy="0" rx="146" ry="96" fill="none" stroke="${secondary}" stroke-width="5" opacity="0.85"/>
            <path d="M0,-44 L18,-76 L26,-26 C52,-20 96,-48 134,-62 C118,-24 128,8 146,32 C108,18 82,28 66,58 C46,32 22,34 0,68 C-22,34 -46,32 -66,58 C-82,28 -108,18 -146,32 C-128,8 -118,-24 -134,-62 C-96,-48 -52,-20 -26,-26 L-18,-76 Z" fill="#06080d" stroke="${secondary}" stroke-width="5" filter="url(#glow)"/>
            <path d="M-24,-10 L24,-10" stroke="${accent}" stroke-width="3" opacity="0.4"/>
          </g>`;
      case "ww-wings":
        return `
          <g transform="translate(300 306)" filter="url(#glow)">
            <polygon points="0,-130 120,0 0,130 -120,0" fill="none" stroke="${secondary}" stroke-width="6" opacity="0.35"/>
            <path d="M-158,-52 L-92,-52 L-48,46 L0,-24 L48,46 L92,-52 L158,-52 L118,-10 L142,-10 L62,102 L0,22 L-62,102 L-142,-10 L-118,-10 Z" fill="${secondary}" stroke="#1a0c0a" stroke-width="5"/>
            <path d="M-136,-40 L-100,-40 L-48,72 L0,4 L48,72 L100,-40 L136,-40 L72,62 L0,-6 L-72,62 Z" fill="${primary}" opacity="0.9"/>
            <polygon points="0,-118 22,-74 0,-34 -22,-74" fill="${secondary}" stroke="#1a0c0a" stroke-width="3"/>
          </g>`;
      case "lantern":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="142" fill="${primary}" opacity="0.16" stroke="${primary}" stroke-width="8"/>
            <circle cx="0" cy="0" r="112" fill="#03120c" stroke="${accent}" stroke-width="10"/>
            <rect x="-86" y="-86" width="172" height="22" rx="6" fill="${primary}"/>
            <rect x="-86" y="64" width="172" height="22" rx="6" fill="${primary}"/>
            <circle cx="0" cy="0" r="56" fill="none" stroke="${accent}" stroke-width="20"/>
            <circle cx="0" cy="0" r="24" fill="${accent}" opacity="0.4"/>
          </g>`;
      case "sigil":
        return `
          <g transform="translate(300 308)" filter="url(#glow)">
            <circle cx="0" cy="0" r="134" fill="none" stroke="${accent}" stroke-width="5" stroke-dasharray="16 10"/>
            <circle cx="0" cy="0" r="106" fill="none" stroke="${primary}" stroke-width="6"/>
            <polygon points="0,-102 88,52 -88,52" fill="none" stroke="${accent}" stroke-width="6"/>
            <polygon points="0,102 88,-52 -88,-52" fill="none" stroke="${primary}" stroke-width="5" opacity="0.9"/>
            <path d="M0,-62 C18,-28 38,-6 24,26 C12,52 -12,52 -24,26 C-38,-6 -18,-28 0,-62 Z" fill="${accent}" opacity="0.88"/>
            <path d="M0,-28 C10,-6 14,10 6,24 C0,34 -8,30 -12,20 C-16,8 -8,-12 0,-28 Z" fill="${secondary}"/>
          </g>`;
      case "omega":
        return `
          <g transform="translate(300 308)" filter="url(#glow)">
            <polygon points="0,-144 136,-68 136,68 0,144 -136,68 -136,-68" fill="#180709" stroke="${primary}" stroke-width="9"/>
            <path d="M-120,66 L-44,66 C-86,18 -96,-72 0,-96 C96,-72 86,18 44,66 L120,66 L120,98 L16,98 L16,60 C48,30 56,-42 0,-56 C-56,-42 -48,30 -16,60 L-16,98 L-120,98 Z" fill="${primary}" stroke="${accent}" stroke-width="4"/>
            <path d="M-240,-12 L-152,-12 L-126,18 L-70,-12 L-34,10" fill="none" stroke="${accent}" stroke-width="5" stroke-linecap="round"/>
            <path d="M240,-12 L152,-12 L126,18 L70,-12 L34,10" fill="none" stroke="${accent}" stroke-width="5" stroke-linecap="round"/>
          </g>`;
      case "jester":
        return `
          <g transform="translate(300 308)" filter="url(#glow)">
            <rect x="-92" y="-128" width="184" height="256" rx="18" fill="#0d1310" stroke="${primary}" stroke-width="7" transform="rotate(-7)"/>
            <path d="M-86,10 C-36,88 36,88 86,10 C56,42 -56,42 -86,10 Z" fill="${secondary}" stroke="#fff" stroke-width="4"/>
            <path d="M-74,-52 L-34,-26 L-56,-14 Z" fill="${primary}"/>
            <path d="M74,-52 L34,-26 L56,-14 Z" fill="${primary}"/>
            <text x="-58" y="-82" fill="${secondary}" font-family="sans-serif" font-size="38" font-weight="900">A</text>
            <text x="34" y="106" fill="${primary}" font-family="sans-serif" font-size="38" font-weight="900">?</text>
          </g>`;
      case "hex-core":
        return `
          <g transform="translate(300 308)" filter="url(#glow)">
            <polygon points="0,-138 120,-69 120,69 0,138 -120,69 -120,-69" fill="#071813" stroke="${primary}" stroke-width="10"/>
            <polygon points="0,-98 85,-49 85,49 0,98 -85,49 -85,-49" fill="none" stroke="${accent}" stroke-width="6" stroke-dasharray="22 10"/>
            <circle cx="0" cy="0" r="46" fill="${primary}" opacity="0.28" stroke="${accent}" stroke-width="8"/>
            <circle cx="0" cy="0" r="20" fill="${accent}"/>
            <line x1="0" y1="-138" x2="0" y2="-52" stroke="${secondary}" stroke-width="6"/>
            <line x1="0" y1="52" x2="0" y2="138" stroke="${secondary}" stroke-width="6"/>
          </g>`;
      case "spikes":
        return `
          <g transform="translate(300 308)" filter="url(#glow)">
            <polygon points="-138,-22 -84,-108 -54,-46 -12,-146 28,-54 78,-112 102,-32 150,-8 106,36 124,106 54,78 0,140 -48,74 -116,102 -96,34" fill="#1c1917" stroke="${secondary}" stroke-width="7"/>
            <polygon points="-76,-14 -38,-72 0,-28 42,-78 72,-12 46,48 0,88 -50,48" fill="${secondary}" opacity="0.24" stroke="${accent}" stroke-width="4"/>
            <line x1="-58" y1="-10" x2="-16" y2="-10" stroke="${accent}" stroke-width="10" stroke-linecap="round"/>
            <line x1="16" y1="-10" x2="58" y2="-10" stroke="${accent}" stroke-width="10" stroke-linecap="round"/>
          </g>`;
      case "bolt-rev":
        return `
          <g transform="translate(300 308)" filter="url(#glow)">
            <circle cx="0" cy="0" r="136" fill="${secondary}" opacity="0.18" stroke="${secondary}" stroke-width="9"/>
            <circle cx="0" cy="0" r="106" fill="#110806" stroke="${primary}" stroke-width="7"/>
            <polygon points="18,-132 -66,-6 -4,-6 -34,132 76,-28 14,-28" fill="${primary}" stroke="#120904" stroke-width="5"/>
            <line x1="-130" y1="-22" x2="-82" y2="-22" stroke="${secondary}" stroke-width="6"/>
            <line x1="84" y1="22" x2="134" y2="22" stroke="${secondary}" stroke-width="6"/>
          </g>`;
      case "mjolnir":
        return `
          <g transform="translate(300 304)" filter="url(#glow)">
            <circle cx="0" cy="0" r="136" fill="${secondary}" opacity="0.12" stroke="${secondary}" stroke-width="4" stroke-dasharray="14 8"/>
            <g transform="rotate(-24)">
              <rect x="-14" y="16" width="28" height="122" rx="8" fill="#78350f" stroke="${accent}" stroke-width="4"/>
              <rect x="-88" y="-76" width="176" height="106" rx="14" fill="#94a3b8" stroke="#e2e8f0" stroke-width="6"/>
              <rect x="-66" y="-56" width="132" height="66" rx="6" fill="#475569" stroke="${secondary}" stroke-width="3"/>
              <circle cx="0" cy="-23" r="18" fill="none" stroke="${secondary}" stroke-width="4"/>
            </g>
            <path d="M-148,-90 L-88,-42 L-114,-30 L-62,6" fill="none" stroke="${secondary}" stroke-width="6" stroke-linecap="round"/>
            <path d="M142,-58 L90,-10 L114,4 L66,46" fill="none" stroke="${accent}" stroke-width="5" stroke-linecap="round"/>
          </g>`;
      case "arc":
        return `
          <g transform="translate(300 308)" filter="url(#glow)">
            <polygon points="0,-138 124,0 0,138 -124,0" fill="none" stroke="${secondary}" stroke-width="5" opacity="0.38"/>
            <circle cx="0" cy="0" r="118" fill="#1b080a" stroke="${primary}" stroke-width="14"/>
            <circle cx="0" cy="0" r="92" fill="none" stroke="${secondary}" stroke-width="7"/>
            <circle cx="0" cy="0" r="70" fill="none" stroke="${accent}" stroke-width="10" stroke-dasharray="28 14"/>
            <circle cx="0" cy="0" r="42" fill="#e0f2fe" stroke="${accent}" stroke-width="8"/>
            <polygon points="0,-32 28,22 -28,22" fill="${primary}" opacity="0.16" stroke="${accent}" stroke-width="4"/>
          </g>`;
      case "gamma":
        return `
          <g transform="translate(300 308)" filter="url(#glow)">
            <circle cx="0" cy="0" r="134" fill="${primary}" opacity="0.16" stroke="${accent}" stroke-width="7"/>
            <circle cx="0" cy="0" r="34" fill="${accent}"/>
            <path d="M0,0 L-58,-108 A122,122 0 0,1 58,-108 Z" fill="${primary}" opacity="0.9"/>
            <path d="M0,0 L122,-4 A122,122 0 0,1 64,104 Z" fill="${primary}" opacity="0.9"/>
            <path d="M0,0 L-64,104 A122,122 0 0,1 -122,-4 Z" fill="${primary}" opacity="0.9"/>
            <circle cx="0" cy="0" r="46" fill="#061409" stroke="${accent}" stroke-width="6"/>
            <circle cx="0" cy="0" r="24" fill="${accent}"/>
          </g>`;
      case "spider":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="142" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="2"/>
            <circle cx="0" cy="0" r="98" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="2"/>
            <circle cx="0" cy="0" r="56" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2"/>
            <g stroke="${secondary}" stroke-width="11" fill="none" stroke-linecap="round">
              <path d="M-24,-18 L-76,-66 L-98,-126"/>
              <path d="M24,-18 L76,-66 L98,-126"/>
              <path d="M-30,0 L-96,-26 L-126,22"/>
              <path d="M30,0 L96,-26 L126,22"/>
              <path d="M-28,18 L-92,58 L-108,122"/>
              <path d="M28,18 L92,58 L108,122"/>
              <path d="M-18,28 L-54,84 L-44,142"/>
              <path d="M18,28 L54,84 L44,142"/>
            </g>
            <ellipse cx="0" cy="24" rx="28" ry="42" fill="#0a0a0f" stroke="${accent}" stroke-width="5"/>
            <circle cx="0" cy="-26" r="18" fill="${primary}" stroke="#0a0a0f" stroke-width="4"/>
          </g>`;
      case "crown":
        return `
          <g transform="translate(300 308)" filter="url(#glow)">
            <circle cx="0" cy="0" r="134" fill="${primary}" opacity="0.16" stroke="${accent}" stroke-width="4" stroke-dasharray="12 10"/>
            <circle cx="0" cy="0" r="96" fill="${primary}" opacity="0.14"/>
            <path d="M-116,44 L-126,-62 L-62,6 L0,-118 L62,6 L126,-62 L116,44 C70,74 36,16 0,-28 C-36,16 -70,74 -116,44 Z" fill="${primary}" stroke="${accent}" stroke-width="6"/>
            <circle cx="0" cy="68" r="24" fill="${accent}" opacity="0.9"/>
            <circle cx="0" cy="68" r="11" fill="#fff"/>
          </g>`;
      case "doom-mask":
        return `
          <g transform="translate(300 308)" filter="url(#glow)">
            <path d="M-110,-92 C-40,-138 40,-138 110,-92 L134,54 L0,136 L-134,54 Z" fill="${primary}" opacity="0.22" stroke="${primary}" stroke-width="8"/>
            <path d="M-76,-72 L76,-72 L92,38 L0,104 L-92,38 Z" fill="#94a3b8" stroke="#e2e8f0" stroke-width="6"/>
            <polygon points="-58,-24 -16,-14 -52,6" fill="#06140c" stroke="${accent}" stroke-width="3"/>
            <polygon points="58,-24 16,-14 52,6" fill="#06140c" stroke="${accent}" stroke-width="3"/>
            <rect x="-42" y="34" width="84" height="32" rx="6" fill="#1e293b" stroke="#06140c" stroke-width="4"/>
            <line x1="-22" y1="34" x2="-22" y2="66" stroke="#06140c" stroke-width="5"/>
            <line x1="0" y1="34" x2="0" y2="66" stroke="#06140c" stroke-width="5"/>
            <line x1="22" y1="34" x2="22" y2="66" stroke="#06140c" stroke-width="5"/>
          </g>`;
      case "gauntlet":
        return `
          <g transform="translate(300 308)" filter="url(#glow)">
            <polygon points="0,-138 122,-46 78,118 -78,118 -122,-46" fill="#231806" stroke="${secondary}" stroke-width="9"/>
            <circle cx="0" cy="0" r="30" fill="#facc15" stroke="#fff" stroke-width="4"/>
            <circle cx="-64" cy="-58" r="19" fill="#3b82f6" stroke="#fff" stroke-width="3"/>
            <circle cx="-22" cy="-78" r="19" fill="#a855f7" stroke="#fff" stroke-width="3"/>
            <circle cx="24" cy="-78" r="19" fill="#ef4444" stroke="#fff" stroke-width="3"/>
            <circle cx="66" cy="-58" r="19" fill="#f97316" stroke="#fff" stroke-width="3"/>
            <circle cx="0" cy="72" r="21" fill="#22c55e" stroke="#fff" stroke-width="3"/>
          </g>`;
      case "symbiote":
        return `
          <g transform="translate(300 308)" filter="url(#glow)">
            <path d="M0,-126 C40,-68 126,-84 148,-18 C98,0 132,76 74,104 C38,76 28,136 0,136 C-28,136 -38,76 -74,104 C-132,76 -98,0 -148,-18 C-126,-84 -40,-68 0,-126 Z" fill="#0d0d12" stroke="${primary}" stroke-width="7"/>
            <path d="M-92,0 C-42,68 -24,38 0,76 C24,38 42,68 92,0 C58,14 28,-8 0,18 C-28,-8 -58,14 -92,0 Z" fill="${primary}"/>
            <path d="M-76,-42 C-42,-44 -20,-26 -14,-14 C-44,-10 -66,-22 -76,-42 Z" fill="#f8fafc"/>
            <path d="M76,-42 C42,-44 20,-26 14,-14 C44,-10 66,-22 76,-42 Z" fill="#f8fafc"/>
          </g>`;
      case "horns":
        return `
          <g transform="translate(300 314)" filter="url(#glow)">
            <circle cx="0" cy="18" r="108" fill="${primary}" opacity="0.16" stroke="${secondary}" stroke-width="6"/>
            <path d="M-86,18 C-128,-46 -112,-142 -48,-154 C-80,-96 -62,-42 -28,-8 L-30,40 Z" fill="${secondary}" stroke="#1a1204" stroke-width="5"/>
            <path d="M86,18 C128,-46 112,-142 48,-154 C80,-96 62,-42 28,-8 L30,40 Z" fill="${secondary}" stroke="#1a1204" stroke-width="5"/>
            <rect x="-86" y="10" width="172" height="36" rx="10" fill="${secondary}" stroke="#1a1204" stroke-width="4"/>
            <polygon points="0,46 36,96 0,130 -36,96" fill="${primary}" stroke="${secondary}" stroke-width="5"/>
          </g>`;
      case "helmet":
        return `
          <g transform="translate(300 308)" filter="url(#glow)">
            <circle cx="0" cy="0" r="136" fill="none" stroke="${secondary}" stroke-width="4" stroke-dasharray="24 12" opacity="0.5"/>
            <path d="M-108,82 L-108,-18 C-108,-98 -56,-132 0,-132 C56,-132 108,-98 108,-18 L108,82 L68,108 L46,16 C18,-2 -18,-2 -46,16 L-68,108 Z" fill="${primary}" stroke="${accent}" stroke-width="7"/>
            <ellipse cx="0" cy="-6" rx="48" ry="20" fill="#0d070a"/>
            <path d="M-148,-40 C-112,-80 112,-80 148,-40" fill="none" stroke="${secondary}" stroke-width="4" opacity="0.6"/>
            <path d="M-156,28 C-118,86 118,86 156,28" fill="none" stroke="${accent}" stroke-width="4" opacity="0.5"/>
          </g>`;
      case "shield-star":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="142" fill="${secondary}" stroke="${accent}" stroke-width="5"/>
            <circle cx="0" cy="0" r="112" fill="${accent}"/>
            <circle cx="0" cy="0" r="84" fill="${secondary}"/>
            <circle cx="0" cy="0" r="56" fill="${primary}"/>
            <polygon points="0,-46 13,-14 48,-14 20,7 30,40 0,20 -30,40 -20,7 -48,-14 -13,-14" fill="${accent}"/>
          </g>`;
      case "mystic-eye":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="144" fill="none" stroke="${secondary}" stroke-width="6" stroke-dasharray="18 10"/>
            <circle cx="0" cy="0" r="114" fill="none" stroke="${primary}" stroke-width="5"/>
            <path d="M-126,0 Q0,-108 126,0 Q0,108 -126,0 Z" fill="#180a06" stroke="${secondary}" stroke-width="10"/>
            <circle cx="0" cy="0" r="44" fill="${primary}" stroke="${accent}" stroke-width="6"/>
            <ellipse cx="0" cy="0" rx="14" ry="34" fill="#fde68a"/>
          </g>`;
      case "panther":
      case "cat-claw":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="138" fill="#090a14" stroke="${primary}" stroke-width="8"/>
            <path d="M-76,-116 L-56,116" stroke="${accent}" stroke-width="16" stroke-linecap="round"/>
            <path d="M-24,-128 L-6,126" stroke="${accent}" stroke-width="18" stroke-linecap="round"/>
            <path d="M28,-128 L44,126" stroke="${accent}" stroke-width="18" stroke-linecap="round"/>
            <path d="M78,-108 L92,108" stroke="${accent}" stroke-width="16" stroke-linecap="round"/>
          </g>`;
      case "claws":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="136" fill="${secondary}" opacity="0.24" stroke="${primary}" stroke-width="9"/>
            <g transform="rotate(-18)">
              <path d="M-78,-130 L-62,130" stroke="#e2e8f0" stroke-width="20" stroke-linecap="round"/>
              <path d="M0,-142 L10,142" stroke="#ffffff" stroke-width="22" stroke-linecap="round"/>
              <path d="M78,-130 L82,130" stroke="#e2e8f0" stroke-width="20" stroke-linecap="round"/>
            </g>
          </g>`;
      case "star-eight":
      case "nova-star":
      case "beyond-star":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="140" fill="${secondary}" opacity="0.18" stroke="${primary}" stroke-width="6"/>
            <polygon points="0,-138 30,-38 134,0 30,38 0,138 -30,38 -134,0 -30,-38" fill="${accent}" stroke="${primary}" stroke-width="6"/>
            <polygon points="0,-84 22,-22 84,0 22,22 0,84 -22,22 -84,0 -22,-22" fill="${primary}" opacity="0.85"/>
          </g>`;
      case "flash-bolt":
      case "shazam-bolt":
      case "storm-bolt":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="138" fill="${primary}" opacity="0.2" stroke="${accent}" stroke-width="8"/>
            <circle cx="0" cy="0" r="108" fill="#0d0808" stroke="${secondary}" stroke-width="6"/>
            <polygon points="32,-136 -66,-8 4,-8 -36,136 74,-28 6,-28" fill="${accent}" stroke="#0b0d14" stroke-width="5"/>
          </g>`;
      case "trident":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="138" fill="${primary}" opacity="0.16" stroke="${accent}" stroke-width="5" stroke-dasharray="16 8"/>
            <path d="M0,142 L0,-116 M-82,-102 L-82,-10 C-82,30 -32,44 0,44 C32,44 82,30 82,-10 L82,-102" fill="none" stroke="${accent}" stroke-width="18" stroke-linecap="round"/>
            <polygon points="0,-142 20,-96 -20,-96" fill="${accent}"/>
            <polygon points="-82,-134 -64,-88 -100,-88" fill="${accent}"/>
            <polygon points="82,-134 100,-88 64,-88" fill="${accent}"/>
          </g>`;
      case "phoenix":
      case "flame":
      case "dark-flame":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <path d="M0,-144 C56,-68 122,-46 138,24 C104,2 78,42 74,98 C44,74 28,136 0,144 C-28,136 -44,74 -74,98 C-78,42 -104,2 -138,24 C-122,-46 -56,-68 0,-144 Z" fill="${primary}" stroke="${accent}" stroke-width="7"/>
            <path d="M0,-82 C28,-30 58,-8 46,48 C28,84 -28,84 -46,48 C-58,-8 -28,-30 0,-82 Z" fill="${accent}" opacity="0.9"/>
          </g>`;
      case "hourglass":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="136" fill="#0d0709" stroke="${primary}" stroke-width="8"/>
            <polygon points="-68,-94 68,-94 0,0 68,94 -68,94 0,0" fill="${primary}" stroke="${accent}" stroke-width="5"/>
          </g>`;
      case "arrow-target":
      case "crosshair":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="134" fill="none" stroke="${primary}" stroke-width="8"/>
            <circle cx="0" cy="0" r="88" fill="none" stroke="${accent}" stroke-width="6"/>
            <circle cx="0" cy="0" r="34" fill="${primary}"/>
            <line x1="-156" y1="0" x2="156" y2="0" stroke="${accent}" stroke-width="5"/>
            <line x1="0" y1="-156" x2="0" y2="156" stroke="${accent}" stroke-width="5"/>
          </g>`;
      case "skull-flame":
      case "punish-skull":
      case "hydra-skull":
        return `
          <g transform="translate(300 306)" filter="url(#glow)">
            <path d="M-92,-16 C-92,-94 92,-94 92,-16 C92,38 58,64 56,118 L24,118 L24,88 L8,88 L8,118 L-8,118 L-8,88 L-24,88 L-24,118 L-56,118 C-58,64 -92,38 -92,-16 Z" fill="${primary}" stroke="${accent}" stroke-width="6"/>
            <ellipse cx="-38" cy="-8" rx="22" ry="18" fill="#090a0d"/>
            <ellipse cx="38" cy="-8" rx="22" ry="18" fill="#090a0d"/>
            <polygon points="0,16 14,48 -14,48" fill="#090a0d"/>
          </g>`;
      case "dp-mask":
      case "ds-mask":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <ellipse cx="0" cy="0" rx="116" ry="142" fill="${primary}" stroke="#0b0d14" stroke-width="8"/>
            <path d="M-116,0 A116,142 0 0,0 116,0 L116,0 L0,0 Z" fill="${secondary}" opacity="0.22"/>
            <path d="M0,-142 L116,0 A116,142 0 0,1 0,142 Z" fill="${secondary}" opacity="0.86"/>
            <ellipse cx="-48" cy="-16" rx="26" ry="16" fill="#fff"/>
            <ellipse cx="48" cy="-16" rx="26" ry="16" fill="#fff"/>
          </g>`;
      case "white-lantern":
      case "sinestro-ring":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="142" fill="${primary}" opacity="0.18" stroke="${accent}" stroke-width="8"/>
            <polygon points="0,-108 94,54 -94,54" fill="none" stroke="${accent}" stroke-width="10"/>
            <polygon points="0,108 94,-54 -94,-54" fill="none" stroke="${primary}" stroke-width="8"/>
            <circle cx="0" cy="0" r="36" fill="${accent}"/>
          </g>`;
      case "ankh-helm":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="140" fill="${secondary}" opacity="0.2" stroke="${primary}" stroke-width="7"/>
            <ellipse cx="0" cy="-58" rx="46" ry="58" fill="none" stroke="${primary}" stroke-width="20"/>
            <line x1="-88" y1="14" x2="88" y2="14" stroke="${primary}" stroke-width="20" stroke-linecap="round"/>
            <line x1="0" y1="14" x2="0" y2="132" stroke="${primary}" stroke-width="22" stroke-linecap="round"/>
          </g>`;
      case "four-circle":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="136" fill="#061224" stroke="${accent}" stroke-width="16"/>
            <text x="0" y="68" text-anchor="middle" fill="${accent}" font-family="Arial Black, sans-serif" font-size="184" font-weight="900">4</text>
          </g>`;
      case "galactus-helm":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <path d="M-126,-116 L-58,-68 L0,-138 L58,-68 L126,-116 L108,82 L0,132 L-108,82 Z" fill="${primary}" stroke="${accent}" stroke-width="8"/>
            <rect x="-66" y="-12" width="132" height="24" rx="8" fill="#0b0612"/>
            <circle cx="0" cy="0" r="16" fill="${accent}"/>
          </g>`;
      case "ultron-eye":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <polygon points="-98,-92 98,-92 122,42 0,132 -122,42" fill="#334155" stroke="${accent}" stroke-width="7"/>
            <rect x="-78" y="-28" width="156" height="32" rx="14" fill="${primary}"/>
            <rect x="-52" y="34" width="104" height="24" rx="8" fill="${primary}"/>
          </g>`;
      case "time-rings":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <ellipse cx="0" cy="0" rx="144" ry="56" fill="none" stroke="${primary}" stroke-width="8" transform="rotate(-24)"/>
            <ellipse cx="0" cy="0" rx="144" ry="56" fill="none" stroke="${secondary}" stroke-width="8" transform="rotate(24)"/>
            <circle cx="0" cy="0" r="52" fill="${primary}" opacity="0.28" stroke="${accent}" stroke-width="6"/>
            <circle cx="0" cy="0" r="18" fill="${accent}"/>
          </g>`;
      case "sun-crest":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="138" fill="${secondary}" opacity="0.28" stroke="${primary}" stroke-width="10"/>
            <circle cx="0" cy="0" r="92" fill="${primary}" stroke="${accent}" stroke-width="6"/>
            <text x="0" y="42" text-anchor="middle" fill="#0b0d14" font-family="Impact, Arial Black, sans-serif" font-size="112" font-weight="900">S</text>
          </g>`;
      case "divine-halo":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="144" fill="none" stroke="${primary}" stroke-width="6" stroke-dasharray="10 8" opacity="0.85"/>
            <circle cx="0" cy="0" r="108" fill="${primary}" opacity="0.2" stroke="${accent}" stroke-width="6"/>
            <polygon points="0,-138 24,-34 128,-38 38,16 74,116 0,48 -74,116 -38,16 -128,-38 -24,-34" fill="${primary}" opacity="0.85" stroke="${accent}" stroke-width="4"/>
            <circle cx="0" cy="0" r="38" fill="${secondary}" stroke="${accent}" stroke-width="6"/>
          </g>`;
      case "necrosword":
      case "twin-blade":
      case "twin-daggers":
      case "katana-fang":
      case "katana-r":
      case "demon-blade":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="136" fill="${primary}" opacity="0.14" stroke="${accent}" stroke-width="4" stroke-dasharray="14 10"/>
            <g transform="rotate(-42)">
              <rect x="-14" y="-154" width="28" height="222" rx="6" fill="${accent}" stroke="${primary}" stroke-width="5"/>
              <rect x="-46" y="54" width="92" height="18" rx="6" fill="${primary}"/>
              <rect x="-10" y="72" width="20" height="72" rx="5" fill="#1e293b"/>
            </g>
            <g transform="rotate(42)" opacity="0.8">
              <rect x="-11" y="-140" width="22" height="200" rx="5" fill="${secondary}" stroke="${accent}" stroke-width="4"/>
            </g>
          </g>`;
      case "crescent":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="138" fill="#0b0f18" stroke="${secondary}" stroke-width="5"/>
            <path d="M-92,-28 A104,104 0 1,0 92,-28 A82,82 0 1,1 -92,-28 Z" fill="${primary}"/>
          </g>`;
      case "scarab":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="138" fill="${primary}" opacity="0.18" stroke="${accent}" stroke-width="6"/>
            <ellipse cx="0" cy="12" rx="68" ry="96" fill="${primary}" stroke="${accent}" stroke-width="6"/>
            <path d="M-66,-22 L-132,-78 L-98,10 Z" fill="${secondary}" stroke="${accent}" stroke-width="4"/>
            <path d="M66,-22 L132,-78 L98,10 Z" fill="${secondary}" stroke="${accent}" stroke-width="4"/>
          </g>`;
      case "frost-shard":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <polygon points="0,-148 38,-36 142,0 38,36 0,148 -38,36 -142,0 -38,-36" fill="${primary}" stroke="${accent}" stroke-width="6"/>
            <polygon points="0,-90 22,-22 90,0 22,22 0,90 -22,22 -90,0 -22,-22" fill="#e0f2fe" opacity="0.72"/>
          </g>`;
      case "tri-face":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="142" fill="${primary}" opacity="0.22" stroke="${accent}" stroke-width="8"/>
            <polygon points="0,-116 102,68 -102,68" fill="none" stroke="${accent}" stroke-width="10"/>
            <circle cx="0" cy="-34" r="24" fill="${accent}"/>
            <circle cx="-46" cy="36" r="22" fill="${accent}"/>
            <circle cx="46" cy="36" r="22" fill="${accent}"/>
          </g>`;
      case "rings-ten":
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            ${[0,1,2,3,4,5,6,7,8,9].map((i) => {
              const a = (i * 36) * Math.PI / 180;
              return `<circle cx="${(Math.cos(a)*102).toFixed(1)}" cy="${(Math.sin(a)*102).toFixed(1)}" r="22" fill="none" stroke="${accent}" stroke-width="8"/>`;
            }).join("")}
            <circle cx="0" cy="0" r="46" fill="${primary}" opacity="0.3" stroke="${secondary}" stroke-width="6"/>
          </g>`;
      default:
        return `
          <g transform="translate(300 310)" filter="url(#glow)">
            <circle cx="0" cy="0" r="136" fill="${primary}" opacity="0.22" stroke="${accent}" stroke-width="8"/>
            <polygon points="0,-108 108,0 0,108 -108,0" fill="none" stroke="${secondary}" stroke-width="6" opacity="0.7"/>
            <text x="0" y="38" text-anchor="middle" fill="#fff" font-family="Impact, Arial Black, sans-serif" font-size="110" font-weight="900">${escapeXml(tOrFallback(emblem))}</text>
          </g>`;
    }
  }

  function tOrFallback(val) {
    const s = String(val || "?");
    return s.length <= 3 ? s.toUpperCase() : s.slice(0, 2).toUpperCase();
  }

  function buildPortraitSvg(character) {
    const t = character.theme || {};
    const primary = t.primary || "#e62429";
    const secondary = t.secondary || "#0476f2";
    const accent = t.accent || "#f5b841";
    const bgDark = t.bgDark || "#0a0d14";
    const safeId = escapeXml(character.id || "char").replace(/[^a-zA-Z0-9_-]/g, "");

    // Compute dynamic sunburst rays radiating from the centered emblem
    let rays = "";
    for (let i = 0; i < 16; i++) {
      const a1 = (i * 22.5 - 5) * (Math.PI / 180);
      const a2 = (i * 22.5 + 5) * (Math.PI / 180);
      const x1 = (300 + Math.cos(a1) * 560).toFixed(1);
      const y1 = (312 + Math.sin(a1) * 560).toFixed(1);
      const x2 = (300 + Math.cos(a2) * 560).toFixed(1);
      const y2 = (312 + Math.sin(a2) * 560).toFixed(1);
      rays += `<polygon points="300,312 ${x1},${y1} ${x2},${y2}" fill="${i % 2 === 0 ? primary : secondary}" opacity="0.08"/>`;
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 620" width="600" height="620">
  <defs>
    <radialGradient id="bg-${safeId}" cx="50%" cy="49%" r="72%">
      <stop offset="0%" stop-color="${primary}" stop-opacity="0.52"/>
      <stop offset="48%" stop-color="${bgDark}" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#050609" stop-opacity="1"/>
    </radialGradient>
    <linearGradient id="rim-${safeId}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${primary}" stop-opacity="0.72"/>
      <stop offset="50%" stop-color="${accent}" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="${secondary}" stop-opacity="0.78"/>
    </linearGradient>
    <radialGradient id="vignette-${safeId}" cx="50%" cy="50%" r="68%">
      <stop offset="55%" stop-color="#050609" stop-opacity="0"/>
      <stop offset="100%" stop-color="#040508" stop-opacity="0.78"/>
    </radialGradient>
    <pattern id="dots-${safeId}" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="1.45" fill="#ffffff" opacity="0.085"/>
    </pattern>
    <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="11" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <!-- Deep Comic Background -->
  <rect width="600" height="620" fill="${bgDark}"/>
  <rect width="600" height="620" fill="url(#bg-${safeId})"/>
  ${rays}
  <rect width="600" height="620" fill="url(#dots-${safeId})"/>

  <!-- Diagonal Comic Energy Slashes -->
  <polygon points="-20,140 620,40 620,76 -20,176" fill="${primary}" opacity="0.1"/>
  <polygon points="-20,480 620,390 620,410 -20,500" fill="${secondary}" opacity="0.13"/>

  <!-- Stylized Monogram Watermark -->
  <text x="300" y="422" text-anchor="middle" fill="${accent}" opacity="0.055" font-family="Impact, Arial Black, sans-serif" font-size="340" font-weight="900">${escapeXml(t.monogram || "")}</text>

  <!-- Concentric Speed Rings -->
  <circle cx="300" cy="310" r="228" fill="none" stroke="${primary}" stroke-width="2" opacity="0.24"/>
  <circle cx="300" cy="310" r="204" fill="none" stroke="${accent}" stroke-width="1.6" stroke-dasharray="10 14" opacity="0.3"/>
  <circle cx="300" cy="310" r="176" fill="none" stroke="${secondary}" stroke-width="1.2" opacity="0.2"/>

  <!-- Bespoke Centered Character Emblem Artwork -->
  ${emblemMarkup(t.emblem || t.monogram, primary, secondary, accent)}

  <!-- Soft Atmospheric Vignette -->
  <rect width="600" height="620" fill="url(#vignette-${safeId})"/>

  <!-- Subtle Inner Comic Panel Frame -->
  <rect x="14" y="14" width="572" height="592" rx="18" fill="none" stroke="url(#rim-${safeId})" stroke-width="2.5" opacity="0.52"/>
</svg>`;
  }

  function buildFallbackPortraitDataUri(character) {
    const svg = buildPortraitSvg(character);
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function bindImageFallback(imgEl, character) {
    if (!imgEl || !character) return;
    imgEl.dataset.fallbackApplied = "false";
    imgEl.addEventListener("error", function () {
      if (imgEl.dataset.fallbackApplied === "true") return;
      imgEl.dataset.fallbackApplied = "true";
      imgEl.src = buildFallbackPortraitDataUri(character);
      imgEl.classList.add("is-fallback-art");
    });
  }

  global.BATTLE_HUB_PORTRAITS = {
    buildPortraitSvg,
    buildFallbackPortraitDataUri,
    bindImageFallback
  };

  // Support Node.js generation script to emit static SVG files into assets/characters/
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { buildPortraitSvg, buildFallbackPortraitDataUri };
  }
})(typeof window !== "undefined" ? window : globalThis);
