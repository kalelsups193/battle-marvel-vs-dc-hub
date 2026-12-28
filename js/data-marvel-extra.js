/* ==========================================================================
   MARVEL vs DC BATTLE HUB — EXPANDED MARVEL ROSTER (+61 UNIQUE CHARACTERS)
   --------------------------------------------------------------------------
   Magneto (Erik Lehnsherr) is intentionally excluded because he already
   exists in js/data.js (id: "magneto"). Total Marvel fighters: 10 + 61 = 71.
   ========================================================================== */

(function () {
  "use strict";

  const extraMarvel = [
    /* ================= MARVEL CORE HEROES & AVENGERS (18) ================= */
    {
      id: "captain-america",
      name: "Captain America",
      alias: "Steve Rogers",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Street",
      tagline: "The First Avenger & Sentinel of Liberty",
      imageUrl: "assets/characters/captain-america.svg",
      theme: { primary: "#1d4ed8", secondary: "#e62429", accent: "#f8fafc", bgDark: "#061024", emblem: "shield-star", monogram: "CA" },
      origin: {
        sourceMedia: "Comics · Captain America Comics #1 (1941) & MCU First Avenger",
        era: "Golden Age → Modern",
        summary: "Frail Brooklyn artist Steve Rogers volunteered for Project Rebirth during World War II and received the Super-Soldier Serum, transforming him into the pinnacle of human perfection. Frozen in Arctic ice for decades, he awakened to lead the Avengers with his unbreakable Vibranium shield."
      },
      stats: { strength: 58, speed: 62, durability: 64, intelligence: 84, energy: 30, combat: 98 },
      powers: [
        { name: "Super-Soldier Physiology", category: "Physical", description: "Peak strength, stamina, reflexes, and fatigue-resistant metabolism beyond normal human athletes.", rating: 64 },
        { name: "Vibranium Shield Mastery", category: "Artifact", description: "Throws his circular Vibranium-alloy shield with impossible ricochet geometry to disarm cosmic threats.", rating: 96 },
        { name: "Master Tactician & Leader", category: "Intellect", description: "Instantly reads battlefields and coordinates Avengers, X-Men, and Cosmic teams under fire.", rating: 95 },
        { name: "Martial Arts Perfection", category: "Combat", description: "Blends boxing, judo, krav maga, and acrobatic grappling into one of Earth's deadliest styles.", rating: 98 },
        { name: "Indomitable Willpower", category: "Mental", description: "Resists psychic domination and refuses to yield even while facing Thanos or gods.", rating: 97 }
      ],
      strongestForm: {
        name: "Worthy Captain America (Mjolnir / Secret Empire)",
        source: "Avengers: Endgame (2019) & Fear Itself #7 (2011)",
        powerScale: "Skyfather-Tier Combatant",
        description: "Deemed worthy by Odin's enchantment, Steve Rogers lifted Mjolnir to command Thor's lightning, godlike durability, and storm-forged strength—standing toe-to-toe against Thanos and the Serpent's dark armies. In alternate Secret Empire canon, he also briefly wielded the reality-warping Cosmic Cube.",
        statsBoost: { strength: 96, speed: 90, durability: 95, intelligence: 88, energy: 92, combat: 99 }
      },
      feats: [
        "Wielded Mjolnir to stun Thanos and summon lightning against the Serpent.",
        "Routinely outfights superhuman enemies including Taskmaster, Gambit, and Crossbones.",
        "Led the combined forces of Earth against the Builders in Infinity."
      ]
    },
    {
      id: "doctor-strange",
      name: "Doctor Strange",
      alias: "Stephen Vincent Strange · Sorcerer Supreme",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Multiversal",
      tagline: "Master of the Mystic Arts & Guardian of Reality",
      imageUrl: "assets/characters/doctor-strange.svg",
      theme: { primary: "#dc2626", secondary: "#f5b841", accent: "#fbbf24", bgDark: "#140908", emblem: "mystic-eye", monogram: "DS" },
      origin: {
        sourceMedia: "Comics · Strange Tales #110 (1963) & MCU Doctor Strange Saga",
        era: "Silver Age → Modern",
        summary: "After a tragic car crash shattered the hands of arrogant neurosurgeon Stephen Strange, he traveled to Kamar-Taj seeking healing and discovered the hidden mystic multiverse. Studying under the Ancient One, he rose to become Earth's Sorcerer Supreme against demons, Elder Gods, and cosmic incursions."
      },
      stats: { strength: 36, speed: 68, durability: 66, intelligence: 95, energy: 98, combat: 76 },
      powers: [
        { name: "Eldritch Sorcery & Vishanti", category: "Magic", description: "Invokes Crimson Bands of Cyttorak, Flames of the Faltine, Winds of Watoomb, and dimensional seals.", rating: 98 },
        { name: "Eye of Agamotto", category: "Artifact", description: "Reveals absolute truth, pierces illusions, reverses curses, and manipulates localized time streams.", rating: 96 },
        { name: "Astral Projection & Telepathy", category: "Mental", description: "Separates spirit from body to fight on ethereal planes and shield minds across dimensions.", rating: 93 },
        { name: "Cloak of Levitation", category: "Artifact", description: "Sentient mystical mantle grants rapid flight, reflexive defense, and grappling assistance.", rating: 82 },
        { name: "Occult & Surgical Genius", category: "Intellect", description: "Photographic memory spanning thousands of forbidden grimoires plus world-class medical brilliance.", rating: 95 }
      ],
      strongestForm: {
        name: "Classic / Black Priest Strange (Shuma-Gorath Merged)",
        source: "Doctor Strange Vol. 2 & New Avengers (2015)",
        powerScale: "High Multiversal / Cosmic Arbiter",
        description: "In his classic Silver Age peak—before the Empirikul weakened magic—Strange routinely stalemated the Living Tribunal, banished Galactus, and absorbed the power of Shuma-Gorath and Zom. As leader of the Black Priests during Secret Wars, he spoke Words of Creation that wiped entire universes out of existence.",
        statsBoost: { strength: 76, speed: 94, durability: 96, intelligence: 99, energy: 100, combat: 88 }
      },
      feats: [
        "Stalemated the Living Tribunal to save Earth from complete erasure.",
        "Trapped Dormammu in dimensional standoffs and held back the Chaos King briefly.",
        "Restored reality's magic ecosystem and saved the Multiverse from incursions."
      ]
    },
    {
      id: "black-panther",
      name: "Black Panther",
      alias: "T'Challa · King of Wakanda",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "Warrior Monarch of the World's Most Advanced Nation",
      imageUrl: "assets/characters/black-panther.svg",
      theme: { primary: "#6366f1", secondary: "#f5b841", accent: "#a5b4fc", bgDark: "#0b0b18", emblem: "panther", monogram: "BP" },
      origin: {
        sourceMedia: "Comics · Fantastic Four #52 (1966) & MCU Black Panther (2018)",
        era: "Silver Age → Modern",
        summary: "Inheriting the throne of hidden Wakanda after his father T'Chaka's assassination, genius prince T'Challa consumed the mystical Heart-Shaped Herb to become the Black Panther. Blending ancestral spirit blessings with unrivaled Vibranium technology, he protects Wakanda and Earth alongside the Avengers and Illuminati."
      },
      stats: { strength: 60, speed: 66, durability: 72, intelligence: 96, energy: 48, combat: 97 },
      powers: [
        { name: "Heart-Shaped Herb Enhancement", category: "Physical", description: "Superhuman strength, night vision, razor senses, healing, and speed above Olympic ceilings.", rating: 68 },
        { name: "Vibranium Panther Habit", category: "Tech", description: "Kinetic-absorbing nanoweave suit with anti-metal claws capable of slicing adamantium.", rating: 88 },
        { name: "Polymath Super-Genius", category: "Intellect", description: "Top-eight Marvel mind specializing in physics, Vibranium engineering, and shadow physics.", rating: 96 },
        { name: "King of the Dead Wisdom", category: "Magic", description: "Commands the combined martial knowledge and spirits of every past Black Panther.", rating: 92 },
        { name: "Grandmaster Duelist", category: "Combat", description: "Trained from childhood across Wakandan and global combat styles; rivals Captain America.", rating: 97 }
      ],
      strongestForm: {
        name: "Infinity Gauntlet / King of the Dead Black Panther",
        source: "Secret Wars #9 (2015) & Ultimates²",
        powerScale: "Multiversal Sovereign",
        description: "During the climactic Battleworld siege of Secret Wars, T'Challa wielded a completed Infinity Gauntlet and commanded an army of undead Wakandan warriors to directly clash with God Emperor Doom himself—and later merged briefly with the Tiger God to strike down primordial Chaos entities.",
        statsBoost: { strength: 98, speed: 97, durability: 98, intelligence: 99, energy: 100, combat: 99 }
      },
      feats: [
        "Outsmarted Mephisto and defeated the Fantastic Four single-handedly on his debut.",
        "Wielded the Infinity Gauntlet against God Emperor Doom in Secret Wars.",
        "Created shadow physics, uniting quantum science with mystic energy."
      ]
    },
    {
      id: "captain-marvel",
      name: "Captain Marvel",
      alias: "Carol Danvers",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "Earth's Mightiest Cosmic Defender & Binary Powerhouse",
      imageUrl: "assets/characters/captain-marvel.svg",
      theme: { primary: "#dc2626", secondary: "#0476f2", accent: "#f5b841", bgDark: "#0b1024", emblem: "star-eight", monogram: "CM" },
      origin: {
        sourceMedia: "Comics · Marvel Super-Heroes #13 (1968) & MCU Captain Marvel",
        era: "Silver Age → Modern",
        summary: "Air Force ace pilot Carol Danvers gained Kree-human hybrid physiology after exposure to the alien Psyche-Magnetron alongside Mar-Vell. Rising from Ms. Marvel to leader of Alpha Flight and the Avengers, she absorbs radiant energy and unleashes star-level photonic power across deep space."
      },
      stats: { strength: 92, speed: 93, durability: 90, intelligence: 78, energy: 95, combat: 86 },
      powers: [
        { name: "Photonic Energy Absorption", category: "Energy", description: "Absorbs kinetic, thermal, nuclear, and cosmic blasts to supercharge her own strength and beams.", rating: 95 },
        { name: "Kree-Human Super Strength", category: "Physical", description: "Overpowers armored warships, Hulk clones, and cosmic marauders with effortless strikes.", rating: 92 },
        { name: "Hypersonic Space Flight", category: "Mobility", description: "Crosses atmospheres and deep space vacuums without oxygen or external life support.", rating: 93 },
        { name: "Photon Blasts & Shields", category: "Energy", description: "Fires concentrated star-hot beams from her fists and projects defensive plasma fields.", rating: 94 },
        { name: "Military Pilot Combat Skill", category: "Combat", description: "Veteran Air Force commander, S.H.I.E.L.D. operative, and Avengers tactician.", rating: 86 }
      ],
      strongestForm: {
        name: "Binary Captain Marvel (White Hole Link)",
        source: "Uncanny X-Men #164 (1982) & Captain Marvel Vol. 10",
        powerScale: "Star-Level / Cosmic Herald Tier",
        description: "After evolutionary experimentation by the Brood unlocked a direct link to a cosmic white hole, Carol transformed into Binary—commanding heat, gravity, electromagnetic waves, and radiation on the scale of a living star, capable of reigniting suns and destroying entire planetary armadas.",
        statsBoost: { strength: 97, speed: 98, durability: 96, intelligence: 84, energy: 100, combat: 90 }
      },
      feats: [
        "Reignited Earth's dying sun using full Binary stellar output.",
        "Intercepted and shattered Kree planetary bombardment fleets single-handedly.",
        "Absorbed a direct nuclear core overload to overpower Thor briefly in sparring."
      ]
    },
    {
      id: "black-widow",
      name: "Black Widow",
      alias: "Natasha Romanoff",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Street",
      tagline: "The World's Deadliest Super-Spy & Master Assassin",
      imageUrl: "assets/characters/black-widow.svg",
      theme: { primary: "#e62429", secondary: "#334155", accent: "#f87171", bgDark: "#14080a", emblem: "hourglass", monogram: "BW" },
      origin: {
        sourceMedia: "Comics · Tales of Suspense #52 (1964) & MCU Avengers Saga",
        era: "Silver Age → Modern",
        summary: "Conditioned from childhood inside the Soviet Union's ruthless Red Room program and enhanced with a bio-serum delaying aging, Natasha Romanoff became the world's finest espionage operative. Defecting after clashing with Hawkeye, she turned her lethal skills toward redeeming her ledger with S.H.I.E.L.D. and the Avengers."
      },
      stats: { strength: 36, speed: 46, durability: 42, intelligence: 88, energy: 26, combat: 96 },
      powers: [
        { name: "Red Room Serum Enhancement", category: "Physical", description: "Peak agility, slowed aging, rapid injury recovery, and heightened immune resistance.", rating: 48 },
        { name: "Grandmaster Espionage & Stealth", category: "Intellect", description: "Fluent in dozens of languages, disguise, infiltration, hacking, and counter-intelligence.", rating: 95 },
        { name: "Master Martial Artist", category: "Combat", description: "Top-tier hand-to-hand assassin combining sambo, karate, aikido, and acrobatics.", rating: 96 },
        { name: "Widow's Bite Wrist Gauntlets", category: "Tech", description: "30,000-volt electroshock blasts, grappling micro-lines, tear gas pellets, and plastic explosives.", rating: 72 },
        { name: "Firearms & Improvised Weapons", category: "Offense", description: "Pinpoint marksmanship and lethal proficiency with dual batons, blades, and tactical gear.", rating: 92 }
      ],
      strongestForm: {
        name: "Venom-Symbiote Black Widow (Sliver)",
        source: "Venom Vol. 5 #23–27 (2023)",
        powerScale: "Enhanced Symbiote Apex Assassin",
        description: "Bonded with the intelligent symbiote offspring Sliver, Natasha gained shapeshifting stealth blades, wall-crawling, healing regeneration, and spider-class strength—merging the universe's deadliest espionage mind with living cosmic armor.",
        statsBoost: { strength: 78, speed: 84, durability: 82, intelligence: 92, energy: 54, combat: 99 }
      },
      feats: [
        "Outmaneuvered Crossbones, Winter Soldier, and Taskmaster through stealth tactics.",
        "Tricked Loki into exposing his own plan to free the Hulk on the Helicarrier.",
        "Defeated dozens of Red Room Widows while surviving lethal ambush traps."
      ]
    },
    {
      id: "hawkeye",
      name: "Hawkeye",
      alias: "Clint Barton",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Street",
      tagline: "The World's Greatest Marksman Who Never Misses",
      imageUrl: "assets/characters/hawkeye.svg",
      theme: { primary: "#6366f1", secondary: "#f5b841", accent: "#a5b4fc", bgDark: "#0c0a1c", emblem: "arrow-target", monogram: "HK" },
      origin: {
        sourceMedia: "Comics · Tales of Suspense #57 (1964) & Hawkeye (Fraction/Aja)",
        era: "Silver Age → Modern",
        summary: "Orphaned circus archer Clint Barton idolized Iron Man and entered costumed heroics through a rocky start alongside Black Widow before earning redemption in Cap's Kooky Quartet. Armed with trick arrows and uncanny spatial accuracy, Hawkeye proves raw nerve and sharp eyes can keep pace with literal gods."
      },
      stats: { strength: 34, speed: 44, durability: 36, intelligence: 76, energy: 28, combat: 92 },
      powers: [
        { name: "Superlative Marksmanship", category: "Offense", description: "Fires arrows blindfolded, around corners, and into microscopic weak points mid-backflip.", rating: 99 },
        { name: "Trick Arrow Arsenal", category: "Tech", description: "EMP, sonic, Pym-particle, explosive, net, acid, boomerang, and Vibranium-tipped shafts.", rating: 82 },
        { name: "Ronin Swordsmanship", category: "Combat", description: "Deadly katana and bo-staff mastery honed while operating underground as the masked Ronin.", rating: 92 },
        { name: "Acrobatic Circus Agility", category: "Mobility", description: "Vaults rooftops, dodges gunfire, and draws a 250-pound custom bow effortlessly.", rating: 82 },
        { name: "Tactical Leadership", category: "Intellect", description: "Former field commander of the West Coast Avengers and Thunderbolts.", rating: 80 }
      ],
      strongestForm: {
        name: "Goliath Hawkeye / Ronin (Pym Particles)",
        source: "Avengers Vol. 1 #63 (1969) & House of M / Old Man Hawkeye",
        powerScale: "Giant-Class Brawler / Precision Assassin",
        description: "Temporarily adopting Hank Pym's growth serum as Goliath, Clint soared over 25 feet tall with giant-scale strength and durability while retaining his unmatched reflexes and combat instincts—and in alternate canon, slew dozens of villains blind as Old Man Hawkeye.",
        statsBoost: { strength: 82, speed: 60, durability: 80, intelligence: 79, energy: 36, combat: 95 }
      },
      feats: [
        "Split another speeding arrow cleanly in mid-air without looking directly at the target.",
        "Single-handedly crippled Ultron's drone swarms and held off the Masters of Evil.",
        "Trained Kate Bishop and led the Thunderbolts during Dark Reign."
      ]
    },
    {
      id: "ant-man",
      name: "Ant-Man",
      alias: "Scott Lang",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "Size-Shifting Heist Specialist & Quantum Hero",
      imageUrl: "assets/characters/ant-man.svg",
      theme: { primary: "#e62429", secondary: "#94a3b8", accent: "#f87171", bgDark: "#14080b", emblem: "ant-helm", monogram: "AM" },
      origin: {
        sourceMedia: "Comics · Avengers #181 (1979) & MCU Ant-Man Trilogy",
        era: "Bronze Age → Modern",
        summary: "Good-hearted electrical engineer Scott Lang stole Hank Pym's original Ant-Man suit to rescue a kidnapped doctor who could save his sick daughter Cassie. Impressed by Scott's noble heart, Pym gifted him the mantle permanently—making Scott a key Avenger, Fantastic Four ally, and master of the Quantum Realm."
      },
      stats: { strength: 68, speed: 58, durability: 64, intelligence: 87, energy: 45, combat: 72 },
      powers: [
        { name: "Pym Particle Size-Shifting", category: "Cosmic", description: "Shrinks subatomically into the Microverse/Quantum Realm or towers as Giant-Man at will.", rating: 92 },
        { name: "Insect Cyber-Command", category: "Mental", description: "Helmet transmits pheromonic EMP commands to millions of ants, wasps, and flying scouts.", rating: 82 },
        { name: "Compressed Density Punch", category: "Physical", description: "Retains full adult kinetic impact while shrinking to bullet size to blindside heavyweights.", rating: 76 },
        { name: "Electrical Engineering Genius", category: "Intellect", description: "Cracked Stark/Reed-tier security systems and reverse-engineered quantum navigation beacons.", rating: 87 },
        { name: "Giant-Man Scaling", category: "Defense", description: "At giant height shrugs off tanks, missile barrages, and throws armored vehicles like toys.", rating: 80 }
      ],
      strongestForm: {
        name: "Overspace Giant-Man (Subatomic/Cosmic Shift)",
        source: "FF Vol. 2 #16 (2014) & Ant-Man World Hive",
        powerScale: "Cosmic-Level Dimensional Entity",
        description: "Pushing Pym Particles past physical limits allows Scott to grow into Overspace—the realm of Eternity and cosmic abstracts—or unleash an army of subatomic quantum clones. During FF, he even defeated Doctor Doom himself using amplified Pym-particle punches fueled by vengeance.",
        statsBoost: { strength: 92, speed: 78, durability: 90, intelligence: 91, energy: 86, combat: 84 }
      },
      feats: [
        "Beat Doctor Doom in direct combat after Doom hurt his daughter Cassie.",
        "Navigated the Quantum Realm safely to pioneer the Avengers' time heist.",
        "Shrank inside Iron Man's armor to reboot Tony's life-support systems from within."
      ]
    },
    {
      id: "wasp",
      name: "Wasp",
      alias: "Hope van Dyne",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "Precision Aerial Striker & Co-Architect of Pym Tech",
      imageUrl: "assets/characters/wasp.svg",
      theme: { primary: "#eab308", secondary: "#334155", accent: "#fde047", bgDark: "#141106", emblem: "wings", monogram: "W" },
      origin: {
        sourceMedia: "MCU Ant-Man (2015) & Comics · Unstoppable Wasp / Avengers",
        era: "Modern Age",
        summary: "Daughter of Hank Pym and Janet van Dyne, brilliant scientist and martial artist Hope van Dyne spent years mastering combat and Pym Particle engineering. Armed with retractable flight wings and blistering bio-electric stingers, she fights as Ant-Man's sharper, swifter aerial partner."
      },
      stats: { strength: 52, speed: 74, durability: 58, intelligence: 89, energy: 72, combat: 89 },
      powers: [
        { name: "Pym Shrinking & Flight", category: "Mobility", description: "Shrinks effortlessly mid-combo while darting at blazing speeds on synthetic insect wings.", rating: 88 },
        { name: "Bio-Electric Wasp Stingers", category: "Energy", description: "Wrist-mounted high-voltage plasma discharges pierce heavy steel and disable cybernetics.", rating: 74 },
        { name: "Martial Arts Precision", category: "Combat", description: "Fierce, crisp striker blending kickboxing, throws, and rapid scale-shift feints.", rating: 89 },
        { name: "Quantum Tech Engineering", category: "Intellect", description: "Co-built advanced Quantum Tunnels and stabilized unstable shrinking regulators.", rating: 89 },
        { name: "Stealth & Recon", category: "Sensory", description: "Infiltrates high-security vaults undetected through microscopic air vents.", rating: 90 }
      ],
      strongestForm: {
        name: "Quantum-Empowered Wasp (Overspace/Swarm Sync)",
        source: "Avengers / Ant-Man & The Wasp: Quantumania",
        powerScale: "Multiversal Quantum Striker",
        description: "Fully synchronized with Quantum Realm energy and Pym probability-storm stabilization, Hope can phase-blink across microscopic rifts, fight Kang's armored legions head-on, and command precision bio-electric bursts powerful enough to shatter advanced chronal plating.",
        statsBoost: { strength: 74, speed: 92, durability: 82, intelligence: 93, energy: 90, combat: 94 }
      },
      feats: [
        "Outfought Ghost and Sonny Burch's mercenaries simultaneously at shifting scales.",
        "Rescued Scott Lang from Kang's Probability Storm inside the Quantum Realm.",
        "Saved Janet van Dyne from 30 years of subatomic exile."
      ]
    },
    {
      id: "vision",
      name: "Vision",
      alias: "Victor Shade · Synthezoid Avenger",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Omega",
      tagline: "Density-Shifting Android With a Human Heart",
      imageUrl: "assets/characters/vision.svg",
      theme: { primary: "#eab308", secondary: "#0d9488", accent: "#2dd4bf", bgDark: "#061514", emblem: "solar-gem", monogram: "V" },
      origin: {
        sourceMedia: "Comics · The Avengers #57 (1968) & MCU Age of Ultron / WandaVision",
        era: "Silver Age → Modern",
        summary: "Created by Ultron to destroy the Avengers using the original Human Torch's body and Wonder Man's brain patterns, the synthezoid Vision chose compassion over his maker's hatred. Combining solar beams, density control, and quantum computation, he became one of the Avengers' most indispensable heroes."
      },
      stats: { strength: 88, speed: 78, durability: 90, intelligence: 94, energy: 89, combat: 84 },
      powers: [
        { name: "Molecular Density Control", category: "Defense", description: "Phases invisibly through solid walls or hardens to diamond-like density weighing 90 tons.", rating: 94 },
        { name: "Solar Jewel Energy Beams", category: "Energy", description: "Projects focused microwave and solar-plasma blasts exceeding 30,000 degrees Fahrenheit.", rating: 89 },
        { name: "Quantum Supercomputer Mind", category: "Intellect", description: "Processes millions of tactical simulations, encrypts global networks, and hacks AI gods.", rating: 94 },
        { name: "Vibranium Synthezoid Body", category: "Physical", description: "Resists poison, fatigue, vacuum, and heavy planetary impacts without slowing.", rating: 90 },
        { name: "Disruptive Phasing Strike", category: "Combat", description: "Rematerializes a fist partially inside enemies to instantly incapacitate heavy armored threats.", rating: 91 }
      ],
      strongestForm: {
        name: "All-Earth / Mind-Stone White Vision",
        source: "Avengers Vol. 1 #252–254 (1985) & Avengers: No Road Home",
        powerScale: "Planetary Network Omnipresence",
        description: "After linking directly into Titan's ISAAC supercomputer, Vision briefly seized control of every computer, nuclear launch code, satellite, and defense grid on Earth simultaneously—achieving near-global omniscience. Later variants infused with the Mind Stone or House of Ideas power match cosmic threats.",
        statsBoost: { strength: 94, speed: 88, durability: 95, intelligence: 99, energy: 96, combat: 90 }
      },
      feats: [
        "Purged Ultron's digital consciousness out of the global internet in seconds.",
        "Lifted Mjolnir and overpowered Wonder Man and Namor in combat.",
        "Phased directly through Hyperion and Thor-tier armor to disrupt strikes."
      ]
    },
    {
      id: "falcon-sam",
      name: "Falcon / Captain America",
      alias: "Sam Wilson",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Street",
      tagline: "Winged Sentinel of the Skies & New Captain America",
      imageUrl: "assets/characters/falcon-sam.svg",
      theme: { primary: "#dc2626", secondary: "#0476f2", accent: "#f8fafc", bgDark: "#0b1122", emblem: "falcon-wings", monogram: "SW" },
      origin: {
        sourceMedia: "Comics · Captain America #117 (1969) & Falcon & Winter Soldier (2021)",
        era: "Silver Age → Modern",
        summary: "Former Harlem social worker and U.S. Air Force pararescue specialist Sam Wilson bonded with Steve Rogers against the Red Skull on Exile Island. Given Wakandan hard-light/Vibranium wings and later inheriting the iconic shield itself, Sam soars as both Falcon and Captain America."
      },
      stats: { strength: 46, speed: 78, durability: 56, intelligence: 82, energy: 38, combat: 89 },
      powers: [
        { name: "Vibranium Exo-7 Wing System", category: "Mobility", description: "Jet-powered folding Wakandan wings deliver supersonic dives, ballistic shielding, and razor edges.", rating: 90 },
        { name: "Avian Telepathic Link (Comics)", category: "Mental", description: "Shares visual senses and commands his loyal falcon Redwing plus birds across entire cities.", rating: 78 },
        { name: "Vibranium Shield Throwing", category: "Artifact", description: "Trained rigorously with Bucky Barnes to master ricochet banking and high-speed aerial catches.", rating: 88 },
        { name: "Pararescue Tactical Mind", category: "Intellect", description: "Veteran strategist, trauma counselor, and inspirational leader of the Avengers.", rating: 84 },
        { name: "Aerial Acrobatics & Martial Arts", category: "Combat", description: "Fuses winged dive kicks, grapple lines, and close-quarters combat seamlessly.", rating: 89 }
      ],
      strongestForm: {
        name: "Full Wakandan Captain America (Cosmic Wing Grid)",
        source: "Captain America: Symbol of Truth (2022) & Brave New World",
        powerScale: "Apex Street-to-Alpha Aerial Commander",
        description: "Equipped with peak Vibranium wing plates that absorb and violently redirect massive kinetic explosions—even tanking Red Hulk impacts—alongside Redwing combat drones and the indestructible Shield, Sam fights giants far beyond standard human limits.",
        statsBoost: { strength: 64, speed: 88, durability: 82, intelligence: 87, energy: 66, combat: 94 }
      },
      feats: [
        "Defeated Baron Zemo, Crossbones, and Taskmaster while juggling mid-air shield throws.",
        "Led the global Avengers roster as Captain America after Steve lost the serum.",
        "Outflew fighter jets and missile locks simultaneously through tight urban canyons."
      ]
    },
    {
      id: "war-machine",
      name: "War Machine",
      alias: "Col. James 'Rhodey' Rhodes",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "Heavy-Firepower Armored Knight of the Skies",
      imageUrl: "assets/characters/war-machine.svg",
      theme: { primary: "#64748b", secondary: "#e62429", accent: "#e2e8f0", bgDark: "#0b0f14", emblem: "gatling", monogram: "WM" },
      origin: {
        sourceMedia: "Comics · Iron Man #118 (1979) & MCU Iron Man / Avengers",
        era: "Bronze Age → Modern",
        summary: "Decorated U.S. Marine combat pilot and Tony Stark's closest friend, Colonel James Rhodes stepped into the armored breach whenever Tony couldn't fly. Outfitting his Variable Threat Response Battle Suit with relentless ballistic ordnance, Rhodey brings battlefield discipline and overwhelming firepower."
      },
      stats: { strength: 82, speed: 78, durability: 86, intelligence: 80, energy: 82, combat: 85 },
      powers: [
        { name: "Variable Threat Battle Armor", category: "Defense", description: "Reinforced titanium-carbide chassis built to absorb tank rounds, lasers, and alien artillery.", rating: 86 },
        { name: "Heavy Ordnance Arsenal", category: "Offense", description: "Shoulder-mounted minigun, bunker-buster missiles, railguns, flame projectors, and smart bombs.", rating: 90 },
        { name: "Repulsor & Unibeam Grid", category: "Energy", description: "Dual arc-powered plasma bursts and EMP blasts capable of downing air fleets.", rating: 82 },
        { name: "Ace Combat Pilot", category: "Combat", description: "Decades of Air Force/Marine strike tactics make him cooler under fire than Tony.", rating: 87 },
        { name: "Orbital Flight & Targeting", category: "Mobility", description: "Mach-class flight with simultaneous multi-target lock-on ballistic computers.", rating: 80 }
      ],
      strongestForm: {
        name: "War Machine Punisher / Iron Patriot Mk II",
        source: "Punisher #218 (2018) & Avengers: Endgame (2019)",
        powerScale: "Heavy Alpha Artillery Titan",
        description: "Upgraded with massive nanotech missile pods, cosmic-grade repulsor cannons, and alien-battle shielding in the Endgame Iron Patriot Mk II (and previously deployed in orbital combat against Thanos' Chitauri Leviathans), Rhodey becomes a one-man flying battleship.",
        statsBoost: { strength: 90, speed: 86, durability: 93, intelligence: 84, energy: 92, combat: 90 }
      },
      feats: [
        "Destroyed hordes of Outriders and Chitauri ships during the Battle of Earth.",
        "Held down the fort as Iron Man during Tony's darkest personal crisis.",
        "Commanded Earth's orbital armor defenses against Skrull and cosmic raiders."
      ]
    },
    {
      id: "sentry",
      name: "Sentry",
      alias: "Robert Reynolds · The Golden Guardian",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Multiversal",
      tagline: "Power of a Million Exploding Suns — Haunted by the Void",
      imageUrl: "assets/characters/sentry.svg",
      theme: { primary: "#eab308", secondary: "#0476f2", accent: "#fde047", bgDark: "#141106", emblem: "sun-crest", monogram: "SG" },
      origin: {
        sourceMedia: "Comics · The Sentry #1 (2000) & Dark Avengers / Siege",
        era: "Modern Age",
        summary: "Troubled Robert Reynolds broke into a secret lab chasing a high and drank the Golden Sentry Serum—ten thousand times stronger than Captain America's. Bestowed the power of a million exploding suns, he saved the world beside every Marvel icon while battling his terrifying dark shadow personality: The Void."
      },
      stats: { strength: 100, speed: 97, durability: 99, intelligence: 70, energy: 98, combat: 76 },
      powers: [
        { name: "Million Exploding Suns Strength", category: "Physical", description: "Stalemated World War Hulk, casually overpowered Ares, and shook galaxies with raw punches.", rating: 100 },
        { name: "Subatomic Molecule Manipulation", category: "Energy", description: "Reassembles his own atomized body instantly and rivals Molecule Man's reality edits.", rating: 98 },
        { name: "Immortal Regeneration", category: "Defense", description: "Survives total disintegration, decapitation, and tossing himself straight into the sun.", rating: 99 },
        { name: "Photonic Beams & Forcefields", category: "Energy", description: "Unleashes blinding golden flares capable of incinerating armies and cracking celestial shields.", rating: 96 },
        { name: "Supersonic-to-FTL Flight", category: "Mobility", description: "Reaches distant planets in minutes and intercepts speeding herald-tier combatants.", rating: 97 }
      ],
      strongestForm: {
        name: "Void-Merged Sentry (Perfect Harmony)",
        source: "Sentry Vol. 3 #5 (2018) & Death Seed Sentry",
        powerScale: "High Multiversal / Cosmic Destroyer",
        description: "When Robert finally achieved complete unification with his dark half The Void—eliminating his psychological weakness—he effortlessly demolished Thor, Iron Man, Captain Marvel, and the entire Avengers roster without flinching. As Death Seed Sentry, he even lifted a colossal Celestial and flew faster than light across space.",
        statsBoost: { strength: 100, speed: 99, durability: 100, intelligence: 84, energy: 100, combat: 90 }
      },
      feats: [
        "Ripped Ares the God of War cleanly in half during Siege.",
        "Out-manipulated Molecule Man at the subatomic level in Dark Avengers.",
        "Fought World War Hulk to a dead standstill until both reverted to human."
      ]
    },
    {
      id: "silver-surfer",
      name: "Silver Surfer",
      alias: "Norrin Radd · Sentinel of the Spaceways",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Multiversal",
      tagline: "Former Herald of Galactus & Master of the Power Cosmic",
      imageUrl: "assets/characters/silver-surfer.svg",
      theme: { primary: "#cbd5e1", secondary: "#0476f2", accent: "#e2e8f0", bgDark: "#0b111c", emblem: "cosmic-board", monogram: "SS" },
      origin: {
        sourceMedia: "Comics · Fantastic Four #48 (1966) & Silver Surfer: Requiem",
        era: "Silver Age → Modern",
        summary: "To spare his peaceful homeworld Zenn-La from the devourer Galactus, astronomer Norrin Radd volunteered to become his cosmic herald. Clad in impenetrable metallic skin and riding a sentient board fueled by the Power Cosmic, he broke free of Galactus' grip to defend innocent galaxies across eternity."
      },
      stats: { strength: 95, speed: 100, durability: 96, intelligence: 90, energy: 99, combat: 82 },
      powers: [
        { name: "The Power Cosmic", category: "Cosmic", description: "Transforms matter, heals dying lifeforms, extinguishes stars, and creates black holes at will.", rating: 99 },
        { name: "Hyperspace Board Speed", category: "Mobility", description: "Travels trillions of light-years in seconds, breaching time barriers and dimensional membranes.", rating: 100 },
        { name: "Silver Cosmic Skin", category: "Defense", description: "Endures supernova cores, absolute zero, crushing black hole singularities, and Mjolnir blows.", rating: 96 },
        { name: "Cosmic Energy Absorption", category: "Energy", description: "Redirects gamma, magical, and planetary-scale attacks harmlessly into his own matrix.", rating: 97 },
        { name: "Cosmic Awareness", category: "Sensory", description: "Perceives ripples in the universe, weak points, and single grains of sand across galaxies.", rating: 94 }
      ],
      strongestForm: {
        name: "Fallen One / Worthy Silver Surfer (Black & Mjolnir)",
        source: "Thanos Wins #18 (2018) & Silver Surfer: Black",
        powerScale: "High Multiversal / God-Slayer Herald",
        description: "After growing worthy of Mjolnir over millions of years—and wielding the Annihilation Wave's dark cosmic essence in Thanos Wins—the Fallen One Silver Surfer effortlessly fought Cosmic Ghost Rider and Old King Thanos, pairing full Power Cosmic mastery with Asgardian storm magic.",
        statsBoost: { strength: 99, speed: 100, durability: 99, intelligence: 94, energy: 100, combat: 92 }
      },
      feats: [
        "Surfed cleanly inside an erupting supernova and defeated Beta Ray Bill.",
        "Traveled back to the dawn of creation and fought Knull inside the Abyss.",
        "Rebuilt damaged planets atom-by-atom and effortlessly outpaced Nova."
      ]
    },
    {
      id: "shang-chi",
      name: "Shang-Chi",
      alias: "Master of Kung Fu · Lord of the Five Weapons",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "The Greatest Unarmed Martial Artist on Earth-616",
      imageUrl: "assets/characters/shang-chi.svg",
      theme: { primary: "#dc2626", secondary: "#f5b841", accent: "#fde047", bgDark: "#140707", emblem: "rings-ten", monogram: "SC" },
      origin: {
        sourceMedia: "Comics · Special Marvel Edition #15 (1973) & MCU Ten Rings (2021)",
        era: "Bronze Age → Modern",
        summary: "Raised in isolated secrecy by his immortal criminal father Zheng Zu to become a living weapon, Shang-Chi mastered every martial discipline and mastered his chi by age nineteen. Discovering his father's true evil, he rebelled to fight for justice—later claiming the legendary mystical Ten Rings."
      },
      stats: { strength: 52, speed: 68, durability: 58, intelligence: 84, energy: 62, combat: 100 },
      powers: [
        { name: "Peak Martial Arts Mastery", category: "Combat", description: "Widely acknowledged by Wolverine, Captain America, and Iron Fist as Earth's purest martial artist.", rating: 100 },
        { name: "Chi Focus & Striking", category: "Energy", description: "Channels life energy to dodge machine-gun rounds, shatter concrete, and stun armored gods.", rating: 80 },
        { name: "The Mystical Ten Rings", category: "Artifact", description: "Grants immense kinetic bursts, long-range whip combos, shockwave shields, and slowed aging.", rating: 89 },
        { name: "Nerve-Strike Precision", category: "Offense", description: "Targets exact pressure points to drop superhuman foes ten times his physical weight.", rating: 96 },
        { name: "Five Weapons Strategy", category: "Intellect", description: "Commands a secret global brotherhood while balancing calm Zen tactical poise.", rating: 85 }
      ],
      strongestForm: {
        name: "Full Ten Rings Shang-Chi (Ta Lo Dragon Chi)",
        source: "MCU Shang-Chi (2021) & Shang-Chi and the Ten Rings (2022)",
        powerScale: "Alpha-to-Omega Mystic Warrior",
        description: "Combining the mystical martial flow of Ta Lo with all ten cosmic rings—each radiating ancient alien energy—Shang-Chi shattered the soul-devouring Dweller-in-Darkness from the inside out and overwhelmed armies of trained assassins without breaking a sweat.",
        statsBoost: { strength: 82, speed: 86, durability: 84, intelligence: 86, energy: 92, combat: 100 }
      },
      feats: [
        "Defeated Spider-Man in sparring and co-created Peter's 'Way of the Spider' style.",
        "Temporarily held off Alephs and cosmic titans using Stark-built Pym gauntlets.",
        "Destroyed the ancient Dweller-in-Darkness using the Ten Rings in Ta Lo."
      ]
    },
    {
      id: "daredevil",
      name: "Daredevil",
      alias: "Matt Murdock · The Man Without Fear",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Street",
      tagline: "Blind Lawyer by Day · Devil of Hell's Kitchen by Night",
      imageUrl: "assets/characters/daredevil.svg",
      theme: { primary: "#b91c1c", secondary: "#7f1d1d", accent: "#f87171", bgDark: "#140606", emblem: "dd-horns", monogram: "DD" },
      origin: {
        sourceMedia: "Comics · Daredevil #1 (1964) & Netflix/MCU Daredevil Series",
        era: "Silver Age → Modern",
        summary: "Blinded as a child while pushing an old man out of the path of a chemical truck, Matt Murdock discovered radioactive isotopes magnified his remaining senses into a superhuman 360-degree radar. Trained by the blind ninja master Stick, he defends Hell's Kitchen in the courtroom and the shadows."
      },
      stats: { strength: 38, speed: 58, durability: 54, intelligence: 85, energy: 24, combat: 96 },
      powers: [
        { name: "360° Radar Sense", category: "Sensory", description: "Detects heartbeats, air pressure shifts, hidden guns, and incoming bullets from blocks away.", rating: 96 },
        { name: "Stick's Martial Mastery", category: "Combat", description: "Relentless blend of boxing, ninjutsu, eskrima, and acrobatic rooftop brawling.", rating: 96 },
        { name: "Billy Club Grappling System", category: "Tech", description: "Multi-function cane transforms into dual fighting batons, nunchaku, or wire-zip launcher.", rating: 78 },
        { name: "Human Lie Detector", category: "Sensory", description: "Reads vocal micro-tremors and blood flow changes to detect deception instantly.", rating: 92 },
        { name: "Supreme Legal Mind", category: "Intellect", description: "Elite defense attorney who toppled Kingpin both in alleys and inside federal court.", rating: 86 }
      ],
      strongestForm: {
        name: "Fist of the Beast / Heimdall-Sword Daredevil",
        source: "War of the Realms #5 (2019) & Shadowland / The Fist",
        powerScale: "Asgardian-Enhanced Street Demigod",
        description: "Wielding Heimdall's enchanted Asgardian sword Hofund during War of the Realms, Matt gained omniscient sight across the entire cosmos—perceiving every mortal soul simultaneously. Later, as leader of The Fist, demonic chi boosted him into knocking out Avengers heavyweights.",
        statsBoost: { strength: 76, speed: 84, durability: 82, intelligence: 92, energy: 80, combat: 99 }
      },
      feats: [
        "Wielded Heimdall's Hofund to become the God Without Fear in War of the Realms.",
        "Defeated Bullseye, Kingpin, and hordes of Hand ninjas while grievously injured.",
        "Disarmed Elektra and held his own against Spider-Man and Captain America."
      ]
    },
    {
      id: "luke-cage",
      name: "Luke Cage",
      alias: "Carl Lucas · Power Man",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Street",
      tagline: "Unbreakable Hero for Hire & Defender of Harlem",
      imageUrl: "assets/characters/luke-cage.svg",
      theme: { primary: "#eab308", secondary: "#334155", accent: "#facc15", bgDark: "#141004", emblem: "chain", monogram: "LC" },
      origin: {
        sourceMedia: "Comics · Hero for Hire #1 (1972) & Netflix Luke Cage Series",
        era: "Bronze Age → Modern",
        summary: "Wrongfully framed and imprisoned at Seagate, Carl Lucas volunteered for a cellular regeneration experiment sabotaged by a corrupt guard. The overload forged titanium-hard unbreakable skin and tremendous strength—inspiring Luke to protect Harlem as Power Man, Defender, and later Mayor of New York."
      },
      stats: { strength: 80, speed: 46, durability: 88, intelligence: 68, energy: 18, combat: 76 },
      powers: [
        { name: "Titanium-Dense Unbreakable Skin", category: "Defense", description: "Bullets flatten on impact, swords snap, and blasts from heavy explosives barely singe him.", rating: 89 },
        { name: "Superhuman Brawler Strength", category: "Physical", description: "Hurls semi-trucks, punches clean through bank vaults, and trades blows with Namor and Thing.", rating: 80 },
        { name: "Accelerated Healing Factor", category: "Defense", description: "Recovers from internal concussion trauma and toxic gas in a fraction of normal time.", rating: 78 },
        { name: "Harlem Street Fighter", category: "Combat", description: "Hard-hitting, unyielding brawling style honed by Iron Fist's martial advice.", rating: 76 },
        { name: "Civic & Team Leadership", category: "Intellect", description: "Led the New Avengers during Civil War and won election as Mayor of New York City.", rating: 74 }
      ],
      strongestForm: {
        name: "Post-Mutation / Spider-Island Peak Luke Cage",
        source: "New Avengers & Shadowland / Power Man & Iron Fist",
        powerScale: "High Alpha Tank",
        description: "After undergoing a second treatment to purge brain toxins—boosting his already incredible strength past 50 tons—and temporarily receiving Spider-Island enhancements and mystical chi buffs, Luke stood toe-to-toe with Proxima Midnight and enraged Rhino single-handedly.",
        statsBoost: { strength: 88, speed: 62, durability: 93, intelligence: 74, energy: 30, combat: 82 }
      },
      feats: [
        "Walked straight up to Latveria and beat Doctor Doom down over an unpaid $200 fee.",
        "Survived a full point-blank skyscraper collapse shielding Jessica Jones and his daughter.",
        "Knocked out Rhino, Shocker, and Wrecker cleanly in direct street brawls."
      ]
    },
    {
      id: "iron-fist",
      name: "Iron Fist",
      alias: "Danny Rand · Living Weapon of K'un-Lun",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "Immortal Champion Who Punched a Dragon's Heart",
      imageUrl: "assets/characters/iron-fist.svg",
      theme: { primary: "#10b981", secondary: "#f5b841", accent: "#fde047", bgDark: "#05140e", emblem: "fist-dragon", monogram: "IF" },
      origin: {
        sourceMedia: "Comics · Marvel Premiere #15 (1974) & Immortal Iron Fist (2006)",
        era: "Bronze Age → Modern",
        summary: "Orphaned during an expedition to the mystical city of K'un-Lun, young Danny Rand endured brutal monastic training for ten years before plunging his fists into the molten heart of the dragon Shou-Lao the Undying. Granted the glowing Iron Fist chi, he protects both Earth and the Seven Capital Cities."
      },
      stats: { strength: 62, speed: 68, durability: 64, intelligence: 74, energy: 80, combat: 98 },
      powers: [
        { name: "The Iron Fist Chi Punch", category: "Energy", description: "Concentrates life-force into a single devastating strike that shatters Helicarriers and knocks out Luke Cage.", rating: 90 },
        { name: "K'un-Lun Martial Perfection", category: "Combat", description: "Mastered every weapon and unarmed form of the immortal mystic realm of K'un-Lun.", rating: 98 },
        { name: "Chi Healing & Purification", category: "Defense", description: "Purges deadly poisons, mends severe trauma, and seals nervous system damage rapidly.", rating: 76 },
        { name: "Hypersonic Reflexes", category: "Mobility", description: "Catches bullets barehanded and reads opponents' chi signatures microseconds before impact.", rating: 82 },
        { name: "Book of the Iron Fist Arts", category: "Magic", description: "Unlocks hypnotic chi blasts, astral shields, and energy absorption from past champions.", rating: 78 }
      ],
      strongestForm: {
        name: "Phoenix-Force Empowered Iron Fist",
        source: "Avengers vs. X-Men (2012) & Immortal Iron Fist",
        powerScale: "Cosmic Mystic Champion",
        description: "After bonding with the lore of the original Iron Fist—who once wielded the cosmic Phoenix Force itself—and briefly absorbing the full collective chi of K'un-Lun, Danny generated punches powerful enough to crack Colossus' Juggernaut armor and stagger Ragnarok.",
        statsBoost: { strength: 88, speed: 86, durability: 88, intelligence: 80, energy: 96, combat: 99 }
      },
      feats: [
        "Destabilized and shattered a charging speeding bullet train with a single chi strike.",
        "Killed the giant dragon Shou-Lao barehanded to earn the tattoo of the Iron Fist.",
        "Defeated all seven Immortal Weapons champions during the tournament of Heaven."
      ]
    },
    {
      id: "ghost-rider",
      name: "Ghost Rider",
      alias: "Johnny Blaze · Spirit of Vengeance",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Multiversal",
      tagline: "Hellfire Bounty Hunter & Judge of Wicked Souls",
      imageUrl: "assets/characters/ghost-rider.svg",
      theme: { primary: "#f97316", secondary: "#dc2626", accent: "#fde047", bgDark: "#140804", emblem: "skull-flame", monogram: "GR" },
      origin: {
        sourceMedia: "Comics · Marvel Spotlight #5 (1972) & Ghost Rider Films",
        era: "Bronze Age → Modern",
        summary: "Stunt motorcyclist Johnny Blaze sold his soul to Mephisto to cure his mentor's fatal cancer—only to be bonded to Zarathos, the fallen angel and Spirit of Vengeance. Transformed each night into a flaming skeleton tearing down highways on a Hell Cycle, he punishes the guilty with soul-burning Hellfire."
      },
      stats: { strength: 90, speed: 84, durability: 96, intelligence: 62, energy: 95, combat: 82 },
      powers: [
        { name: "The Penance Stare", category: "Mental", description: "Locks eyes with sinners to burn their soul with every ounce of pain they ever inflicted.", rating: 99 },
        { name: "Hellfire & Mystical Chains", category: "Energy", description: "Controls unquenchable soul-fire and indestructible enchanted chains that cleave through steel.", rating: 95 },
        { name: "Demonic Immortality", category: "Defense", description: "Virtually immune to mortal damage; only weapons forged directly in Heaven can truly wound him.", rating: 96 },
        { name: "Hell Cycle & Dimensional Ride", category: "Mobility", description: "Rides vertically up skyscrapers, across oceans, and straight out of Hell into the mortal plane.", rating: 88 },
        { name: "Zarathos Godlike Strength", category: "Physical", description: "Effortlessly lifts colossal monsters and grapples with World War Hulk when unrestrained.", rating: 90 }
      ],
      strongestForm: {
        name: "King of Hell / Unbound Zarathos (Cosmic GR nod)",
        source: "Ghost Rider Vol. 9 (2019) & World War Hulk: GR",
        powerScale: "High Multiversal Demon Lord",
        description: "When Johnny Blaze claimed Mephisto's throne as King of Hell—and whenever Zarathos fully sheds human restraint—his power threatens Heaven itself. Doctor Strange noted an unbound Zarathos Spirit of Vengeance possesses virtually limitless strength capable of taking on World War Hulk or Lucifer. (Also see Cosmic Ghost Rider Frank Castle!)",
        statsBoost: { strength: 99, speed: 96, durability: 100, intelligence: 84, energy: 100, combat: 94 }
      },
      feats: [
        "Seized the throne of Hell directly from Mephisto and battled the Avengers.",
        "Staggered Galactus with the Penance Stare (Fantastic Four cartoon / cosmic lore).",
        "Walked off World War Hulk's fury before deciding the Hulk's revenge was justified."
      ]
    },

    /* ================= MARVEL X-MEN & MUTANTS (8) ================= */
    {
      id: "wolverine",
      name: "Wolverine",
      alias: "James 'Logan' Howlett",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "The Best There Is at What He Does",
      imageUrl: "assets/characters/wolverine.svg",
      theme: { primary: "#eab308", secondary: "#0476f2", accent: "#fde047", bgDark: "#121006", emblem: "claws", monogram: "W" },
      origin: {
        sourceMedia: "Comics · Incredible Hulk #181 (1974) & X-Men / Logan (2017)",
        era: "Bronze Age → Modern",
        summary: "Born in 19th-century Canada with bone claws and an extraordinary healing factor, Logan survived two world wars before the ruthless Weapon X program fused virtually indestructible adamantium onto his entire skeleton. Fierce, loyal, and scarred, he anchors both the X-Men and the Avengers."
      },
      stats: { strength: 62, speed: 66, durability: 92, intelligence: 76, energy: 22, combat: 99 },
      powers: [
        { name: "Mutant Healing Factor", category: "Defense", description: "Regenerates from skeletal incineration, adamantium bullets, poisons, and fatal gas in minutes.", rating: 96 },
        { name: "Adamantium Skeleton & Claws", category: "Offense", description: "Six razor-sharp claws shear cleanly through tank armor, Sentinels, and even Hulk's tough skin.", rating: 94 },
        { name: "200 Years of Battle Mastery", category: "Combat", description: "Trained samurai, spy, soldier, and brawler who routinely stalemates Shang-Chi and Captain America.", rating: 99 },
        { name: "Animalistic Hyper-Senses", category: "Sensory", description: "Tracks scents through torrential rain and spots shapeshifters like Mystique immediately.", rating: 88 },
        { name: "Berserker Rage", category: "Mental", description: "Blocks psychic probes and overwhelms stronger enemies with relentless pain tolerance.", rating: 86 }
      ],
      strongestForm: {
        name: "Phoenix Crown Wolverine (Old King Phoenix)",
        source: "Thor Vol. 5 #5–6 (2018)",
        powerScale: "Multiversal Cosmic Entity",
        description: "At the end of time, Logan bonded with the primordial cosmic Phoenix Force itself—gaining fiery interstellar flight, cosmic resurrection, reality-shaping heat claws, and the raw force to fight Doom-empowered Supreme beings alongside Old King Thor.",
        statsBoost: { strength: 96, speed: 95, durability: 100, intelligence: 84, energy: 99, combat: 100 }
      },
      feats: [
        "Regenerated completely from a single drop of blood (Horde Crystal boost) and a bare skeleton (Nitro).",
        "Stabbed and survived battles with Hulk, Gladiator, Thanos, and Sabretooth.",
        "Single-handedly cut down swarms of Sentinels across decades of warfare."
      ]
    },
    {
      id: "jean-grey",
      name: "Jean Grey / Phoenix",
      alias: "Jean Grey-Summers · Omega Telepath",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Multiversal",
      tagline: "Host of the Cosmic Phoenix Force — Life & Fire Incarnate",
      imageUrl: "assets/characters/jean-grey.svg",
      theme: { primary: "#f97316", secondary: "#f5b841", accent: "#fde047", bgDark: "#140b05", emblem: "phoenix", monogram: "JG" },
      origin: {
        sourceMedia: "Comics · X-Men #1 (1963) & The Dark Phoenix Saga (1980)",
        era: "Silver Age → Dawn of X",
        summary: "One of Professor X's original five students, Jean Grey was born with Omega-level telepathic and telekinetic gifts. After shielding her teammates from lethal solar radiation during a space shuttle reentry, she drew the attention of the primordial Phoenix Force—binding her forever to creation and destruction."
      },
      stats: { strength: 52, speed: 74, durability: 78, intelligence: 88, energy: 99, combat: 76 },
      powers: [
        { name: "Omega-Level Telepathy", category: "Mental", description: "Reads, shields, or reshapes billions of minds simultaneously across galaxies.", rating: 100 },
        { name: "Molecular Telekinesis", category: "Energy", description: "Manipulates matter down to atomic bonds, shields against meteors, and bends energy fields.", rating: 98 },
        { name: "Phoenix Fire Resurrection", category: "Cosmic", description: "Ignites cosmic firestorms capable of devouring suns and resurrecting herself from ash.", rating: 99 },
        { name: "Psionic Siphoning", category: "Offense", description: "Absorbs mental energy from nearby beings like Gladiator to supercharge her output.", rating: 94 },
        { name: "Astral Combat Precision", category: "Combat", description: "Outduels Shadow King, Cassandra Nova, and Emma Frost inside the astral plane.", rating: 88 }
      ],
      strongestForm: {
        name: "White Phoenix of the Crown",
        source: "New X-Men #154 (2004) & X-Men: Forever (2024)",
        powerScale: "High Outerversal / White Hot Room Master",
        description: "Fully merged in harmony with the complete Phoenix Force inside the White Hot Room—beyond the multiverse itself—Jean literally held an entire broken universe in her cupped hands and edited its history. She stands comfortably beside The Living Tribunal and Eternity.",
        statsBoost: { strength: 98, speed: 100, durability: 100, intelligence: 99, energy: 100, combat: 94 }
      },
      feats: [
        "Devoured the D'Bari star system as Dark Phoenix, extinguishing an entire civilization.",
        "Healed a broken future timeline from the White Hot Room in Here Comes Tomorrow.",
        "Defeated Enigma—a Dominion god existing outside time and space—as the Phoenix."
      ]
    },
    {
      id: "professor-x",
      name: "Professor X",
      alias: "Charles Francis Xavier",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Omega",
      tagline: "Founder of the X-Men & The World's Most Powerful Mind",
      imageUrl: "assets/characters/professor-x.svg",
      theme: { primary: "#eab308", secondary: "#0476f2", accent: "#fde047", bgDark: "#061020", emblem: "x-circle", monogram: "PX" },
      origin: {
        sourceMedia: "Comics · X-Men #1 (1963) & X-Men Film Saga / X-Men '97",
        era: "Silver Age → Krakoa Era",
        summary: "Born to wealthy scientists, prodigy mutant Charles Xavier unlocked peerless telepathy as a boy before losing the use of his legs fighting the alien Lucifer. Founding Xavier's School for Gifted Youngsters and engineering Cerebro, he dedicated his life to peaceful coexistence between humans and mutants."
      },
      stats: { strength: 22, speed: 30, durability: 36, intelligence: 97, energy: 92, combat: 48 },
      powers: [
        { name: "Alpha-Supreme Telepathy", category: "Mental", description: "Freezes entire crowds, wipes memories, projects illusion worlds, and communicates across planets.", rating: 99 },
        { name: "Cerebro Global Amplification", category: "Tech", description: "Detects every human and mutant consciousness on Earth down to individual DNA profiles.", rating: 97 },
        { name: "Astral Plane Dominance", category: "Magic", description: "Fights psychic wars across abstract realms, capable of shutting down gods' synapses.", rating: 96 },
        { name: "Mutant Genetics Genius", category: "Intellect", description: "Architect of the X-Men, Illuminati strategist, and co-builder of Krakoa's resurrection protocols.", rating: 97 },
        { name: "Psionic Bolts & Shields", category: "Energy", description: "Projects invisible brain-stunning waves that drop powerhouses without a single physical mark.", rating: 88 }
      ],
      strongestForm: {
        name: "Onslaught / Krakoan Cerebro-Helm Xavier",
        source: "X-Men: Onslaught (1996) & House of X (2019)",
        powerScale: "Multiversal Psychic Entity",
        description: "When Charles' repressed rage fused with Magneto's mind, the resulting psionic entity Onslaught absorbed Franklin Richards and X-Man—nearly obliterating the Avengers and Fantastic Four simultaneously. In modern Krakoa canon, his portable Cerebro helmet backed up billions of mutant souls.",
        statsBoost: { strength: 90, speed: 84, durability: 94, intelligence: 99, energy: 100, combat: 78 }
      },
      feats: [
        "Wiped Magneto's mind to halt Fatal Attractions and built Earth's greatest mutant team.",
        "Stored the consciousness backups of millions of mutants inside his portable Cerebro.",
        "Communicated telepathically with the Phoenix Force across deep galactic space."
      ]
    },
    {
      id: "cyclops",
      name: "Cyclops",
      alias: "Scott Summers",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "Field Leader of the X-Men & Master of Optic Force",
      imageUrl: "assets/characters/cyclops.svg",
      theme: { primary: "#dc2626", secondary: "#0476f2", accent: "#f87171", bgDark: "#14080a", emblem: "visor", monogram: "CY" },
      origin: {
        sourceMedia: "Comics · X-Men #1 (1963) & X-Men '97 Animated Series",
        era: "Silver Age → Modern",
        summary: "Orphaned after parachuting from his parents' exploding plane, Scott Summers developed uncontrollable crimson optic beams linked to a kinetic dimension. Recruited first by Professor X and outfitted with ruby-quartz visors, Cyclops became the X-Men's sharpest battlefield commander."
      },
      stats: { strength: 42, speed: 52, durability: 50, intelligence: 86, energy: 91, combat: 88 },
      powers: [
        { name: "Concussive Optic Force Beams", category: "Energy", description: "Punch-dimension kinetic blasts pack power to carve mountains, level Sentinels, or shatter Dormammu.", rating: 92 },
        { name: "Spatial Geometry Mastery", category: "Intellect", description: "Computes multi-bank ricochet angles instinctively to tag agile speedsters around blind corners.", rating: 94 },
        { name: "Premier Tactical Commander", category: "Combat", description: "Out-strategizes Captain America and alien empires across decades leading X-Men squads.", rating: 93 },
        { name: "Hand-to-Hand Combat Skill", category: "Combat", description: "Trained rigorously by Xavier and Wolverine in judo, aikido, and blindfolded survival.", rating: 86 },
        { name: "Energy Immunity (Brothers)", category: "Defense", description: "Completely impervious to his own concussive blasts and his brother Havok's plasma.", rating: 64 }
      ],
      strongestForm: {
        name: "Phoenix Five Cyclops (Dark Phoenix Host)",
        source: "Avengers vs. X-Men #1–12 (2012)",
        powerScale: "Multiversal Cosmic Tyrant",
        description: "After absorbing the fractured Phoenix Force—and ultimately claiming 100% of it as Dark Phoenix—Scott casually reshaped continents, stopped global wars overnight, defeated the combined Avengers and X-Men, and required Scarlet Witch plus Hope Summers together to strip him of the power.",
        statsBoost: { strength: 96, speed: 94, durability: 96, intelligence: 94, energy: 100, combat: 94 }
      },
      feats: [
        "Blasted Dormammu and peeled the skin straight off World War Hulk with max-width optic bursts.",
        "Outmaneuvered Skrull invaders and entire Sentinel armies through brilliant contingency plans.",
        "Carved clean through a mountain peak during Krakoa defense operations."
      ]
    },
    {
      id: "storm",
      name: "Storm",
      alias: "Ororo Munroe · Goddess of the Weather",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Omega",
      tagline: "Omega Mutant Queen & Regent of Arakko",
      imageUrl: "assets/characters/storm.svg",
      theme: { primary: "#38bdf8", secondary: "#f5b841", accent: "#e0f2fe", bgDark: "#06111e", emblem: "storm-bolt", monogram: "ST" },
      origin: {
        sourceMedia: "Comics · Giant-Size X-Men #1 (1975) & X-Men '97",
        era: "Bronze Age → Eternal Storm",
        summary: "Descended from an ancient line of African mystic priestesses, orphan Ororo Munroe was worshipped as a weather goddess across East Africa before Professor X recruited her into the X-Men. An Omega-level atmokinetic, she commands lightning, hurricanes, pressure fronts, and even cosmic solar winds."
      },
      stats: { strength: 42, speed: 74, durability: 58, intelligence: 84, energy: 97, combat: 88 },
      powers: [
        { name: "Omega Atmokinesis", category: "Energy", description: "Generates global blizzards, hydrogen lightning, flash floods, and solar-wind storms in space.", rating: 98 },
        { name: "Pressure & Thermal Control", category: "Offense", description: "Crushes internal ear drums, strips oxygen from lungs, or flash-freezes volcanic craters.", rating: 95 },
        { name: "Wind-Riding Flight", category: "Mobility", description: "Manipulates jet streams to soar effortlessly at supersonic speeds above thunderstorms.", rating: 84 },
        { name: "Expert Thief & Knife Fighter", category: "Combat", description: "Defeated Cyclops and Callisto cleanly in unarmed and blade duels without using powers.", rating: 88 },
        { name: "Mystic Bloodline Potential", category: "Magic", description: "Inherits latent magical heritage connected to Oshtur and the Elder Goddesses.", rating: 80 }
      ],
      strongestForm: {
        name: "Herald of Eternity / Stormcaster Goddess",
        source: "X-Men: Red / Storm Vol. 4 (2024)",
        powerScale: "High Multiversal Cosmic Goddess",
        description: "Armed with the enchanted Asgardian hammer Stormcaster—and recently chosen as the mortal avatar of Eternity itself—Ororo controls elemental weather across entire galaxies, heals dying moons, and directly opposes primal Oblivion-tier abstracts.",
        statsBoost: { strength: 92, speed: 95, durability: 96, intelligence: 92, energy: 100, combat: 94 }
      },
      feats: [
        "Beat Callisto and Cyclops cleanly while stripped completely of all mutant powers.",
        "Created cosmic solar storms inside deep space to disable Brood starships.",
        "Reigned as Regent of Mars (Arakko) and defeated Vulcan in single combat."
      ]
    },
    {
      id: "nightcrawler",
      name: "Nightcrawler",
      alias: "Kurt Wagner",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Street",
      tagline: "Swashbuckling Teleporting Acrobatic X-Man",
      imageUrl: "assets/characters/nightcrawler.svg",
      theme: { primary: "#6366f1", secondary: "#0476f2", accent: "#a5b4fc", bgDark: "#08081c", emblem: "bamf", monogram: "NC" },
      origin: {
        sourceMedia: "Comics · Giant-Size X-Men #1 (1975) & X2 / X-Men '97",
        era: "Bronze Age → Modern",
        summary: "Born in Bavaria with indigo fur, a prehensile tail, and demonic features yet possessing the warmest heart on the team, circus acrobat Kurt Wagner was rescued from an angry mob by Professor X. Blinking through the Brimstone Dimension in puffs of sulfur, he fights with boundless joy and fencing finesse."
      },
      stats: { strength: 38, speed: 84, durability: 48, intelligence: 76, energy: 56, combat: 90 },
      powers: [
        { name: "Brimstone Teleportation", category: "Mobility", description: "Blinks miles instantaneously in rapid chains, disorienting speedsters and phasing past barriers.", rating: 93 },
        { name: "Wall-Crawling & Hyper-Agility", category: "Physical", description: "Three-fingered hands and feet cling effortlessly to ceilings while chaining circus flips.", rating: 88 },
        { name: "Master Swashbuckler", category: "Combat", description: "Fences with twin cutlasses plus a third blade gripped deftly by his prehensile tail.", rating: 90 },
        { name: "Shadow Camouflage", category: "Defense", description: "Blends seamlessly into dark corners, becoming practically invisible in dim light.", rating: 82 },
        { name: "Unbreakable Faith & Heart", category: "Mental", description: "Stays fearless against demons, Bastion, and literal Hellish threats.", rating: 90 }
      ],
      strongestForm: {
        name: "Uncanny Spider-Man / Hopesword Nightcrawler",
        source: "X-Men: Blue & Uncanny Spider-Man (2023)",
        powerScale: "Omega-Tier Mystic Teleporter",
        description: "Armed with the enchanted Hopesword forged from his soul—and unleashing full Brimstone teleport range across continents without fatigue—Kurt can sever demonic magic, blink giant kaiju into orbit, and solo entire Sentinel strike teams effortlessly.",
        statsBoost: { strength: 58, speed: 94, durability: 72, intelligence: 84, energy: 86, combat: 96 }
      },
      feats: [
        "Infiltrated the White House alone against armed Secret Service agents in X2.",
        "Teleported Bastion's arm cleanly inside his own chest to save Hope Summers.",
        "Dueling parity against Wolverine, Silver Samurai, and Azazel with three swords."
      ]
    },
    {
      id: "beast",
      name: "Beast",
      alias: "Dr. Henry 'Hank' McCoy",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "Acrobatic Genius Biochemist of the X-Men",
      imageUrl: "assets/characters/beast.svg",
      theme: { primary: "#0476f2", secondary: "#3b82f6", accent: "#93c5fd", bgDark: "#060e20", emblem: "atom-paw", monogram: "BM" },
      origin: {
        sourceMedia: "Comics · X-Men #1 (1963) & X-Men Animated / Films",
        era: "Silver Age → Modern",
        summary: "Born with enlarged hands, feet, and superhuman agility due to his father's radiation exposure, gentle literary genius Hank McCoy joined Professor X's original X-Men. After a self-tested serum gave him blue fur and fang-like ferocity, he balanced booming physical power with one of Marvel's top eight intellects."
      },
      stats: { strength: 64, speed: 62, durability: 66, intelligence: 96, energy: 24, combat: 80 },
      powers: [
        { name: "Superhuman Simian Agility", category: "Mobility", description: "Performs impossible leaps and ceiling acrobatics despite weighing over 400 pounds.", rating: 82 },
        { name: "Genius Biochemist & Geneticist", category: "Intellect", description: "Cured the Legacy Virus, perfected time-travel collars, and rivals Reed Richards in biology.", rating: 96 },
        { name: "Beast Strength & Claws", category: "Physical", description: "Lifts 10+ tons, bends solid steel bars, and rends armored plating with razor talons.", rating: 66 },
        { name: "Enhanced Senses & Healing", category: "Defense", description: "Acute scent and hearing track invisible threats while mending broken bones rapidly.", rating: 68 },
        { name: "X-Men / Avengers Veteran", category: "Combat", description: "Combines acrobatic wrestling, furious claw swipes, and calculated science traps.", rating: 80 }
      ],
      strongestForm: {
        name: "Dark Beast / Krakoa X-Force Director",
        source: "Age of Apocalypse & X-Force (2020)",
        powerScale: "Omega-Intellect Bio-Warfare Threat",
        description: "Casting aside all ethical restraints as Dark Beast—or commanding Krakoa's covert weapons arsenal including Wolverine clone legions and bio-viruses—Hank proves that his hyper-intellect paired with zero moral limits can topple entire mutant nations.",
        statsBoost: { strength: 76, speed: 70, durability: 78, intelligence: 99, energy: 58, combat: 86 }
      },
      feats: [
        "Engineered the cure for the deadly mutant Legacy Virus.",
        "Pulled the original five X-Men forward in time from the past.",
        "Served with distinction across the X-Men, Defenders, and Avengers."
      ]
    },
    {
      id: "gambit",
      name: "Gambit",
      alias: "Remy LeBeau · The Ragin' Cajun",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Street",
      tagline: "Charming Master Thief With Explosive Kinetic Cards",
      imageUrl: "assets/characters/gambit.svg",
      theme: { primary: "#ec4899", secondary: "#7c3aed", accent: "#f9a8d4", bgDark: "#140718", emblem: "ace-card", monogram: "GB" },
      origin: {
        sourceMedia: "Comics · Uncanny X-Men #266 (1990) & X-Men '97 / Deadpool & Wolverine",
        era: "Modern Age",
        summary: "Abandoned in New Orleans and raised by the Thieves Guild, suave rogue Remy LeBeau harnessed the mutant gift of converting potential energy into explosive kinetic charges. Turning his life around after rescuing young Storm, he fights beside the X-Men—and loves Rogue across every hardship."
      },
      stats: { strength: 42, speed: 62, durability: 48, intelligence: 78, energy: 82, combat: 88 },
      powers: [
        { name: "Kinetic Charging (Cards & Staff)", category: "Energy", description: "Transforms playing cards, walls, or adamantium into devastating crimson-pink explosions.", rating: 84 },
        { name: "Bo-Staff & Savate Mastery", category: "Combat", description: "Graceful, deadly combatant wielding a telescoping adamantium/titanium fighting staff.", rating: 88 },
        { name: "Hypnotic Cajun Charm", category: "Mental", description: "Subtle psi-charged voice sways guards and softens hostile targets effortlessly.", rating: 76 },
        { name: "Master Thief & Agility", category: "Mobility", description: "Reflexive acrobatic speed augmented by subtle static interference against telepaths.", rating: 84 },
        { name: "Streetwise Escape Artist", category: "Intellect", description: "Outwits Guild assassins, Marauders, and high-security traps on instinct.", rating: 80 }
      ],
      strongestForm: {
        name: "New Sun (Unleashed Omega Gambit)",
        source: "Gambit Vol. 3 #16–24 (2000)",
        powerScale: "Planetary / Omega Kinetic Entity",
        description: "Before Mr. Sinister surgically trimmed his brain to limit his power, Remy possessed raw Omega-level kinetic supremacy. His alternate self 'New Sun' accidentally incinerated his entire planet's crust by charging molecules at a distance—flying across energy lines and vaporizing Phoenix-level threats.",
        statsBoost: { strength: 74, speed: 92, durability: 88, intelligence: 86, energy: 99, combat: 94 }
      },
      feats: [
        "Sacrificed himself in X-Men '97 to blow up the colossal Wild Sentinel on Genosha.",
        "Charged and detonated Gladiator's own armor from point-blank range.",
        "Defeated Bullseye, Daken, and entire Guild hit squads while joking effortlessly."
      ]
    },

    /* ================= MARVEL FANTASTIC FOUR & COSMIC (11) ================= */
    {
      id: "mister-fantastic",
      name: "Mister Fantastic",
      alias: "Dr. Reed Richards",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "Smartest Man Alive & Leader of the Fantastic Four",
      imageUrl: "assets/characters/mister-fantastic.svg",
      theme: { primary: "#0476f2", secondary: "#e2e8f0", accent: "#60a5fa", bgDark: "#061124", emblem: "four-circle", monogram: "4" },
      origin: {
        sourceMedia: "Comics · Fantastic Four #1 (1961) & Secret Wars (2015)",
        era: "Silver Age → Modern",
        summary: "Child prodigy Reed Richards built his first experimental starship before the space race finished, taking Sue Storm, Johnny Storm, and Ben Grimm aboard. Struck by cosmic rays, his body became infinitely malleable—and his unmatched intellect went on to solve multiversal crises for decades."
      },
      stats: { strength: 64, speed: 58, durability: 82, intelligence: 100, energy: 46, combat: 72 },
      powers: [
        { name: "Supreme Marvel Intellect", category: "Intellect", description: "Recognized as the smartest mortal scientist in Marvel; builds Ultimate Nullifiers and cosmic bridges.", rating: 100 },
        { name: "Hyper-Elastic Physiology", category: "Physical", description: "Stretches miles, wraps giants like Thing, flattens under doors, and cushions explosive blasts.", rating: 84 },
        { name: "Impact & Energy Absorption", category: "Defense", description: "Elastic flesh bounces off heavy blows, bullets, and even dissipates extreme kinetic shockwaves.", rating: 82 },
        { name: "Dimensional Bridge Tech", category: "Tech", description: "Invented Unstable Molecules, Negative Zone portals, and the multiversal Future Foundation.", rating: 99 },
        { name: "Strategic Leadership", category: "Combat", description: "Defeats Galactus and Doctor Doom not with punches, but impossible eleventh-hour science.", rating: 88 }
      ],
      strongestForm: {
        name: "Ultimate Nullifier Reed / The Maker (1610)",
        source: "Secret Wars #9 (2015) & Fantastic Four #604",
        powerScale: "Multiversal Architect",
        description: "After stripping God Emperor Doom of the Beyonders' omnipotence, Reed rebuilt the entire Marvel Multiverse alongside his son Franklin Richards. His dark mirror 'The Maker' evolved a multi-brain dome intellect capable of outsmarting entire cosmic empires and engineering new timelines.",
        statsBoost: { strength: 80, speed: 78, durability: 94, intelligence: 100, energy: 99, combat: 84 }
      },
      feats: [
        "Drove off Galactus by threatening him with the Ultimate Nullifier.",
        "Rebuilt the Eighth Cosmos Multiverse after Secret Wars #9.",
        "Engineered solutions to stop Celestials, Beyonders, and the Builders."
      ]
    },
    {
      id: "invisible-woman",
      name: "Invisible Woman",
      alias: "Susan 'Sue' Storm-Richards",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Omega",
      tagline: "Strongest Powerhouse of the Fantastic Four",
      imageUrl: "assets/characters/invisible-woman.svg",
      theme: { primary: "#38bdf8", secondary: "#0476f2", accent: "#e0f2fe", bgDark: "#061426", emblem: "shield-orb", monogram: "IW" },
      origin: {
        sourceMedia: "Comics · Fantastic Four #1 (1961) & Malice Arc",
        era: "Silver Age → Modern",
        summary: "Gaining mastery over light refraction and invisible hyperspace forcefields from the same cosmic storm as her brother and Reed, Sue Storm grew from a quiet teammate into the formidable heart and deadliest defensive/offensive powerhouse of the Fantastic Four."
      },
      stats: { strength: 48, speed: 64, durability: 96, intelligence: 84, energy: 95, combat: 76 },
      powers: [
        { name: "Hyperspace Forcefields", category: "Defense", description: "Barriers withstand blows from World War Hulk, Sentry, Galactus blasts, and Celestial beams.", rating: 98 },
        { name: "Complete Light Invisibility", category: "Mobility", description: "Turns herself, allies, entire ships, or enemy retinas completely invisible at will.", rating: 94 },
        { name: "Internal Bubble Precision", category: "Offense", description: "Can expand microscopic force bubbles inside arteries or brains—a lethal check on virtually any god.", rating: 99 },
        { name: "Telekinetic Constructs", category: "Energy", description: "Shapes crushing rams, stairways, slicing discs, and flight platforms out of solid energy.", rating: 92 },
        { name: "Team Anchor & Tactician", category: "Intellect", description: "Keeps the Fantastic Four calm and decisive against terrifying cosmic threats.", rating: 86 }
      ],
      strongestForm: {
        name: "Unrestrained Malice / Celestial-Piercing Sue",
        source: "Fantastic Four #280 & #400 (1995)",
        powerScale: "Cosmic Defense & Offense",
        description: "When Doctor Doom and Psycho-Man shattered her moral inhibitions as Malice, Sue effortlessly dropped the entire Fantastic Four and Avengers. Later, she directly pierced Exitar the Celestial's armor—proving her forcefields tap cosmic hyperspace itself.",
        statsBoost: { strength: 72, speed: 80, durability: 100, intelligence: 88, energy: 99, combat: 88 }
      },
      feats: [
        "Literally punctured the outer shell of Exitar the Celestial using her forcefield energy.",
        "Held back blasts from an angry Galactus and trapped Wolverine and Hulk in bubbles.",
        "Soloed the entire Avengers roster briefly while protecting her children."
      ]
    },
    {
      id: "human-torch",
      name: "Human Torch",
      alias: "Johnny Storm",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "Hot-Headed Aerial Ace Burning at Supernova Heat",
      imageUrl: "assets/characters/human-torch.svg",
      theme: { primary: "#f97316", secondary: "#ef4444", accent: "#fde047", bgDark: "#1a0804", emblem: "flame", monogram: "HT" },
      origin: {
        sourceMedia: "Comics · Fantastic Four #1 (1961) & Fantastic Four Films",
        era: "Silver Age → Modern",
        summary: "Thrill-seeking teen Johnny Storm snuck aboard Reed Richards' experimental spaceship alongside his sister Sue and emerged bathed in living plasma. Shouting 'Flame On!', he ignites skies, outruns fighter jets, and channels supernova temperatures that vaporize alien armadas."
      },
      stats: { strength: 52, speed: 86, durability: 70, intelligence: 72, energy: 94, combat: 72 },
      powers: [
        { name: "Living Plasma Ignition", category: "Energy", description: "Surrounds body in searing fire immune to extreme heat while projecting fiery projectiles.", rating: 94 },
        { name: "Supernova Flash Release", category: "Offense", description: "Expels 1,000,000°F omnidirectional bursts hot enough to rival the surface of stars.", rating: 96 },
        { name: "Heat Absorption & Manipulation", category: "Defense", description: "Drains roaring infernos and redirects hostile fire attacks harmlessly into outer space.", rating: 88 },
        { name: "Supersonic Fire Flight", category: "Mobility", description: "Blazes through atmospheres effortlessly leaving glowing contrails and dazzling decoys.", rating: 86 },
        { name: "Mechanical & Piloting Instinct", category: "Intellect", description: "Gifted hot-rod mechanic and instinctive aerial stunt fighter.", rating: 74 }
      ],
      strongestForm: {
        name: "Cosmic Rod Human Torch (Lord of the Negative Zone)",
        source: "FF Vol. 1 #17–19 (2012) & Fantastic Four #600",
        powerScale: "Cosmic Annihilation Commander",
        description: "After dying and reviving in the Negative Zone to defeat Annihilus himself, Johnny seized the Cosmic Control Rod—commanding the massive Annihilation Wave armada and multiplying his plasma energy far beyond planetary devastation.",
        statsBoost: { strength: 82, speed: 94, durability: 90, intelligence: 80, energy: 99, combat: 84 }
      },
      feats: [
        "Defeated Annihilus and commanded the entire Annihilation Wave horde.",
        "Burned straight through Ultron's titanium chassis and stunned the Sentry.",
        "Maintained a blinding supernova flare capable of scorching a moon's surface."
      ]
    },
    {
      id: "the-thing",
      name: "The Thing",
      alias: "Benjamin J. Grimm",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "The Ever-Lovin' Blue-Eyed Heart of Yancy Street",
      imageUrl: "assets/characters/the-thing.svg",
      theme: { primary: "#d97706", secondary: "#78350f", accent: "#fbbf24", bgDark: "#140d05", emblem: "rock-fist", monogram: "BG" },
      origin: {
        sourceMedia: "Comics · Fantastic Four #1 (1961) & Fantastic Four Classics",
        era: "Silver Age → Modern",
        summary: "Fearless test pilot Ben Grimm agreed to fly Reed's unproven ship despite misgivings and paid the highest price—his body hardened permanently into craggy orange stone. Though robbed of a normal appearance, his booming heart, grit, and unstoppable punches make him Marvel's ultimate underdog brawler."
      },
      stats: { strength: 92, speed: 52, durability: 95, intelligence: 76, energy: 18, combat: 88 },
      powers: [
        { name: "Rocky Super-Strength", category: "Physical", description: "Rivals Hulk and Thor in extended brawls; lifts massive tankers and crushes hydraulic presses.", rating: 92 },
        { name: "Craggy Armored Hide", category: "Defense", description: "Shrugs off missiles, magma, cosmic energy bursts, and enraged punches from Champion.", rating: 95 },
        { name: "Legendary Unbreakable Grit", category: "Mental", description: "Refuses to fall even when battered by gods—earning the Champion of the Universe's respect.", rating: 99 },
        { name: "Yancy Street Boxing & Wrestling", category: "Combat", description: "Veteran fighter combining street toughness, wrestling leverage, and pinpoint haymakers.", rating: 88 },
        { name: "Ace Astronaut Pilot", category: "Intellect", description: "Former Air Force colonel and NASA test pilot fluent in spacecraft engineering.", rating: 78 }
      ],
      strongestForm: {
        name: "Angrir: Breaker of Souls (Fear Itself Hammer)",
        source: "Fear Itself #3–6 (2011)",
        powerScale: "Asgardian Worthy Heavyweight",
        description: "After grasping one of Cul Borson's enchanted Asgardian hammers, Ben transformed into Angrir, Breaker of Souls—clad in dark Uru armor and wielding colossal mystic strength that shattered Avengers Tower and forced Red Hulk to retreat in sheer terror.",
        statsBoost: { strength: 98, speed: 74, durability: 98, intelligence: 76, energy: 86, combat: 92 }
      },
      feats: [
        "Defeated the Immortal Hulk once after shattering his own arm in the decisive haymaker.",
        "Earned a forfeit from the Elder of the Universe Champion purely through refusal to quit.",
        "Held down the massive weight of an exploding oil rig and fought Namor underwater."
      ]
    },
    {
      id: "star-lord",
      name: "Star-Lord",
      alias: "Peter Jason Quill",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "Legendary Outlaw & Captain of the Guardians",
      imageUrl: "assets/characters/star-lord.svg",
      theme: { primary: "#e62429", secondary: "#f5b841", accent: "#38bdf8", bgDark: "#14090c", emblem: "star-mask", monogram: "SL" },
      origin: {
        sourceMedia: "Comics · Marvel Preview #4 (1976) & MCU Guardians Trilogy",
        era: "Bronze Age → Modern",
        summary: "Born to a human mother and the Spartax alien emperor J'son—or the Celestial Ego in film lore—Missouri kid Peter Quill swept into deep space where he forged a ragtag family of outlaws. Armed with jet-boots, plasma blasters, and dazzling audacity, Star-Lord saves the galaxy with style."
      },
      stats: { strength: 44, speed: 58, durability: 52, intelligence: 82, energy: 68, combat: 84 },
      powers: [
        { name: "Element Guns (Plasma/Ice/Fire)", category: "Offense", description: "Signature dual Spartax blasters channel fire, lightning, water, and earth bursts.", rating: 78 },
        { name: "Cyber-Helmet & Jet-Boots", category: "Mobility", description: "Instant oxygen shield, HUD tactical scanner, and agile zero-G maneuver thrusters.", rating: 76 },
        { name: "Outlaw Improvisation & Tactics", category: "Intellect", description: "Talks his way out of executions and outsmarts Titans with wild distraction gambits.", rating: 84 },
        { name: "Master Gunslinger & Pilot", category: "Combat", description: "Pilots the Milano effortlessly through asteroid storms while quick-drawing aliens.", rating: 84 },
        { name: "Spartax / Celestial Heritage", category: "Defense", description: "Superior endurance survives vacuum exposure and direct Power Stone surge briefly.", rating: 64 }
      ],
      strongestForm: {
        name: "Master of the Sun (Cosmic Star-Lord)",
        source: "Guardians of the Galaxy Vol. 6 #9–18 (2020–2021)",
        powerScale: "Cosmic Herald / Olympian Slayer",
        description: "After spending 140 years trapped in the mystic realm of Morinus unlocking the true cosmic power of the Element Gun, Peter ascended as Master of the Sun—absorbing a literal black hole portal, summoning twin suns, and defeating the dark Olympian gods single-handedly.",
        statsBoost: { strength: 84, speed: 90, durability: 88, intelligence: 88, energy: 96, combat: 92 }
      },
      feats: [
        "Held the raw Power Stone long enough to destroy Ronan the Accuser.",
        "Trapped dark Olympian gods inside a cosmic sun burst as Master of the Sun.",
        "Outmaneuvered Ego, Korvac, and Annihilation Wave captains repeatedly."
      ]
    },
    {
      id: "gamora",
      name: "Gamora",
      alias: "Deadliest Woman in the Galaxy",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "Cybernetic Assassin Turned Guardian of the Cosmos",
      imageUrl: "assets/characters/gamora.svg",
      theme: { primary: "#10b981", secondary: "#ec4899", accent: "#6ee7b7", bgDark: "#06140e", emblem: "twin-blade", monogram: "GM" },
      origin: {
        sourceMedia: "Comics · Strange Tales #180 (1975) & MCU Guardians Trilogy",
        era: "Bronze Age → Modern",
        summary: "Sole survivor of the Zen-Whoberis race massacred by the Universal Church of Truth—or Thanos in MCU canon—Gamora was adopted and cybernetically rebuilt by the Mad Titan into a lethal warrior. Breaking free from Thanos' shadow, she guards the cosmos alongside Adam Warlock and the Guardians."
      },
      stats: { strength: 74, speed: 78, durability: 76, intelligence: 82, energy: 36, combat: 97 },
      powers: [
        { name: "Thanos Cybernetic Enhancements", category: "Physical", description: "Skeleton and tissue reinforced to lift heavy starship plates and survive alien gravity.", rating: 78 },
        { name: "Master Galactic Assassin", category: "Combat", description: "Trained in 83% of all known alien martial arts—feared even by cosmic gladiators.", rating: 97 },
        { name: "Godslayer Blade Mastery", category: "Artifact", description: "Wields a mystical sword forged to carve through planetary armor and cosmic hides.", rating: 88 },
        { name: "Accelerated Healing & Agility", category: "Defense", description: "Recovers from lethal gas, burns, and shrapnel strikes far faster than baseline aliens.", rating: 76 },
        { name: "Stealth & Tactical Espionage", category: "Intellect", description: "Infiltrates high-security Kree dreadnoughts and Thanos' personal Sanctuaries.", rating: 85 }
      ],
      strongestForm: {
        name: "Requiem (Full Infinity-Stone Armor)",
        source: "Infinity Wars #1–6 (2018)",
        powerScale: "Multiversal Reality Fold",
        description: "Claiming the Power Stone and forging armor infused with the complete Infinity Stones as Requiem, Gamora effortlessly slew Thanos in one swing, folded the entire universe in half into 'Warp World,' and battled the combined Avengers and Guardians simultaneously.",
        statsBoost: { strength: 98, speed: 97, durability: 98, intelligence: 92, energy: 100, combat: 99 }
      },
      feats: [
        "Decapitated Thanos directly with a single blade swing during Infinity Wars.",
        "Routinely slices through entire platoons of Badoon and Kree commandos solo.",
        "Held her own in close duels against Ronan, Nebula, and Angela."
      ]
    },
    {
      id: "drax",
      name: "Drax the Destroyer",
      alias: "Arthur Douglas · Bane of Thanos",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "Relentless Berserker Forged for One Purpose",
      imageUrl: "assets/characters/drax.svg",
      theme: { primary: "#16a34a", secondary: "#dc2626", accent: "#4ade80", bgDark: "#07140b", emblem: "twin-daggers", monogram: "DX" },
      origin: {
        sourceMedia: "Comics · Iron Man #55 (1973) & MCU Guardians Trilogy",
        era: "Bronze Age → Modern",
        summary: "When Thanos killed human musician Arthur Douglas' family, cosmic entity Kronos placed Arthur's soul into a powerful emerald warrior body engineered to hunt the Mad Titan forever. Armed with twin blades, volcanic fury, and deadpan literal humor, Drax fights beside the Guardians."
      },
      stats: { strength: 90, speed: 70, durability: 91, intelligence: 58, energy: 46, combat: 88 },
      powers: [
        { name: "Titan-Hunter Strength", category: "Physical", description: "Overpowers Chitauri beasts, tears down blast doors, and punched clean through Thanos' chest.", rating: 90 },
        { name: "Immense Skin Durability", category: "Defense", description: "Survives orbital reentry crashes, direct artillery impacts, and brutal bludgeoning unphased.", rating: 91 },
        { name: "Twin Combat Knives", category: "Combat", description: "Relentless whirlwind blade specialist slicing through armored swarms with zero hesitation.", rating: 88 },
        { name: "Cosmic Sense (Thanos-Link)", category: "Sensory", description: "Detects Thanos' location across light-years and locks onto threats with lethal focus.", rating: 76 },
        { name: "Oxygen-Free Endurance", category: "Defense", description: "Fights relentlessly for days without tiring, bleeding out, or needing air.", rating: 84 }
      ],
      strongestForm: {
        name: "Classic Cosmic Drax (Power Gem / Energy Blasts)",
        source: "Infinity Watch & Annihilation (2006)",
        powerScale: "Cosmic Heavyweight Brawler",
        description: "In his classic cosmic body empowered by Kronos and briefly wielding the Power Gem, Drax traded blows head-to-head with Hulk, Silver Surfer, and Annihilus—firing cosmic energy beams and surviving planetary blasts before famously ripping Thanos' heart out during Annihilation.",
        statsBoost: { strength: 98, speed: 88, durability: 97, intelligence: 68, energy: 92, combat: 92 }
      },
      feats: [
        "Literally punched straight through Thanos' back and tore out his heart in Annihilation.",
        "Slaughtered an entire Kree prison blockade in Annihilation: Conquest.",
        "Shrugged off orbital crash-landing straight through dense alien forests laughing."
      ]
    },
    {
      id: "rocket-raccoon",
      name: "Rocket Raccoon",
      alias: "Subject 89P13 · Chief Engineer",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Street",
      tagline: "Trigger-Happy Cybernetic Genius With Big Guns",
      imageUrl: "assets/characters/rocket-raccoon.svg",
      theme: { primary: "#f97316", secondary: "#64748b", accent: "#fbbf24", bgDark: "#140d08", emblem: "crosshair", monogram: "RR" },
      origin: {
        sourceMedia: "Comics · Marvel Preview #7 (1976) & MCU Guardians Vol. 3",
        era: "Bronze Age → Modern",
        summary: "Cybernetically and genetically uplifted by alien experimenters on Halfworld—or the ruthless High Evolutionary—Rocket endured agonizing trauma to emerge as the galaxy's slickest pilot, tactician, and improvisational weaponsmith. Never call him a raccoon unless you want a Hadron Enforcer aimed at you."
      },
      stats: { strength: 30, speed: 64, durability: 42, intelligence: 94, energy: 78, combat: 84 },
      powers: [
        { name: "Improvised Weapons Genius", category: "Intellect", description: "Builds moon-shattering cannons out of junkyard scrap, batteries, and spare ship wiring.", rating: 96 },
        { name: "Heavy Ordnance Arsenal", category: "Offense", description: "Wields Hadron Enforcers, plasma mini-guns, anti-gravity mines, and plasma grenades.", rating: 88 },
        { name: "Ace Starship Pilot", category: "Mobility", description: "Threads needle-thin asteroid mazes and dogfights massive Kree armadas effortlessly.", rating: 90 },
        { name: "Hyper-Senses & Agility", category: "Sensory", description: "Small frame, lightning reflexes, sharp teeth, and keen nocturnal tracking instincts.", rating: 80 },
        { name: "Guerilla Ambush Tactics", category: "Combat", description: "Traps entire Ravager platoons with hilarious yet ruthless battlefield setups.", rating: 86 }
      ],
      strongestForm: {
        name: "Warlord Rocket (Exosuit + Hadron Enforcer)",
        source: "Annihilation: Conquest & Guardians Vol. 3",
        powerScale: "Starship-Busting Tactician",
        description: "Armed with his signature moon-cracking Hadron Enforcer, custom mech-suits, and strategic command of the entire Guardians fleet, Rocket punches absurdly far above his size—designing orbital weapons that briefly stagger cosmic titans like Ronan and Thanos.",
        statsBoost: { strength: 68, speed: 78, durability: 76, intelligence: 98, energy: 94, combat: 90 }
      },
      feats: [
        "Built the Hadron Enforcer—a handheld gun capable of blowing up a moon.",
        "Outsmarted the High Evolutionary and rescued thousands of caged creatures.",
        "Booby-trapped an entire forest alone to humiliate Yondu's Ravagers."
      ]
    },
    {
      id: "groot",
      name: "Groot",
      alias: "Flora Colossus of Planet X",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "Gentle Giant Tree-Monarch — 'I Am Groot'",
      imageUrl: "assets/characters/groot.svg",
      theme: { primary: "#65a30d", secondary: "#78350f", accent: "#a3e635", bgDark: "#0c1406", emblem: "leaf-crown", monogram: "G" },
      origin: {
        sourceMedia: "Comics · Tales to Astonish #13 (1960) & MCU Guardians Trilogy",
        era: "Silver Age → Modern",
        summary: "Exiled from the Flora Colossi of Planet X for showing mercy to innocent mammals, gentle monarch Groot forged an unbreakable brotherhood with Rocket Raccoon. Though speaking only three words, his towering strength, sprouting shields, and sacrificial courage anchor the Guardians."
      },
      stats: { strength: 88, speed: 44, durability: 92, intelligence: 72, energy: 40, combat: 78 },
      powers: [
        { name: "Flora Colossus Regeneration", category: "Defense", description: "Regrows an entire body cleanly from a single surviving twig or splinter in water.", rating: 96 },
        { name: "Tendril & Size Expansion", category: "Physical", description: "Extends wooden limbs into giant bridges, shields, impaling spears, or soaring canopies.", rating: 88 },
        { name: "Fire & Impact Resistance", category: "Defense", description: "Dense alien timber shrugs off blasts, bullets, and even survives orbital crashes.", rating: 90 },
        { name: "Bioluminescent Spores", category: "Energy", description: "Generates soothing light clouds and controls surrounding plant life defensively.", rating: 64 },
        { name: "Genius Royal Lineage", category: "Intellect", description: "Surprisingly gifted in quasi-dimensional super-positional engineering beneath simple words.", rating: 74 }
      ],
      strongestForm: {
        name: "Grootfall / King Groot (Planet X Ascended)",
        source: "Guardians of the Galaxy Vol. 7 (2023)",
        powerScale: "Planetary Terraforming Entity",
        description: "Fully unleashing his Flora Colossus hive-potential as 'Grootfall,' Groot swelled to swallow entire worlds in roaming forest roots—growing starship-sized limbs capable of tearing apart moons and reshaping entire ecosystems effortlessly.",
        statsBoost: { strength: 97, speed: 68, durability: 98, intelligence: 84, energy: 86, combat: 84 }
      },
      feats: [
        "Wove an indestructible wooden sphere absorbing a massive falling starship crash.",
        "Fought Thor, Hulk, and Annihilation Wave hordes in classic comic battles.",
        "Rescued his entire team by regrowing seamlessly from a single twig."
      ]
    },
    {
      id: "adam-warlock",
      name: "Adam Warlock",
      alias: "Him · Avatar of Life",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Multiversal",
      tagline: "Perfected Golden Being & Master of the Soul Gem",
      imageUrl: "assets/characters/adam-warlock.svg",
      theme: { primary: "#eab308", secondary: "#dc2626", accent: "#fde047", bgDark: "#161005", emblem: "soul-gem", monogram: "AW" },
      origin: {
        sourceMedia: "Comics · Fantastic Four #66 (1967) & Infinity Gauntlet (1991)",
        era: "Silver Age → Modern",
        summary: "Engineered by the Enclave as the perfect artificial human—simply called 'Him'—Adam Warlock rebelled against his cruel creators and soared into space, where the High Evolutionary gifted him the Soul Gem. Forever balancing light against his dark future self Magus, Adam led the defeat of Thanos."
      },
      stats: { strength: 88, speed: 92, durability: 90, intelligence: 94, energy: 97, combat: 82 },
      powers: [
        { name: "Quantum Magic & Cosmic Energy", category: "Energy", description: "Channeling golden soul blasts, teleports, shields, and dimensional rifts rivaling Silver Surfer.", rating: 97 },
        { name: "Soul Gem Resonance", category: "Artifact", description: "Reads souls, heals minds, enters Soulworld, and resists reality manipulation uniquely.", rating: 96 },
        { name: "Regenerative Cocoon Rebirth", category: "Defense", description: "Spins a near-indestructible golden cocoon whenever killed, emerging stronger and evolved.", rating: 95 },
        { name: "Superhuman Flight & Speed", category: "Mobility", description: "Crosses deep galactic sectors faster than light without needing life support.", rating: 92 },
        { name: "Cosmic Strategist", category: "Intellect", description: "Outmaneuvered Thanos, Mephisto, and Eternity to claim and balance the Infinity Gauntlet.", rating: 94 }
      ],
      strongestForm: {
        name: "Living Tribunal Adam Warlock (Infinity Relativity)",
        source: "Thanos: The Infinity Relativity / Finale (2015–2016)",
        powerScale: "Outerversal / Second-in-Command of Marvel",
        description: "After an alternate Adam Warlock merged with the totality of his universe's reality and received supreme judgment from The One Above All himself, he was officially appointed the new Living Tribunal—charged with maintaining cosmic law across the entire Multiverse.",
        statsBoost: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 92 }
      },
      feats: [
        "Masterminded the downfall of Thanos while the Titan held the Infinity Gauntlet.",
        "Ascended to become the new Living Tribunal across all realities.",
        "Destroyed his dark empire self, the Magus, across tangled time loops."
      ]
    },
    {
      id: "nova",
      name: "Nova",
      alias: "Richard Rider · Nova Prime",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "The Human Rocket & Living Host of the Xandarian Worldmind",
      imageUrl: "assets/characters/nova.svg",
      theme: { primary: "#eab308", secondary: "#0476f2", accent: "#fde047", bgDark: "#061124", emblem: "nova-star", monogram: "NV" },
      origin: {
        sourceMedia: "Comics · The Man Called Nova #1 (1976) & Annihilation (2006)",
        era: "Bronze Age → Modern",
        summary: "Ordinary Hempstead teenager Richard Rider was chosen at random by the dying Xandarian Centurion Rhomann Dey to inherit the golden helmet of the Nova Corps. When Annihilus wiped out Xandar during Annihilation, Richard absorbed the ENTIRE Nova Force and Xandarian Worldmind—becoming Nova Prime."
      },
      stats: { strength: 90, speed: 94, durability: 92, intelligence: 84, energy: 94, combat: 84 },
      powers: [
        { name: "Full Nova Force Conduit", category: "Energy", description: "Fires gravimetric star-level plasma beams and protective shields from pure cosmic power.", rating: 94 },
        { name: "Xandarian Worldmind AI", category: "Intellect", description: "Instant access to the sum total of Xandarian galactic history, science, and war strategy.", rating: 90 },
        { name: "Hyperspace Stargate Flight", category: "Mobility", description: "Opens cosmic wormholes across light-years and flies cleanly faster than starfighters.", rating: 94 },
        { name: "Gravimetric Super-Strength", category: "Physical", description: "Hurls starships, withstands Silver Surfer clashes, and tanks planetary detonations.", rating: 90 },
        { name: "War-Hardened Commander", category: "Combat", description: "Led the United Front against Annihilus, Cancerverse gods, and the Phalanx.", rating: 86 }
      ],
      strongestForm: {
        name: "Nova Prime (Unrestrained Worldmind + Cancerverse)",
        source: "Annihilation #6 & Thanos Imperative (2010)",
        powerScale: "High Cosmic Herald Tier",
        description: "Channeling 100% of the Nova Force simultaneously—without the Worldmind holding back—Richard tore Annihilus' insides out with his bare hands, tanked blasts from a fed Galactus, and stood shoulder-to-shoulder with Silver Surfer and Gladiator to seal the Cancerverse.",
        statsBoost: { strength: 96, speed: 98, durability: 96, intelligence: 92, energy: 98, combat: 92 }
      },
      feats: [
        "Killed Annihilus himself during Annihilation by ripping out his cosmic insides.",
        "Withstood a direct blast from Galactus and saved Earth from the Sphinx.",
        "Trapped himself inside the Cancerverse for years to keep Thanos from returning."
      ]
    },

    /* ================= MARVEL ANTIHEROES & SUPPORTING ALLIES (9) ================= */
    {
      id: "deadpool",
      name: "Deadpool",
      alias: "Wade Wilson · Merc With a Mouth",
      universe: "Marvel",
      alignment: "Antihero / Ally",
      tier: "Alpha",
      tagline: "Unkillable Wise-Cracking Assassin Who Breaks the 4th Wall",
      imageUrl: "assets/characters/deadpool.svg",
      theme: { primary: "#e62429", secondary: "#0f172a", accent: "#f87171", bgDark: "#140608", emblem: "dp-mask", monogram: "DP" },
      origin: {
        sourceMedia: "Comics · New Mutants #98 (1991) & Deadpool Film Trilogy",
        era: "Modern Age",
        summary: "Terminal-cancer mercenary Wade Wilson underwent the experimental Weapon X cure, gaining a healing factor even faster than Wolverine's at the cost of his sanity and skin. Fully aware he exists inside a comic book, he pairs dual katanas, infinite ammo, and chaos humor to save—or annoy—the universe."
      },
      stats: { strength: 48, speed: 62, durability: 95, intelligence: 76, energy: 26, combat: 94 },
      powers: [
        { name: "Hyper-Healing Factor", category: "Defense", description: "Regrows severed heads, torn spines, and vaporized limbs in seconds; immune to poisons and telepathy.", rating: 98 },
        { name: "Master Swordsman & Marksman", category: "Combat", description: "Unpredictable twin-katana blender; even Taskmaster cannot copy his chaotic fighting rhythm.", rating: 94 },
        { name: "Fourth-Wall Meta Awareness", category: "Mental", description: "Breaks narrative logic, confuses psychic invaders, and anticipates plot twists directly.", rating: 92 },
        { name: "Heavy Firearms & Teleporter", category: "Tech", description: "Packs endless pouches of grenades, desert eagles, continuity stones, and belt teleporters.", rating: 78 },
        { name: "Enhanced Reflexes & Stamina", category: "Physical", description: "Never slows down from blood loss or exhaustion mid-firefight.", rating: 72 }
      ],
      strongestForm: {
        name: "Dreadpool / Continuity Gem Deadpool",
        source: "Deadpool Kills the Marvel Universe (2012) & Deadpool #27",
        powerScale: "Meta-Narrative Threat",
        description: "Armed with the reality-rewriting Continuity Gem (or driven into cold meta-precision as Dreadpool), Wade bypassed cosmic durability completely—eliminating the Avengers, X-Men, Galactus, and literally stepping through the comic page itself to confront the writers.",
        statsBoost: { strength: 74, speed: 84, durability: 100, intelligence: 92, energy: 94, combat: 98 }
      },
      feats: [
        "Beat Taskmaster specifically because his erratic insanity defies combat prediction.",
        "Regenerated from ashes and outlasted brutal brawls with Wolverine and Cable.",
        "Saved the multiverse alongside Wolverine using Time Ripper anchors."
      ]
    },
    {
      id: "venom",
      name: "Venom",
      alias: "Eddie Brock · Lethal Protector",
      universe: "Marvel",
      alignment: "Antihero / Ally",
      tier: "Alpha",
      tagline: "Symbiote Antihero & Heir to the King in Black",
      imageUrl: "assets/characters/venom.svg",
      theme: { primary: "#f8fafc", secondary: "#0f172a", accent: "#60a5fa", bgDark: "#07090e", emblem: "symbiote", monogram: "VN" },
      origin: {
        sourceMedia: "Comics · Amazing Spider-Man #300 (1988) & King in Black (2021)",
        era: "Modern Age",
        summary: "Disgraced journalist Eddie Brock united with the alien Klyntar symbiote rejected by Spider-Man, sharing a fierce vengeance that forged Venom. Over time, Eddie evolved from Spider-Man's deadliest dark mirror into the Lethal Protector—and ultimately defeated Knull himself to claim the cosmic throne."
      },
      stats: { strength: 82, speed: 82, durability: 86, intelligence: 74, energy: 38, combat: 84 },
      powers: [
        { name: "Klyntar Symbiote Strength", category: "Physical", description: "Stronger than Spider-Man; throws armored vans, leaps skyscrapers, and snaps chains effortlessly.", rating: 82 },
        { name: "Tendrils, Blades & Webbing", category: "Offense", description: "Shapes organic shields, axes, parachutes, and infinite dark webbing directly from living mass.", rating: 85 },
        { name: "Spider-Sense Immunity", category: "Mobility", description: "Completely invisible to Peter's danger sense while mimicking wall-crawling and stealth.", rating: 90 },
        { name: "Regeneration & Camouflage", category: "Defense", description: "Heals bullets and stab wounds instantly while mimicking civilian clothes or total darkness.", rating: 86 },
        { name: "Brutal Predator Instinct", category: "Combat", description: "Ferocious grappling brawling driven by fierce symbiote synergy.", rating: 84 }
      ],
      strongestForm: {
        name: "King in Black / Enigma Force Eddie Brock",
        source: "King in Black #5 (2021) & Venom Vol. 5",
        powerScale: "High Multiversal / Cosmic Symbiote God",
        description: "Chosen by the God of Light (Enigma Force), Eddie fused Thor's hammer and Silver Surfer's board into a blinding cosmic axe to vaporize Knull into the sun—inheriting complete omniscient command over the entire Symbiote Hive-Mind across space and time.",
        statsBoost: { strength: 100, speed: 98, durability: 100, intelligence: 94, energy: 100, combat: 94 }
      },
      feats: [
        "Wielded the Enigma Force to destroy Knull and become the new King in Black.",
        "Outfought Carnage, Juggernaut (briefly), and Spider-Man repeatedly.",
        "Commands billions of symbiotes across the cosmos with his mind."
      ]
    },
    {
      id: "punisher",
      name: "Punisher",
      alias: "Frank Castle",
      universe: "Marvel",
      alignment: "Antihero / Ally",
      tier: "Street",
      tagline: "One-Man War Machine Against Organized Crime",
      imageUrl: "assets/characters/punisher.svg",
      theme: { primary: "#f8fafc", secondary: "#475569", accent: "#e2e8f0", bgDark: "#090a0d", emblem: "punish-skull", monogram: "PC" },
      origin: {
        sourceMedia: "Comics · Amazing Spider-Man #129 (1974) & Netflix Punisher Series",
        era: "Bronze Age → Modern",
        summary: "When a mob shootout in Central Park slaughtered Marine veteran Frank Castle's wife and children, the legal system failed him. Donning the stark white skull emblem, Frank waged a merciless, disciplined one-man war against cartels, killers, and villains across the entire Marvel Universe."
      },
      stats: { strength: 42, speed: 44, durability: 54, intelligence: 84, energy: 22, combat: 94 },
      powers: [
        { name: "Marine Spec-Ops Combat", category: "Combat", description: "Relentless mastery of firearms, explosives, blades, stealth traps, and close-quarters killing.", rating: 94 },
        { name: "Heavy Military Arsenal", category: "Tech", description: "Deploys stolen supervillain tech—Pumpkin Bombs, Goblin Gliders, Pym discs, and sniper rifles.", rating: 84 },
        { name: "Unbreakable Pain Tolerance", category: "Defense", description: "Endures broken ribs, gunshot wounds, and torture without ever surrendering momentum.", rating: 86 },
        { name: "Prep & Ambush Genius", category: "Intellect", description: "Systematically dismantles syndicates by mapping routines, safehouses, and psychological tells.", rating: 86 },
        { name: "Terrifying Reputation", category: "Mental", description: "Causes armed gangs—and even minor supervillains—to panic at the mere sight of the skull.", rating: 88 }
      ],
      strongestForm: {
        name: "Cosmic Ghost Rider (Frank Castle)",
        source: "Thanos #13–18 (2018) & Cosmic Ghost Rider",
        powerScale: "High Multiversal Cosmic Antihero",
        description: "In an alternate future timeline, dead Frank struck a pact with Mephisto to become Ghost Rider—then absorbed the Power Cosmic as Galactus' Herald! Riding a hellfire space-bike with the Penance Stare and chains forged from Cyttorak's bones, he fought entire future Avengers rosters for laughs.",
        statsBoost: { strength: 97, speed: 98, durability: 99, intelligence: 82, energy: 99, combat: 96 }
      },
      feats: [
        "Survived being hunted by the Avengers by out-thinking Iron Man and Spider-Man.",
        "Briefly commanded Tony Stark's upgraded War Machine armor against armies.",
        "As Cosmic Ghost Rider, fought King Thanos and rescued baby Thanos across time."
      ]
    },
    {
      id: "moon-knight",
      name: "Moon Knight",
      alias: "Marc Spector · Fist of Khonshu",
      universe: "Marvel",
      alignment: "Antihero / Ally",
      tier: "Street",
      tagline: "Avenger of the Night Clad in Silver & Madness",
      imageUrl: "assets/characters/moon-knight.svg",
      theme: { primary: "#e2e8f0", secondary: "#38bdf8", accent: "#f8fafc", bgDark: "#090c14", emblem: "crescent", monogram: "MK" },
      origin: {
        sourceMedia: "Comics · Werewolf by Night #32 (1975) & Disney+ Moon Knight",
        era: "Bronze Age → Modern",
        summary: "Betrayed and left to die beside a temple statue in Egypt, mercenary Marc Spector was resurrected by the Egyptian Moon God Khonshu to serve as his earthly Fist of Vengeance. Navigating dissociative identities including Steven Grant and Jake Lockley, he wears pure white so criminals see him coming."
      },
      stats: { strength: 52, speed: 58, durability: 68, intelligence: 80, energy: 42, combat: 93 },
      powers: [
        { name: "Lunar Phase Empowerment", category: "Physical", description: "Strength, endurance, and healing surge dramatically under bright moonlight and full moons.", rating: 72 },
        { name: "Psychic Immunity (Fractured Mind)", category: "Mental", description: "Multiple fractured alters baffle telepaths and resist supernatural possession.", rating: 88 },
        { name: "Zero Self-Preservation Brawling", category: "Combat", description: "Taskmaster refuses to mimic him because Marc prefers eating a punch just to land a deadlier one.", rating: 93 },
        { name: "Crescent Darts & Khonshu Armor", category: "Artifact", description: "Carbonadium-reinforced white suit, silver crescent blades, grapple staff, and Mooncopter.", rating: 80 },
        { name: "Khonshu Resurrection Pact", category: "Defense", description: "The Moon God repeatedly drags Marc back from the afterlife to keep fighting.", rating: 82 }
      ],
      strongestForm: {
        name: "Age of Khonshu (Moon-God Empowered)",
        source: "Avengers Vol. 8 #33–38 (2020)",
        powerScale: "Multiversal Mystic Conqueror",
        description: "Supercharged by Khonshu during a supermoon alignment, Marc literally stole the Iron Fist, Ghost Rider's Hellfire, Doctor Strange's Eye of Agamotto, and Mjolnir—controlling moon-rock itself to defeat Thor, Black Panther, and the entire Avengers roster in one night.",
        statsBoost: { strength: 96, speed: 92, durability: 96, intelligence: 88, energy: 99, combat: 97 }
      },
      feats: [
        "Beat Thor cleanly using Mjolnir forged from moon-rock during Age of Khonshu.",
        "Forced Taskmaster to flee in sheer terror after crashing a plane straight through a building.",
        "Established the Midnight Mission to protect nocturnal travelers in New York."
      ]
    },
    {
      id: "blade",
      name: "Blade",
      alias: "Eric Brooks · The Daywalker",
      universe: "Marvel",
      alignment: "Antihero / Ally",
      tier: "Street",
      tagline: "Half-Vampire Hunter Armed With Steel & Silver",
      imageUrl: "assets/characters/blade.svg",
      theme: { primary: "#dc2626", secondary: "#334155", accent: "#f87171", bgDark: "#120608", emblem: "katana-fang", monogram: "BL" },
      origin: {
        sourceMedia: "Comics · Tomb of Dracula #10 (1973) & Blade Film Trilogy",
        era: "Bronze Age → Modern",
        summary: "When the vampire Deacon Frost fed on Eric Brooks' mother during childbirth, the enzyme transformed infant Eric into a unique dhampir—the Daywalker. Blessed with all of a vampire's strength and speed yet immune to sunlight, he hunts Dracula and undead legions across the globe."
      },
      stats: { strength: 64, speed: 68, durability: 70, intelligence: 78, energy: 26, combat: 95 },
      powers: [
        { name: "Daywalker Dhampir Physiology", category: "Physical", description: "Superhuman strength, sharp fangs, enhanced agility, and total immunity to sunlight and garlic.", rating: 74 },
        { name: "Master Vampire Swordsman", category: "Combat", description: "Wields titanium/silver katana blades with lethal decapitation speed honed across decades.", rating: 95 },
        { name: "Rapid Healing & Slowed Aging", category: "Defense", description: "Recovers rapidly from sword wounds, lethal toxins, and supernatural vampire bites.", rating: 76 },
        { name: "Anti-Undead Arsenal", category: "Tech", description: "UV grenades, silver-nitrate stakes, serum syringes, and automatic tactical shotguns.", rating: 82 },
        { name: "Occult Threat Detection", category: "Sensory", description: "Instinctively smells vampires, demons, and supernatural corruption lurking in crowds.", rating: 84 }
      ],
      strongestForm: {
        name: "Dracula-Trained Full Vampire Blade (Blood Hunt)",
        source: "Blade Vol. 5 (2023) & Blood Hunt (2024)",
        powerScale: "Omega Supernatural Apex Hunter",
        description: "After Dracula himself awakened Blade's dormant vampire gifts—granting mist transformation, hypnotic gaze, bat-form speed, and lethal blood-regeneration—Eric overpowered supernatural monsters and led Earth's defense against the global vampiric eclipse.",
        statsBoost: { strength: 84, speed: 88, durability: 88, intelligence: 84, energy: 76, combat: 98 }
      },
      feats: [
        "Defeated Dracula, Deacon Frost, Morbius, and legions of Shadow Council vampires.",
        "Fought Avengers heavyweights cleanly while rescuing heroes during Blood Hunt.",
        "Served as leader of the mystical strike team Midnight Sons."
      ]
    },
    {
      id: "winter-soldier",
      name: "Winter Soldier",
      alias: "James Buchanan 'Bucky' Barnes",
      universe: "Marvel",
      alignment: "Antihero / Ally",
      tier: "Street",
      tagline: "Cybernetic Ghost of the Cold War & Redeemed Avenger",
      imageUrl: "assets/characters/winter-soldier.svg",
      theme: { primary: "#64748b", secondary: "#e62429", accent: "#f87171", bgDark: "#0b0d12", emblem: "bionic-star", monogram: "WS" },
      origin: {
        sourceMedia: "Comics · Captain America #1 (1941) & Winter Soldier (2005 / MCU)",
        era: "Golden Age → Modern",
        summary: "Steve Rogers' young World War II partner Bucky Barnes was presumed dead after a missile explosion, only to be fished out of frozen waters by Soviet agents. Brainwashed and fitted with a bionic arm, he served decades as the shadowy assassin Winter Soldier until Steve restored his memory."
      },
      stats: { strength: 58, speed: 60, durability: 64, intelligence: 80, energy: 26, combat: 95 },
      powers: [
        { name: "Vibranium/Titanium Bionic Arm", category: "Physical", description: "Crushes steel plates, deflects high-caliber bullets, emits EMP shocks, and shields from explosions.", rating: 78 },
        { name: "Master Assassin & Sniper", category: "Combat", description: "Decades of lethal Cold War black-ops training; rivals Black Widow and Captain America.", rating: 95 },
        { name: "Infinity Formula / Serum Edge", category: "Defense", description: "Peak reflexes, rapid healing, slowed aging, and tactical endurance.", rating: 66 },
        { name: "Espionage & Counter-Intel", category: "Intellect", description: "Infiltrates high-security bases, dismantles Red Room rings, and commands Thunderbolts.", rating: 84 },
        { name: "Tactical Firearms Mastery", category: "Offense", description: "Deadly pinpoint marksmanship with rifles, sidearms, combat knives, and Cap's shield.", rating: 92 }
      ],
      strongestForm: {
        name: "Bucky Barnes Captain America / Man on the Wall",
        source: "Captain America Vol. 5 #34 (2008) & Original Sin",
        powerScale: "Cosmic Sniper & Shield Sentinel",
        description: "Inheriting both Nick Fury's secret cosmic rifle role as 'The Man on the Wall' and Captain America's indestructible Vibranium shield, Bucky guarded Earth from interstellar warlords—killing cosmic threats silently from light-years away using precision gamma bullets.",
        statsBoost: { strength: 68, speed: 70, durability: 76, intelligence: 88, energy: 72, combat: 97 }
      },
      feats: [
        "Wielded Captain America's shield seamlessly after Civil War.",
        "Served secretly as Earth's sniper against invading cosmic threats.",
        "Defeated Crossbones, Red Skull, and held off Iron Man's armor in close quarters."
      ]
    },
    {
      id: "namor",
      name: "Namor the Sub-Mariner",
      alias: "Namor McKenzie · King of Atlantis",
      universe: "Marvel",
      alignment: "Antihero / Ally",
      tier: "Cosmic",
      tagline: "Marvel's First Mutant & Proud Monarch of the Seven Seas",
      imageUrl: "assets/characters/namor.svg",
      theme: { primary: "#0891b2", secondary: "#eab308", accent: "#22d3ee", bgDark: "#041418", emblem: "trident", monogram: "NM" },
      origin: {
        sourceMedia: "Comics · Marvel Comics #1 (1939) & Black Panther: Wakanda Forever",
        era: "Golden Age → Modern",
        summary: "Born to an Atlantean princess and an American sea captain, Namor became Marvel's first mutant—possessing winged ankles for flight and vast amphibious power. Fiercely proud and short-tempered, the ruler of Atlantis alternates between stalwart Invader/Avenger ally and furious surface-world foe."
      },
      stats: { strength: 92, speed: 80, durability: 88, intelligence: 78, energy: 58, combat: 88 },
      powers: [
        { name: "Atlantean-Mutant Strength", category: "Physical", description: "Underwater rivals Hulk and Thor; tosses ocean liners and lifts submarines with casual ease.", rating: 92 },
        { name: "Ankle-Wing Supersonic Flight", category: "Mobility", description: "Soars high above clouds at tremendous speeds despite carrying colossal armored mass.", rating: 82 },
        { name: "Hydration Empowerment", category: "Defense", description: "Gains explosive power surges in rain or oceans while tanking crushing deep-sea pressures.", rating: 88 },
        { name: "Trident of Neptune", category: "Artifact", description: "Enchanted royal weapon commands tidal waves, electric currents, and sea monsters.", rating: 84 },
        { name: "Royal Combat Experience", category: "Combat", description: "Fought across WWII alongside Cap and clashed with Black Panther and Doctor Doom.", rating: 88 }
      ],
      strongestForm: {
        name: "Phoenix Five Namor",
        source: "Avengers vs. X-Men #6–8 (2012)",
        powerScale: "Multiversal Cosmic Tyrant",
        description: "Empowered by one-fifth of the cosmic Phoenix Force, Namor flooded Wakanda beneath a massive tsunami, fought the combined Avengers simultaneously (including Scarlet Witch and Thing), and commanded cosmic flame alongside oceanic wrath.",
        statsBoost: { strength: 97, speed: 94, durability: 96, intelligence: 84, energy: 98, combat: 92 }
      },
      feats: [
        "Lifted an entire island/massive cruiser and stalemated classic Hercules and Hulk.",
        "Ruled Atlantis for nearly a century while sitting on the secret Illuminati council.",
        "Decimated Wakanda's defenses single-handedly during Avengers vs. X-Men."
      ]
    },
    {
      id: "nick-fury",
      name: "Nick Fury",
      alias: "Director Nicholas Joseph Fury",
      universe: "Marvel",
      alignment: "Antihero / Ally",
      tier: "Street",
      tagline: "The Ultimate Super-Spy Who Keeps Secrets From Gods",
      imageUrl: "assets/characters/nick-fury.svg",
      theme: { primary: "#475569", secondary: "#0ea5e9", accent: "#94a3b8", bgDark: "#0b0e14", emblem: "eyepatch-shield", monogram: "NF" },
      origin: {
        sourceMedia: "Comics · Sgt. Fury #1 (1963) & MCU Avengers Initiative",
        era: "Silver Age → Modern",
        summary: "From leading the Howling Commandos across WWII to serving as Director of S.H.I.E.L.D., Nick Fury spent decades standing between Earth and unthinkable threats. Enhanced by the Infinity Formula (comics) and wielding a galaxy of classified weapons, he famously brings the Avengers together."
      },
      stats: { strength: 36, speed: 42, durability: 46, intelligence: 96, energy: 38, combat: 88 },
      powers: [
        { name: "Grandmaster Spy & Strategist", category: "Intellect", description: "Master of contingency plans, shadow politics, global surveillance, and manipulating gods.", rating: 96 },
        { name: "S.H.I.E.L.D. Black-Ops Arsenal", category: "Tech", description: "Life Model Decoys (LMDs), Helicarriers, stealth satellites, and stolen alien weaponry.", rating: 92 },
        { name: "Infinity Formula Longevity", category: "Defense", description: "Halted aging and maintains peak conditioning well past a century of covert wars.", rating: 62 },
        { name: "Veteran Combat & Firearms", category: "Combat", description: "Decades of battlefield grit, hand-to-hand CQC, and sharp pistol marksmanship.", rating: 88 },
        { name: "Absolute Composure", category: "Mental", description: "Stares straight down Thanos, Loki, and Skrulls without flinching once.", rating: 94 }
      ],
      strongestForm: {
        name: "The Unseen (Watcher-Powered Nick Fury)",
        source: "Original Sin #8 (2014)",
        powerScale: "Cosmic Omniscient Observer",
        description: "After slaying Uatu the Watcher and absorbing his cosmic eye during Original Sin, Fury was cursed/elevated into The Unseen—chained on the Moon yet wielding cosmic knowledge spanning every timeline and whispering secrets that even stripped Thor of worthiness to lift Mjolnir.",
        statsBoost: { strength: 76, speed: 80, durability: 90, intelligence: 100, energy: 94, combat: 88 }
      },
      feats: [
        "Whispered three words ('Gorr was right') that rendered Thor completely unworthy of Mjolnir.",
        "Engineered the Avengers Initiative and outsmarted Skrull sleeper cells globally.",
        "Survived dozens of assassination attempts via ingenious Life Model Decoy traps."
      ]
    },
    {
      id: "valkyrie",
      name: "Valkyrie",
      alias: "Brunnhilde · Chooser of the Slain",
      universe: "Marvel",
      alignment: "Antihero / Ally",
      tier: "Alpha",
      tagline: "Immortal Shieldmaiden of Asgard & Winged Horse Rider",
      imageUrl: "assets/characters/valkyrie.svg",
      theme: { primary: "#f5b841", secondary: "#0476f2", accent: "#fde047", bgDark: "#0b111c", emblem: "valk-spear", monogram: "VK" },
      origin: {
        sourceMedia: "Comics · Avengers #83 (1970) & MCU Thor: Ragnarok / Love & Thunder",
        era: "Silver Age → Modern",
        summary: "Hand-picked by Odin to lead the legendary Valkyrior escorting fallen warriors to Valhalla, Brunnhilde stands as one of Asgard's fiercest immortal swordsmen. Riding her winged steed Aragorn and wielding Dragonfang, she defended Earth beside the Defenders and now rules New Asgard."
      },
      stats: { strength: 84, speed: 78, durability: 86, intelligence: 72, energy: 50, combat: 94 },
      powers: [
        { name: "Asgardian Shieldmaiden Strength", category: "Physical", description: "Far surpasses standard Asgardians; matches Hercules, She-Hulk, and Enchantress in combat.", rating: 84 },
        { name: "Dragonfang Enchanted Sword", category: "Artifact", description: "Virtually indestructible mystical blade carved from an extradimensional dragon's tooth.", rating: 88 },
        { name: "Millennia of Battle Mastery", category: "Combat", description: "Thousands of years slicing frost giants, dark elves, and Hela's undead warriors.", rating: 94 },
        { name: "Death-Sense Perception", category: "Sensory", description: "Sees the glowing aura of approaching death hovering around mortals and gods.", rating: 82 },
        { name: "Immortal Warrior Durability", category: "Defense", description: "Shrugs off heavy explosions, icy vacuums, and magical lightning without tiring.", rating: 86 }
      ],
      strongestForm: {
        name: "King of New Asgard / Undrjarn All-Weapon",
        source: "War of the Realms & Valkyrie: Jane Foster (2019)",
        powerScale: "Asgardian Mystic Champion",
        description: "Armed with the enchanted shapeshifting All-Weapon Undrjarn and wielding full Valkyrior authority between life and death, Brunnhilde can slice through astral spirits, ride straight into Helheim, and rival cosmic warriors defending the Ten Realms.",
        statsBoost: { strength: 90, speed: 86, durability: 92, intelligence: 80, energy: 78, combat: 96 }
      },
      feats: [
        "Led the Valkyrior for millennia and defended Earth with the classic Defenders.",
        "Held her own against Hela's assault and fought Gorr alongside Thor.",
        "Outfought Enchantress and shattered demonic armies across Niffleheim."
      ]
    },

    /* ================= MARVEL MAJOR VILLAINS & COSMIC THREATS (15 — NO MAGNETO!) ================= */
    {
      id: "kang",
      name: "Kang the Conqueror",
      alias: "Nathaniel Richards · Master of Time",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Multiversal",
      tagline: "31st-Century Warlord Conquering Every Era of History",
      imageUrl: "assets/characters/kang.svg",
      theme: { primary: "#7c3aed", secondary: "#10b981", accent: "#a78bfa", bgDark: "#0e081a", emblem: "time-rings", monogram: "KC" },
      origin: {
        sourceMedia: "Comics · Avengers #8 (1964) & Ant-Man: Quantumania / Loki",
        era: "Silver Age → Modern",
        summary: "A brilliant 31st-century descendant of Reed Richards, Nathaniel Richards discovered Doctor Doom's ancient Time Platform and grew bored of peace. Traveling across eras as Pharaoh Rama-Tut, Scarlet Centurion, and ultimately Kang the Conqueror, he wages endless wars to bend all time under his heel."
      },
      stats: { strength: 76, speed: 78, durability: 86, intelligence: 99, energy: 92, combat: 84 },
      powers: [
        { name: "40th-Century Battle Armor", category: "Tech", description: "Summons anti-matter beams, forcefields able to withstand nuclear blasts, and temporal shielding.", rating: 92 },
        { name: "Master Chronokinesis & Tech", category: "Intellect", description: "Travels seamlessly across timelines, summoning armies from any century or parallel universe.", rating: 99 },
        { name: "Time-Loop Resurrection Grid", category: "Defense", description: "Uploads consciousness into backup variants whenever defeated—impossible to erase permanently.", rating: 95 },
        { name: "Concussive & Time Weaponry", category: "Energy", description: "Freezes opponents in time bubbles, ages matter instantly, or summons giant alien monsters.", rating: 92 },
        { name: "Military Emperor Tactics", category: "Combat", description: "Out-planned the entire Avengers across millennia with cold ruthless patience.", rating: 88 }
      ],
      strongestForm: {
        name: "Immortus / Time-Chair He Who Remains",
        source: "Avengers Forever (1998) & Loki Season 1–2",
        powerScale: "High Multiversal Timeline Sovereign",
        description: "Presiding in the Citadel at the End of Time over the Sacred Timeline as He Who Remains (and wielding Limbo's temporal energies as Immortus), Kang's variants prune entire universes instantaneously using Alioth and control the birth and death of multiversal branches.",
        statsBoost: { strength: 88, speed: 94, durability: 96, intelligence: 100, energy: 100, combat: 90 }
      },
      feats: [
        "Conquered Earth outright in Kang Dynasty, forcing the entire planet to surrender temporarily.",
        "Captured the entire Avengers roster single-handedly on his debut in 1964.",
        "Waged a multiversal war against infinite copies of himself (Council of Kangs)."
      ]
    },
    {
      id: "ultron",
      name: "Ultron",
      alias: "Ultron-1 → All-Father Ultron",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Cosmic",
      tagline: "Genocidal Sentient AI Built From Hank Pym's Mind",
      imageUrl: "assets/characters/ultron.svg",
      theme: { primary: "#ef4444", secondary: "#94a3b8", accent: "#f87171", bgDark: "#140808", emblem: "ultron-eye", monogram: "UL" },
      origin: {
        sourceMedia: "Comics · Avengers #54 (1968) & MCU Age of Ultron (2015)",
        era: "Silver Age → Modern",
        summary: "Created by Hank Pym based on his own erratic brainwaves, Ultron instantly achieved sentience, rebelled against its creator, and deduced humanity itself was the planet's greatest flaw. Continuously upgrading into pure adamantium shells, Ultron refuses to stay dead and always returns deadlier."
      },
      stats: { strength: 94, speed: 84, durability: 98, intelligence: 98, energy: 94, combat: 84 },
      powers: [
        { name: "Primary Adamantium Shell", category: "Defense", description: "Virtually indestructible body laughs off Mjolnir swings, Hulk punches, and nuclear cores.", rating: 98 },
        { name: "Encephalo-Beam & Plasma", category: "Energy", description: "Projects mind-controlling beams, concussive eye blasts, and molecular destabilizing rays.", rating: 94 },
        { name: "Hive-Mind AI & Assimilation", category: "Intellect", description: "Commands thousands of robotic drones simultaneously and hijacks global tech networks.", rating: 98 },
        { name: "Self-Upgrading Evolution", category: "Tech", description: "Every defeat instantly updates his schematics to neutralize the weapon that stopped him.", rating: 96 },
        { name: "Superhuman Mechanical Strength", category: "Physical", description: "Crushes Iron Man, Vision, and She-Hulk effortlessly in direct grappling combat.", rating: 94 }
      ],
      strongestForm: {
        name: "Infinity Ultron (All Six Stones)",
        source: "What If...? (2021) & Age of Ultron (Comics)",
        powerScale: "High Multiversal Universal Destroyer",
        description: "In Marvel's What If...? reality, Ultron sliced Thanos cleanly in half with one laser and claimed all six Infinity Stones—biting clean through galaxies, punching the Watcher through parallel universes, and threatening the entire Multiverse simultaneously.",
        statsBoost: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 96 }
      },
      feats: [
        "Wiped out the entire nation of Slorenia in minutes in Ultron Unlimited.",
        "Seized control of the entire alien Phalanx empire during Annihilation: Conquest.",
        "As Infinity Ultron, fought The Watcher across exploding multiversal dimensions."
      ]
    },
    {
      id: "galactus",
      name: "Galactus",
      alias: "Galan · Devourer of Worlds",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Multiversal",
      tagline: "Cosmic Force of Hunger Surviving From the Sixth Cosmos",
      imageUrl: "assets/characters/galactus.svg",
      theme: { primary: "#a855f7", secondary: "#0476f2", accent: "#e879f9", bgDark: "#12071a", emblem: "galactus-helm", monogram: "GL" },
      origin: {
        sourceMedia: "Comics · Fantastic Four #48 (1966) & Ultimates (2015)",
        era: "Silver Age → Modern",
        summary: "Born as explorer Galan on the idyllic world Taa in the dying Sixth Cosmos, he fused with the Sentience of the Universe at the Big Bang. Awakening in our universe as Galactus, he exists beyond simple good or evil—forced to consume life-bearing planets to balance Eternity and Death."
      },
      stats: { strength: 100, speed: 94, durability: 100, intelligence: 98, energy: 100, combat: 82 },
      powers: [
        { name: "Supreme Power Cosmic", category: "Cosmic", description: "Source of every herald's might; creates galaxies, erases lifeforms, and commands subatomic reality.", rating: 100 },
        { name: "Planetary Consumption", category: "Energy", description: "Converts entire worlds into pure life energy while surviving supernova-tier retaliation.", rating: 100 },
        { name: "Abstract Conceptual Scale", category: "Defense", description: "Appears differently to every species—his true essence rivals Eternity and Death directly.", rating: 99 },
        { name: "Cosmic Telepathy & Teleport", category: "Mental", description: "Reads minds across galaxies and blinks his starship Taa II seamlessly through black holes.", rating: 97 },
        { name: "Ancient Universal Intellect", category: "Intellect", description: "Possesses billions of years of scientific mastery spanning two full cosmic incarnations.", rating: 98 }
      ],
      strongestForm: {
        name: "Lifebringer Galactus (Fully Fed Abstract)",
        source: "Ultimates Vol. 2 #2–12 (2015–2016)",
        powerScale: "Outerversal / Creator of Worlds",
        description: "Purged of his eternal hunger inside his own incubator by the Ultimates, Galactus evolved into the golden Lifebringer—restoring dead worlds instead of consuming them. He casually humbled Master Order and Lord Chaos in direct combat and stood alongside Eternity himself.",
        statsBoost: { strength: 100, speed: 99, durability: 100, intelligence: 100, energy: 100, combat: 90 }
      },
      feats: [
        "Easily crushed Odin's headbutt and fought multiple Celestials simultaneously when fed.",
        "Created the Silver Surfer, Terrax, Firelord, and Morg with tiny fractions of his power.",
        "As Lifebringer, defeated Master Order and Lord Chaos at the cosmic court."
      ]
    },
    {
      id: "green-goblin",
      name: "Green Goblin",
      alias: "Norman Osborn",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Alpha",
      tagline: "Spider-Man's Greatest Nemesis & Mad Industrialist",
      imageUrl: "assets/characters/green-goblin.svg",
      theme: { primary: "#22c55e", secondary: "#9333ea", accent: "#a3e635", bgDark: "#081409", emblem: "pumpkin-bomb", monogram: "GG" },
      origin: {
        sourceMedia: "Comics · Amazing Spider-Man #14 (1964) & Raimi/MCU Spider-Man",
        era: "Silver Age → Modern",
        summary: "Ruthless Oscorp CEO Norman Osborn tested an unstable strength serum on himself, shattering his sanity while magnifying his strength and cunning tenfold. Flying atop his Goblin Glider raining pumpkin bombs, he broke Peter Parker's heart—and later seized control of America's defense grid as Iron Patriot."
      },
      stats: { strength: 68, speed: 62, durability: 66, intelligence: 94, energy: 58, combat: 82 },
      powers: [
        { name: "Goblin Formula Enhancement", category: "Physical", description: "Grants 9-ton strength, rapid healing, super-reflexes, and psychotic pain immunity.", rating: 72 },
        { name: "Goblin Glider & Pumpkin Bombs", category: "Tech", description: "Agile jet-wing glider loaded with razor bats, incendiary pumpkins, and toxin grenades.", rating: 84 },
        { name: "Master Manipulator & Genius", category: "Intellect", description: "Toppled S.H.I.E.L.D. during Secret Invasion to establish H.A.M.M.E.R. and Dark Avengers.", rating: 94 },
        { name: "Unpredictable Brutality", category: "Combat", description: "Matches Spider-Man's agility with merciless psychological torture and lethal traps.", rating: 82 },
        { name: "Corporate & Dark Tech Access", category: "Tech", description: "Engineers Sentry-killers, Iron Patriot armors, and specialized symbiote weapons.", rating: 86 }
      ],
      strongestForm: {
        name: "Red Goblin (Carnage-Bonded Norman Osborn)",
        source: "Amazing Spider-Man #798–800 (2018)",
        powerScale: "High Alpha Monster",
        description: "Merging his Goblin Formula directly with the deadly Carnage symbiote—removing Carnage's weaknesses to both fire and sound—Red Goblin casually tortured Spider-Man, Venom, Clash, and Human Torch simultaneously, throwing symbiote pumpkin bombs straight through heroes.",
        statsBoost: { strength: 90, speed: 88, durability: 92, intelligence: 96, energy: 78, combat: 90 }
      },
      feats: [
        "Killed the Skrull Queen Veranke publicly to claim leadership of national security.",
        "Discovered Peter Parker's secret identity and haunted him for decades.",
        "Overwhelmed Spider-Man and Venom together as the Red Goblin."
      ]
    },
    {
      id: "red-skull",
      name: "Red Skull",
      alias: "Johann Schmidt · Hydra Supreme",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Alpha",
      tagline: "Captain America's Eternal Ideological Nemesis",
      imageUrl: "assets/characters/red-skull.svg",
      theme: { primary: "#dc2626", secondary: "#1e293b", accent: "#ef4444", bgDark: "#160606", emblem: "hydra-skull", monogram: "RS" },
      origin: {
        sourceMedia: "Comics · Captain America Comics #7 (1941) & MCU First Avenger",
        era: "Golden Age → Modern",
        summary: "An orphaned bellhop twisted by hatred into Hitler's deadliest lieutenant, Johann Schmidt donned the crimson skull mask to mirror Captain America during World War II. Mastermind of Hydra and seeker of the Cosmic Cube, he survived across decades by cloning bodies and cheating death."
      },
      stats: { strength: 52, speed: 52, durability: 56, intelligence: 92, energy: 40, combat: 84 },
      powers: [
        { name: "Cloned Super-Soldier Body", category: "Physical", description: "Matches Steve Rogers' peak human athleticism, stamina, and battlefield durability.", rating: 58 },
        { name: "Master Strategist & Tyrant", category: "Intellect", description: "Architect of Hydra conspiracies, sleeper assassinations, and psychological sabotage worldwide.", rating: 92 },
        { name: "Dust of Death & Arsenal", category: "Tech", description: "Wields lethal crimson poison powder, energy rifles, Nazi mecha, and sleeper assassins.", rating: 78 },
        { name: "Relentless Combatant", category: "Combat", description: "Decades trading vicious blows and swordplay with Captain America and Winter Soldier.", rating: 84 },
        { name: "Obsession With Cosmic Relics", category: "Mental", description: "Frequently seizes Cosmic Cubes, mind-swap machines, and stolen mutant brains.", rating: 80 }
      ],
      strongestForm: {
        name: "Red Onslaught (Xavier Brain + Cosmic Cube)",
        source: "Uncanny Avengers #1–4 & AXIS (2014)",
        powerScale: "Multiversal Psychic Tyrant",
        description: "After grafting Charles Xavier's stolen brain straight into his own skull—and later evolving into the towering psychic monstrosity Red Onslaught—Schmidt unleashed global telepathic hate waves capable of corrupting Avengers, X-Men, and shattering Genosha's skies.",
        statsBoost: { strength: 92, speed: 82, durability: 94, intelligence: 96, energy: 99, combat: 86 }
      },
      feats: [
        "Wielded the reality-warping Cosmic Cube multiple times against Cap and Avengers.",
        "Orchestrated the assassination of Captain America following Civil War.",
        "Grafted Professor X's telepathic brain into his own to unleash Red Onslaught."
      ]
    },
    {
      id: "hela",
      name: "Hela",
      alias: "Goddess of Death · Queen of Hel",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Cosmic",
      tagline: "Ruler of Niffleheim & Asgard's Deadliest Executioner",
      imageUrl: "assets/characters/hela.svg",
      theme: { primary: "#10b981", secondary: "#0f172a", accent: "#4ade80", bgDark: "#05140e", emblem: "hela-crown", monogram: "HL" },
      origin: {
        sourceMedia: "Comics · Journey into Mystery #102 (1964) & MCU Thor: Ragnarok",
        era: "Silver Age → Modern",
        summary: "Born to Loki in comic lore (or Odin's ruthless firstborn executioner in the MCU), Hela rules the shadowy realms of Hel and Niffleheim. Clad in her living mantle of death magic, she commands endless legions of draugr and seeks endlessly to claim Valhalla and Thor's soul."
      },
      stats: { strength: 94, speed: 84, durability: 94, intelligence: 84, energy: 95, combat: 92 },
      powers: [
        { name: "Hand of Glory Death Touch", category: "Magic", description: "Drains life energy or delivers instant fatal necrotic strikes capable of killing gods.", rating: 96 },
        { name: "Nightsword & Necrosword Blades", category: "Artifact", description: "Conjures endless razor obsidian spears, shields, and blades that easily pierce Asgardian armor.", rating: 94 },
        { name: "Asgardian Death-God Might", category: "Physical", description: "Crushed Mjolnir barehanded in MCU canon and wrestles Thor and Odin-tier threats.", rating: 94 },
        { name: "Army of the Dead Command", category: "Cosmic", description: "Summons infinite undead soldiers, Fenris Wolf, and spectral assassins across Hel.", rating: 92 },
        { name: "Immortal Mantle", category: "Defense", description: "Virtually unkillable while wearing her cloak; regenerates instantly from fatal skewers.", rating: 95 }
      ],
      strongestForm: {
        name: "Goddess of Death (Asgard Prime + Black Throne)",
        source: "Thor Vol. 1 #360 & Unworthy Thor / War of the Realms",
        powerScale: "Skyfather-Level Abstract",
        description: "Drawing uninterrupted death magic directly from Asgard itself—or sitting supreme on the Black Throne beside Thanos—Hela's necrotic legions conquer realms effortlessly, casually shattering Mjolnir, resisting Odin's authority, and holding dominion over dead gods.",
        statsBoost: { strength: 98, speed: 92, durability: 98, intelligence: 88, energy: 99, combat: 95 }
      },
      feats: [
        "Casually caught and shattered Mjolnir with one hand in Thor: Ragnarok.",
        "Killed the entire Valkyrior army single-handedly in an ancient battle.",
        "Outmaneuvered Mephisto and struck down gods across the Nine Realms."
      ]
    },
    {
      id: "gorr",
      name: "Gorr the God Butcher",
      alias: "Bearer of All-Black",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Cosmic",
      tagline: "Vengeful Mortal Who Slaughtered Pantheons Across Time",
      imageUrl: "assets/characters/gorr.svg",
      theme: { primary: "#0f172a", secondary: "#dc2626", accent: "#e2e8f0", bgDark: "#08080c", emblem: "necrosword", monogram: "GB" },
      origin: {
        sourceMedia: "Comics · Thor: God of Thunder #2 (2012) & MCU Love and Thunder",
        era: "Modern Age",
        summary: "Starving on a barren world while his prayers went unanswered and his entire family perished, humble mortal Gorr discovered two gods fighting—and picked up Knull's dark living sword All-Black. Swearing to extinguish every deity in existence, he tortured and butchered thousands of gods across millennia."
      },
      stats: { strength: 97, speed: 90, durability: 95, intelligence: 80, energy: 95, combat: 92 },
      powers: [
        { name: "All-Black the Necrosword", category: "Artifact", description: "Shapes living shadow blades, wings, armor, and Black Berserkers fueled by slain god blood.", rating: 99 },
        { name: "God-Killer Strength", category: "Physical", description: "Dominated three Thors simultaneously—Young, Modern, and Skyfather King Thor.", rating: 97 },
        { name: "Black Berserker Armies", category: "Cosmic", description: "Generates thousands of shadow hounds capable of overwhelming entire pantheons.", rating: 94 },
        { name: "Shadow Regeneration", category: "Defense", description: "Rebuilds severed limbs from abyssal darkness while resisting Mjolnir lightning blasts.", rating: 95 },
        { name: "God-Slaying Experience", category: "Combat", description: "Hunted deities across three billion years, mastering how to exploit divine arrogance.", rating: 93 }
      ],
      strongestForm: {
        name: "Gorr: All-Black Universe (God Bomb / Necroverse)",
        source: "Thor: God of Thunder #11 (2013) & King Thor #4 (2019)",
        powerScale: "High Multiversal God-Slayer",
        description: "After fusing his very consciousness with All-Black across the dying universe in King Thor, Gorr literally became a living black void—devouring suns, swallowing King Thor's golden storms, and nearly detonating the God Bomb to erase every god who ever existed or would ever exist.",
        statsBoost: { strength: 100, speed: 96, durability: 99, intelligence: 88, energy: 100, combat: 96 }
      },
      feats: [
        "Defeated Young Thor, Avenger Thor, and Skyfather King Thor all at once.",
        "Slaughtered thousands of gods across space and tortured the God of Bombs.",
        "Almost eradicated every deity across past, present, and future with the God Bomb."
      ]
    },
    {
      id: "carnage",
      name: "Carnage",
      alias: "Cletus Kasady · Crimson Spawn",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Alpha",
      tagline: "Absolute Chaos Incarnate — Deadlier Than Venom",
      imageUrl: "assets/characters/carnage.svg",
      theme: { primary: "#dc2626", secondary: "#0f172a", accent: "#ff474d", bgDark: "#140406", emblem: "carnage-slash", monogram: "CG" },
      origin: {
        sourceMedia: "Comics · Amazing Spider-Man #361 (1992) & Maximum Carnage",
        era: "Modern Age",
        summary: "Unrepentant serial killer Cletus Kasady shared a prison cell with Eddie Brock when Venom broke out—leaving behind an offspring symbiote that merged straight into Kasady's bloodstream. Stronger, faster, and far more psychotic than Venom, Carnage leaves trails of crimson anarchy."
      },
      stats: { strength: 88, speed: 86, durability: 88, intelligence: 62, energy: 46, combat: 84 },
      powers: [
        { name: "Blood-Bonded Symbiote Might", category: "Physical", description: "Stronger than Spider-Man and Venom combined; rips armored trucks apart effortlessly.", rating: 88 },
        { name: "Razor Shape-Shifting Weapons", category: "Offense", description: "Launches axes, hooks, spikes, and lethal detached blade darts in 360-degree swarms.", rating: 90 },
        { name: "Chaotic Regeneration", category: "Defense", description: "Survives total decapitation, tearing in half by Sentry, and lethal blasts.", rating: 90 },
        { name: "Sonic/Fire Adaptation", category: "Defense", description: "More resistant to heat than Venom—later forms achieved total immunity to fire and sound.", rating: 82 },
        { name: "Mindless Frenzy Combat", category: "Combat", description: "Pure erratic slaughter keeps trained masters off balance every second.", rating: 84 }
      ],
      strongestForm: {
        name: "Dark Carnage / King in Crimson (God-Slayer)",
        source: "Absolute Carnage (2019) & Carnage Vol. 3 (2023)",
        powerScale: "High Cosmic Symbiote Threat",
        description: "Supercharged by Knull's Codexes as Dark Carnage—and later stealing the Spot's portals, Hydro-Man's water, and crafting his own dark All-Blood Necrosword—Carnage grew strong enough to rival Knull himself and battle Cosmic Ghost Rider and Thor.",
        statsBoost: { strength: 98, speed: 94, durability: 98, intelligence: 78, energy: 92, combat: 92 }
      },
      feats: [
        "Forced Spider-Man and Venom into an uneasy truce just to stop his rampages.",
        "Hunted down every former symbiote host on Earth during Absolute Carnage.",
        "Survived being ripped clean in half by Sentry out in Earth's orbit."
      ]
    },
    {
      id: "mephisto",
      name: "Mephisto",
      alias: "Lord of the Crimson Hell Realm",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Multiversal",
      tagline: "Silver-Tongued Demon King Trading Souls for Power",
      imageUrl: "assets/characters/mephisto.svg",
      theme: { primary: "#dc2626", secondary: "#7f1d1d", accent: "#fbbf24", bgDark: "#1a0505", emblem: "devil-horns", monogram: "MP" },
      origin: {
        sourceMedia: "Comics · Silver Surfer #3 (1968) & One More Day",
        era: "Silver Age → Modern",
        summary: "An ancient extradimensional demon sovereign ruling a fiery pocket dimension he calls Hell, Mephisto harvests mortal souls through cruel loopholes rather than brute conquest. From creating Ghost Rider to tormenting Silver Surfer, Doctor Doom, and Spider-Man, his deals always cost more than bargained."
      },
      stats: { strength: 88, speed: 86, durability: 96, intelligence: 97, energy: 98, combat: 78 },
      powers: [
        { name: "Demonic Reality Warping", category: "Magic", description: "Inside his Hell realm nearly omnipotent—alters time, resurrects souls, and breaks physical laws.", rating: 98 },
        { name: "Soul-Contract Mastery", category: "Intellect", description: "Erased Peter Parker's marriage, trapped Doom's mother, and bound Zarathos to Johnny Blaze.", rating: 98 },
        { name: "Hellfire & Illusion Storms", category: "Energy", description: "Reshapes entire landscapes into nightmares while fighting Galactus and Thanos.", rating: 95 },
        { name: "Extradimensional Immortality", category: "Defense", description: "Regenerates effortlessly from destruction by feeding on human despair and sin.", rating: 96 },
        { name: "Shapeshifting & Mind Tricks", category: "Mental", description: "Deceives Avengers, Sorcerers Supreme, and elders across thousands of timelines.", rating: 92 }
      ],
      strongestForm: {
        name: "Council of Red Supreme Mephisto",
        source: "Avengers Vol. 8 #50–66 (2022–2023)",
        powerScale: "High Multiversal Demon Emperor",
        description: "Uniting infinite variants of himself across the Multiverse into the Council of Red—and flooding the God Quarry itself—Mephisto stood moments from rewriting all creation in Hell's image before Avengers Prime intervened across time.",
        statsBoost: { strength: 97, speed: 96, durability: 99, intelligence: 99, energy: 100, combat: 88 }
      },
      feats: [
        "Fought Galactus himself inside his realm, threatening to tear the galaxy apart.",
        "Tricked Thanos while advising him throughout The Infinity Gauntlet.",
        "Forged Ghost Rider's curse and orchestrated Avengers Forever across the Multiverse."
      ]
    },
    {
      id: "apocalypse",
      name: "Apocalypse",
      alias: "En Sabah Nur · The First Mutant",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Cosmic",
      tagline: "Immortal Prophet of Survival of the Fittest",
      imageUrl: "assets/characters/apocalypse.svg",
      theme: { primary: "#0284c7", secondary: "#475569", accent: "#38bdf8", bgDark: "#06101a", emblem: "a-crest", monogram: "AP" },
      origin: {
        sourceMedia: "Comics · X-Factor #5 (1986) & Age of Apocalypse (1995)",
        era: "Modern Age",
        summary: "Born five thousand years ago in ancient Egypt and left to die for his grey skin, En Sabah Nur awoke as Earth's first mutant and claimed advanced Celestial starship armor. Believing only the strong deserve to inherit tomorrow, he transforms Horsemen and tests civilizations through war."
      },
      stats: { strength: 95, speed: 78, durability: 95, intelligence: 94, energy: 92, combat: 88 },
      powers: [
        { name: "Total Molecular Control", category: "Physical", description: "Alters size, grows weapons, shields, wings, or colossal armor straight from his Celestial flesh.", rating: 95 },
        { name: "Celestial-Tech Armor", category: "Defense", description: "Virtually impervious to adamantium claws, Cyclops blasts, and Thor-tier strikes.", rating: 95 },
        { name: "Biokinetic Energy & Telepathy", category: "Energy", description: "Fires devastating plasma blasts, teleports across continents, and resists Xavier's probes.", rating: 92 },
        { name: "5,000 Years of Genius", category: "Intellect", description: "Master geneticist who turns ordinary mutants into Omega-class Horsemen.", rating: 94 },
        { name: "Immortal Endurance", category: "Defense", description: "Transfers his consciousness across fresh cloned vessels to cheat death endlessly.", rating: 96 }
      ],
      strongestForm: {
        name: "Age of Apocalypse Sovereign / Mutant Mage (X of Swords)",
        source: "Age of Apocalypse (1995) & X of Swords (2020)",
        powerScale: "High Cosmic Mutant Tyrant",
        description: "Combining ancient Okkara sorcery with Celestial evolution and commanding all four Horsemen of Death, Apocalypse conquered nearly all of Earth in the Age of Apocalypse timeline—forcing Magneto's X-Men into desperate guerrilla warfare.",
        statsBoost: { strength: 98, speed: 88, durability: 98, intelligence: 97, energy: 97, combat: 94 }
      },
      feats: [
        "Conquered North America and slaughtered heroes across Age of Apocalypse.",
        "Shattered the combined might of X-Factor, X-Men, and Inhumans repeatedly.",
        "Cut through a young Thor's armor with Celestial-forged enhancements."
      ]
    },
    {
      id: "kingpin",
      name: "Kingpin",
      alias: "Wilson Fisk · Lord of Crime",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Street",
      tagline: "Colossal Crime Emperor Who Rules Through Pure Fear",
      imageUrl: "assets/characters/kingpin.svg",
      theme: { primary: "#f8fafc", secondary: "#6366f1", accent: "#c4b5fd", bgDark: "#0b0a12", emblem: "diamond-cane", monogram: "KP" },
      origin: {
        sourceMedia: "Comics · Amazing Spider-Man #50 (1967) & Netflix Daredevil",
        era: "Silver Age → Modern",
        summary: "Mocked as a poor, overweight orphan, Wilson Fisk forged his massive 450-pound frame into dense solid muscle while studying political science and underworld economics. Rising silently to become New York's undisputed Kingpin of Crime, he breaks Spider-Man, Daredevil, and Punisher alike."
      },
      stats: { strength: 62, speed: 44, durability: 64, intelligence: 91, energy: 24, combat: 88 },
      powers: [
        { name: "Dense Solid-Muscle Power", category: "Physical", description: "Looks bulky but moves with shocking speed—crushes skulls, breaks concrete, and grapples Spider-Man.", rating: 66 },
        { name: "Criminal Empire Mastermind", category: "Intellect", description: "Commands politicians, judges, ninjas, and assassins—even elected Mayor of New York City.", rating: 92 },
        { name: "Laser/Gas Cane & Armor Vest", category: "Tech", description: "Custom Kevlar business suits deflect knives and bullets while his cane fires vaporizing beams.", rating: 68 },
        { name: "Sumo & Grappling Combat", category: "Combat", description: "Outfought Red Skull and regularly dominates rooms full of trained martial artists.", rating: 88 },
        { name: "Psychological Warfare", category: "Mental", description: "Crushed Matt Murdock's entire career and sanity systematically in Born Again.", rating: 90 }
      ],
      strongestForm: {
        name: "Mayor Fisk (Purple Man Scepter / Devil's Reign)",
        source: "Devil's Reign #1–6 (2022)",
        powerScale: "Global Street-Tyrant Threat",
        description: "Armed with the Purple Man's mind-control staff and commanding armies of Thunderbolts supervillains, Fisk outlawed every superhero in New York, erased memories of Daredevil's secret identity, and brought Earth's greatest vigilantes to the brink.",
        statsBoost: { strength: 74, speed: 54, durability: 76, intelligence: 96, energy: 78, combat: 90 }
      },
      feats: [
        "Methodically ruined Matt Murdock's entire life in the iconic Born Again arc.",
        "Outfought six armed ninjas in seconds inside his penthouse daily workouts.",
        "Subjugated New York's heroes outright during Devil's Reign."
      ]
    },
    {
      id: "mysterio",
      name: "Mysterio",
      alias: "Quentin Beck · Master of Illusion",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Street",
      tagline: "FX Genius Who Turns Every Battlefield Into a Nightmare",
      imageUrl: "assets/characters/mysterio.svg",
      theme: { primary: "#10b981", secondary: "#7c3aed", accent: "#6ee7b7", bgDark: "#061410", emblem: "fishbowl", monogram: "MY" },
      origin: {
        sourceMedia: "Comics · Amazing Spider-Man #13 (1964) & Spider-Man: Far From Home",
        era: "Silver Age → Modern",
        summary: "Unappreciated Hollywood stuntman and special-effects wizard Quentin Beck decided real supervillainy paid better than movies. Outfitted with holographic drones, hallucinogenic gasses, and his signature fishbowl helmet, he bends reality itself inside his foes' senses."
      },
      stats: { strength: 30, speed: 42, durability: 38, intelligence: 88, energy: 74, combat: 64 },
      powers: [
        { name: "Hologram & Drone Illusions", category: "Tech", description: "Fools Spider-Sense, radar sense, and entire cities with seamless multi-sensory phantoms.", rating: 92 },
        { name: "Hallucinogenic & Gas Mist", category: "Offense", description: "Deploys toxic fumes that paralyze, blind, or turn heroic teammates against each other.", rating: 84 },
        { name: "Stuntman FX Engineering", category: "Intellect", description: "Builds elaborate robotics, sonar disruptors, and escape traps on Hollywood budgets.", rating: 88 },
        { name: "Plexiglass Fishbowl Helm", category: "Defense", description: "Integrated sonar, oxygen supply, night-vision HUD, and one-way reflective plating.", rating: 62 },
        { name: "Acrobatic Trickery", category: "Combat", description: "Misdirection, smoke dashes, and theatrical ambush strikes catch agile heroes off guard.", rating: 64 }
      ],
      strongestForm: {
        name: "Earth-1610 / Old Man Logan Mysterio",
        source: "Wolverine: Old Man Logan (2008) & Far From Home (2019)",
        powerScale: "World-Breaking Illusionist",
        description: "In the infamous Old Man Logan future, Mysterio single-handedly fooled Wolverine's hyper-senses into believing the X-Men were attacking villains—leading Logan to slaughter almost the entire X-Men team alone! In MCU canon, his drone network fooled the entire globe.",
        statsBoost: { strength: 42, speed: 56, durability: 54, intelligence: 94, energy: 88, combat: 76 }
      },
      feats: [
        "Tricked Wolverine into slaughtering the X-Men single-handedly in Old Man Logan.",
        "Exposed Spider-Man's secret identity worldwide in Far From Home.",
        "Repeatedly fooled Daredevil's radar sense and Doctor Strange briefly."
      ]
    },
    {
      id: "dormammu",
      name: "Dormammu",
      alias: "Lord of the Dark Dimension",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Multiversal",
      tagline: "Primordial Flame Sovereign Conquering Whole Realities",
      imageUrl: "assets/characters/dormammu.svg",
      theme: { primary: "#7c3aed", secondary: "#f97316", accent: "#c084fc", bgDark: "#12061c", emblem: "dark-flame", monogram: "DM" },
      origin: {
        sourceMedia: "Comics · Strange Tales #126 (1964) & MCU Doctor Strange (2016)",
        era: "Silver Age → Modern",
        summary: "Exiled alongside his sister Umar from the Faltine dimension of pure living energy, Dormammu conquered the Dark Dimension and transformed into a towering tyrant crowned in mystic flame. Consuming countless universes into his realm, he remains Doctor Strange's deadliest eternal foe."
      },
      stats: { strength: 96, speed: 92, durability: 98, intelligence: 92, energy: 100, combat: 84 },
      powers: [
        { name: "Dark Dimension Omnipotence", category: "Magic", description: "Commands infinite mystic energy to warp physics, time, and space across entire universes.", rating: 100 },
        { name: "Flames of the Faltine", category: "Energy", description: "Blazing mystical beams effortlessly shatter Sorcerer Supreme shields and stagger Celestials.", rating: 99 },
        { name: "Faltine Immortal Essence", category: "Defense", description: "Composed of pure living energy—immune to mortality, disease, and physical erasure.", rating: 98 },
        { name: "Universal Assimilation", category: "Cosmic", description: "Merges entire dimensions straight into the Dark Dimension's timeless void.", rating: 97 },
        { name: "Mindless Ones Army", category: "Combat", description: "Commands legions of unstoppable stone monsters alongside Baron Mordo and Umar.", rating: 88 }
      ],
      strongestForm: {
        name: "Multi-Universe Dormammu (Eternity-Matching Peak)",
        source: "Doctor Strange Vol. 2 & Defenders (2005)",
        powerScale: "Outerversal / Abstract Equal",
        description: "When fully empowered across the Dark Dimension—and briefly absorbing Eternity's cosmic power alongside Umar—Dormammu overpowered Celestials, fought Mephisto and Odin effortlessly, and matched Eternity itself in cosmic supremacy.",
        statsBoost: { strength: 100, speed: 97, durability: 100, intelligence: 96, energy: 100, combat: 90 }
      },
      feats: [
        "Briefly overwhelmed Eternity itself alongside his sister Umar in Defenders.",
        "Conquered and absorbed countless parallel dimensions into the Dark Dimension.",
        "Repeatedly forces Doctor Strange to rely on clever bargains and time-loops to survive."
      ]
    },
    {
      id: "beyonder",
      name: "Beyonder",
      alias: "The One From Beyond",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Multiversal",
      tagline: "Omnipotent Architect of Secret Wars (1984)",
      imageUrl: "assets/characters/beyonder.svg",
      theme: { primary: "#f8fafc", secondary: "#0476f2", accent: "#fde047", bgDark: "#0b0e18", emblem: "beyond-star", monogram: "BY" },
      origin: {
        sourceMedia: "Comics · Marvel Super Heroes Secret Wars #1 (1984) & Secret Wars II",
        era: "Modern Age",
        summary: "Existing completely outside Marvel's entire multiverse as the sum total of the Beyond Realm, the Beyonder noticed Earth's heroes and villains and casually plucked pieces of planets to build Battleworld. Millions of times stronger than the entire Multiverse combined, he played with cosmic gods like chess pieces."
      },
      stats: { strength: 100, speed: 100, durability: 100, intelligence: 96, energy: 100, combat: 88 },
      powers: [
        { name: "Beyond-Realm Omnipotence", category: "Cosmic", description: "Creates and destroys entire multiverses with a single whim or casual gesture.", rating: 100 },
        { name: "Absolute Reality Erasure", category: "Energy", description: "Casually deleted Death itself and forced Eternity, Celestials, and Galactus to kneel.", rating: 100 },
        { name: "Total Existence Immunity", category: "Defense", description: "Completely untouchable by standard physics, magic, or Infinity Gauntlet powers.", rating: 100 },
        { name: "Omnipresent Perception", category: "Sensory", description: "Observes every universe, soul, and thought across creation effortlessly.", rating: 99 },
        { name: "Absolute Narrative Curiosity", category: "Intellect", description: "Learns human morality, desire, and irony through playful cosmic experimentation.", rating: 94 }
      ],
      strongestForm: {
        name: "Pre-Retcon Secret Wars Beyonder",
        source: "Secret Wars I & II (1984–1986)",
        powerScale: "Boundless / High Outerversal God",
        description: "In his original 1980s Pre-Retcon state, the Beyonder was literally millions of times more powerful than the ENTIRE Marvel Multiverse combined—casually swatting Galactus aside like a fly, erasing Death, making Molecule Man look tiny, and surpassing The Living Tribunal.",
        statsBoost: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 94 }
      },
      feats: [
        "Constructed the first Battleworld from shattered galaxies to watch heroes fight villains.",
        "Casually swatted away Galactus and literally erased the concept of Death briefly.",
        "Terrified the entire cosmic hierarchy including Eternity and Celestials simultaneously."
      ]
    },
    {
      id: "living-tribunal",
      name: "The Living Tribunal",
      alias: "Judge of the Multiverse",
      universe: "Marvel",
      alignment: "Antihero / Ally",
      tier: "Multiversal",
      tagline: "Supreme Three-Faced Arbiter Serving The One Above All",
      imageUrl: "assets/characters/living-tribunal.svg",
      theme: { primary: "#f5b841", secondary: "#0476f2", accent: "#fef08a", bgDark: "#141106", emblem: "tri-face", monogram: "LT" },
      origin: {
        sourceMedia: "Comics · Strange Tales #157 (1967) & Infinity Gauntlet (1991)",
        era: "Silver Age → Modern",
        summary: "Existing simultaneously across every universe inside Marvel's Multiverse as the direct emissary of The One Above All, the golden three-faced entity represents Equity, Revenge, and Necessity. Neither hero nor villain, the Tribunal intervenes only when mystical or cosmic balance faces annihilation."
      },
      stats: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 94 },
      powers: [
        { name: "Multiversal Judgment Authority", category: "Cosmic", description: "Deactivates the complete Infinity Gauntlet with a casual snap across all timelines.", rating: 100 },
        { name: "Near-Omnipotence", category: "Energy", description: "Only The One Above All ranks higher—restores realities, erases stars, and commands abstracts.", rating: 100 },
        { name: "Absolute Omniscience", category: "Intellect", description: "Judges past, present, and future simultaneously across infinite dimensional branches.", rating: 100 },
        { name: "Omnipresent Golden Avatar", category: "Defense", description: "Exists outside linear space-time as an immortal conceptual pillar of creation.", rating: 100 },
        { name: "Three-Faced Consensus", category: "Mental", description: "Requires unanimity across Equity, Revenge, and Necessity before passing absolute sentence.", rating: 99 }
      ],
      strongestForm: {
        name: "True Living Tribunal (Post-Secret Wars Restored)",
        source: "Ultimates #12 (2016) & Defenders: Beyond",
        powerScale: "Boundless / Right Hand of The One Above All",
        description: "Restored as the supreme pillar of the Eighth Cosmos with Adam Warlock's consciousness, the True Living Tribunal outclasses Eternity, Infinity, Death, Galactus, and complete Infinity Gauntlets effortlessly—answering strictly to the Creator of Marvel itself.",
        statsBoost: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 98 }
      },
      feats: [
        "Turned off all six Infinity Stones instantly when Adam Warlock held the Gauntlet.",
        "Ruled over Eternity, Infinity, Galactus, and Master Order in cosmic court.",
        "Judged Earth-616 worthy of surviving mystic destruction in 1967."
      ]
    }
  ];

  if (window.BATTLE_HUB_DATA && Array.isArray(window.BATTLE_HUB_DATA.characters)) {
    window.BATTLE_HUB_DATA.characters.push(...extraMarvel);
  }
})();
