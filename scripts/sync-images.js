/* ==========================================================================
   MARVEL vs DC BATTLE HUB — AUTO IMAGE MATCHER & SVG FALLBACK GENERATOR
   --------------------------------------------------------------------------
   Usage: node scripts/sync-images.js
   1. Scans assets/characters/ for .jpg, .jpeg, .png, and .webp image files.
   2. Matches each file to the closest character (case-insensitive, ignoring
      spaces, hyphens, underscores, and brackets — e.g. iron_man.png,
      [Iron-Man].webp, barry-allen.jpg).
   3. Generates js/image-manifest.js mapping matched character IDs to their
      exact relative raster paths so you never need to hand-edit data files.
   4. Generates crisp stylized SVG fallback portraits for all 126 characters.
   ========================================================================== */

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const CHAR_DIR = path.join(ROOT, "assets", "characters");
const MANIFEST_PATH = path.join(ROOT, "js", "image-manifest.js");
const RASTER_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

global.window = {};
require(path.join(ROOT, "js", "data.js"));
require(path.join(ROOT, "js", "data-marvel-extra.js"));
require(path.join(ROOT, "js", "data-dc-extra.js"));
require(path.join(ROOT, "js", "data-more-chars.js"));
require(path.join(ROOT, "js", "data-cosmic.js"));
const { buildPortraitSvg } = require(path.join(ROOT, "js", "portraits.js"));

const rawChars = global.window.BATTLE_HUB_DATA.characters;

// Deduplicate strictly by id & normalized name
const seenIds = new Set();
const seenNames = new Set();
const chars = [];
const dupes = [];

for (const c of rawChars) {
  const normName = normalize(c.name);
  if (seenIds.has(c.id) || seenNames.has(normName)) {
    dupes.push(`${c.name} (${c.id})`);
    continue;
  }
  seenIds.add(c.id);
  seenNames.add(normName);
  chars.push(c);
}

function normalize(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[\[\]()'".,:/\\|_-]+/g, " ")
    .replace(/[^a-z0-9]/g, "");
}

function buildSearchKeys(c) {
  const keys = new Set();
  keys.add(normalize(c.id));
  keys.add(normalize(c.name));
  // Strip parenthetical qualifiers like "(Hal Jordan)" or "/ Phoenix"
  const baseName = c.name.replace(/\([^)]*\)/g, "").trim();
  keys.add(normalize(baseName));
  if (baseName.includes("/")) {
    baseName.split("/").forEach((part) => keys.add(normalize(part)));
  }
  const aliasFirst = (c.alias || "").split("·")[0].split("/")[0].trim();
  if (aliasFirst && aliasFirst.length >= 4) keys.add(normalize(aliasFirst));

  // Hand-picked alternate shortcuts for common filenames
  const extras = {
    "green-lantern": ["haljordan", "hal", "glhal"],
    "flash-barry": ["flash", "barryallen", "theflash"],
    "flash-wally": ["wallywest", "wally", "kidflash"],
    "gl-john-stewart": ["johnstewart"],
    "gl-guy-gardner": ["guygardner"],
    "gl-kyle-rayner": ["kylerayner"],
    "gl-alan-scott": ["alanscott"],
    "falcon-sam": ["falcon", "samwilson"],
    "mister-fantastic": ["mrfantastic", "reedrichards"],
    "invisible-woman": ["suestorm", "sue"],
    "human-torch": ["johnnystorm"],
    "the-thing": ["thing", "bengrimm"],
    "scarlet-witch": ["wanda", "wandamaximoff"],
    "doctor-doom": ["doom", "drdoom", "victorvondoom"],
    "doctor-strange": ["drstrange", "stephenstrange"],
    "doctor-fate": ["drfate", "kentnelson"],
    "living-tribunal": ["livingtribunal"],
    "professor-x": ["xavier", "charlesxavier"],
    "jean-grey": ["phoenix", "jeangrey", "darkphoenix"],
    "robin-tim": ["timdrake", "redrobin"],
    "robin-damian": ["damianwayne", "damian"],
    "batgirl-oracle": ["oracle", "barbaragordon", "batgirl"],
    "batgirl-cassandra": ["orphan", "cassandracain"],
    "red-hood": ["jasontodd"],
    "nightwing": ["dickgrayson"],
    "captain-america": ["cap", "steverogers"],
    "iron-man": ["tonystark"],
    "spider-man": ["spiderman", "peterparker", "spidey"],
    "john-constantine": ["constantine", "hellblazer"],
    "reverse-flash": ["eobardthawne", "professorzoom"],
    "black-panther": ["tchalla"],
    "black-widow": ["natasharomanoff"],
    "captain-marvel": ["caroldanvers"],
    "winter-soldier": ["bucky", "buckybarnes"],
    "ghost-rider": ["johnnyblaze"],
    "star-lord": ["peterquill"],
    "war-machine": ["rhodey", "jamesrhodes"],
    "rocket-raccoon": ["rocket"],
    "kang": ["kangtheconqueror"],
    "gorr": ["gorrthegodbutcher"],
    "namor": ["submariner"],
    "blue-beetle-jaime": ["bluebeetle", "jaimereyes"],
    "blue-beetle-ted": ["tedkord"],
    "drax": ["draxthedestroyer"],
    "ras-al-ghul": ["rasalghul", "ras"],
    "jim-gordon": ["commissionergordon", "jamesgordon"]
  };
  (extras[c.id] || []).forEach((k) => keys.add(normalize(k)));
  return [...keys].filter(Boolean);
}

