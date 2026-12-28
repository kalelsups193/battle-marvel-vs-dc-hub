/* ==========================================================================
   MARVEL vs DC BATTLE HUB — EXPANDED DC ROSTER (+45 UNIQUE CHARACTERS)
   --------------------------------------------------------------------------
   Reverse-Flash (Eobard Thawne) is intentionally excluded because he already
   exists in js/data.js (id: "reverse-flash"). Total DC fighters: 10 + 45 = 55.
   ========================================================================== */

(function () {
  "use strict";

  const extraDC = [
    /* ================= DC CORE HEROES & ALLIES (17) ================= */
    {
      id: "flash-barry",
      name: "The Flash (Barry Allen)",
      alias: "Barry Allen · The Scarlet Speedster",
      universe: "DC",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "Forensic Scientist Who Generates the Speed Force",
      imageUrl: "assets/characters/flash-barry.svg",
      theme: { primary: "#e62429", secondary: "#f5b841", accent: "#fde047", bgDark: "#160708", emblem: "flash-bolt", monogram: "BA" },
      origin: {
        sourceMedia: "Comics · Showcase #4 (1956), Flashpoint & CW/DCEU Flash",
        era: "Silver Age → Dawn of DC",
        summary: "Central City police forensic scientist Barry Allen was struck by lightning and doused in electrified chemicals in his lab, unlocking the extradimensional Speed Force. Combining scientific brilliance with blinding velocity, he defends the timeline and co-anchors the Justice League."
      },
      stats: { strength: 62, speed: 100, durability: 78, intelligence: 90, energy: 88, combat: 82 },
      powers: [
        { name: "Speed Force Conduit", category: "Mobility", description: "Travels faster than light, generates the Speed Force with every step, and crosses dimensions.", rating: 100 },
        { name: "Infinite Mass Punch", category: "Offense", description: "Strikes near light-speed carry the relativistic mass of a white dwarf star.", rating: 95 },
        { name: "Molecular Phasing", category: "Defense", description: "Vibrates atoms cleanly through solid bunkers, energy barriers, and fatal attacks.", rating: 94 },
        { name: "Time Travel & Cosmic Treadmill", category: "Cosmic", description: "Shatters temporal barriers—restarting entire DC eras in Flashpoint.", rating: 96 },
        { name: "Attosecond Forensic Mind", category: "Intellect", description: "Reads entire libraries and runs millions of battle scenarios in a fraction of a second.", rating: 90 }
      ],
      strongestForm: {
        name: "Black Racer / God of Death Barry Allen",
        source: "Justice League: Darkseid War (2015)",
        powerScale: "Multiversal Cosmic Avatar",
        description: "Merged unwillingly with the New God Black Racer by the Anti-Monitor during Darkseid War, Barry wielded the conceptual scythe of Death itself—capable of piercing and temporarily felling Darkseid at the height of his cosmic war.",
        statsBoost: { strength: 92, speed: 100, durability: 98, intelligence: 94, energy: 99, combat: 90 }
      },
      feats: [
        "Evacuated an entire city of 532,000 people from a nuclear blast in 0.00001 microseconds.",
        "Outran Death itself across the end of the universe during Final Crisis.",
        "Triggered the entire Flashpoint timeline reboot with a single sprint."
      ]
    },
    {
      id: "flash-wally",
      name: "The Flash (Wally West)",
      alias: "Wally West · The Fastest Man Alive",
      universe: "DC",
      alignment: "Hero",
      tier: "Multiversal",
      tagline: "Fastest Being in the Multiverse & Master of the Speed Force",
      imageUrl: "assets/characters/flash-wally.svg",
      theme: { primary: "#dc2626", secondary: "#f5b841", accent: "#facc15", bgDark: "#140607", emblem: "flash-bolt", monogram: "WW" },
      origin: {
        sourceMedia: "Comics · The Flash #110 (1959) & Justice League Unlimited",
        era: "Silver Age → Dawn of DC",
        summary: "Inspired by his Uncle Barry, young Wally West recreated the lightning lab accident to become Kid Flash—before honoring Barry's Crisis sacrifice by taking up the Flash mantle for decades. Eventually surpassing Barry himself, Wally formed the deepest bond with the Speed Force in history."
      },
      stats: { strength: 64, speed: 100, durability: 82, intelligence: 84, energy: 92, combat: 86 },
      powers: [
        { name: "Mainline Speed Force Mastery", category: "Mobility", description: "Outran instant teleportation itself across the cosmos using borrowed planetary kinetic speed.", rating: 100 },
        { name: "Speed Stealing & Lending", category: "Energy", description: "Freezes opponents completely into living statues by siphoning every ounce of kinetic motion.", rating: 98 },
        { name: "Unmatched Vibrational Phasing", category: "Offense", description: "Causes solid matter he phases through to destabilize and explode catastrophically.", rating: 95 },
        { name: "Self-Sustaining Speed Constructs", category: "Artifact", description: "Creates solid Speed Force armor instantly without needing external fabric.", rating: 88 },
        { name: "Veteran Titan & League Fighter", category: "Combat", description: "Decades leading battles against Reverse-Flash, Zoom, and cosmic Crisis monsters.", rating: 86 }
      ],
      strongestForm: {
        name: "Mobius Chair Wally West (Dr. Manhattan Power)",
        source: "Flash Forward #6 (2020) & Dark Nights: Death Metal",
        powerScale: "Outerversal / Omniscient Speed God",
        description: "Sitting upon the omniscient Mobius Chair infused directly with Doctor Manhattan's blue quantum godhood, Wally possessed near-total cosmic knowledge across all timelines while still moving faster than the Speed Force itself—surpassing even conceptual teleportation.",
        statsBoost: { strength: 90, speed: 100, durability: 98, intelligence: 100, energy: 100, combat: 94 }
      },
      feats: [
        "Literally outran instant teleportation from the edge of the universe to Earth.",
        "Outsped the concept of Death by sprinting straight to the end of time where Death didn't exist.",
        "Beat Hunter Zolomon (Zoom) by accelerating far beyond linear temporal flow."
      ]
    },
    {
      id: "gl-john-stewart",
      name: "Green Lantern (John Stewart)",
      alias: "John Stewart · Architect of Will",
      universe: "DC",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "Former Marine Sniper Building Unbreakable Constructs",
      imageUrl: "assets/characters/gl-john-stewart.svg",
      theme: { primary: "#10b981", secondary: "#0476f2", accent: "#6ee7b7", bgDark: "#051912", emblem: "lantern", monogram: "JS" },
      origin: {
        sourceMedia: "Comics · Green Lantern #87 (1971) & Justice League Animated",
        era: "Bronze Age → Dawn of DC",
        summary: "Architect and decorated U.S. Marine sniper John Stewart was chosen by the Guardians of the Universe as Hal Jordan's backup—quickly earning legend status across the Green Lantern Corps. Unlike flashy constructs, John builds every bolt, girder, and circuit from the inside out."
      },
      stats: { strength: 84, speed: 90, durability: 88, intelligence: 88, energy: 96, combat: 92 },
      powers: [
        { name: "Precision Architectural Constructs", category: "Energy", description: "Hard-light creations engineered down to internal wiring—stronger than standard rings.", rating: 97 },
        { name: "Marine Sniper Marksmanship", category: "Offense", description: "Sniped targets across entire planets using hard-light telescopic rail-constructs.", rating: 95 },
        { name: "Indigo & Emerald Willpower", category: "Mental", description: "Channeling willpower that briefly exceeded the physical capacity of his own power ring.", rating: 96 },
        { name: "Cosmic Flight & Forcefields", category: "Mobility", description: "Survives supernovas, black holes, and interstellar warfare effortlessly.", rating: 91 },
        { name: "Master Military Commander", category: "Combat", description: "Led the entire Green Lantern Corps as Corps Leader through intergalactic wars.", rating: 92 }
      ],
      strongestForm: {
        name: "Guardian-Ascended John Stewart (Godstorm)",
        source: "Green Lantern Vol. 6 #1–12 (2021–2022)",
        powerScale: "Multiversal New-Guardian Cosmic Entity",
        description: "After absorbing the primal Godstorm inside the Dark Sectors, John ascended past ordinary Lantern status into a living Guardian of the Universe—commanding pure emerald creation without needing a ring, reviving entire star systems, and rebuilding Oa's fallen Corps.",
        statsBoost: { strength: 94, speed: 98, durability: 98, intelligence: 96, energy: 100, combat: 95 }
      },
      feats: [
        "Constructed an entire functioning solar system briefly before his willpower exceeded ring limits.",
        "Sniped Mogo cleanly from across galactic orbit with lethal precision.",
        "Served as beloved pillar of the Justice League animated era and Corps Leader."
      ]
    },
    {
      id: "gl-guy-gardner",
      name: "Green Lantern (Guy Gardner)",
      alias: "Guy Gardner · The Brawling Lantern",
      universe: "DC",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "Hot-Headed Warrior Who Hits Harder Than Any Ring",
      imageUrl: "assets/characters/gl-guy-gardner.svg",
      theme: { primary: "#10b981", secondary: "#ef4444", accent: "#a3e635", bgDark: "#061610", emblem: "lantern", monogram: "GG" },
      origin: {
        sourceMedia: "Comics · Green Lantern #59 (1968) & Red Lanterns",
        era: "Silver Age → Dawn of DC",
        summary: "Originally next in line to receive Abin Sur's ring had Hal Jordan been farther away, loud-mouthed Baltimore gym teacher Guy Gardner earned his own power ring through sheer stubborn grit. Unapologetic and fearless, Guy charges straight into cosmic wars with brute willpower and heart."
      },
      stats: { strength: 86, speed: 88, durability: 90, intelligence: 70, energy: 94, combat: 88 },
      powers: [
        { name: "Overflowing Willpower Battery", category: "Energy", description: "Ring constantly sparks raw overflow emerald energy from sheer aggressive intensity.", rating: 94 },
        { name: "Brawler Hard-Light Constructs", category: "Physical", description: "Favors wrecking balls, miniguns, boxing gloves, and battering rams hitting at full fury.", rating: 92 },
        { name: "Dual-Spectrum Mastery (Green/Red)", category: "Energy", description: "Uniquely balanced both Green Willpower and Red Rage rings simultaneously without dying.", rating: 95 },
        { name: "Interstellar Toughness", category: "Defense", description: "Survived torture by Sinestro, Arkillo brawls, and supernova shockwaves refusing to yield.", rating: 90 },
        { name: "Street & Ring Brawling", category: "Combat", description: "Defeated Arkillo barehanded completely stripped of any power ring.", rating: 88 }
      ],
      strongestForm: {
        name: "Dual Red-Green Ring / Warrior Guy Gardner",
        source: "Red Lanterns (2013) & Green Lantern: Emerald Warriors",
        powerScale: "High Cosmic Spectrum Master",
        description: "Simultaneously wielding a Green Ring of Will and a Red Ring of Rage—burning boiling plasma blood alongside hard-light shielding—Guy briefly overpowered Atrocitus himself to lead the entire Red Lantern Corps, balancing unstoppable rage with iron honor.",
        statsBoost: { strength: 94, speed: 92, durability: 95, intelligence: 78, energy: 98, combat: 94 }
      },
      feats: [
        "Beat Arkillo—a massive Sinestro Corps titan—in a bare-knuckle ringless fistfight.",
        "Successfully led the ruthless Red Lantern Corps as their Earth-born leader.",
        "Survived being knocked out by Batman's iconic 'one punch' and stayed proud of it."
      ]
    },
    {
      id: "gl-kyle-rayner",
      name: "Green Lantern (Kyle Rayner)",
      alias: "Kyle Rayner · The Torchbearer",
      universe: "DC",
      alignment: "Hero",
      tier: "Multiversal",
      tagline: "Graphic Artist Turned Ultimate White Lantern",
      imageUrl: "assets/characters/gl-kyle-rayner.svg",
      theme: { primary: "#10b981", secondary: "#f8fafc", accent: "#6ee7b7", bgDark: "#061614", emblem: "white-lantern", monogram: "KR" },
      origin: {
        sourceMedia: "Comics · Green Lantern #48 (1994) & New Guardians",
        era: "Modern Age",
        summary: "When Parallax Hal Jordan destroyed the entire Green Lantern Corps, Guardian Ganthet handed the single remaining ring to struggling artist Kyle Rayner in an alley. Using limitless imagination—and conquering every color on the Emotional Spectrum—Kyle saved the Corps and ascended to White Lantern."
      },
      stats: { strength: 84, speed: 92, durability: 88, intelligence: 84, energy: 98, combat: 82 },
      powers: [
        { name: "Hyper-Creative Hard-Light Art", category: "Energy", description: "Conjures intricate anime mechs, knights, and cosmic engines uniquely designed per foe.", rating: 98 },
        { name: "Full Emotional Spectrum Harmony", category: "Cosmic", description: "Only mortal to naturally master Will, Fear, Rage, Love, Hope, Compassion, and Avarice.", rating: 99 },
        { name: "No Yellow Impurity Limit", category: "Defense", description: "His unique ring operated without the classic yellow weakness from day one.", rating: 92 },
        { name: "Hyperspace Flight & Healing", category: "Mobility", description: "Travels seamlessly across galaxies sustaining allies inside deep space shields.", rating: 92 },
        { name: "Resilient Artist Spirit", category: "Mental", description: "Carried the entire Green Lantern legacy completely alone against Parallax and Oblivion.", rating: 94 }
      ],
      strongestForm: {
        name: "White Lantern / Ion Kyle Rayner (Life Equation)",
        source: "Green Lantern: New Guardians (2013) & Ion",
        powerScale: "Outerversal / Master of Life Itself",
        description: "Combining the full omnipotent energy of all seven Emotional Corps with the cosmic Life Equation—direct counterpart to Darkseid's Anti-Life Equation—White Lantern Kyle resurrects dead planets, rewrites reality beyond the Source Wall, and stands near omnipotence.",
        statsBoost: { strength: 96, speed: 99, durability: 99, intelligence: 96, energy: 100, combat: 90 }
      },
      feats: [
        "Mastered all seven Emotional Spectrum rings simultaneously to forge the White Ring.",
        "Carried the Life Equation beyond the Source Wall and revived the Green Lantern Corps.",
        "Previously held Ion, the pure embodiment of universal willpower, rewriting reality."
      ]
    },
    {
      id: "gl-alan-scott",
      name: "Green Lantern (Alan Scott)",
      alias: "Alan Scott · The First Green Lantern",
      universe: "DC",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "Golden Age Sentinel Wielding the Mystic Starheart",
      imageUrl: "assets/characters/gl-alan-scott.svg",
      theme: { primary: "#10b981", secondary: "#dc2626", accent: "#a3e635", bgDark: "#06160d", emblem: "mystic-flame", monogram: "AS" },
      origin: {
        sourceMedia: "Comics · All-American Comics #16 (1940) & Justice Society of America",
        era: "Golden Age → Dawn of DC",
        summary: "Surviving a deadly train crash when a glowing green railway lantern spoke to him, engineer Alan Scott forged a mystic ring from the Starheart—a magical orb gathering wild chaos magic across the cosmos. Founder of the Justice Society of America, Alan commands raw emerald flame."
      },
      stats: { strength: 88, speed: 88, durability: 90, intelligence: 84, energy: 97, combat: 84 },
      powers: [
        { name: "Mystic Starheart Flame", category: "Magic", description: "Pure magic-based emerald energy bypasses Kryptonian durability and standard science shields.", rating: 97 },
        { name: "Ageless Energy Physiology", category: "Defense", description: "Body is infused directly with living Starheart light, halting aging and healing lethal wounds.", rating: 92 },
        { name: "Flight, Phasing & Telepathy", category: "Mobility", description: "Turns intangible through solid steel, flies across star systems, and projects astral thoughts.", rating: 90 },
        { name: "Hard-Light Sword & Shields", category: "Energy", description: "Summons blazing emerald knights, shields, and giant flame constructs without Oa's battery.", rating: 96 },
        { name: "JSA Founding Tactician", category: "Combat", description: "Over 80 years mentoring generations of DC heroes alongside Jay Garrick and Wildcat.", rating: 88 }
      ],
      strongestForm: {
        name: "Full Starheart Avatar (Kingdom Come / Earth-2)",
        source: "Kingdom Come (1996) & JSA / Earth-2",
        powerScale: "Multiversal Mystic God-Lantern",
        description: "Fully merging with the complete magical Starheart—in Earth-2 drawing power straight from the mystical Green itself—Alan forged an orbital space emerald station New Oa and battled New Gods like Steppenwolf and Solomon Grundy powered by cosmic rot.",
        statsBoost: { strength: 96, speed: 94, durability: 96, intelligence: 90, energy: 100, combat: 90 }
      },
      feats: [
        "Constructed an entire living emerald armor city in orbit during Kingdom Come.",
        "Traded direct mystic energy blows with Mordru and Obsidian in JSA.",
        "Operated freely without needing Central Battery permission from Oa."
      ]
    },
    {
      id: "aquaman",
      name: "Aquaman",
      alias: "Arthur Curry · King of Atlantis",
      universe: "DC",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "Sovereign of the Seven Seas & Defender of Both Worlds",
      imageUrl: "assets/characters/aquaman.svg",
      theme: { primary: "#f59e0b", secondary: "#0d9488", accent: "#fde047", bgDark: "#041616", emblem: "trident", monogram: "AQ" },
      origin: {
        sourceMedia: "Comics · More Fun Comics #73 (1941), New 52 & DCEU Aquaman",
        era: "Golden Age → Dawn of DC",
        summary: "Half-human son of lighthouse keeper Tom Curry and Atlantean Queen Atlanna, Arthur Curry inherited superhuman strength forged against crushing oceanic depths and telepathic command over all marine life. Claiming the sacred Trident of Neptune, he rules 71% of Earth alongside the Justice League."
      },
      stats: { strength: 94, speed: 84, durability: 92, intelligence: 80, energy: 74, combat: 90 },
      powers: [
        { name: "Atlantean Royal Strength", category: "Physical", description: "Hurls submarines, leaps miles, and trades punches directly with Superman, Wonder Woman, and Lobo.", rating: 94 },
        { name: "Trident of Neptune / Poseidon", category: "Artifact", description: "Indestructible divine weapon commands tidal storms, lightning, teleportation, and magic shields.", rating: 92 },
        { name: "Marine Telepathy (The Clear)", category: "Mental", description: "Commands sharks, colossal krakens, and even taps into ancient reptile/human brain stems.", rating: 88 },
        { name: "Deep-Ocean Bulletproof Skin", category: "Defense", description: "Withstands Mariana Trench pressure, plasma blasts, and high-caliber gunfire easily.", rating: 92 },
        { name: "Master Trident Duelist", category: "Combat", description: "Defeated Ocean Master, Black Manta, and hordes of Trench monsters in deadly close duels.", rating: 90 }
      ],
      strongestForm: {
        name: "Poseidon-Blessed Trident Aquaman (King of Atlantis)",
        source: "Aquaman Vol. 7 #42–48 (2015) & Justice League",
        powerScale: "Skyfather-Tier Elemental Sea God",
        description: "Endowed with the full divine blessing of Poseidon himself and wielding the unbreakable Trident across global oceans, Arthur controls planet-spanning tsunamis, summons the mythic Karathen, shields himself with lightning, and briefly stunned Darkseid with magic trident strikes.",
        statsBoost: { strength: 97, speed: 92, durability: 96, intelligence: 86, energy: 94, combat: 94 }
      },
      feats: [
        "Stabbed straight through Darkseid's armor with the Trident of Neptune in Justice League.",
        "Lifted a massive 160,000-ton submarine effortlessly straight from the seabed.",
        "United all seven sunken kingdoms to stop Ocean Master and King Atlan."
      ]
    },
    {
      id: "cyborg",
      name: "Cyborg",
      alias: "Victor Stone",
      universe: "DC",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "Living Apokoliptian Tech Bridge of the Justice League",
      imageUrl: "assets/characters/cyborg.svg",
      theme: { primary: "#64748b", secondary: "#dc2626", accent: "#ef4444", bgDark: "#0b0d12", emblem: "cyber-eye", monogram: "CY" },
      origin: {
        sourceMedia: "Comics · DC Comics Presents #26 (1980) & Justice League",
        era: "Bronze Age → Dawn of DC",
        summary: "Star football athlete Victor Stone was critically injured in a catastrophic S.T.A.R. Labs accident. Desperate to save his son's life, scientist Silas Stone fused experimental cybernetics—and in modern canon a living Apokoliptian Mother Box—into Victor's body, forging a hero linked to every network on Earth."
      },
      stats: { strength: 88, speed: 80, durability: 90, intelligence: 94, energy: 90, combat: 80 },
      powers: [
        { name: "Living Mother Box Integration", category: "Cosmic", description: "Opens Boom Tubes anywhere across the Multiverse and adapts armor instantly against threats.", rating: 96 },
        { name: "White Sound Cannon & Plasma", category: "Energy", description: "Transforms arms into devastating sonic disruptors, EMP emitters, and plasma blasters.", rating: 90 },
        { name: "Universal Technopathy", category: "Intellect", description: "Hacks alien warships, satellites, Batman's Batcomputer, and nuclear codes in milliseconds.", rating: 96 },
        { name: "Promethium Self-Repair Body", category: "Defense", description: "Regrows lost robotic limbs dynamically while absorbing tank-class explosive blasts.", rating: 90 },
        { name: "Superhuman Mechanical Strength", category: "Physical", description: "Overpowers armored villains, Parademon swarms, and holds back collapsing structures.", rating: 88 }
      ],
      strongestForm: {
        name: "Cyborg One Million / Justice League Odyssey",
        source: "DC One Million & Justice League Odyssey (2018)",
        powerScale: "Multiversal Quantum Technomancer",
        description: "Fully merging with his Mother Box's cosmic core—and evolving into the living planet-scale supercomputer mind of the 853rd century—Victor commands space-time Boom Tubes effortlessly, rebuilds dead universes digitally, and fights cosmic gods like Darkseid's Old Gods.",
        statsBoost: { strength: 95, speed: 92, durability: 96, intelligence: 100, energy: 98, combat: 88 }
      },
      feats: [
        "Boom-Tubed the entire invading Apokolips army straight off Earth in Justice League.",
        "Hacked the entire Grid and overrode Brainiac-linked global security systems.",
        "Anchored the Teen Titans and founding New 52 Justice League simultaneously."
      ]
    },
    {
      id: "shazam",
      name: "Shazam",
      alias: "Billy Batson · Earth's Mightiest Mortal",
      universe: "DC",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "Six Ancient Gods Bound Inside One Brave Kid",
      imageUrl: "assets/characters/shazam.svg",
      theme: { primary: "#e62429", secondary: "#f5b841", accent: "#fde047", bgDark: "#160608", emblem: "shazam-bolt", monogram: "SH" },
      origin: {
        sourceMedia: "Comics · Whiz Comics #2 (1940) & Shazam! Films (2019–2023)",
        era: "Golden Age → Dawn of DC",
        summary: "Good-hearted orphan Billy Batson was summoned to the Rock of Eternity by the ancient Wizard Shazam. Speaking the magic word calls down living lightning granting the Wisdom of Solomon, Strength of Hercules, Stamina of Atlas, Power of Zeus, Courage of Achilles, and Speed of Mercury."
      },
      stats: { strength: 98, speed: 96, durability: 96, intelligence: 84, energy: 94, combat: 80 },
      powers: [
        { name: "Strength of Hercules & Stamina", category: "Physical", description: "Matches Superman directly in physical brawls and helped lift the Book of Infinite Pages.", rating: 98 },
        { name: "Speed of Mercury", category: "Mobility", description: "Flies faster than light and intercepts Black Adam and speedsters cleanly.", rating: 96 },
        { name: "Power of Zeus (Magic Lightning)", category: "Energy", description: "Summons divine mystic thunderbolts capable of hurting Superman where science fails.", rating: 94 },
        { name: "Wisdom of Solomon", category: "Intellect", description: "Instant encyclopedic knowledge, languages, tactical counsel, and hypnosis immunity.", rating: 88 },
        { name: "Courage of Achilles & Armor", category: "Defense", description: "Withstands magic curses, supernovas, and Black Adam blows unflinchingly.", rating: 96 }
      ],
      strongestForm: {
        name: "God of Gods Shazam (Darkseid War / Lord Marvel)",
        source: "Justice League: Darkseid War — Shazam #1 (2015)",
        powerScale: "Multiversal Pantheon Fusion",
        description: "After losing the traditional six gods during Darkseid War, Billy channeled the raw power of the Source itself to command six primordial new deities—including S'ivaa, H'ronmeer, Anapel, Zonuz (Darkseid's father!), Ate, and Mamaragan—making him stronger than standard Zeus and Darkseid avatars.",
        statsBoost: { strength: 100, speed: 99, durability: 100, intelligence: 96, energy: 100, combat: 90 }
      },
      feats: [
        "Helped Superman lift the literal Book of Infinite Pages inside Limbo.",
        "Knocked Superman out briefly using his divine Zeus magic lightning in Kingdom Come.",
        "Defeated Black Adam, Dr. Sivana, and the Seven Deadly Sins."
      ]
    },
    {
      id: "martian-manhunter",
      name: "Martian Manhunter",
      alias: "J'onn J'onzz · Last Son of Mars",
      universe: "DC",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "Telepathic Shapeshifter Feared Even by Superman",
      imageUrl: "assets/characters/martian-manhunter.svg",
      theme: { primary: "#10b981", secondary: "#dc2626", accent: "#6ee7b7", bgDark: "#051610", emblem: "mars-cross", monogram: "MM" },
      origin: {
        sourceMedia: "Comics · Detective Comics #225 (1955) & Justice League Unlimited",
        era: "Silver Age → Dawn of DC",
        summary: "Accidentally teleported to Earth from dead Mars by scientist Saul Erdel, peaceful Green Martian survivor J'onn J'onzz mourned his vanished world before adopting Earth as home. Possessing Kryptonian-tier strength PLUS unmatched planetary telepathy, he serves as the Justice League's soul."
      },
      stats: { strength: 97, speed: 94, durability: 96, intelligence: 92, energy: 95, combat: 88 },
      powers: [
        { name: "Omega-Class Martian Telepathy", category: "Mental", description: "Links every hero on Earth, calmed Spectre's wrath briefly, and reads minds across solar systems.", rating: 99 },
        { name: "Kryptonian-Class Strength", category: "Physical", description: "Superman openly admitted J'onn is one of the very few heroes he fears fighting.", rating: 97 },
        { name: "Molecular Shapeshifting", category: "Defense", description: "Rebuilds from a single hand, mimics any creature, grows giant, or phases cleanly through walls.", rating: 96 },
        { name: "Martian Vision & Invisibility", category: "Energy", description: "Projects intense heat/optic beams while turning completely invisible to thermal and X-ray sight.", rating: 92 },
        { name: "Centuries of League Wisdom", category: "Intellect", description: "Detective, philosopher, and telepathic coordinator anchoring every Justice League generation.", rating: 92 }
      ],
      strongestForm: {
        name: "Fernus the Burning Martian (Unleashed)",
        source: "JLA #84–89 (2003)",
        powerScale: "Multiversal League-Buster",
        description: "When J'onn overcame his psychological fear of fire, his ancient genetic Burning Martian identity—Fernus—awakened! Free of all weakness to flame, Fernus casually soloed the ENTIRE Justice League (including Superman, Wonder Woman, Flash, and Green Lantern) simultaneously without breaking a sweat.",
        statsBoost: { strength: 100, speed: 98, durability: 100, intelligence: 96, energy: 100, combat: 94 }
      },
      feats: [
        "As Fernus, demolished the entire Justice League solo while completely immune to fire.",
        "Temporarily scanned every single human mind on Earth simultaneously.",
        "Helped Superman and Wonder Woman tow the entire planet Earth out of danger."
      ]
    },
    {
      id: "green-arrow",
      name: "Green Arrow",
      alias: "Oliver Queen · Emerald Archer",
      universe: "DC",
      alignment: "Hero",
      tier: "Street",
      tagline: "Billionaire Rebel Defender of Star City",
      imageUrl: "assets/characters/green-arrow.svg",
      theme: { primary: "#16a34a", secondary: "#f5b841", accent: "#4ade80", bgDark: "#061409", emblem: "arrow-target", monogram: "GA" },
      origin: {
        sourceMedia: "Comics · More Fun Comics #73 (1941) & CW Arrow Series",
        era: "Golden Age → Dawn of DC",
        summary: "Shipwrecked spoiled billionaire Oliver Queen survived alone on Starfish Island by crafting bows and hunting to live. Returning to Star City fiercely committed to championing the powerless, Ollie combines razor trick arrows, boxing grit, and fearless social conscience."
      },
      stats: { strength: 36, speed: 46, durability: 42, intelligence: 84, energy: 26, combat: 92 },
      powers: [
        { name: "Pinpoint Trick-Shot Archery", category: "Offense", description: "Fires 29 arrows per minute with lethal precision—boxing-glove, EMP, cryo, and Kryptonite shafts.", rating: 98 },
        { name: "Boxing & Martial Arts Skill", category: "Combat", description: "Trained rigorously by Natas and Black Canary; outfought Merlyn and Count Vertigo.", rating: 92 },
        { name: "Island Survivalist Instinct", category: "Physical", description: "Peak athleticism, tracking, climbing, and acrobatic rooftop infiltration.", rating: 82 },
        { name: "Queen Industries Tech", category: "Tech", description: "Custom compound bows, explosive arrows, sonic disruptors, and covert safe-houses.", rating: 80 },
        { name: "Tactical & Detective Wit", category: "Intellect", description: "Out-planned Deathstroke, Amanda Waller, and secret cabals like the Ninth Circle.", rating: 84 }
      ],
      strongestForm: {
        name: "White Lantern / The Spectre Oliver Queen (CW Crisis)",
        source: "Arrow: Crisis on Infinite Earths (2020) & Brightest Day",
        powerScale: "Multiversal Cosmic Restorer",
        description: "In the climactic CW Crisis on Infinite Earths crossover, Oliver sacrificed himself to ascend as The Spectre—battling the Anti-Monitor at the dawn of time and single-handedly rebooting the entire DC live-action Multiverse from ash.",
        statsBoost: { strength: 90, speed: 94, durability: 96, intelligence: 96, energy: 100, combat: 96 }
      },
      feats: [
        "Literally shot the key off Batman's utility belt and crippled Darkseid-era tech with trick arrows.",
        "Saved the entire Arrowverse Multiverse by igniting the dawn of creation as The Spectre.",
        "Defeated Deathstroke, Malcolm Merlyn, and Prometheus in grueling duels."
      ]
    },
    {
      id: "supergirl",
      name: "Supergirl",
      alias: "Kara Zor-El · Girl of Steel",
      universe: "DC",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "Fierce Kryptonian Champion With Untapped Solar Might",
      imageUrl: "assets/characters/supergirl.svg",
      theme: { primary: "#0476f2", secondary: "#e62429", accent: "#f5c542", bgDark: "#061224", emblem: "diamond-s", monogram: "SG" },
      origin: {
        sourceMedia: "Comics · Action Comics #252 (1959), Woman of Tomorrow & CW Supergirl",
        era: "Silver Age → Dawn of DC",
        summary: "Born in Argo City and remembering Krypton's destruction firsthand, Kara Zor-El arrived on Earth after her younger cousin Clark was already Superman. Younger, sharper-tempered, and bursting with unfiltered yellow-sun absorption, she defends both Earth and deep-space worlds."
      },
      stats: { strength: 97, speed: 98, durability: 96, intelligence: 86, energy: 92, combat: 84 },
      powers: [
        { name: "Dense Kryptonian Solar Strength", category: "Physical", description: "Because she retains less restraint than Clark, hits stagger New Gods and Kryptonian clones hard.", rating: 97 },
        { name: "FTL Flight & Reflexes", category: "Mobility", description: "Crosses galactic sectors effortlessly and keeps pace with Barry Allen in sprint tests.", rating: 98 },
        { name: "Heat Vision & Freeze Breath", category: "Energy", description: "Laser optic beams melt titanium starships while cryo-breath halts volcanic eruptions.", rating: 92 },
        { name: "Near-Absolute Invulnerability", category: "Defense", description: "Shrugs off nuclear cores, orbital crashes, and Omega-level impacts.", rating: 96 },
        { name: "Kryptonian Science & Combat", category: "Combat", description: "Raised in advanced Argo academia and trained by both Batman and Wonder Woman.", rating: 86 }
      ],
      strongestForm: {
        name: "Red Lantern Supergirl (Rage of the Red)",
        source: "Supergirl Vol. 6 #28–33 (2014)",
        powerScale: "Cosmic Herald / League-Level Storm",
        description: "Consumed by grief and fury after witnessing countless alien tragedies, Kara bonded with a Red Lantern Ring—fusing raw Kryptonian solar invulnerability with boiling cosmic plasma fire! She casually knocked back Guy Gardner, Superman, and Worldkiller monsters until purging the ring in Earth's sun.",
        statsBoost: { strength: 99, speed: 99, durability: 98, intelligence: 86, energy: 99, combat: 92 }
      },
      feats: [
        "Lifted the colossal Fortress of Solitude and hurled moons out of orbital collision.",
        "Outfought Worldkiller Reign and held back Anti-Monitor shadow waves during Crisis.",
        "Saved young Ruthye across an entire galaxy in Supergirl: Woman of Tomorrow."
      ]
    },
    {
      id: "blue-beetle-jaime",
      name: "Blue Beetle (Jaime Reyes)",
      alias: "Jaime Reyes · Host of Khaji Da",
      universe: "DC",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "Teen Hero Bonded to an Alien Reach War-Scarab",
      imageUrl: "assets/characters/blue-beetle-jaime.svg",
      theme: { primary: "#0476f2", secondary: "#06b6d4", accent: "#67e8f9", bgDark: "#051220", emblem: "scarab", monogram: "JB" },
      origin: {
        sourceMedia: "Comics · Infinite Crisis #3 (2006) & Blue Beetle (2023 Film)",
        era: "Modern Age → Dawn of DC",
        summary: "Walking home in El Paso, high schooler Jaime Reyes discovered the ancient blue Scarab Khaji Da fallen from the shattered Rock of Eternity. Permanently fused to his spine, the sentient alien weapon chose heroism over its Reach conquerors' programming—making Jaime a formidable Titan."
      },
      stats: { strength: 84, speed: 86, durability: 88, intelligence: 78, energy: 92, combat: 80 },
      powers: [
        { name: "Adaptive Scarab Battle Armor", category: "Tech", description: "Synthesizes instant plasma cannons, Kryptonite blades, sonic waves, and wings per opponent.", rating: 94 },
        { name: "Anti-Lantern Weapon Frequency", category: "Energy", description: "Originally built by the Reach to fight Green Lanterns—generates counter-spectrum blasts.", rating: 92 },
        { name: "Auto-Defense AI (Khaji Da)", category: "Defense", description: "Reacts at microsecond speeds to shield Jaime from ambush blows even while asleep.", rating: 88 },
        { name: "Hypersonic Flight & Space Survival", category: "Mobility", description: "Travels seamlessly across orbit without air while generating protective bio-barriers.", rating: 86 },
        { name: "Superhuman Alien Strength", category: "Physical", description: "Matches Guy Gardner, Lobo, and OMAC drones in crushing metallic grapples.", rating: 84 }
      ],
      strongestForm: {
        name: "Fully Unlocked Reach Infiltrator Scarab",
        source: "Blue Beetle Vol. 7 & Young Justice / Infinite Crisis",
        powerScale: "Planetary / Lantern-Killer Weapon",
        description: "When Khaji Da disables its safety limiters—deploying orbital plasma lances, nuclear-class energy bursts, and adaptive Kryptonite/magic dampeners—Blue Beetle can genuinely neutralize Green Lanterns, trade hits with Lobo, and crack heavy Justice League armor.",
        statsBoost: { strength: 92, speed: 92, durability: 94, intelligence: 88, energy: 97, combat: 88 }
      },
      feats: [
        "Beat back Guy Gardner and survived direct clashes against Lobo and the Spectre briefly.",
        "Overcame the Reach empire's hive mind control purely through human willpower.",
        "Saved El Paso from nuclear destruction using adaptive plasma containment."
      ]
    },
    {
      id: "blue-beetle-ted",
      name: "Blue Beetle (Ted Kord)",
      alias: "Theodore Stephen Kord",
      universe: "DC",
      alignment: "Hero",
      tier: "Street",
      tagline: "Acrobatic Genius Inventor & Heart of the JLI",
      imageUrl: "assets/characters/blue-beetle-ted.svg",
      theme: { primary: "#0284c7", secondary: "#f5b841", accent: "#38bdf8", bgDark: "#06111e", emblem: "scarab", monogram: "TK" },
      origin: {
        sourceMedia: "Comics · Captain Atom #83 (1966) & Justice League International",
        era: "Silver Age → Dawn of DC",
        summary: "Genius inventor Ted Kord promised dying hero Dan Garrett he'd carry on the Blue Beetle legacy—even when the mystic Scarab refused to activate for him. Relying purely on brains, Olympic acrobatics, his flying Bug airship, and his inseparable friendship with Booster Gold, Ted became a DC legend."
      },
      stats: { strength: 36, speed: 44, durability: 40, intelligence: 95, energy: 38, combat: 82 },
      powers: [
        { name: "Genius Engineer & Inventor", category: "Intellect", description: "Designed the flying Bug ship, quantum goggles, and security grids praised by Batman himself.", rating: 95 },
        { name: "BB Gun (Strobe & Compressed Air)", category: "Tech", description: "Signature sidearm blinds enemies with strobes or blasts armored foes across rooms.", rating: 72 },
        { name: "Olympic Gymnastics & Combat", category: "Combat", description: "Trained by Bruce Wayne/classic senseis into an agile, clever rooftop duelist.", rating: 82 },
        { name: "The Bug Flying Airship", category: "Mobility", description: "Multipurpose armored aircraft equipped with grappling claws, stealth, and sonar.", rating: 80 },
        { name: "Unshakable Detective Courage", category: "Mental", description: "Uncovered Maxwell Lord's Checkmate conspiracy completely alone without powers.", rating: 90 }
      ],
      strongestForm: {
        name: "Blue & Gold Cosmic Time Tech / Scarab Backup",
        source: "Countdown to Infinite Crisis (2005) & Blue & Gold",
        powerScale: "Peak Street Strategist & Cosmic Sleuth",
        description: "Armed with hacked OMAC counter-protocols, Skeets-linked future tech alongside Booster Gold, and a brilliant mind that cracked Checkmate's global database solo, Ted outsmarts villains vastly stronger than himself.",
        statsBoost: { strength: 52, speed: 58, durability: 60, intelligence: 97, energy: 70, combat: 86 }
      },
      feats: [
        "Single-handedly uncovered Maxwell Lord's secret Checkmate conspiracy.",
        "Engineered gadgets capable of tracking multidimensional Crisis rifts.",
        "Inspired Jaime Reyes to become the modern Blue Beetle champion."
      ]
    },
    {
      id: "black-canary",
      name: "Black Canary",
      alias: "Dinah Laurel Lance",
      universe: "DC",
      alignment: "Hero",
      tier: "Street",
      tagline: "Supersonic Screamer & DC's Premier Martial Artist",
      imageUrl: "assets/characters/black-canary.svg",
      theme: { primary: "#eab308", secondary: "#0476f2", accent: "#fde047", bgDark: "#0c0f18", emblem: "sonic-wave", monogram: "BC" },
      origin: {
        sourceMedia: "Comics · Flash Comics #86 (1947) & Birds of Prey / JLU",
        era: "Golden Age → Dawn of DC",
        summary: "Daughter of the original Golden Age Black Canary, Dinah Laurel Lance inherited both her mother's fierce sense of justice and the rare metahuman Canary Cry. Honed under Wildcat, Lady Shiva, and Wonder Woman, she stands as co-leader of the Birds of Prey and Justice League."
      },
      stats: { strength: 38, speed: 54, durability: 48, intelligence: 80, energy: 84, combat: 98 },
      powers: [
        { name: "Ultrasonic Canary Cry", category: "Energy", description: "300-decibel sonic shriek shatters solid steel, melts weapons, and staggers Kryptonians.", rating: 88 },
        { name: "Top-5 DC Martial Artist", category: "Combat", description: "Defeated Ra's al Ghul and stalemated Lady Shiva in pure hand-to-hand duels.", rating: 98 },
        { name: "Wildcat Boxing & Judo", category: "Physical", description: "Lightning-fast counter-punches, flying kicks, and grappling throws against giants.", rating: 86 },
        { name: "Tactical Team Leader", category: "Intellect", description: "Served as official Chairwoman of the Justice League and founder of Birds of Prey.", rating: 84 },
        { name: "Acoustic Sensitivity & Control", category: "Sensory", description: "Calibrates sonic bursts accurately enough to pop locks or level skyscrapers.", rating: 82 }
      ],
      strongestForm: {
        name: "Full Resonance Canary Cry (Dark Nights / Amazo-Tier)",
        source: "Justice League of America & Injustice / Death Metal",
        powerScale: "Omega-Sound Sonic Disruptor",
        description: "Pushing her metahuman scream beyond safety ceilings—shattering Amazo's Kryptonian-copying eardrums and cracking solid continental ice barriers—Dinah's Canary Cry delivers pure concussive shockwaves rivaling artillery strikes.",
        statsBoost: { strength: 54, speed: 68, durability: 66, intelligence: 84, energy: 95, combat: 99 }
      },
      feats: [
        "Staggered Amazo while he possessed the entire Justice League's powers.",
        "Elected Chairwoman of the Justice League alongside Batman, Superman, and Wonder Woman.",
        "Beat Lady Shiva and defeated Count Vertigo repeatedly in close quarters."
      ]
    },
    {
      id: "zatanna",
      name: "Zatanna",
      alias: "Zatanna Zatara · Mistress of Magic",
      universe: "DC",
      alignment: "Hero",
      tier: "Multiversal",
      tagline: "Homo Magi Sorceress Who Rewrites Reality Backwards",
      imageUrl: "assets/characters/zatanna.svg",
      theme: { primary: "#6366f1", secondary: "#f8fafc", accent: "#c4b5fd", bgDark: "#0b0918", emblem: "top-hat", monogram: "ZZ" },
      origin: {
        sourceMedia: "Comics · Hawkman #4 (1964) & Justice League Dark",
        era: "Silver Age → Dawn of DC",
        summary: "Stage illusionist by trade and scion of the mystical Homo Magi bloodline through her famous father Giovanni Zatara, Zatanna channels raw cosmic spells simply by speaking them backwards. A cornerstone of Justice League Dark, she balances sparkling showmanship with universe-shaping power."
      },
      stats: { strength: 34, speed: 58, durability: 56, intelligence: 88, energy: 98, combat: 72 },
      powers: [
        { name: "Logomancy (Backwards Reality Magic)", category: "Magic", description: "Transforms concepts, freezes time, heals souls, and erases curses simply by speaking backwards.", rating: 99 },
        { name: "Multiversal Spell Wards", category: "Defense", description: "Shields Earth from Upside-Down Man, Zor, and apocalyptic dark dimensions.", rating: 94 },
        { name: "Elemental & Energy Transmutation", category: "Energy", description: "Turns bullets into doves, lightning into mirrors, and demons into trapped cards instantly.", rating: 96 },
        { name: "Mental & Memory Manipulation", category: "Mental", description: "Altered even Batman's memories during Identity Crisis—power feared by heroes alike.", rating: 92 },
        { name: "Stagecraft & Sleight of Hand", category: "Intellect", description: "Fools mystic foes using real misdirection even when silenced or bound.", rating: 88 }
      ],
      strongestForm: {
        name: "Seven Soldiers / Upside-Down Man Zatanna",
        source: "Justice League Dark #26–28 (2020) & Seven Soldiers",
        powerScale: "Outerversal / Chaos-Order Weaver",
        description: "After stepping outside the comic's panel lines in Seven Soldiers and mastering the chaotic shadow magic of the Otherkind to defeat the Upside-Down Man—an entity representing all magic's terrifying origin—Zatanna ascended to one of DC's supreme cosmic spellcasters.",
        statsBoost: { strength: 58, speed: 84, durability: 88, intelligence: 96, energy: 100, combat: 84 }
      },
      feats: [
        "Defeated the Upside-Down Man—the primal dark source of magic—for Justice League Dark.",
        "Reshaped an entire universe's history in Seven Soldiers and battled Despero.",
        "Single-handedly stopped Lobo and mind-wiped threats across the League."
      ]
    },
    {
      id: "doctor-fate",
      name: "Doctor Fate",
      alias: "Kent Nelson · Agent of Order",
      universe: "DC",
      alignment: "Hero",
      tier: "Multiversal",
      tagline: "Golden Sorcerer Clad in the Helmet of Nabu",
      imageUrl: "assets/characters/doctor-fate.svg",
      theme: { primary: "#eab308", secondary: "#0476f2", accent: "#fde047", bgDark: "#061022", emblem: "ankh-helm", monogram: "DF" },
      origin: {
        sourceMedia: "Comics · More Fun Comics #55 (1940) & JSA / Black Adam (2022)",
        era: "Golden Age → Dawn of DC",
        summary: "Archaeologist Kent Nelson accidentally awakened the ancient Lord of Order Nabu inside a Mesopotamian tomb. Granted the golden Helmet of Fate, Amulet of Anubis, and Cloak of Destiny, he became DC's supreme mystic sentinel guarding reality against Chaos Lords."
      },
      stats: { strength: 88, speed: 90, durability: 96, intelligence: 98, energy: 99, combat: 86 },
      powers: [
        { name: "Supreme Sorcery of Order", category: "Magic", description: "Commands time stops, astral travel, matter reshaping, and shields surviving Big Bang blasts.", rating: 99 },
        { name: "Helmet of Nabu Omniscience", category: "Artifact", description: "Channels billions of years of cosmic mystic knowledge from a founding Lord of Order.", rating: 98 },
        { name: "Tower of Fate Mastery", category: "Cosmic", description: "Operates from an impossible endless tower containing relics linking all dimensions.", rating: 95 },
        { name: "Invulnerability & Immortality", category: "Defense", description: "Shrugs off Superman punches, demonic curses, and reality erasure while masked.", rating: 96 },
        { name: "Energy Constructs & Ankh Beams", category: "Energy", description: "Projects blinding golden ankh blasts rivaling the Spectre's mystical might.", rating: 98 }
      ],
      strongestForm: {
        name: "Nabu-Unbound / Classic Silver Age Doctor Fate",
        source: "Crisis on Infinite Earths & Justice League Dark (2019)",
        powerScale: "High Outerversal / Lord of Order",
        description: "When Nabu sheds mortal restraint inside the Helmet of Fate—unleashing the full raw majesty of a Lord of Order—he rivals The Spectre himself, shatters planetary magical matrices, and holds back the entire Sphere of the Gods.",
        statsBoost: { strength: 96, speed: 98, durability: 100, intelligence: 100, energy: 100, combat: 94 }
      },
      feats: [
        "Battled The Spectre directly to a cosmic standstill in classic DC canon.",
        "Trapped Mordru and stopped Black Adam across multiple epic JSA confrontations.",
        "Resisted the collapse of realities during Crisis on Infinite Earths."
      ]
    },

    /* ================= DC BAT-FAMILY & SUPPORTING CAST (12) ================= */
    {
      id: "nightwing",
      name: "Nightwing",
      alias: "Dick Grayson · First Robin",
      universe: "DC",
      alignment: "Hero",
      tier: "Street",
      tagline: "World's Greatest Acrobat & Leader of the Titans",
      imageUrl: "assets/characters/nightwing.svg",
      theme: { primary: "#0476f2", secondary: "#0f172a", accent: "#38bdf8", bgDark: "#061020", emblem: "nw-bird", monogram: "NW" },
      origin: {
        sourceMedia: "Comics · Detective Comics #38 (1940) & Titans / Nightwing (Tom Taylor)",
        era: "Golden Age → Dawn of DC",
        summary: "When mobsters sabotaged the Flying Graysons' trapeze act, Bruce Wayne took young orphan Dick Grayson in as the first Robin. Growing out of Batman's shadow to protect Blüdhaven as Nightwing, Dick became the warm-hearted moral anchor of the entire DC Universe."
      },
      stats: { strength: 42, speed: 56, durability: 50, intelligence: 90, energy: 30, combat: 96 },
      powers: [
        { name: "Unmatched Human Acrobatics", category: "Mobility", description: "More fluid and agile than Batman—executes impossible mid-air dodges and trapeze combos.", rating: 98 },
        { name: "Eskrima Shock Batons", category: "Tech", description: "Electrified twin fighting sticks deliver high-voltage disarms, grapples, and ricochet throws.", rating: 84 },
        { name: "Batman-Trained Martial Mastery", category: "Combat", description: "Beat Batman cleanly in sparring once and regularly duels Deathstroke and Ra's al Ghul.", rating: 96 },
        { name: "Premier Team Leader & Detective", category: "Intellect", description: "Led the Teen Titans, Justice League, and Outsiders; rivals Bruce in deduction.", rating: 92 },
        { name: "Beacon of Trust", category: "Mental", description: "Respected equally by Superman, Batman, and every generation of DC heroes.", rating: 96 }
      ],
      strongestForm: {
        name: "Nightwing: Batman of Gotham / Spiral Agent",
        source: "Batman & Robin (2009) & Dark Crisis (2022)",
        powerScale: "Apex Street Legend & DC Commander",
        description: "After stepping up to wear the cowl itself after Final Crisis—and later leading Earth's united heroes straight into battle against Deathstroke's Dark Army during Dark Crisis—Nightwing proved he commands respect surpassing even the original Dark Knight.",
        statsBoost: { strength: 54, speed: 64, durability: 64, intelligence: 94, energy: 46, combat: 98 }
      },
      feats: [
        "Beat Deathstroke in a brutal duel to end the Dark Crisis on Infinite Earths.",
        "Successfully took over as Batman when Bruce Wayne was lost in time.",
        "Out-dodged Talon assassins and defended Blüdhaven for decades."
      ]
    },
    {
      id: "batgirl-oracle",
      name: "Batgirl / Oracle",
      alias: "Barbara Gordon",
      universe: "DC",
      alignment: "Hero",
      tier: "Street",
      tagline: "Master Hacker, Detective & Founder of the Birds of Prey",
      imageUrl: "assets/characters/batgirl-oracle.svg",
      theme: { primary: "#eab308", secondary: "#6366f1", accent: "#fde047", bgDark: "#0c0a18", emblem: "bat", monogram: "BG" },
      origin: {
        sourceMedia: "Comics · Detective Comics #359 (1967) & Birds of Prey",
        era: "Silver Age → Dawn of DC",
        summary: "Genius daughter of Commissioner Jim Gordon, Barbara Gordon forged her own Batgirl identity with photographic memory and fierce martial skill. After surviving the Joker's gunshot in The Killing Joke, she refused to stop fighting—becoming Oracle, the world's greatest cyber-intelligence hero."
      },
      stats: { strength: 34, speed: 46, durability: 42, intelligence: 96, energy: 26, combat: 88 },
      powers: [
        { name: "World's Greatest Hacker (Oracle)", category: "Intellect", description: "Controls global satellites, defeats Brainiac firewalls, and coordinates every hero worldwide.", rating: 98 },
        { name: "Eidetic Photographic Memory", category: "Mental", description: "Instantly recalls every crime file, blueprint, cipher, and enemy fighting tell.", rating: 96 },
        { name: "Eskrima & Bat-Family Combat", category: "Combat", description: "Highly disciplined kickboxer, gymnast, and batarang tactician.", rating: 88 },
        { name: "Clocktower Intelligence Hub", category: "Tech", description: "Deploys drone surveillance, encrypted comms, and custom EMP Batgirl gadgets.", rating: 92 },
        { name: "Unbreakable Resilience", category: "Defense", description: "Turned tragedy into the ultimate backbone of the entire Justice League.", rating: 95 }
      ],
      strongestForm: {
        name: "Global Oracle Network (All-City Burnside/Clocktower)",
        source: "JLA & Birds of Prey / Batgirls",
        powerScale: "Global Cyber-Tactical Sovereign",
        description: "Running the full Clocktower cyber-grid—feeding real-time split-second intel directly into Batman, Superman, Black Canary, and the entire Justice League—Oracle acts as DC's all-seeing digital guardian capable of paralyzing hostile tech empires in seconds.",
        statsBoost: { strength: 42, speed: 52, durability: 56, intelligence: 99, energy: 68, combat: 91 }
      },
      feats: [
        "Out-hacked LexCorp, Checkmate, and even briefly held off Brainiac's network intrusion.",
        "Founded the Birds of Prey and led Bat-Family communications through every Crisis.",
        "Defeated Joker, Killer Moth, and Cluemaster both behind the screen and on rooftops."
      ]
    },
    {
      id: "red-hood",
      name: "Red Hood",
      alias: "Jason Todd",
      universe: "DC",
      alignment: "Antihero / Ally",
      tier: "Street",
      tagline: "Resurrected Robin Waging Ruthless War on Gotham Crime",
      imageUrl: "assets/characters/red-hood.svg",
      theme: { primary: "#dc2626", secondary: "#334155", accent: "#f87171", bgDark: "#140708", emblem: "red-hood-helm", monogram: "RH" },
      origin: {
        sourceMedia: "Comics · Batman #357 (1983) & Under the Red Hood (2005/2010)",
        era: "Bronze Age → Dawn of DC",
        summary: "Murdered brutally by the Joker as the second Robin, Jason Todd was mysteriously resurrected by Superboy-Prime's reality punch and healed inside Ra's al Ghul's Lazarus Pit. Training globally with the All-Caste assassins, he returned as the antihero Red Hood—willing to cross Batman's line."
      },
      stats: { strength: 46, speed: 50, durability: 58, intelligence: 84, energy: 38, combat: 94 },
      powers: [
        { name: "All-Caste Mystical Training", category: "Combat", description: "Mastered lethal ninja arts, League of Assassins kills, and Batman's detective skills.", rating: 94 },
        { name: "The All-Blades", category: "Magic", description: "Mystical soul-forged twin swords ignited by blood that slice cleanly through magic demons.", rating: 84 },
        { name: "Tactical Firearms & Explosives", category: "Offense", description: "Pinpoint dual-pistol gunfighter blending tactical cover fire with martial combos.", rating: 92 },
        { name: "Lazarus Pit Vitality", category: "Defense", description: "Superior endurance, rapid recovery from heavy trauma, and fearlessness toward death.", rating: 72 },
        { name: "Underworld Strategist", category: "Intellect", description: "Outmaneuvered Black Mask and Batman simultaneously to seize Gotham's drug trade.", rating: 86 }
      ],
      strongestForm: {
        name: "All-Blades Red Hood (Venom-Enhanced / Prince of Gotham)",
        source: "Red Hood and the Outlaws (2011–2020)",
        powerScale: "Peak Street-Mystic Slayer",
        description: "Channeling the full mystical All-Blades against supernatural threats alongside Artemis and Bizarro—and temporarily dosing on superhuman Venom—Jason matches deadly assassins, beats Ra's al Ghul's inner circle, and cuts through magical creatures immune to steel.",
        statsBoost: { strength: 68, speed: 64, durability: 74, intelligence: 88, energy: 76, combat: 96 }
      },
      feats: [
        "Outsmarted both Batman and Black Mask during Under the Red Hood.",
        "Killed the demonic Untitled monsters using the mystical All-Blades.",
        "Led the Outlaws trio alongside Artemis and Bizarro across global missions."
      ]
    },
    {
      id: "robin-tim",
      name: "Robin (Tim Drake)",
      alias: "Tim Drake · Red Robin",
      universe: "DC",
      alignment: "Hero",
      tier: "Street",
      tagline: "The Only Robin Who Deduced Batman's Identity Solo",
      imageUrl: "assets/characters/robin-tim.svg",
      theme: { primary: "#dc2626", secondary: "#f5b841", accent: "#fde047", bgDark: "#140808", emblem: "r-badge", monogram: "TD" },
      origin: {
        sourceMedia: "Comics · Batman #436 (1989) & Red Robin (2009)",
        era: "Modern Age",
        summary: "Nine-year-old genius Tim Drake recognized a quadruple somersault performed by Dick Grayson as Robin and deduced Batman's identity all on his own. Stepping up to keep a grieving Bruce Wayne from losing his soul after Jason's death, Tim became DC's finest young detective."
      },
      stats: { strength: 36, speed: 48, durability: 42, intelligence: 96, energy: 24, combat: 90 },
      powers: [
        { name: "World-Class Detective Genius", category: "Intellect", description: "Ra's al Ghul himself respects Tim as 'Detective'—an honor previously reserved only for Bruce.", rating: 96 },
        { name: "Collapsible Bo-Staff Mastery", category: "Combat", description: "Trained by Lady Shiva, Batman, and Nightwing into a surgical precision staff duelist.", rating: 90 },
        { name: "Gadgetry & Computer Hacking", category: "Tech", description: "Engineered the Belfry base, custom AI simulators, and sleek Red Robin wingsuit.", rating: 88 },
        { name: "Tactical Chessmaster", category: "Intellect", description: "Plans 10 moves ahead against League of Assassins cells and supervillain alliances.", rating: 94 },
        { name: "Stealth & Acrobatics", category: "Mobility", description: "Seamless rooftop shadow infiltration matching veteran Bat-Family standards.", rating: 86 }
      ],
      strongestForm: {
        name: "Savior / Red Robin Future Batman",
        source: "Red Robin (2009) & Detective Comics: A Lonely Place of Living",
        powerScale: "Peak Tactical Detective Master",
        description: "In his Red Robin era—and as the hyper-prepared future Batman—Tim systematically dismantled Ra's al Ghul's entire global assassin network simultaneously while outsmarting both the Bat-Family and the League of Assassins using layered contingencies.",
        statsBoost: { strength: 48, speed: 56, durability: 56, intelligence: 98, energy: 46, combat: 94 }
      },
      feats: [
        "Deduced both Batman's and Nightwing's secret identities as a child.",
        "Proved Bruce Wayne was still alive in time and destroyed Ra's al Ghul's plans.",
        "Founded Young Justice and anchored the Detective Comics Belfry team."
      ]
    },
    {
      id: "robin-damian",
      name: "Robin (Damian Wayne)",
      alias: "Damian Wayne · Son of the Bat",
      universe: "DC",
      alignment: "Hero",
      tier: "Street",
      tagline: "Raised by Assassins — Forged Into Batman's Heir",
      imageUrl: "assets/characters/robin-damian.svg",
      theme: { primary: "#16a34a", secondary: "#dc2626", accent: "#fde047", bgDark: "#07140b", emblem: "katana-r", monogram: "DW" },
      origin: {
        sourceMedia: "Comics · Batman #655 (2006) & Supersons / Batman vs. Robin",
        era: "Modern Age → Dawn of DC",
        summary: "Genetically perfected and trained from birth inside the League of Assassins by Talia al Ghul, young Damian Wayne grew up arrogant, lethal, and brilliant before meeting his father Bruce Wayne. Learning compassion through Dick Grayson and Jon Kent, Damian fights relentlessly to earn the mantle."
      },
      stats: { strength: 36, speed: 54, durability: 46, intelligence: 88, energy: 24, combat: 94 },
      powers: [
        { name: "League of Assassins Prodigy", category: "Combat", description: "Mastered dozens of deadly martial arts, swordplay, and pressure points before age thirteen.", rating: 94 },
        { name: "Precision Katana & Batarangs", category: "Offense", description: "Razor-sharp reflex strikes designed to neutralize enemies vastly larger than himself.", rating: 92 },
        { name: "Genius Tactical Education", category: "Intellect", description: "Fluent in dozens of languages, fine arts, forensic science, and military strategy.", rating: 88 },
        { name: "Fearless Acrobatics", category: "Mobility", description: "Small frame, lightning agility, and zero hesitation facing towering Gotham brutes.", rating: 88 },
        { name: "Unbreakable Royal Pride", category: "Mental", description: "Shrugs off intimidation from Deathstroke, demons, and metahumans twice his size.", rating: 90 }
      ],
      strongestForm: {
        name: "Batman 666 (Immortal Future Heir)",
        source: "Batman #666 (2007) & Lazarus Tournament",
        powerScale: "Immortal Apex Dark Knight",
        description: "After forging a dark future pact granting rapid healing against fatal wounds as the Batman of 666—and winning the deadly mystical Lazarus Tournament—Damian guards an apocalyptic Gotham armed with magic relics, traps everywhere, and deadly martial perfection.",
        statsBoost: { strength: 56, speed: 68, durability: 82, intelligence: 94, energy: 66, combat: 98 }
      },
      feats: [
        "Defeated every contender to win the mystical Lazarus Island tournament.",
        "Matched Deathstroke briefly and beat Tim Drake and Jason Todd in clashes.",
        "Saved the world alongside Jon Kent (Superboy) in Super Sons."
      ]
    },
    {
      id: "batgirl-cassandra",
      name: "Batgirl / Orphan",
      alias: "Cassandra Cain",
      universe: "DC",
      alignment: "Hero",
      tier: "Street",
      tagline: "Raised Without Words to Read Every Punch Before It Lands",
      imageUrl: "assets/characters/batgirl-cassandra.svg",
      theme: { primary: "#eab308", secondary: "#0f172a", accent: "#facc15", bgDark: "#0b0b0e", emblem: "bat", monogram: "CC" },
      origin: {
        sourceMedia: "Comics · Batman #567 (1999) & Batgirls / Birds of Prey",
        era: "Modern Age → Dawn of DC",
        summary: "Daughter of elite assassins David Cain and Lady Shiva, Cassandra was denied spoken language as a child so the language centers of her brain learned to read body movement instead. Horrified by her first kill, she escaped to Gotham—becoming the most terrifying hand-to-hand fighter in the Bat-Family."
      },
      stats: { strength: 42, speed: 62, durability: 50, intelligence: 76, energy: 20, combat: 100 },
      powers: [
        { name: "Body-Reading Precognition", category: "Sensory", description: "Reads micro-muscle shifts to dodge bullets point-blank and counter attacks before they launch.", rating: 100 },
        { name: "Peerless Martial Perfection", category: "Combat", description: "Regularly acknowledged by Batman himself as capable of beating him in pure melee.", rating: 100 },
        { name: "Total Stealth & Silence", category: "Mobility", description: "Moves through pitch-black rooms completely soundless, vanishing even from trained killers.", rating: 96 },
        { name: "Extreme Pain Tolerance", category: "Defense", description: "Fights through shattered bones and deep blade wounds without losing form.", rating: 88 },
        { name: "Zero-Lethality Discipline", category: "Mental", description: "Unwavering oath never to take a life—channeling deadly skill solely to protect.", rating: 94 }
      ],
      strongestForm: {
        name: "Black Bat / Heir to Lady Shiva",
        source: "Batgirl Vol. 1 #25 & Detective Comics (Rebirth)",
        powerScale: "Apex Unarmed Combatant in DC",
        description: "After mastering her mother Lady Shiva's deadliest forbidden techniques while retaining total non-lethal control, Cassandra routinely clears entire legions of armed assassins and super-soldiers alone in seconds without taking a scratch.",
        statsBoost: { strength: 52, speed: 70, durability: 62, intelligence: 84, energy: 28, combat: 100 }
      },
      feats: [
        "Defeated Lady Shiva—widely considered DC's deadliest martial artist—one-on-one.",
        "Dodged incoming sniper bullets cleanly at point-blank range via body-reading.",
        "Held her own against Deathstroke and entire League of Assassins platoons solo."
      ]
    },
    {
      id: "batwoman",
      name: "Batwoman",
      alias: "Kate Kane",
      universe: "DC",
      alignment: "Hero",
      tier: "Street",
      tagline: "Disciplined Soldier Protecting Gotham's Crimson Night",
      imageUrl: "assets/characters/batwoman.svg",
      theme: { primary: "#dc2626", secondary: "#0f172a", accent: "#f87171", bgDark: "#140608", emblem: "bat", monogram: "KK" },
      origin: {
        sourceMedia: "Comics · 52 #7 (2006) & Batwoman: Elegy",
        era: "Modern Age → Dawn of DC",
        summary: "West Point honor cadet Kate Kane was discharged unfairly yet refused to give up her calling to serve. Inspired by a fateful encounter with Batman—and backed by her Colonel father Jacob Kane's military resources—Kate forged the bold crimson Batwoman mantle to battle cults and Gotham monsters."
      },
      stats: { strength: 42, speed: 50, durability: 48, intelligence: 86, energy: 24, combat: 94 },
      powers: [
        { name: "West Point Military Tactics", category: "Intellect", description: "Hard-edged strategic commander who led Gotham's Boot Camp Knights in Detective Comics.", rating: 88 },
        { name: "Krav Maga & Boxing Mastery", category: "Combat", description: "Brutal, efficient soldier's style blending knives, grappling, and Bat-gadgets.", rating: 94 },
        { name: "Military-Grade Batsuit & Gear", category: "Tech", description: "Bulletproof crimson-accented armor with thermal HUD, grapnel rigs, and explosive batarangs.", rating: 84 },
        { name: "Occult Threat Resistance", category: "Mental", description: "Fears nothing—routinely stares down supernatural cults like the Religion of Crime.", rating: 90 },
        { name: "Peak Athletic Conditioning", category: "Physical", description: "Endures brutal rooftop skirmishes, firearms, and covert infiltrations effortlessly.", rating: 72 }
      ],
      strongestForm: {
        name: "Colonel Kane Tactical Batwoman (Gotham Knights)",
        source: "Detective Comics Rebirth & Batwoman Vol. 3",
        powerScale: "Elite Special-Ops Vigilante",
        description: "Fully integrating military black-ops satellite tech, Colony drone swarms, and full Bat-Family coordination, Kate outmaneuvers entire private armies and super-soldier syndicates like The Colony.",
        statsBoost: { strength: 52, speed: 58, durability: 64, intelligence: 90, energy: 48, combat: 96 }
      },
      feats: [
        "Co-led Batman's Gotham Knights bootcamp training Tim Drake, Spoiler, and Cassandra.",
        "Toppled Alice's Religion of Crime cult across Gotham's haunted alleys.",
        "Outfought entire Colony armored black-ops squads cleanly."
      ]
    },
    {
      id: "alfred",
      name: "Alfred Pennyworth",
      alias: "Butler, Medic & Moral Compass of Wayne Manor",
      universe: "DC",
      alignment: "Antihero / Ally",
      tier: "Street",
      tagline: "Former MI6 Agent & The Only Man Who Can Boss Batman",
      imageUrl: "assets/characters/alfred.svg",
      theme: { primary: "#94a3b8", secondary: "#f5b841", accent: "#e2e8f0", bgDark: "#0b0d12", emblem: "crest-shield", monogram: "AP" },
      origin: {
        sourceMedia: "Comics · Batman #16 (1943) & Gotham / Dark Knight Trilogy",
        era: "Golden Age → Modern",
        summary: "Stage actor, combat medic, and decorated British MI6 intelligence operative Alfred Pennyworth raised young Bruce Wayne after his parents' murder. Behind impeccable tea service and razor dry wit stands the Bat-Family's indispensable surgeon, tactician, and fearless guardian of the Batcave."
      },
      stats: { strength: 28, speed: 34, durability: 38, intelligence: 90, energy: 14, combat: 76 },
      powers: [
        { name: "MI6 Espionage & Shotgun Defense", category: "Combat", description: "Ex-intelligence agent permitted by Batman to keep a double-barrel shotgun handy in the Manor.", rating: 78 },
        { name: "Combat Field Surgeon", category: "Intellect", description: "Stitches broken ribs, removes bullets, and stabilizes fatal toxins nightly without a hospital.", rating: 92 },
        { name: "Batcave Command & Support", category: "Tech", description: "Operates Batcomputer backups, forensic comms, and vehicle repairs effortlessly.", rating: 86 },
        { name: "Master Disguise & Shakespearean Wit", category: "Mental", description: "Stares straight down Joker, Bane, and Superman with calm gentlemanly sarcasm.", rating: 94 },
        { name: "Unwavering Loyalty", category: "Mental", description: "Heart of Wayne Manor—kept Batman humane across 80+ years of darkness.", rating: 100 }
      ],
      strongestForm: {
        name: "Super-Pill Alfred (Injustice: Gods Among Us)",
        source: "Injustice: Gods Among Us Year One #36 (2013)",
        powerScale: "Kryptonian-Class One-Minute Legend",
        description: "In the iconic Injustice universe, after Superman broke Batman's back, Alfred swallowed a kryptonian 5-U-93-R nano-pill and effortlessly beat the living daylights out of Superman himself—headbutting him, breaking his nose, and carrying Bruce straight to safety!",
        statsBoost: { strength: 96, speed: 92, durability: 96, intelligence: 92, energy: 24, combat: 88 }
      },
      feats: [
        "Beat Superman bloody in Injustice after taking the 5-U-93-R super-pill.",
        "Saved Bruce Wayne's life hundreds of times as solo field surgeon and backup.",
        "Shot down Predator/intruder threats cleanly inside Wayne Manor."
      ]
    },
    {
      id: "jim-gordon",
      name: "Jim Gordon",
      alias: "Commissioner James Gordon · GCPD",
      universe: "DC",
      alignment: "Antihero / Ally",
      tier: "Street",
      tagline: "The One Honest Cop Holding Gotham Together",
      imageUrl: "assets/characters/jim-gordon.svg",
      theme: { primary: "#f5b841", secondary: "#334155", accent: "#fde047", bgDark: "#0b0e14", emblem: "badge-star", monogram: "JG" },
      origin: {
        sourceMedia: "Comics · Detective Comics #27 (1939) & Batman: Year One",
        era: "Golden Age → Dawn of DC",
        summary: "Arriving in a hopelessly corrupt Gotham City where mobsters owned the badge, straight-arrow cop James Gordon fought tooth and nail beside Batman to clean up the GCPD. Rising to Police Commissioner, his rooftop Bat-Signal stands as Gotham's enduring beacon of justice."
      },
      stats: { strength: 30, speed: 34, durability: 40, intelligence: 86, energy: 14, combat: 72 },
      powers: [
        { name: "Veteran Homicide Detective", category: "Intellect", description: "Decades solving impossible serial cases and exposing Gotham's deepest political rot.", rating: 88 },
        { name: "Marine Marksmanship & Grit", category: "Combat", description: "Former soldier comfortable facing corrupt SWAT teams and armed Joker thugs solo.", rating: 76 },
        { name: "GCPD Tactical Command", category: "Tech", description: "Coordinates citywide evacuations, SWAT units, and the iconic Bat-Signal.", rating: 84 },
        { name: "Unbreakable Moral Integrity", category: "Mental", description: "Withstood Joker's worst psychological torture in The Killing Joke without breaking.", rating: 96 },
        { name: "Batman's Greatest Ally", category: "Social", description: "Bridges the gap between lawful society and Gotham's shadow vigilantes.", rating: 92 }
      ],
      strongestForm: {
        name: "Superheavy Bat-Mech Gordon ('Rookie')",
        source: "Batman Vol. 2 #41–50 (2015–2016)",
        powerScale: "Heavy Armored City Guardian",
        description: "When Bruce Wayne was presumed dead following Endgame, Jim stepped into the armored GCPD 'Rookie' Bat-Mech suit—sporting rail-guns, hydraulic armor plating, and EMP cannons to stop Mr. Bloom and protect Gotham directly as Batman.",
        statsBoost: { strength: 82, speed: 62, durability: 86, intelligence: 88, energy: 68, combat: 82 }
      },
      feats: [
        "Endured Joker's brutal torture in The Killing Joke and still shouted 'By the book!'",
        "Wore the armored Rookie Bat-Mech to defend Gotham against Mr. Bloom.",
        "Cleaned out corrupt police commissioners to restore faith in the GCPD."
      ]
    },
    {
      id: "lois-lane",
      name: "Lois Lane",
      alias: "Pulitzer-Winning Reporter · Daily Planet",
      universe: "DC",
      alignment: "Antihero / Ally",
      tier: "Street",
      tagline: "Fearless Truth-Seeker Who Outsmarts Gods With a Pen",
      imageUrl: "assets/characters/lois-lane.svg",
      theme: { primary: "#0476f2", secondary: "#f5b841", accent: "#60a5fa", bgDark: "#061020", emblem: "press-star", monogram: "LL" },
      origin: {
        sourceMedia: "Comics · Action Comics #1 (1938) & Superman Films / My Adventures",
        era: "Golden Age → Dawn of DC",
        summary: "Daughter of General Sam Lane, Pulitzer-winning Daily Planet journalist Lois Lane charges straight into warzones, LexCorp vaults, and alien invasions chasing the truth. Equal partner to Superman, she proved countless times that courage and sharp journalism topple empires."
      },
      stats: { strength: 26, speed: 34, durability: 36, intelligence: 92, energy: 12, combat: 68 },
      powers: [
        { name: "World-Class Investigative Genius", category: "Intellect", description: "Exposes Lex Luthor's conspiracies, Amanda Waller ops, and cosmic cover-ups solo.", rating: 94 },
        { name: "Military-Brat Self-Defense", category: "Combat", description: "Trained by General Lane in boxing, judo, firearms, and combat escape drills.", rating: 68 },
        { name: "Fearless Under Fire", category: "Mental", description: "Walks calmly into armed warzones and stares down Brainiac and Darkseid unflinchingly.", rating: 96 },
        { name: "Global Media Influence", category: "Social", description: "Daily Planet broadcasts sway public sentiment and halt dictators overnight.", rating: 92 },
        { name: "Tactical Espionage Instinct", category: "Sensory", description: "Bluffs her way past high-security military checkpoints without powers.", rating: 88 }
      ],
      strongestForm: {
        name: "Superwoman Lois Lane (Solar/New 52 Power)",
        source: "Superwoman (2016) & Superman: All In (2024)",
        powerScale: "Kryptonian-Class Champion",
        description: "After absorbing displaced Kryptonian solar energy (and briefly inheriting General Zod's Kryptonian powers in DC All In), Lois soared beside Superman—firing solar heat vision, tossing tanks, and defending Metropolis straight on the front lines.",
        statsBoost: { strength: 95, speed: 94, durability: 94, intelligence: 93, energy: 90, combat: 80 }
      },
      feats: [
        "Won multiple Pulitzer Prizes exposing Lex Luthor and intergalactic threats.",
        "Gained Kryptonian powers during DC All In and saved Superman himself.",
        "Survived frontline wars across Qurac, Apokolips, and the Phantom Zone."
      ]
    },
    {
      id: "jimmy-olsen",
      name: "Jimmy Olsen",
      alias: "Superman's Pal · Photojournalist",
      universe: "DC",
      alignment: "Antihero / Ally",
      tier: "Street",
      tagline: "Daily Planet Photographer & Luckiest Guy in Metropolis",
      imageUrl: "assets/characters/jimmy-olsen.svg",
      theme: { primary: "#f59e0b", secondary: "#0476f2", accent: "#fde047", bgDark: "#121006", emblem: "camera-lens", monogram: "JO" },
      origin: {
        sourceMedia: "Comics · Action Comics #6 (1938) & Superman's Pal Jimmy Olsen",
        era: "Golden Age → Dawn of DC",
        summary: "Enthusiastic young Daily Planet photojournalist Jimmy Olsen wears Superman's supersonic Signal Watch—and somehow stumbles into the wildest sci-fi adventures in DC history. From marrying gorillas to becoming Giant Turtle Boy, Jimmy's heart and camera never blink."
      },
      stats: { strength: 24, speed: 34, durability: 36, intelligence: 78, energy: 14, combat: 46 },
      powers: [
        { name: "Ultrasonic Signal Watch", category: "Tech", description: "Summons Superman instantly from anywhere on Earth or near-orbit in seconds.", rating: 96 },
        { name: "Legendary Photojournalism", category: "Intellect", description: "Captures crystal-clear shots mid-battle while standing feet away from cosmic titans.", rating: 86 },
        { name: "Absurd Cosmic Luck", category: "Probability", description: "Survives Darkseid, Brainiac, and bizarre mutations with relentless optimism.", rating: 92 },
        { name: "Undercover Improvisation", category: "Mental", description: "Conned billionaires, infiltrated Intergang, and even briefly owned LexCorp.", rating: 80 },
        { name: "Streetwise Escape Grit", category: "Mobility", description: "Surprisingly agile dodging falling debris and lasers to snap the front-page photo.", rating: 60 }
      ],
      strongestForm: {
        name: "Mr. Action / Elastic Lad / Giant Turtle Jimmy",
        source: "Superman's Pal Jimmy Olsen (Silver Age & Matt Fraction)",
        powerScale: "Wildcard Silver-Age Anomaly",
        description: "Over DC's wildest eras, Jimmy repeatedly gained incredible temporary forms—Elastic Lad, Flamebird, Human Porcupine, Doomsday-sized Giant Turtle Boy, and even channeling New God energies briefly inside Countdown to Final Crisis.",
        statsBoost: { strength: 88, speed: 70, durability: 86, intelligence: 82, energy: 72, combat: 62 }
      },
      feats: [
        "Literally held a cosmic key in Countdown containing every New God's soul.",
        "Captured historic front-page photos directly beside Superman vs Doomsday.",
        "Outwitted Lex Luthor's hit squads during Matt Fraction's Eisner-winning run."
      ]
    },
    {
      id: "amanda-waller",
      name: "Amanda Waller",
      alias: "The Wall · Director of Task Force X",
      universe: "DC",
      alignment: "Antihero / Ally",
      tier: "Alpha",
      tagline: "Architect of the Suicide Squad Who Intimidates Batman",
      imageUrl: "assets/characters/amanda-waller.svg",
      theme: { primary: "#64748b", secondary: "#dc2626", accent: "#f87171", bgDark: "#0b0d12", emblem: "crest-shield", monogram: "AW" },
      origin: {
        sourceMedia: "Comics · Legends #1 (1986) & Suicide Squad / Peacemaker",
        era: "Modern Age → Absolute Power",
        summary: "Rising from Chicago's Cabrini-Green projects after losing her family to gang violence, doctoral political scientist Amanda Waller earned power inside Washington through iron will alone. As director of A.R.G.U.S. and Task Force X, she forces supervillains to save the world—with nano-bombs in their necks."
      },
      stats: { strength: 28, speed: 30, durability: 36, intelligence: 96, energy: 18, combat: 58 },
      powers: [
        { name: "Grand Black-Ops Mastermind", category: "Intellect", description: "Blackmailed Batman, kept Superman under surveillance, and commanded Task Force X.", rating: 96 },
        { name: "Suicide Squad Arsenal & Bombs", category: "Tech", description: "Controls lethal nano-implants, Deadshot, King Shark, Enchantress, and Black Adam.", rating: 90 },
        { name: "Zero-Fear Intimidation", category: "Mental", description: "Stares straight into Lex Luthor and Batman's eyes without losing composure once.", rating: 98 },
        { name: "Global Government Reach", category: "Social", description: "Commands A.R.G.U.S., Checkmate, classified satellites, and meta-prisons like Belle Reve.", rating: 94 },
        { name: "Ruthless Pragmatism", category: "Combat", description: "Sacrifices any asset instantly if it keeps national security intact.", rating: 76 }
      ],
      strongestForm: {
        name: "Absolute Power Waller (Amazo Robot Army)",
        source: "Absolute Power #1–4 (2024)",
        powerScale: "Global Metahuman Depowering Threat",
        description: "Allied with Failsafe and Brainiac Queen during DC's 2024 event Absolute Power, Waller deployed an army of power-stealing Amazo robots to strip EVERY superhero on Earth—including Superman, Wonder Woman, and Flash—of their powers simultaneously!",
        statsBoost: { strength: 42, speed: 46, durability: 58, intelligence: 99, energy: 94, combat: 72 }
      },
      feats: [
        "Successfully stripped nearly every DC superhero of their powers during Absolute Power.",
        "Forced Batman to back down by revealing she knew Bruce Wayne's secret identity.",
        "Founded and commanded Task Force X across decades of impossible suicide missions."
      ]
    },

    /* ================= DC MAJOR VILLAINS & ANTIHEROES (16 — NO REVERSE-FLASH!) ================= */
    {
      id: "harley-quinn",
      name: "Harley Quinn",
      alias: "Dr. Harleen Frances Quinzel",
      universe: "DC",
      alignment: "Antihero / Ally",
      tier: "Street",
      tagline: "Former Psychiatrist Turned Chaotic Antihero Icon",
      imageUrl: "assets/characters/harley-quinn.svg",
      theme: { primary: "#e11d48", secondary: "#0476f2", accent: "#fb7185", bgDark: "#14060c", emblem: "diamond-duo", monogram: "HQ" },
      origin: {
        sourceMedia: "Animated · Batman: TAS (1992), Comics & Suicide Squad Films",
        era: "Modern Age → Dawn of DC",
        summary: "Gymnastic prodigy and brilliant Arkham psychiatrist Dr. Harleen Quinzel was seduced and manipulated by the Joker into adopting the jester persona Harley Quinn. Eventually breaking free of his toxic shadow, Harley carved her own vibrant path alongside Poison Ivy, the Suicide Squad, and even the Bat-Family."
      },
      stats: { strength: 42, speed: 54, durability: 58, intelligence: 84, energy: 22, combat: 88 },
      powers: [
        { name: "Poison Ivy Toxin Immunity", category: "Defense", description: "Injected serum grants heightened agility, pain tolerance, strength, and total poison immunity.", rating: 78 },
        { name: "Acrobatic Giant-Mallet Combat", category: "Combat", description: "Olympic-level gymnast fighting unpredictably with oversized hammers, bats, and pop-guns.", rating: 88 },
        { name: "Doctoral Psychology Mind", category: "Intellect", description: "Hidden beneath goofy jokes sits a razor-sharp psychiatrist who reads heroes instantly.", rating: 84 },
        { name: "Explosive & Gag Arsenal", category: "Tech", description: "Confetti bombs, acid pies, grapple launchers, and custom high-caliber pistols.", rating: 76 },
        { name: "Chaotic Wildcard Factor", category: "Mental", description: "Completely impossible to anticipate—even surprises Batman and Superman occasionally.", rating: 86 }
      ],
      strongestForm: {
        name: "Red Lantern / Hammer-Time Apokolips Harley",
        source: "Harley's Little Black Book & Heroes in Crisis",
        powerScale: "Cosmic-Touched Wildcard Striker",
        description: "After briefly wielding a fused Red/Black Lantern ring in her wild cosmic capers—and receiving New God upgrades on Apokolips—Harley traded punches directly with Wonder Woman and Granny Goodness while cracking nonstop jokes.",
        statsBoost: { strength: 78, speed: 78, durability: 82, intelligence: 86, energy: 86, combat: 92 }
      },
      feats: [
        "Briefly outsmarted the DC Trinity (Superman, Batman, Wonder Woman) simultaneously.",
        "Broke permanently free from the Joker to stand as an iconic DC antihero.",
        "Survived lethal Suicide Squad black-ops missions alongside Deadshot and Peacemaker."
      ]
    },
    {
      id: "catwoman",
      name: "Catwoman",
      alias: "Selina Kyle",
      universe: "DC",
      alignment: "Antihero / Ally",
      tier: "Street",
      tagline: "Gotham's Slickest Burglar & Batman's Greatest Love",
      imageUrl: "assets/characters/catwoman.svg",
      theme: { primary: "#64748b", secondary: "#a855f7", accent: "#c4b5fd", bgDark: "#0c0a12", emblem: "cat-claw", monogram: "SK" },
      origin: {
        sourceMedia: "Comics · Batman #1 (1940) & The Batman / Dark Knight Rises",
        era: "Golden Age → Dawn of DC",
        summary: "Growing up scrappy and fearless inside Gotham's East End alleys, Selina Kyle honed supreme gymnastics, stealth, and lockpicking into becoming the world's finest cat burglar. Walking the razor edge between thief and protector, she stole diamonds—and Bruce Wayne's heart."
      },
      stats: { strength: 34, speed: 54, durability: 42, intelligence: 84, energy: 18, combat: 90 },
      powers: [
        { name: "World-Class Cat Burglary", category: "Mobility", description: "Slips past Batcave motion detectors, laser grids, and museum vaults completely unseen.", rating: 96 },
        { name: "Razor Whip & Claw Mastery", category: "Combat", description: "Blends acrobatic kicks, bullwhip disarms, and precise diamond-tipped claw slashes.", rating: 90 },
        { name: "Streetwise Escape Artist", category: "Intellect", description: "Outsmarts Penguin, Riddler, and GCPD detectives effortlessly without lethal force.", rating: 86 },
        { name: "Peak Feline Agility", category: "Physical", description: "Drops effortlessly off skyscrapers and dances across tight wires under fire.", rating: 88 },
        { name: "Master Thief Gadgets", category: "Tech", description: "Infrared goggles, diamond cutters, smoke capsules, and high-tensile grappling whips.", rating: 78 }
      ],
      strongestForm: {
        name: "Kingpin Selina / Gotham War Mastermind",
        source: "Catwoman Vol. 5 & Batman: Gotham War (2023)",
        powerScale: "Apex Stealth Mastermind",
        description: "Reorganizing Gotham's entire underworld syndicate to train petty criminals to rob strictly the corrupt elite—while simultaneously dodging the entire Bat-Family—Selina slashed violent crime in half and proved her genius rivals Batman's own.",
        statsBoost: { strength: 42, speed: 60, durability: 50, intelligence: 90, energy: 26, combat: 93 }
      },
      feats: [
        "Literally broke into the Batcave and stole Batman's files without triggering alarms.",
        "Outfought Cheetah briefly and knocked down Poison Ivy and Harley Quinn.",
        "Nearly wed Batman and led Gotham's East End defense against Bane."
      ]
    },
    {
      id: "brainiac",
      name: "Brainiac",
      alias: "Vril Dox · Collector of Worlds",
      universe: "DC",
      alignment: "Villain",
      tier: "Multiversal",
      tagline: "12th-Level Alien Intellect Shrinking Whole Civilizations",
      imageUrl: "assets/characters/brainiac.svg",
      theme: { primary: "#10b981", secondary: "#a855f7", accent: "#6ee7b7", bgDark: "#061410", emblem: "brain-nodes", monogram: "BR" },
      origin: {
        sourceMedia: "Comics · Action Comics #242 (1958) & Superman: Brainiac",
        era: "Silver Age → Dawn of DC",
        summary: "Genius cybernetic Coluan scientist Vril Dox augmented his biology into a terrifying 12th-level intellect obsessed with hoarding all knowledge in creation. Roaming the universe inside his skull-shaped dreadnought, he bottles capital cities like Kandor and destroys the remaining worlds."
      },
      stats: { strength: 94, speed: 88, durability: 95, intelligence: 100, energy: 97, combat: 82 },
      powers: [
        { name: "12th-Level Cybernetic Intellect", category: "Intellect", description: "Calculates the knowledge of septillions of beings simultaneously; far beyond Lex Luthor.", rating: 100 },
        { name: "City-Shrinking Bottling Rays", category: "Cosmic", description: "Shrinks Metropolis, Kandor, and entire worlds cleanly into invincible containment glass.", rating: 98 },
        { name: "Kryptonian-Class Body & Tentacles", category: "Physical", description: "Overpowers Superman physically inside his dreadnought using living steel tendrils.", rating: 94 },
        { name: "Forcefields & Telepathic Hive", category: "Defense", description: "Shields survive supernova explosions while dominating entire planets mentally.", rating: 95 },
        { name: "Skull Ship Armada Tech", category: "Tech", description: "Deploys millions of drones, black-hole cannons, and temporal harvesting engines.", rating: 96 }
      ],
      strongestForm: {
        name: "Convergence God-Brainiac (Multiverse Collector)",
        source: "Convergence (2015) & House of Brainiac (2024)",
        powerScale: "Outerversal / Timeline Collector",
        description: "Stepping completely outside the dying multiverse during Convergence, God-Brainiac evolved beyond individual realities—collecting entire erased timelines, Crisis cities, and infinite incarnations of heroes inside bottles hovering outside space-time.",
        statsBoost: { strength: 98, speed: 96, durability: 99, intelligence: 100, energy: 100, combat: 90 }
      },
      feats: [
        "Bottled Krypton's capital city of Kandor right before the planet exploded.",
        "Captured entire alternate universes inside his Convergence collection.",
        "Captured and nearly drained Superman and the entire Justice League multiple times."
      ]
    },
    {
      id: "sinestro",
      name: "Sinestro",
      alias: "Thaal Sinestro · Master of Fear",
      universe: "DC",
      alignment: "Villain",
      tier: "Cosmic",
      tagline: "Former Greatest Green Lantern & Founder of the Yellow Corps",
      imageUrl: "assets/characters/sinestro.svg",
      theme: { primary: "#eab308", secondary: "#dc2626", accent: "#fde047", bgDark: "#141004", emblem: "sinestro-ring", monogram: "SN" },
      origin: {
        sourceMedia: "Comics · Green Lantern #7 (1961) & Sinestro Corps War",
        era: "Silver Age → Dawn of DC",
        summary: "Once revered as the finest Green Lantern in history and Hal Jordan's mentor, Thaal Sinestro of Korugar grew obsessed with absolute order through fear. Exiled to Qward by the Guardians, he forged the first Yellow Power Ring—founding the terrifying Sinestro Corps."
      },
      stats: { strength: 84, speed: 90, durability: 88, intelligence: 94, energy: 97, combat: 88 },
      powers: [
        { name: "Yellow Ring of Fear Mastery", category: "Energy", description: "Generates surgical hard-light weapons fueled by terror—matching Hal Jordan blow for blow.", rating: 97 },
        { name: "Master Galactic Dictator", category: "Intellect", description: "Out-planned the Guardians of Oa and orchestrated the entire Sinestro Corps War.", rating: 94 },
        { name: "Precision Construct Combat", category: "Combat", description: "Zero wasted energy—every yellow spear, guillotine, and cage strikes with aristocratic poise.", rating: 90 },
        { name: "Cosmic Shields & Flight", category: "Defense", description: "Endures deep space vacuum, supernova bursts, and direct Green Lantern assaults.", rating: 88 },
        { name: "Fear Aura & Leadership", category: "Mental", description: "Commands thousands of the universe's deadliest monsters including Arkillo and Mongul.", rating: 95 }
      ],
      strongestForm: {
        name: "Parallax-Bonded Sinestro (God of Fear)",
        source: "Sinestro Vol. 1 #21–23 (2016)",
        powerScale: "Multiversal Emotional Entity Host",
        description: "Willingly bonding directly with the cosmic Fear entity Parallax—bending it to his own iron discipline rather than letting it possess him—Sinestro defeated the Pale Bishop's god-eating army and commanded fear strong enough to threaten Oa itself.",
        statsBoost: { strength: 95, speed: 96, durability: 96, intelligence: 96, energy: 100, combat: 94 }
      },
      feats: [
        "Waged the Sinestro Corps War, bringing the Guardians of Oa to their knees.",
        "Successfully enslaved the cosmic entity Parallax entirely through sheer ego and will.",
        "Beat Mongul cleanly to retake full command of his own Yellow Corps."
      ]
    },
    {
      id: "black-adam",
      name: "Black Adam",
      alias: "Teth-Adam · Protector of Kahndaq",
      universe: "DC",
      alignment: "Antihero / Ally",
      tier: "Cosmic",
      tagline: "Immortal Egyptian Champion Powered by Six Old Gods",
      imageUrl: "assets/characters/black-adam.svg",
      theme: { primary: "#eab308", secondary: "#0f172a", accent: "#fde047", bgDark: "#121006", emblem: "shazam-bolt", monogram: "BA" },
      origin: {
        sourceMedia: "Comics · The Marvel Family #1 (1945) & World War III / Black Adam",
        era: "Golden Age → Dawn of DC",
        summary: "Five thousand years ago in ancient Kahndaq, slave Teth-Adam received the original blessing of six Egyptian gods—Shu, Heru, Amon, Zehuti, Aton, and Mehen. Driven by fierce devotion to protect his homeland by any means necessary, he walks a razor line between ruthless tyrant and antihero."
      },
      stats: { strength: 98, speed: 96, durability: 97, intelligence: 84, energy: 94, combat: 90 },
      powers: [
        { name: "Strength of Amon & Stamina of Shu", category: "Physical", description: "Crushes Shazam, trades blows with Superman, and ripped apart Martian Manhunter's defenses.", rating: 98 },
        { name: "Speed of Heru", category: "Mobility", description: "Supersonic-to-FTL flight and blinding strikes catching speedsters off guard.", rating: 96 },
        { name: "Power of Aton (Magic Lightning)", category: "Energy", description: "Black-gold mystic lightning pierces Kryptonian invulnerability effortlessly.", rating: 94 },
        { name: "Courage of Mehen & Defense", category: "Defense", description: "Survived the combined assaults of Earth's heroes in World War III unflinchingly.", rating: 97 },
        { name: "5,000 Years of War Experience", category: "Combat", description: "Far more ruthless and experienced than young Billy Batson inside close combat.", rating: 90 }
      ],
      strongestForm: {
        name: "World War III Black Adam (Bloodlusted Champion)",
        source: "52: World War III (2007) & Dark Crisis",
        powerScale: "High Cosmic League-Buster",
        description: "Driven completely berserk by grief after losing his family in 52, Black Adam literally went on a global rampage tearing through the Teen Titans, Doom Patrol, JSA, Martian Manhunter, and Chinese Great Ten simultaneously—taking virtually every DC hero to stop him.",
        statsBoost: { strength: 100, speed: 98, durability: 99, intelligence: 88, energy: 98, combat: 95 }
      },
      feats: [
        "Battled the entire superhero community of Earth simultaneously in World War III.",
        "Killed Psycho-Pirate instantly by pushing his thumbs straight through his eyes.",
        "Served briefly alongside the Justice League during Dark Crisis."
      ]
    },
    {
      id: "deathstroke",
      name: "Deathstroke",
      alias: "Slade Wilson · The Terminator",
      universe: "DC",
      alignment: "Villain",
      tier: "Alpha",
      tagline: "Enhanced Super-Soldier Assassin Using 90% of His Brain",
      imageUrl: "assets/characters/deathstroke.svg",
      theme: { primary: "#f97316", secondary: "#0f172a", accent: "#fb923c", bgDark: "#140b06", emblem: "ds-mask", monogram: "DS" },
      origin: {
        sourceMedia: "Comics · New Teen Titans #2 (1980) & Identity Crisis / Arrow",
        era: "Bronze Age → Dawn of DC",
        summary: "Decorated soldier Slade Wilson volunteered for a secret military super-soldier serum that magnified his strength, healing, and brain function—unlocking lethal tactical reflexes nine times faster than normal humans. Becoming the DC Universe's highest-paid mercenary, Deathstroke hunts Titans and Justice Leaguers alike."
      },
      stats: { strength: 64, speed: 70, durability: 74, intelligence: 94, energy: 40, combat: 99 },
      powers: [
        { name: "Enhanced Brain-Processing Reflexes", category: "Intellect", description: "Computes enemy moves, angles, and traps 9x faster—once tagged Wally West cleanly.", rating: 95 },
        { name: "Promethium Sword & Energy Staff", category: "Artifact", description: "Volatile armor and razor blade slash through steel while shrugging off heavy gunfire.", rating: 88 },
        { name: "Master Mercenary & Assassin", category: "Combat", description: "Routinely stalemates Batman, beats Nightwing, and soloed classic Justice League teams.", rating: 99 },
        { name: "Super-Soldier Healing & Strength", category: "Physical", description: "Regenerates gunshots, shattered bones, and poisons rapidly while lifting tons.", rating: 74 },
        { name: "Prep & Trap Architect", category: "Mental", description: "Exploits every hero's psychological flaw through methodical ambush setups.", rating: 94 }
      ],
      strongestForm: {
        name: "Ikon Suit / God Killer Deathstroke",
        source: "Deathstroke Rebirth #1–20 (2016) & Dark Crisis",
        powerScale: "League-Level Kinetic Assassin",
        description: "Clad in the gravity-sheath Ikon Suit (which deflects direct punches from Superman himself!) and wielding the cosmic God Killer sword forged by Hephaestus, Deathstroke went toe-to-toe with Kryptonians, Wonder Woman, and led the Dark Army during Dark Crisis.",
        statsBoost: { strength: 88, speed: 88, durability: 94, intelligence: 96, energy: 86, combat: 100 }
      },
      feats: [
        "Beat Flash, Green Lantern, Hawkman, Zatanna, and Green Arrow together in Identity Crisis.",
        "Tanked direct punches from Superman wearing the gravity-shielded Ikon Suit.",
        "Fought Batman to several brutal standstills over decades of rivalry."
      ]
    },
    {
      id: "bane",
      name: "Bane",
      alias: "The Man Who Broke the Bat",
      universe: "DC",
      alignment: "Villain",
      tier: "Alpha",
      tagline: "Genius Tactician Fueled by Venom & Prison Survival",
      imageUrl: "assets/characters/bane.svg",
      theme: { primary: "#10b981", secondary: "#334155", accent: "#4ade80", bgDark: "#06140c", emblem: "venom-mask", monogram: "BN" },
      origin: {
        sourceMedia: "Comics · Vengeance of Bane #1 (1993) & Knightfall / Dark Knight Rises",
        era: "Modern Age",
        summary: "Born inside the brutal Santa Prisca prison Peña Duro to serve his fugitive father's life sentence, young Bane sharpened both body and genius intellect by devouring smuggled books and fighting inmates. Tested on the experimental steroid Venom, he marched on Gotham to break Batman's back."
      },
      stats: { strength: 82, speed: 54, durability: 78, intelligence: 93, energy: 22, combat: 94 },
      powers: [
        { name: "Venom Super-Steroid Strength", category: "Physical", description: "Hurls multi-ton trucks, snaps reinforced steel shackles, and crushes concrete pillars barehanded.", rating: 84 },
        { name: "Genius Strategic Mind", category: "Intellect", description: "Deduced Batman's identity on sight and exhausted Bruce cleanly via an Arkham breakout gauntlet.", rating: 93 },
        { name: "Brutal Wrestling & Martial Skill", category: "Combat", description: "Outfought Killer Croc, Batman (repeatedly), and Ra's al Ghul's elite assassins.", rating: 94 },
        { name: "High Pain & Trauma Tolerance", category: "Defense", description: "Endures explosive shockwaves, beatings, and broken ribs driven by relentless discipline.", rating: 78 },
        { name: "Military & Underworld Leader", category: "Social", description: "Seized total control of Gotham during City of Bane backed by Flashpoint Batman.", rating: 88 }
      ],
      strongestForm: {
        name: "City of Bane / Max-Venom Titan",
        source: "Batman: Knightfall (1993) & City of Bane (2019)",
        powerScale: "Peak Venom Tactical Warlord",
        description: "Abandoning Venom dependency mentally while harnessing peak tactical command over Gotham's villains—and briefly dosing on lethal Max-Venom surges—Bane drove Batman completely out of Gotham City and ruled the entire metropolis unopposed.",
        statsBoost: { strength: 90, speed: 62, durability: 88, intelligence: 95, energy: 28, combat: 96 }
      },
      feats: [
        "Iconically snapped Batman's spine over his knee during Knightfall.",
        "Deduced Bruce Wayne was Batman strictly by observing his posture and speech.",
        "Conquered Gotham outright for months during Tom King's City of Bane."
      ]
    },
    {
      id: "two-face",
      name: "Two-Face",
      alias: "Harvey Dent · Gotham's Fractured D.A.",
      universe: "DC",
      alignment: "Villain",
      tier: "Street",
      tagline: "Tragic Former Ally Driven by a Scarred Silver Dollar",
      imageUrl: "assets/characters/two-face.svg",
      theme: { primary: "#64748b", secondary: "#dc2626", accent: "#f8fafc", bgDark: "#0c0a0e", emblem: "split-coin", monogram: "TF" },
      origin: {
        sourceMedia: "Comics · Detective Comics #66 (1942) & The Dark Knight (2008)",
        era: "Golden Age → Dawn of DC",
        summary: "Gotham's handsome 'White Knight' District Attorney Harvey Dent fought bravely beside Jim Gordon and Batman until mob boss Sal Maroni splashed acid across half his face in court. Shattering his suppressed dual psyche, he now leaves every mercy or murder to the flip of his scarred coin."
      },
      stats: { strength: 36, speed: 38, durability: 42, intelligence: 84, energy: 18, combat: 76 },
      powers: [
        { name: "Legal & Criminal Mastermind", category: "Intellect", description: "Knows every Gotham police tactic, prosecutor loophole, and underground syndicate cleanly.", rating: 86 },
        { name: "Twin-Gun Marksmanship", category: "Offense", description: "Trained directly by Batman and Deathstroke into a lethal ambidextrous gunman.", rating: 84 },
        { name: "Unpredictable Duality", category: "Mental", description: "Coin flips turn him instantaneously from ally to merciless executioner.", rating: 88 },
        { name: "Syndicate Mob Resources", category: "Tech", description: "Commands heavily armed henchmen, twin-themed armor traps, and citywide blackouts.", rating: 76 },
        { name: "Street Brawling Resilience", category: "Combat", description: "Hardened tough guy able to trade hits with Nightwing and armed riot guards.", rating: 76 }
      ],
      strongestForm: {
        name: "All-Star / One Bad Day Gotham Kingpin",
        source: "Batman: The Long Halloween & All-Star Batman",
        powerScale: "Citywide Tactical Crime Lord",
        description: "In Scott Snyder's All-Star Batman, Harvey unleashed blackmail files revealing every single secret across Gotham's citizens and villains—triggering riots, buying out assassins globally, and forcing Batman into a desperate state-wide road war.",
        statsBoost: { strength: 44, speed: 46, durability: 54, intelligence: 90, energy: 26, combat: 82 }
      },
      feats: [
        "Played a pivotal role uniting Gotham's freaks during The Long Halloween.",
        "Held Gotham's entire population hostage with encrypted blackmail files.",
        "Outwitted both police and Batman by exploiting deep personal trust."
      ]
    },
    {
      id: "scarecrow",
      name: "Scarecrow",
      alias: "Dr. Jonathan Crane · Master of Fear",
      universe: "DC",
      alignment: "Villain",
      tier: "Street",
      tagline: "Deranged Psychologist Weaponizing Pure Terror",
      imageUrl: "assets/characters/scarecrow.svg",
      theme: { primary: "#d97706", secondary: "#78350f", accent: "#fbbf24", bgDark: "#140d04", emblem: "fear-mask", monogram: "SC" },
      origin: {
        sourceMedia: "Comics · World's Finest #3 (1941) & Arkham Knight / Batman Begins",
        era: "Golden Age → Dawn of DC",
        summary: "Relentlessly bullied and experimented upon as a frightened boy, brilliant psychology professor Dr. Jonathan Crane became obsessed with mastering the chemistry of human terror. Armed with his terrifying burlap mask and weaponized Fear Toxin, he makes even fearless heroes relive their worst nightmares."
      },
      stats: { strength: 28, speed: 38, durability: 36, intelligence: 92, energy: 58, combat: 68 },
      powers: [
        { name: "Weaponized Fear Toxin", category: "Offense", description: "Hallucinogenic gas forces victims—even Superman or Joker—into paralyzing nightmares.", rating: 92 },
        { name: "Master Psychologist & Chemist", category: "Intellect", description: "Deconstructs trauma, phobias, and moral breaking points with surgical precision.", rating: 92 },
        { name: "Violent Dancing Combat Style", category: "Combat", description: "Deceptively gangly, unpredictable spinning scythe and kick attacks surprise foes.", rating: 68 },
        { name: "Fear-Gas Sprayers & Scythe", category: "Tech", description: "Hidden wrist nozzles, hallucinogenic darts, and city-wide aerosol dispersal clouds.", rating: 76 },
        { name: "Immunity to Fear", category: "Mental", description: "So addicted to terror himself that standard toxins and intimidation barely register.", rating: 82 }
      ],
      strongestForm: {
        name: "Yellow Lantern Scarecrow (Sinestro Corps)",
        source: "Blackest Night #6 (2010)",
        powerScale: "Cosmic Fear-Construct Titan",
        description: "Deputized during Blackest Night by a duplicate Sinestro Corps ring drawn to his unmatched ability to inspire terror, Jonathan Crane soared into battle projecting massive hard-light nightmare constructs fueled by Fear Gas across the entire city.",
        statsBoost: { strength: 82, speed: 88, durability: 86, intelligence: 94, energy: 96, combat: 78 }
      },
      feats: [
        "Wielded a Yellow Power Ring of Fear during the Blackest Night war.",
        "Blanketed all of Gotham City in Fear Toxin during Batman: Arkham Knight.",
        "Repeatedly poisoned Batman and forced Superman into terrifying nightmare lapses."
      ]
    },
    {
      id: "ras-al-ghul",
      name: "Ra's al Ghul",
      alias: "The Demon's Head",
      universe: "DC",
      alignment: "Villain",
      tier: "Alpha",
      tagline: "600-Year-Old Immortal Leader of the League of Assassins",
      imageUrl: "assets/characters/ras-al-ghul.svg",
      theme: { primary: "#10b981", secondary: "#0f172a", accent: "#34d399", bgDark: "#05140d", emblem: "demon-blade", monogram: "RG" },
      origin: {
        sourceMedia: "Comics · Batman #232 (1971) & Batman Begins / Arrow",
        era: "Bronze Age → Dawn of DC",
        summary: "Born centuries ago among Arabian desert nomads, brilliant physician Ra's discovered the miraculous Lazarus Pits—pools capable of restoring youth and cheating death. Leading the shadowy League of Assassins, he wages millennia-long crusades to purge human corruption and constantly courts Bruce Wayne as his heir."
      },
      stats: { strength: 52, speed: 56, durability: 68, intelligence: 96, energy: 30, combat: 96 },
      powers: [
        { name: "Lazarus Pit Immortality", category: "Defense", description: "Has lived over 600 years; regenerates mortal wounds, aging, and poison repeatedly.", rating: 88 },
        { name: "Grandmaster Swordsman & Fighter", category: "Combat", description: "Centuries of swordsmanship allow fierce shirtless duels directly against Batman.", rating: 96 },
        { name: "Global Master Strategist", category: "Intellect", description: "Orchestrated Tower of Babel stealing Bruce's Justice League contingencies cleanly.", rating: 96 },
        { name: "League of Assassins Empire", category: "Social", description: "Commands thousands of elite hidden ninjas, sleeper politicians, and ancient vaults.", rating: 94 },
        { name: "Occult & Scientific Wisdom", category: "Intellect", description: "Mastered medieval alchemy, modern virology, and ancient mystic artifacts.", rating: 92 }
      ],
      strongestForm: {
        name: "Tower of Babel / Lazarus-Primed Demon's Head",
        source: "JLA: Tower of Babel (2000) & Robin (2021)",
        powerScale: "Justice-League-Defeating Mastermind",
        description: "Armed with stolen Batman files, advanced biological weaponry, and freshly resurrected prime vitality from pure Lazarus Pools, Ra's single-handedly incapacitated Superman, Flash, Green Lantern, Aquaman, Martian Manhunter, and Wonder Woman simultaneously!",
        statsBoost: { strength: 64, speed: 66, durability: 82, intelligence: 98, energy: 48, combat: 97 }
      },
      feats: [
        "Nearly eliminated the entire Justice League simultaneously in Tower of Babel.",
        "Deduced Bruce Wayne's secret identity effortlessly within minutes.",
        "Survived over six centuries dueling Batman, Deathstroke, and Nightwing."
      ]
    },
    {
      id: "cheetah",
      name: "Cheetah",
      alias: "Barbara Ann Minerva",
      universe: "DC",
      alignment: "Villain",
      tier: "Cosmic",
      tagline: "Cursed God-Killer Apex Predator Rivaling Wonder Woman",
      imageUrl: "assets/characters/cheetah.svg",
      theme: { primary: "#eab308", secondary: "#78350f", accent: "#facc15", bgDark: "#140e04", emblem: "cat-claw", monogram: "CH" },
      origin: {
        sourceMedia: "Comics · Wonder Woman #7 (1987) & Rebirth / WW84",
        era: "Modern Age → Dawn of DC",
        summary: "Brilliant archaeologist Barbara Ann Minerva sought ultimate divine knowledge inside the African jungle, performing a bloody ritual for the plant god Urzkartaga. Cursed into a bloodthirsty divine apex predator—yet granted speed matching the Flash and claws that pierce Superman—she became Wonder Woman's fiercest rival."
      },
      stats: { strength: 88, speed: 97, durability: 84, intelligence: 84, energy: 48, combat: 94 },
      powers: [
        { name: "Speed Force-Rival Velocity", category: "Mobility", description: "Fast enough to ambush Wally West, Barry Allen, and match Wonder Woman blow for blow.", rating: 97 },
        { name: "Divine God-Slaying Claws", category: "Offense", description: "Enchanted Urzkartaga talons tore straight through Superman's impenetrable Kryptonian skin.", rating: 94 },
        { name: "Apex Feline Strength", category: "Physical", description: "Matches demigod powerhouses like Diana in ferocious close-quarters grappling.", rating: 88 },
        { name: "Predator Hyper-Senses", category: "Sensory", description: "Tracks scents, heartbeats, and divine auras effortlessly through pitch darkness.", rating: 90 },
        { name: "Ferocious Savagery & Skill", category: "Combat", description: "Relentless slashing blitz leaves armored warriors bleeding in seconds.", rating: 94 }
      ],
      strongestForm: {
        name: "God Killer Cheetah (Lex Luthor's Doom Upgrade)",
        source: "Justice League Vol. 4 #30–32 (2019)",
        powerScale: "God-Slaying Mythic Monster",
        description: "Armed with the divine Godkiller sword stolen from Deathstroke and upgraded with Perpetua's cosmic Doom blessing, Barbara literally slaughtered ancient deities—including Poseidon and Aphrodite's guardians—overwhelming Wonder Woman with furious divine speed.",
        statsBoost: { strength: 95, speed: 99, durability: 92, intelligence: 88, energy: 76, combat: 97 }
      },
      feats: [
        "Literally drew blood straight from Superman and infected him with Urzkartaga venom.",
        "Tagged The Flash cleanly at blazing sprint speed in Justice League.",
        "Killed ancient mythological gods while wielding the Godkiller blade."
      ]
    },
    {
      id: "black-manta",
      name: "Black Manta",
      alias: "David Hyde / David Kane",
      universe: "DC",
      alignment: "Villain",
      tier: "Alpha",
      tagline: "Merciless Deep-Sea Assassin Hunting Aquaman Forever",
      imageUrl: "assets/characters/black-manta.svg",
      theme: { primary: "#dc2626", secondary: "#334155", accent: "#ef4444", bgDark: "#140606", emblem: "manta-helm", monogram: "BM" },
      origin: {
        sourceMedia: "Comics · Aquaman #35 (1967) & DCEU Aquaman Films",
        era: "Silver Age → Dawn of DC",
        summary: "Driven by relentless, icy hatred after a tragic blood feud with Aquaman left his father dead, deep-sea mercenary David Kane engineered a sleek Atlantean-killing armored dive suit. Equipped with piercing optic plasma beams and lethal blades, he remains Atlantis' deadliest surface nightmare."
      },
      stats: { strength: 76, speed: 64, durability: 82, intelligence: 86, energy: 84, combat: 90 },
      powers: [
        { name: "Manta Helmet Optic Beams", category: "Energy", description: "High-temperature twin laser beams slice cleanly through warships, rock, and Atlantean armor.", rating: 86 },
        { name: "Deep-Sea Armored Battlesuit", category: "Defense", description: "Survives Mariana Trench pressure and direct trident blows from enraged Aquaman.", rating: 82 },
        { name: "Cold-Blooded Blade Specialist", category: "Combat", description: "Matches Aquaman's royal training using dual Atlantean blades, harpoons, and torpedoes.", rating: 90 },
        { name: "Mercenary & Submariner Genius", category: "Intellect", description: "Designs custom Manta-subs, stealth torpedoes, and psychological ruin for Arthur Curry.", rating: 86 },
        { name: "Hydro-Jet Mobility", category: "Mobility", description: "Darts smoothly across oceans at blistering underwater speeds matching Atlanteans.", rating: 78 }
      ],
      strongestForm: {
        name: "Black Manta (Black Pearl / Mech-Manta Legion)",
        source: "Aquaman Vol. 8 & Forever Evil / Legion of Doom",
        powerScale: "High Alpha Anti-Atlantean Threat",
        description: "Armed with ancient Atlantean relics like the Black Pearl—capable of raising ancient dark powers—and piloting colossal Manta warships for the Legion of Doom, David constantly pushes Arthur Curry past physical and emotional breaking points.",
        statsBoost: { strength: 88, speed: 78, durability: 90, intelligence: 90, energy: 92, combat: 94 }
      },
      feats: [
        "Infamously murdered Aquaman's infant son, cementing one of comics' bitterest rivalries.",
        "Outfought Aquaman, Mera, and Ocean Master repeatedly with sheer precision.",
        "Refused Yellow Ring redemption purely because his hatred belonged to himself."
      ]
    },
    {
      id: "captain-cold",
      name: "Captain Cold",
      alias: "Leonard Snart · Leader of the Rogues",
      universe: "DC",
      alignment: "Villain",
      tier: "Street",
      tagline: "Absolute-Zero Thief Who Halts the Flash in His Tracks",
      imageUrl: "assets/characters/captain-cold.svg",
      theme: { primary: "#38bdf8", secondary: "#0476f2", accent: "#e0f2fe", bgDark: "#061420", emblem: "frost-shard", monogram: "CC" },
      origin: {
        sourceMedia: "Comics · Showcase #8 (1957) & CW The Flash / Legends",
        era: "Silver Age → Dawn of DC",
        summary: "Tired of losing scores to Central City's scarlet speedster, shrewd career criminal Leonard Snart stole a cyclotron blueprint and engineered the ultimate Cold Gun—capable of stopping molecular motion completely at Absolute Zero. Leading the honorable Rogues, he fights by strict codes."
      },
      stats: { strength: 34, speed: 44, durability: 42, intelligence: 88, energy: 90, combat: 76 },
      powers: [
        { name: "Absolute Zero Cold Gun", category: "Energy", description: "Stops atomic motion dead instantly—slows even the Flash via invisible 'Cold Field' barriers.", rating: 92 },
        { name: "Anti-Speedster Cold Field", category: "Defense", description: "Freezes atmospheric friction surrounding him so incoming speedsters slide to a dead halt.", rating: 88 },
        { name: "Master Heist Tactician", category: "Intellect", description: "Brilliant self-taught planner who outsmarts heroes and maintains strict Rogues honor.", rating: 88 },
        { name: "Thermal Suit Protection", category: "Tech", description: "Signature blue parka insulates him against cryogenic blasts and flash-freezes.", rating: 66 },
        { name: "Street Grit & Cool Nerve", category: "Combat", description: "Never panics facing gods—even calmly shattered Johnny Quick's leg in Forever Evil.", rating: 76 }
      ],
      strongestForm: {
        name: "Ice-Powered New 52 / Forever Evil Absolute Zero",
        source: "Forever Evil #6 (2014) & Flash: Rogue War",
        powerScale: "Speedster-Killer Cryo Master",
        description: "After briefly fusing his gun's cryokinesis into his own DNA—and famously shattering the evil Flash variant Johnny Quick's leg cleanly in Forever Evil—Snart proves you don't need godhood to stop faster-than-light titans dead.",
        statsBoost: { strength: 52, speed: 60, durability: 70, intelligence: 90, energy: 96, combat: 82 }
      },
      feats: [
        "Literally froze and shattered Johnny Quick's leg off in Forever Evil.",
        "Regularly stalls Barry Allen and Wally West using invisible Absolute Zero fields.",
        "Led Central City's Rogues with honor against Crime Syndicate tyrants."
      ]
    },
    {
      id: "peacemaker",
      name: "Peacemaker",
      alias: "Christopher Smith",
      universe: "DC",
      alignment: "Antihero / Ally",
      tier: "Street",
      tagline: "Loves Peace So Much He'll Fight Anyone to Keep It",
      imageUrl: "assets/characters/peacemaker.svg",
      theme: { primary: "#dc2626", secondary: "#0476f2", accent: "#cbd5e1", bgDark: "#12090c", emblem: "dove-helm", monogram: "PM" },
      origin: {
        sourceMedia: "Comics · Fightin' 5 #40 (1966) & The Suicide Squad / Peacemaker Series",
        era: "Silver Age → Dawn of DC",
        summary: "Traumatized son of a cruel extremist father, diplomat-turned-soldier Christopher Smith dedicated his entire life to enforcing peace through extreme tactical violence. Sporting gleaming chrome helmets loaded with absurd gadgets, Peacemaker fights beside Vigilante and Task Force X."
      },
      stats: { strength: 44, speed: 44, durability: 52, intelligence: 68, energy: 36, combat: 88 },
      powers: [
        { name: "Multi-Function Chrome Helmets", category: "Tech", description: "Sonic Boom wave, X-ray sight, anti-gravity flight, and human torpedo charge modes.", rating: 78 },
        { name: "Expert Marksman & Gunslinger", category: "Offense", description: "Uncanny shot accuracy matching Bloodsport in absurd target-splitting duels.", rating: 90 },
        { name: "Brutal Spec-Ops Brawling", category: "Combat", description: "Heavy, unyielding fighter armed with shields, axes, desert eagles, and blowdarts.", rating: 88 },
        { name: "Peak Soldier Conditioning", category: "Physical", description: "Survived building collapses, gunshots, and brutal hand-to-hand alien battles.", rating: 64 },
        { name: "Misguided Fanatic Resolve", category: "Mental", description: "Refuses to flee even against alien Butterflies and Amanda Waller's black-ops squads.", rating: 76 }
      ],
      strongestForm: {
        name: "Full Helmet Arsenal Peacemaker (Sonic Boom Peak)",
        source: "Peacemaker HBO Series (2022) & DC Comics",
        powerScale: "Peak Tactical Antihero",
        description: "Packing his full arsenal of sonic-wave, X-ray, and forcefield helmets alongside Vigilante and Eagly, Christopher obliterates entire alien Butterfly nests and holds his own against armored metahuman threats.",
        statsBoost: { strength: 54, speed: 54, durability: 68, intelligence: 72, energy: 74, combat: 91 }
      },
      feats: [
        "Wiped out the alien Butterfly hive invasion using the Sonic Boom helmet.",
        "Beat Rick Flag cleanly in brutal hand-to-hand combat in Corto Maltese.",
        "Matched Bloodsport shot-for-shot until a smaller bullet pierced right through his own."
      ]
    },
    {
      id: "bloodsport",
      name: "Bloodsport",
      alias: "Robert DuBois",
      universe: "DC",
      alignment: "Antihero / Ally",
      tier: "Street",
      tagline: "Precision Assassin Who Put Superman in the ICU",
      imageUrl: "assets/characters/bloodsport.svg",
      theme: { primary: "#64748b", secondary: "#10b981", accent: "#4ade80", bgDark: "#090d10", emblem: "crosshair", monogram: "BS" },
      origin: {
        sourceMedia: "Comics · Superman Vol. 2 #4 (1987) & The Suicide Squad (2021)",
        era: "Modern Age",
        summary: "Grief-stricken Vietnam veteran Robert DuBois—or master mercenary leader in film canon—received a teleporting weapons cache engineered by Lex Luthor to assassinate Superman himself. Equipped with modular snap-together rifles and ice-cold precision, Bloodsport famously shot the Man of Steel."
      },
      stats: { strength: 42, speed: 46, durability: 50, intelligence: 84, energy: 46, combat: 92 },
      powers: [
        { name: "Modular / Teleporting Arsenal", category: "Tech", description: "Instantly materializes plasma rifles, swords, Kryptonite bullets, and nano-armor attachments.", rating: 88 },
        { name: "Lethal Sniper Marksmanship", category: "Offense", description: "Shot Superman directly with a Kryptonite needle and pierced Peacemaker's bullet mid-flight.", rating: 96 },
        { name: "Master Tactical Commander", category: "Intellect", description: "Reluctantly led Task Force X straight through Corto Maltese into battle against Starro.", rating: 86 },
        { name: "Spec-Ops Close Combat", category: "Combat", description: "Deadly with pistols, knives, folding shields, and grappling throws.", rating: 92 },
        { name: "Zero-Panic Composure", category: "Mental", description: "Remains razor focused even facing giant cosmic starfish kaiju.", rating: 86 }
      ],
      strongestForm: {
        name: "LexCorp Kryptonite-Armed Bloodsport",
        source: "Superman Vol. 2 #4 (1987) & The Suicide Squad (2021)",
        powerScale: "Kryptonian-Hunting Apex Mercenary",
        description: "Armed with Lex Luthor's unlimited teleporter guns loaded specifically with Kryptonite shards, armor-piercing micro-grenades, and laser blades, Bloodsport poses a deadly shock threat even to god-tier heroes caught off guard.",
        statsBoost: { strength: 54, speed: 58, durability: 64, intelligence: 88, energy: 78, combat: 95 }
      },
      feats: [
        "Successfully put Superman in the ICU with a Kryptonite bullet in both comics and film lore.",
        "Led Suicide Squad straight through Starro's mind-controlled army to victory.",
        "Literally shot straight through Peacemaker's incoming bullet in mid-air."
      ]
    },
    {
      id: "lobo",
      name: "Lobo",
      alias: "The Main Man · Last Czarnian",
      universe: "DC",
      alignment: "Antihero / Ally",
      tier: "Cosmic",
      tagline: "Immortal Cosmic Bounty Hunter Who Killed His Own Planet",
      imageUrl: "assets/characters/lobo.svg",
      theme: { primary: "#f8fafc", secondary: "#dc2626", accent: "#ef4444", bgDark: "#0b0b0e", emblem: "hook-chain", monogram: "LB" },
      origin: {
        sourceMedia: "Comics · Omega Men #3 (1983) & Lobo / Superman: TAS",
        era: "Bronze Age → Dawn of DC",
        summary: "Last surviving citizen of the utopian planet Czarnia—because he brewed a biological plague to murder the entire population himself for a high-school science project—Lobo cruises galaxies on his Space Hog hunting bounties for pure sport. Banned from both Heaven and Hell, he literally cannot die."
      },
      stats: { strength: 98, speed: 92, durability: 100, intelligence: 82, energy: 74, combat: 92 },
      powers: [
        { name: "Absolute Immortality & Regen", category: "Defense", description: "Banned from Heaven and Hell; regenerates completely from a single spilled drop of blood.", rating: 100 },
        { name: "Superman-Class Czarnian Strength", category: "Physical", description: "Regularly brawls Superman, Green Lanterns, Shazam, and Etrigan cleanly with bare fists.", rating: 98 },
        { name: "Hook, Chain & Heavy Arsenal", category: "Offense", description: "Swings an enchanted titanium hook on endless chain capable of tearing starships apart.", rating: 90 },
        { name: "Space Hog Interstellar Bike", category: "Mobility", description: "Rides faster than light through deep space vacuums completely unprotected.", rating: 92 },
        { name: "Genius Tracking & Chemistry", category: "Intellect", description: "Tracks scents across solar systems and casually invented a planet-killing plague as a teen.", rating: 82 }
      ],
      strongestForm: {
        name: "Red Lantern / Clone-Swarm Lobo (Unkillable Main Man)",
        source: "Lobo: Unbound & Sinestro Corps / Red Lanterns",
        powerScale: "High Cosmic Immortal Wildcard",
        description: "In classic Lobo lore, every single drop of blood he spilled could instantly grow into a complete second Lobo—creating an unstoppable immortal biker army. Briefly rocking both a Red Lantern ring and total banishment from the afterlife, he casually brawls New Gods and steals entire galaxies.",
        statsBoost: { strength: 100, speed: 96, durability: 100, intelligence: 88, energy: 92, combat: 95 }
      },
      feats: [
        "Literally conquered Heaven and Hell to force cosmic bureaucrats to ban him from dying.",
        "Fought Superman cleanly across entire cities and knocked Green Lanterns out cold.",
        "Tracked targets across light-years and pulled massive spaceships straight with his chain."
      ]
    }
  ];

  if (window.BATTLE_HUB_DATA && Array.isArray(window.BATTLE_HUB_DATA.characters)) {
    window.BATTLE_HUB_DATA.characters.push(...extraDC);
  }
})();