const charKeys = chars.map((c) => ({ char: c, keys: buildSearchKeys(c) }));

// Ensure directory exists
fs.mkdirSync(CHAR_DIR, { recursive: true });

// 1. Generate SVG fallback portraits for ALL characters
for (const c of chars) {
  fs.writeFileSync(path.join(CHAR_DIR, `${c.id}.svg`), buildPortraitSvg(c), "utf8");
}

// 2. Scan assets/characters for raster image files
const files = fs.readdirSync(CHAR_DIR).sort();
const rasterFiles = files.filter((f) => RASTER_EXTS.has(path.extname(f).toLowerCase()));
const matchedMap = {};
const unmatchedFiles = [];

for (const filename of rasterFiles) {
  const base = path.basename(filename, path.extname(filename));
  const normFile = normalize(base);
  let best = null;
  let bestScore = 0;

  for (const entry of charKeys) {
    for (const key of entry.keys) {
      if (normFile === key) {
        best = entry.char;
        bestScore = 1000 + key.length;
        break;
      }
      if (normFile.includes(key) && key.length >= 4 && key.length > bestScore) {
        best = entry.char;
        bestScore = key.length;
      } else if (key.includes(normFile) && normFile.length >= 4 && normFile.length > bestScore) {
        best = entry.char;
        bestScore = normFile.length;
      }
    }
    if (bestScore >= 1000) break;
  }

  if (best && !matchedMap[best.id]) {
    matchedMap[best.id] = `assets/characters/${filename}`;
  } else if (!best) {
    unmatchedFiles.push(filename);
  }
}

// Write image manifest JS file (works seamlessly on http:// and file:// without CORS)
const manifestContent = `/* Auto-generated by scripts/sync-images.js — maps matched local raster images (.jpg/.jpeg/.png/.webp) */
window.BATTLE_HUB_LOCAL_IMAGES = ${JSON.stringify(matchedMap, null, 2)};
`;
fs.writeFileSync(MANIFEST_PATH, manifestContent, "utf8");

const marvelCount = chars.filter((c) => c.universe === "Marvel").length;
const dcCount = chars.filter((c) => c.universe === "DC").length;
const alignCounts = chars.reduce((acc, c) => {
  acc[c.alignment] = (acc[c.alignment] || 0) + 1;
  return acc;
}, {});

console.log(`=== BATTLE HUB ROSTER & IMAGE SYNC REPORT ===`);
console.log(`Total Unique Characters : ${chars.length} (Marvel: ${marvelCount}, DC: ${dcCount})`);
console.log(`Alignments              :`, JSON.stringify(alignCounts));
console.log(`Duplicates Skipped      : ${dupes.length}`, dupes);
console.log(`SVG Fallbacks Generated : ${chars.length}`);
console.log(`Raster Images Found     : ${rasterFiles.length}`);
console.log(`Matched Local Images    : ${Object.keys(matchedMap).length}`);
console.log(`Unmatched Raster Files  : ${unmatchedFiles.length}`, unmatchedFiles);
