/* ==========================================================================
   MARVEL vs DC BATTLE HUB — ADDITIONAL ICONIC CHARACTERS (+16)
   --------------------------------------------------------------------------
   Adds 8 Marvel + 8 DC fan-favorite fighters (0 duplicates):
   Marvel: Miles Morales, She-Hulk, Rogue, Ms. Marvel, Cable, Beta Ray Bill,
           Mystique, Taskmaster
   DC:     Superboy-Prime, Hawkman, Hawkgirl, Poison Ivy, The Riddler,
           The Penguin, The Spectre, Stargirl
   Grand Total Roster: 126 + 16 = 142 UNIQUE CHARACTERS (79 Marvel · 63 DC).
   ========================================================================== */

(function () {
  "use strict";

  const moreChars = [
    /* ===================== NEW MARVEL (8) ===================== */
    {
      id: "miles-morales",
      name: "Spider-Man (Miles Morales)",
      alias: "Miles Morales · Ultimate Spider-Man",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "Bio-Electric Prodigy Carrying the Spider-Man Mantle",
      imageUrl: "assets/characters/miles-morales.svg",
      theme: { primary: "#e62429", secondary: "#111827", accent: "#38bdf8", bgDark: "#120608", emblem: "spider", monogram: "MM" },
      origin: {
        sourceMedia: "Comics · Ultimate Fallout #4 (2011) & Into/Across the Spider-Verse",
        era: "Modern Age",
        summary: "Bitten by a genetically altered Oz-formula spider stolen from Oscorp, Brooklyn teenager Miles Morales gained Peter Parker's arachnid abilities plus active camouflage and bio-electric Venom Blasts. Inspired by Peter's sacrifice in Earth-1610, he stepped into the mask and eventually moved to Earth-616 as a full Avenger and Champion."
      },
      stats: { strength: 70, speed: 85, durability: 70, intelligence: 84, energy: 78, combat: 85 },
      powers: [
        { name: "Bio-Electric Venom Blast & Sword", category: "Energy", description: "Releases bio-electric shockwaves that incapacitate giants—and shapes solid Venom-energy swords.", rating: 88 },
        { name: "Optical Active Camouflage", category: "Mobility", description: "Turns himself and his clothing completely invisible to blend seamlessly past guards and sensors.", rating: 89 },
        { name: "Spider-Sense & Agility", category: "Sensory", description: "Precognitive danger sense paired with fluid Brooklyn rooftop acrobatics and wall-crawling.", rating: 92 },
        { name: "Proportional Spider Strength", category: "Physical", description: "Tosses cars, trades blows with Green Goblin, and shatters heavy stone with Venom strikes.", rating: 72 },
        { name: "Web-Shooters & Tactics", category: "Tech", description: "Mastered Peter's high-tensile web-fluid while improvising stealth ambush takedowns.", rating: 82 }
      ],
      strongestForm: {
        name: "Max-Venom Anansi Avatar / Captain Universe Miles",
        source: "Spider-Geddon #5 (2018) & Miles Morales: Spider-Man (2024)",
        powerScale: "Multiversal Uni-Power Hero",
        description: "Bonded with the Enigma Force during Spider-Geddon to shatter the Inheritor Solus—and recently tapped as herald of the spider-god Anansi—Miles combines cosmic energy blasts, FTL flight, and amplified bio-electric blades surpassing standard spider limits.",
        statsBoost: { strength: 94, speed: 96, durability: 93, intelligence: 90, energy: 96, combat: 92 }
      },
      feats: [
        "Defeated Blackheart and the Ultimate Green Goblin solo using his Venom Blast.",
        "Saved the Spider-Verse against The Spot and Miguel O'Hara's Spider Society.",
        "Wielded the Enigma Force to defeat Solus during Spider-Geddon."
      ]
    },
    {
      id: "she-hulk",
      name: "She-Hulk",
      alias: "Jennifer Walters · Gamma Attorney",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "Seven-Foot Gamma Powerhouse & Superhuman Trial Lawyer",
      imageUrl: "assets/characters/she-hulk.svg",
      theme: { primary: "#22c55e", secondary: "#a855f7", accent: "#86efac", bgDark: "#06140a", emblem: "gamma", monogram: "SH" },
      origin: {
        sourceMedia: "Comics · Savage She-Hulk #1 (1980) & Disney+ She-Hulk",
        era: "Bronze Age → Modern",
        summary: "When mob assassins shot defense lawyer Jennifer Walters, her cousin Bruce Banner performed an emergency blood transfusion. The gamma-irradiated blood transformed her into She-Hulk—retaining her razor wit, legal brilliance, and Fourth-Wall awareness alongside immense emerald strength."
      },
      stats: { strength: 95, speed: 74, durability: 93, intelligence: 88, energy: 58, combat: 88 },
      powers: [
        { name: "Gamma Super-Strength", category: "Physical", description: "Class-100 powerhouse who trades blows with Thing, Thor, Titania, and Red Hulk cleanly.", rating: 95 },
        { name: "Emotional Control & Intellect", category: "Intellect", description: "Keeps full legal genius and courtroom strategy intact even mid-battle.", rating: 88 },
        { name: "Invulnerable Green Hide", category: "Defense", description: "Shrugs off missiles, artillery shells, and rapid healing against lethal cuts.", rating: 93 },
        { name: "Fourth-Wall Meta Awareness", category: "Mental", description: "Steps cleanly between comic panels and negotiates directly with editors/writers.", rating: 86 },
        { name: "Gamora & Cap Combat Training", category: "Combat", description: "Trained in martial throws and pressure points by Captain America and Gamora.", rating: 88 }
      ],
      strongestForm: {
        name: "Celestial-Amped Winter Hulk / Jack of Hearts Peak",
        source: "Avengers Vol. 8 #20–50 (2019–2022)",
        powerScale: "World-Breaker Gamma Titan",
        description: "Supercharged by the Final Host Celestials' cosmic energy inside Avengers Mountain, Jen grew massive and unleashed nuclear gamma bursts capable of fighting Thor, Namor, and absorbing Jack of Hearts' explosive core.",
        statsBoost: { strength: 99, speed: 84, durability: 98, intelligence: 90, energy: 92, combat: 92 }
      },
      feats: [
        "Beat Champion of the Universe via superior boxing technique and legal wit.",
        "Regularly represents Marvel's heroes and villains before the Living Tribunal's courts.",
        "Overpowered Hercules, Abomination, and Titania in direct combat."
      ]
    },
    {
      id: "rogue",
      name: "Rogue",
      alias: "Anna Marie LeBeau",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "Power-Absorbing Southern Belle & Uncanny Avengers Leader",
      imageUrl: "assets/characters/rogue.svg",
      theme: { primary: "#10b981", secondary: "#f5b841", accent: "#fde047", bgDark: "#06140c", emblem: "storm-bolt", monogram: "RG" },
      origin: {
        sourceMedia: "Comics · Avengers Annual #10 (1981) & X-Men '97",
        era: "Bronze Age → Modern",
        summary: "Adopted by Mystique and Destiny after her mutant touch put her first crush into a coma, Anna Marie began as a member of the Brotherhood before seeking Charles Xavier's help. After permanently absorbing Ms. Marvel's flight and strength—and later Wonder Man's ionic might—she became one of the X-Men's fiercest heavy hitters."
      },
      stats: { strength: 92, speed: 86, durability: 90, intelligence: 78, energy: 72, combat: 88 },
      powers: [
        { name: "Bio-Memory & Power Absorption", category: "Cosmic", description: "Steals memories, skills, and powers on touch—now controllable even from a distance.", rating: 96 },
        { name: "Wonder Man / Ms. Marvel Might", category: "Physical", description: "Permanently retains Superman-class strength, hypersonic flight, and invulnerability.", rating: 92 },
        { name: "Ionic Invulnerability", category: "Defense", description: "Tanks blasts from Bastion, Nimrod, and Avengers heavyweights without flinching.", rating: 90 },
        { name: "Stacked Combat Instinct", category: "Combat", description: "Blends absorbed decades of martial expertise from Wolverine, Carol, and Ares.", rating: 88 },
        { name: "Field Commander Leadership", category: "Intellect", description: "Led both the Uncanny Avengers and the post-Krakoa Louisiana X-Men team.", rating: 84 }
      ],
      strongestForm: {
        name: "All-Heroes Absorbed Rogue (Avengers Unity / Apocalypse)",
        source: "Uncanny Avengers #21 (2014)",
        powerScale: "High Cosmic Team-Fusion",
        description: "Temporarily absorbing the combined powers of nearly every Avenger and X-Man on Earth simultaneously—including Hulk, Thor, Captain Marvel, Scarlet Witch, and Wolverine—Rogue literally held back the colossal weight of Exitar the Celestial alone!",
        statsBoost: { strength: 100, speed: 97, durability: 99, intelligence: 92, energy: 98, combat: 96 }
      },
      feats: [
        "Literally held back the crushing foot of Exitar the Celestial in Uncanny Avengers.",
        "Absorbed Carol Danvers, Ares, and even Thor's thunder during critical clashes.",
        "Defeated Bastion alongside Gambit and Magneto's X-Men in X-Men '97."
      ]
    },
    {
      id: "ms-marvel",
      name: "Ms. Marvel",
      alias: "Kamala Khan",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "Jersey City Fan-Girl Turned Mutant & Inhuman Champion",
      imageUrl: "assets/characters/ms-marvel.svg",
      theme: { primary: "#0476f2", secondary: "#f5b841", accent: "#ef4444", bgDark: "#061024", emblem: "flash-bolt", monogram: "MK" },
      origin: {
        sourceMedia: "Comics · Captain Marvel #14 (2013) & Disney+ Ms. Marvel / The Marvels",
        era: "Modern Age",
        summary: "Pakistani-American teenager Kamala Khan idolized Captain Marvel while writing Avengers fanfic in Jersey City. Exposed to the Terrigen Mist—and later revealed to carry a latent mutant gene—she unlocked shapeshifting 'Embiggen!' morphogenetics and founded the young hero team The Champions."
      },
      stats: { strength: 74, speed: 62, durability: 78, intelligence: 84, energy: 68, combat: 76 },
      powers: [
        { name: "Polymorphic 'Embiggen!' Shifting", category: "Physical", description: "Expands fists to wrecking-ball size, grows towering tall, or shrinks to dodge ambushes.", rating: 82 },
        { name: "Hard-Light Constructs (MCU/X)", category: "Energy", description: "Projects glowing cosmic crystalline platforms, shields, and giant energy gauntlets.", rating: 78 },
        { name: "Rapid Cellular Healing", category: "Defense", description: "Mends gunshot wounds and torn tissue quickly whenever returning to baseline shape.", rating: 76 },
        { name: "Super-Fan Encyclopedic Mind", category: "Intellect", description: "Knows every Avenger's powers, weaknesses, and classic comic strategy by heart.", rating: 86 },
        { name: "Optimistic Team Leader", category: "Combat", description: "Co-led The Champions alongside Miles Morales, Nova (Sam), and Viv Vision.", rating: 80 }
      ],
      strongestForm: {
        name: "Dual Mutant-Inhuman Hard-Light Kamala (The Marvels)",
        source: "Ms. Marvel: The New Mutant (2023) & The Marvels (2023)",
        powerScale: "Omega-Potential Cosmic Hybrid",
        description: "Resurrected by Krakoa to unlock both her Inhuman morphogenetics and dormant mutant cosmic light powers—aided by the Quantum Bands—Kamala bends interdimensional light rifts and trades blows alongside Captain Marvel and Monica Rambeau.",
        statsBoost: { strength: 86, speed: 84, durability: 88, intelligence: 88, energy: 92, combat: 84 }
      },
      feats: [
        "Saved New York alongside Spider-Man, Miles Morales, and Captain Marvel.",
        "Outsmarted The Inventor and defeated Kree warrior Dar-Benn with team synergy.",
        "Led the Champions to defend young heroes worldwide."
      ]
    },
    {
      id: "cable",
      name: "Cable",
      alias: "Nathan Christopher Charles Summers",
      universe: "Marvel",
      alignment: "Antihero / Ally",
      tier: "Cosmic",
      tagline: "Time-Displaced Soldier Son of Cyclops & Madelyne Pryor",
      imageUrl: "assets/characters/cable.svg",
      theme: { primary: "#38bdf8", secondary: "#64748b", accent: "#fde047", bgDark: "#06101a", emblem: "cyber-eye", monogram: "CB" },
      origin: {
        sourceMedia: "Comics · New Mutants #87 (1990) & Deadpool 2 / X-Men '97",
        era: "Modern Age",
        summary: "Infected with the lethal techno-organic virus by Apocalypse as a newborn, Scott Summers' infant son was sent 2,000 years into the future to survive. Raised as a ruthless guerrilla warlord fighting Apocalypse's regime, he returned through time wielding plasma rifles, telekinesis, and leadership over X-Force."
      },
      stats: { strength: 76, speed: 68, durability: 82, intelligence: 90, energy: 92, combat: 94 },
      powers: [
        { name: "Omega-Potential Telekinesis & TP", category: "Mental", description: "Constantly suppresses his techno-organic virus while still lifting jets and shielding bombs.", rating: 92 },
        { name: "Techno-Organic Cybernetics", category: "Defense", description: "Living metal left arm and glowing eye deliver heavy punching power and tactical HUD scans.", rating: 84 },
        { name: "Future Weapons & Bodyslide Tech", category: "Tech", description: "Carries 40th-century plasma cannons, forcefields, and portable time-jump teleport devices.", rating: 92 },
        { name: "Master Future War-Lord", category: "Combat", description: "Raised in endless apocalyptic warfare; co-led X-Force alongside Deadpool and Domino.", rating: 94 },
        { name: "Tactical & Temporal Genius", category: "Intellect", description: "Maps branching futures to outsmart Apocalypse, Stryfe, and Mr. Sinister.", rating: 90 }
      ],
      strongestForm: {
        name: "Savior Cable (Virus-Free Full Omega Telepath)",
        source: "Cable & Deadpool #7–12 (2004)",
        powerScale: "High Multiversal Psionic Messiah",
        description: "When Cable temporarily purged the techno-organic virus completely—releasing 100% of his suppressed Omega potential—he casually floated an entire floating island city (Providence), cured global plagues mentally, rebuilt broken molecular matter, and fought the Silver Surfer himself to a near-draw!",
        statsBoost: { strength: 92, speed: 92, durability: 94, intelligence: 97, energy: 100, combat: 96 }
      },
      feats: [
        "Battled the Silver Surfer evenly in Cable & Deadpool while repairing destroyed buildings mid-fight.",
        "Raised the Mutant Messiah Hope Summers across hostile post-apocalyptic centuries.",
        "Defeated Stryfe, Bastion, and held off Apocalypse across multiple timelines."
      ]
    },
    {
      id: "beta-ray-bill",
      name: "Beta Ray Bill",
      alias: "Korbinite Champion · Bearer of Stormbreaker",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "Noble Alien Warrior Who Beat Thor & Earned His Own Hammer",
      imageUrl: "assets/characters/beta-ray-bill.svg",
      theme: { primary: "#f5b841", secondary: "#dc2626", accent: "#38bdf8", bgDark: "#120906", emblem: "stormbreaker", monogram: "BR" },
      origin: {
        sourceMedia: "Comics · Thor #337 (1983) & Beta Ray Bill: Argent Star",
        era: "Bronze Age → Modern",
        summary: "Cybernetically rebuilt from his people's deadliest beast DNA to guard the fleeing Korbinite ark, Beta Ray Bill encountered Thor in deep space—and shocked the entire cosmos by lifting Mjolnir effortlessly! Impressed by his noble soul, Odin forged Stormbreaker specifically for Bill."
      },
      stats: { strength: 97, speed: 92, durability: 96, intelligence: 80, energy: 95, combat: 93 },
      powers: [
        { name: "Thor-Class Korbinite Strength", category: "Physical", description: "Defeated Thor Odinson cleanly in unarmed combat to earn Mjolnir's blessing.", rating: 97 },
        { name: "Stormbreaker (Uru Hammer-Axe)", category: "Artifact", description: "Channels elder lightning, cosmic blasts, interstellar flight, and weather manipulation.", rating: 96 },
        { name: "Cybernetic Endurance & Skin", category: "Defense", description: "Endures neutron star heat, deep-space vacuums, and strikes from Silver Surfer and Galactus.", rating: 96 },
        { name: "Skuttlebutt Sentient Starship", category: "Tech", description: "Commands a loyal living warship capable of planetary scans and deep-space jumps.", rating: 88 },
        { name: "Sworn Guardian Discipline", category: "Combat", description: "Centuries defending his surviving people against Surtur, Fin Fang Foom, and Knull.", rating: 93 }
      ],
      strongestForm: {
        name: "Twilight-Sword Beta Ray Bill (Muspelheim Champion)",
        source: "Beta Ray Bill Vol. 1 #5 (2021)",
        powerScale: "Skyfather-Level Apocalyptic Warrior",
        description: "After Stormbreaker shattered in King in Black, Bill fought straight through Muspelheim to claim Surtur's colossal flaming Twilight Sword—wielding planetary fire capable of slaughtering giant cosmic monsters and rivaling Odin-level foes.",
        statsBoost: { strength: 99, speed: 94, durability: 98, intelligence: 84, energy: 99, combat: 96 }
      },
      feats: [
        "Beat Thor cleanly in one-on-one combat on Skartheim and lifted Mjolnir.",
        "Slayed Surtur's legions and claimed the flaming Twilight Sword.",
        "Fought Silver Surfer, Gladiator, and Galactus' heralds across space."
      ]
    },
    {
      id: "mystique",
      name: "Mystique",
      alias: "Raven Darkhölme",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Street",
      tagline: "Centuries-Old Master Shapeshifter & Brotherhood Leader",
      imageUrl: "assets/characters/mystique.svg",
      theme: { primary: "#0476f2", secondary: "#f5b841", accent: "#38bdf8", bgDark: "#060e20", emblem: "diamond-duo", monogram: "MY" },
      origin: {
        sourceMedia: "Comics · Ms. Marvel #16 (1978) & X-Men Film Saga",
        era: "Bronze Age → Dawn of X",
        summary: "Having lived over a century manipulating governments, militaries, and secret cabals, blue-skinned mutant Raven Darkhölme can perfectly duplicate any voice, fingerprint, retina, or human frame. Mother to Nightcrawler and fierce partner of Destiny, she fights strictly for mutant survival and her own family."
      },
      stats: { strength: 42, speed: 58, durability: 58, intelligence: 90, energy: 18, combat: 93 },
      powers: [
        { name: "Molecular Shapeshifting", category: "Defense", description: "Copies any person down to DNA scent—or grows wings, armor scales, and sharp claws.", rating: 96 },
        { name: "Decelerated Aging & Healing", category: "Defense", description: "Over 100 years old yet recovers from bullets, stabs, and lethal toxins rapidly.", rating: 78 },
        { name: "Master Espionage & Disguise", category: "Intellect", description: "Infiltrated the Pentagon, Xavier's Mansion, Orchis, and presidential offices undetected.", rating: 95 },
        { name: "Acrobatic Martial Assassin", category: "Combat", description: "Outfought Wolverine, Rogue, and elite security squads using flexible blade/gun combos.", rating: 93 },
        { name: "Psychological Manipulation", category: "Mental", description: "Played X-Men, Avengers, and Magneto's Brotherhood against each other effortlessly.", rating: 91 }
      ],
      strongestForm: {
        name: "Quiet Council Apex Mystique (Enhanced Cellular Shift)",
        source: "Inferno (2021) & Immortal X-Men",
        powerScale: "Omega-Stealth Strategic Saboteur",
        description: "After Weapon X cellular upgrades enabled her to mask her scent even from Wolverine and forge weapons straight from body mass—and sitting on Krakoa's ruling Quiet Council—Raven outmaneuvered Professor X and Magneto themselves to resurrect Destiny.",
        statsBoost: { strength: 54, speed: 68, durability: 74, intelligence: 94, energy: 26, combat: 95 }
      },
      feats: [
        "Outsmarted both Professor X and Magneto to resurrect Destiny during Inferno.",
        "Assassinated Graydon Creed and crippled Orchis' anti-mutant program from inside.",
        "Held her own in fierce blade duels against Wolverine and Sabretooth."
      ]
    },
    {
      id: "taskmaster",
      name: "Taskmaster",
      alias: "Tony Masters",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Street",
      tagline: "Photographic Reflex Genius Who Copies Every Hero Alive",
      imageUrl: "assets/characters/taskmaster.svg",
      theme: { primary: "#f97316", secondary: "#0476f2", accent: "#e2e8f0", bgDark: "#0b0e16", emblem: "shield-star", monogram: "TM" },
      origin: {
        sourceMedia: "Comics · Avengers #195 (1980) & MCU Black Widow / Thunderbolts*",
        era: "Bronze Age → Modern",
        summary: "Ex-S.H.I.E.L.D. agent Tony Masters injected himself with an experimental Nazi super-soldier serum that unlocked Photographic Reflexes—letting him instantly copy any physical movement he watches once, at the cost of overwriting his personal memories. As the world's top combat instructor, he trains henchmen and hunts heroes."
      },
      stats: { strength: 46, speed: 68, durability: 52, intelligence: 84, energy: 26, combat: 98 },
      powers: [
        { name: "Photographic Muscle Reflexes", category: "Combat", description: "Perfectly mirrors Captain America, Spider-Man, Black Panther, Hawkeye, and Daredevil instantly.", rating: 99 },
        { name: "Fast-Forward Double-Speed", category: "Mobility", description: "Watches sped-up combat videos to fight briefly at double human reaction speed.", rating: 88 },
        { name: "Multi-Hero Weapon Arsenal", category: "Tech", description: "Carries a shield, katana, bow, wrist claws, and energy projections simulating stolen gadgets.", rating: 86 },
        { name: "Tactical Prediction Engine", category: "Intellect", description: "Anticipates enemy moves seconds early simply by recognizing classic martial patterns.", rating: 90 },
        { name: "Mercenary Survival Instinct", category: "Defense", description: "Smart enough to avoid Deadpool and Moon Knight because their chaos defies prediction.", rating: 84 }
      ],
      strongestForm: {
        name: "Full Double-Speed / Hard-Light Gear Taskmaster",
        source: "Taskmaster (2010 & 2020) & Udon Taskmaster",
        powerScale: "Peak Martial Composite",
        description: "Packing his Udon-designed hard-light energy projector—creating solid replicas of Cap's shield, Wolverine's claws, and Hawkeye's bow on demand—while chaining copied martial legends at fast-forward velocity, Taskmaster easily drops entire super-soldier squads.",
        statsBoost: { strength: 58, speed: 82, durability: 66, intelligence: 88, energy: 70, combat: 100 }
      },
      feats: [
        "Trained Crossbones, Spider-Woman, US Agent, and entire HYDRA strike teams.",
        "Held off both Captain America and Iron Man simultaneously on his debut.",
        "Outfought Bucky Barnes and Black Widow using combined Avengers techniques."
      ]
    },

    /* ===================== NEW DC (8) ===================== */
    {
      id: "superboy-prime",
      name: "Superboy-Prime",
      alias: "Kal-El of Earth-Prime",
      universe: "DC",
      alignment: "Villain",
      tier: "Multiversal",
      tagline: "Silver-Age Kryptonian Monster Who Punched Reality",
      imageUrl: "assets/characters/superboy-prime.svg",
      theme: { primary: "#0476f2", secondary: "#dc2626", accent: "#fde047", bgDark: "#061024", emblem: "diamond-s", monogram: "SP" },
      origin: {
        sourceMedia: "Comics · DC Comics Presents #87 (1985) & Infinite Crisis (2005)",
        era: "Modern Age → Dark Nights: Death Metal",
        summary: "Growing up on Earth-Prime—our real world where superheroes were just comic books—Clark Kent awakened Silver-Age Kryptonian powers right before the Anti-Monitor erased his universe. Driven bitter and unhinged after watching modern heroes turn dark, he shattered reality itself with his bare fists."
      },
      stats: { strength: 100, speed: 100, durability: 100, intelligence: 70, energy: 98, combat: 84 },
      powers: [
        { name: "Silver-Age Kryptonian Strength", category: "Physical", description: "Casually punches through dimensional walls—literally resurrected Jason Todd via a reality punch.", rating: 100 },
        { name: "Magic & Kryptonite Immunity", category: "Defense", description: "Completely immune to magic (shrugged off Black Adam) and unaffected by normal Kryptonite.", rating: 100 },
        { name: "Solar-Harvesting Guardian Armor", category: "Tech", description: "Anti-Monitor-inspired yellow-sun suit keeps his cells permanently overloaded past peak limits.", rating: 96 },
        { name: "FTL Blitz & Heat Vision", category: "Energy", description: "Slaughtered dozens of Green Lanterns and Titans in seconds at blinding interstellar speed.", rating: 99 },
        { name: "Unmatched Relentless Rage", category: "Combat", description: "Only two Supermen flying straight through a red sun stopped his Infinite Crisis rampage.", rating: 88 }
      ],
      strongestForm: {
        name: "Guardian-Amped / Death Metal Superboy-Prime",
        source: "Countdown / Sinestro Corps War & Death Metal: Secret Origin (2020)",
        powerScale: "High Outerversal / Darkest Knight Staggerer",
        description: "Supercharged by absorbing an exploding Guardian of the Universe—and ultimately redeeming himself in Death Metal by shattering The Darkest Knight's reality-warping grip across the Multiverse—Superboy-Prime stood toe-to-toe against Dr. Manhattan-level gods!",
        statsBoost: { strength: 100, speed: 100, durability: 100, intelligence: 84, energy: 100, combat: 94 }
      },
      feats: [
        "Literally punched the crystalline wall of reality, altering DC continuity and reviving Jason Todd.",
        "Soloed the Teen Titans, Green Lantern Corps, and Justice Society simultaneously.",
        "Knocked down The Darkest Knight in Death Metal: Secret Origin before finding peace."
      ]
    },
    {
      id: "hawkman",
      name: "Hawkman",
      alias: "Carter Hall · Winged Warrior of Thanagar",
      universe: "DC",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "Reincarnated Eternal Champion Wielding Nth Metal",
      imageUrl: "assets/characters/hawkman.svg",
      theme: { primary: "#d97706", secondary: "#dc2626", accent: "#fde047", bgDark: "#140d05", emblem: "mace", monogram: "HM" },
      origin: {
        sourceMedia: "Comics · Flash Comics #1 (1940), Hawkman (Venditti) & Black Adam (2022)",
        era: "Golden Age → Dawn of DC",
        summary: "Cursed and blessed to reincarnate endlessly across time and alien galaxies—from ancient Egyptian Prince Khufu to Thanagarian officer Katar Hol—Carter Hall wears an anti-gravity Nth Metal harness and wings. Fierce, loyal, and armed with millennia of battle memories, he anchors the Justice Society."
      },
      stats: { strength: 84, speed: 78, durability: 86, intelligence: 82, energy: 52, combat: 95 },
      powers: [
        { name: "Nth Metal Anti-Gravity Flight", category: "Mobility", description: "Harnesses Thanagarian Ninth Metal wings for agile supersonic dives and zero-G combat.", rating: 86 },
        { name: "Anti-Magic Nth Metal Mace", category: "Artifact", description: "Disrupts magical shields, shatters curses, and hits hard enough to stagger Black Adam.", rating: 90 },
        { name: "Millennia of Reincarnated Skill", category: "Combat", description: "Retains combat memories across thousands of lives—master of every blade, spear, and mace.", rating: 95 },
        { name: "Healing & Temperature Immunity", category: "Defense", description: "Nth Metal seals lethal fractures rapidly and shields against extreme frost or plasma.", rating: 86 },
        { name: "Archaeologist & Tactician", category: "Intellect", description: "Unmatched historian of ancient artifacts, Dark Multiverse lore, and JSA field tactics.", rating: 82 }
      ],
      strongestForm: {
        name: "Deathbringer / Sky Tyrant Nth-Metal Prime",
        source: "Hawkman Vol. 5 #1–29 (2018–2020)",
        powerScale: "Cosmic Guardian of All Realms",
        description: "Reclaiming the memories of all his alien lives across the cosmos—including the gigantic cosmic herald Ktar Deathbringer—Carter summoned the combined strength of countless warriors to defeat the Lord Beyond the Void and save the Multiverse.",
        statsBoost: { strength: 92, speed: 88, durability: 94, intelligence: 88, energy: 80, combat: 98 }
      },
      feats: [
        "Fought Black Adam directly inside the Justice Society and stood his ground.",
        "Led the JSA and proved crucial in resisting the Dark Multiverse invasion.",
        "Defeated Hath-Set and the Lord Beyond the Void across thousands of lifetimes."
      ]
    },
    {
      id: "hawkgirl",
      name: "Hawkgirl",
      alias: "Shayera Hol / Kendra Saunders",
      universe: "DC",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "Fierce Winged Sentinel of the Justice League",
      imageUrl: "assets/characters/hawkgirl.svg",
      theme: { primary: "#eab308", secondary: "#10b981", accent: "#fde047", bgDark: "#06140c", emblem: "mace", monogram: "HG" },
      origin: {
        sourceMedia: "Comics · Flash Comics #1 (1940) & Justice League Unlimited",
        era: "Golden Age → Dawn of DC",
        summary: "Sharing the eternal cosmic bond of Thanagar and ancient Egypt alongside Hawkman, Shayera Hol (and modern Justice League icon Kendra Saunders) tears into battle wielding an electrified anti-magic Nth Metal mace. Beloved pillar of Justice League Animated, she breaks spells and tyrants with unstoppable ferocity."
      },
      stats: { strength: 82, speed: 82, durability: 84, intelligence: 82, energy: 60, combat: 95 },
      powers: [
        { name: "Nth Metal Anti-Magic Mace", category: "Artifact", description: "Cleaves straight through magical forcefields, Doctor Fate wards, and alien lightning.", rating: 92 },
        { name: "Supersonic Winged Agility", category: "Mobility", description: "More nimble mid-air than Hawkman—executes blistering acrobatic dive-strikes.", rating: 88 },
        { name: "Thanagarian Battle Mastery", category: "Combat", description: "Fierce elite soldier trained across ancient wars and interstellar Thanagar fleets.", rating: 95 },
        { name: "Nth Metal Regeneration", category: "Defense", description: "Enhances physical strikes, shields against elemental blasts, and heals rapid wounds.", rating: 84 },
        { name: "Unbreakable Warrior Will", category: "Mental", description: "Chose Earth over her own Thanagarian Empire during Starcrossed and stood beside the League.", rating: 94 }
      ],
      strongestForm: {
        name: "Totality-Powered Hawkgirl (World Forger / JLU Peak)",
        source: "Justice League Vol. 4 (Scott Snyder) & JLU",
        powerScale: "Cosmic League Defender",
        description: "Serving directly beside Superman, Wonder Woman, and Martian Manhunter against Perpetua and the Legion of Doom—and channeling pure cosmic Nth Metal energy—Shayera shattered mystical deities and cracked Brainiac-level armor.",
        statsBoost: { strength: 90, speed: 90, durability: 92, intelligence: 86, energy: 86, combat: 97 }
      },
      feats: [
        "Iconically knocked out Solomon Grundy and shattered Doctor Fate's magic barriers in JLU.",
        "Stopped an invading Thanagarian armada alongside the Justice League in Starcrossed.",
        "Served as a core front-line warrior in Dark Nights: Metal."
      ]
    },
    {
      id: "poison-ivy",
      name: "Poison Ivy",
      alias: "Dr. Pamela Lillian Isley",
      universe: "DC",
      alignment: "Antihero / Ally",
      tier: "Omega",
      tagline: "Eco-Warrior Goddess Connected to the Primal Green",
      imageUrl: "assets/characters/poison-ivy.svg",
      theme: { primary: "#16a34a", secondary: "#ec4899", accent: "#4ade80", bgDark: "#051409", emblem: "leaf-crown", monogram: "PI" },
      origin: {
        sourceMedia: "Comics · Batman #181 (1966) & Poison Ivy (G. Willow Wilson)",
        era: "Silver Age → Dawn of DC",
        summary: "Brilliant Gotham botanist Dr. Pamela Isley was poisoned with deadly exotic plant toxins by her cruel mentor Jason Woodrue—awakening a permanent mystical connection to the primal force of all plant life: The Green. Protecting nature over humanity alongside Harley Quinn, she evolved into an Omega-level force."
      },
      stats: { strength: 48, speed: 52, durability: 66, intelligence: 92, energy: 94, combat: 70 },
      powers: [
        { name: "The Green (Chlorokinesis)", category: "Energy", description: "Commands towering vines, carnivorous monsters, and global forests simultaneously.", rating: 96 },
        { name: "Pheromone Mind Control", category: "Mental", description: "Subjugated the entire human race—including Superman, Wonder Woman, and Flash—in Everyone Loves Ivy.", rating: 97 },
        { name: "Total Toxin & Disease Immunity", category: "Defense", description: "Immune to every poison, virus, Joker venom, and fear gas on Earth.", rating: 92 },
        { name: "Botanical Biochemistry Genius", category: "Intellect", description: "Creates custom Kryptonite-laced pheromones, healing nectars, and bio-plagues effortlessly.", rating: 92 },
        { name: "Plant-Clone Resurrection", category: "Defense", description: "Rebuilds her consciousness through surviving roots or spores even after physical death.", rating: 88 }
      ],
      strongestForm: {
        name: "Avatar of the Green / Queen Ivy",
        source: "Batman #41–43 (Everyone Loves Ivy) & Poison Ivy (2023)",
        powerScale: "Planetary Bio-Mind God",
        description: "Tapping seamlessly into the entire planetary Green—without holding back—Pamela seized absolute telepathic control of literally EVERY person on Earth simultaneously, including Superman, Wonder Woman, Flash, and the entire Justice League, before Harley Quinn talked her down.",
        statsBoost: { strength: 76, speed: 74, durability: 92, intelligence: 95, energy: 99, combat: 80 }
      },
      feats: [
        "Controlled the mind of every human and hero on Earth simultaneously in Everyone Loves Ivy.",
        "Successfully enslaved Superman with Kryptonite-infused pheromones in Batman: Hush.",
        "Formed one of DC's most iconic antihero partnerships alongside Harley Quinn."
      ]
    },
    {
      id: "riddler",
      name: "The Riddler",
      alias: "Edward Nygma · Prince of Puzzles",
      universe: "DC",
      alignment: "Villain",
      tier: "Street",
      tagline: "Obsessive Genius Who Tests Batman's Mind to Breaking Point",
      imageUrl: "assets/characters/riddler.svg",
      theme: { primary: "#22c55e", secondary: "#7c3aed", accent: "#a3e635", bgDark: "#06140a", emblem: "hex-core", monogram: "ER" },
      origin: {
        sourceMedia: "Comics · Detective Comics #140 (1948) & The Batman (2022)",
        era: "Golden Age → Dawn of DC",
        summary: "Driven by a desperate childhood need to prove he is the smartest man in every room, brilliant puzzle designer Edward Nygma turned Gotham City into a deadly labyrinth of traps, ciphers, and deadly riddles. His single fatal flaw is an obsessive compulsion to leave clues for Batman to solve."
      },
      stats: { strength: 28, speed: 36, durability: 36, intelligence: 98, energy: 24, combat: 58 },
      powers: [
        { name: "Genius Puzzle & Cipher Intellect", category: "Intellect", description: "Rivals Batman in pure deduction—once figured out Bruce Wayne's secret identity outright.", rating: 98 },
        { name: "Deathtrap & Engineering Design", category: "Tech", description: "Constructs city-spanning laser mazes, floodwalls, EMP grids, and cyber-puzzles.", rating: 90 },
        { name: "Signature Question-Mark Cane", category: "Tech", description: "Conceals high-voltage tasers, holographic emitters, gas canisters, and sharp hooks.", rating: 64 },
        { name: "Blackout Citywide Sabotage", category: "Intellect", description: "Conquered Gotham completely during Batman: Zero Year turning it into a wild jungle.", rating: 94 },
        { name: "Obsessive Psychological Mindgames", category: "Mental", description: "Forces heroes into impossible moral dilemmas under ticking countdown clocks.", rating: 92 }
      ],
      strongestForm: {
        name: "Zero Year / War of Jokes and Riddles Mastermind",
        source: "Batman: Zero Year (2013–2014)",
        powerScale: "Citywide Strategic Conqueror",
        description: "Shutting down Gotham's power grid completely during Zero Year, Edward held the entire metropolis hostage for months—outsmarting Jim Gordon, Dr. Death, and a young Batman until Bruce solved a brutal citywide gauntlet.",
        statsBoost: { strength: 36, speed: 44, durability: 46, intelligence: 99, energy: 46, combat: 68 }
      },
      feats: [
        "Conquered Gotham outright and turned it into a dark wilderness during Zero Year.",
        "Deduced Bruce Wayne was Batman in Hush (before losing the memory briefly).",
        "Orchestrated the massive Joker vs Riddler civil war across Gotham."
      ]
    },
    {
      id: "penguin",
      name: "The Penguin",
      alias: "Oswald Chesterfield Cobblepot",
      universe: "DC",
      alignment: "Villain",
      tier: "Street",
      tagline: "Aristocratic Crime Broker Behind the Iceberg Lounge",
      imageUrl: "assets/characters/penguin.svg",
      theme: { primary: "#64748b", secondary: "#7c3aed", accent: "#e2e8f0", bgDark: "#0b0d14", emblem: "diamond-cane", monogram: "OC" },
      origin: {
        sourceMedia: "Comics · Detective Comics #58 (1941), The Batman & HBO The Penguin (2024)",
        era: "Golden Age → Dawn of DC",
        summary: "Scorned from childhood for his short stature and beak-like nose, aristocratic Oswald Cobblepot rose through Gotham's mafia ranks through cold cunning, ruthless blackmail, and impeccable business savvy. Operating legitimately out of the glamorous Iceberg Lounge, he controls Gotham's weapons and information trade."
      },
      stats: { strength: 34, speed: 34, durability: 44, intelligence: 90, energy: 36, combat: 66 },
      powers: [
        { name: "Underworld Syndicate Architect", category: "Intellect", description: "Controls judges, arms shipments, assassins, and Gotham's entire black-market economy.", rating: 92 },
        { name: "Trick Umbrella Arsenal", category: "Tech", description: "Concealed machine guns, flamethrowers, grappling blades, hypnotic discs, and poison darts.", rating: 78 },
        { name: "Ruthless Manipulation & Blackmail", category: "Mental", description: "Plays rival mob families and supervillains against each other cleanly to stay on top.", rating: 90 },
        { name: "Judo & Dirty Cane Fighting", category: "Combat", description: "Surprisingly scrappy brawler trained in judo and deadly point-blank trick-umbrella strikes.", rating: 66 },
        { name: "Iceberg Lounge Network", category: "Social", description: "Hears every dirty secret in Gotham before even Batman catches wind.", rating: 88 }
      ],
      strongestForm: {
        name: "Gotham's Supreme Crime Kingpin (HBO / Tom King)",
        source: "The Penguin (2024 Series) & Detective Comics",
        powerScale: "Apex Political Crime Emperor",
        description: "Eliminating the Falcone and Maroni families entirely from inside out while controlling both Gotham's mayor's office and its underworld supply chains, Oswald commands an army of mercenaries, heavy weapons, and unbreakable political cover.",
        statsBoost: { strength: 42, speed: 40, durability: 54, intelligence: 94, energy: 50, combat: 72 }
      },
      feats: [
        "Wiped out rival Gotham mob empires to rule from the Iceberg Lounge for decades.",
        "Regularly outwits Batman legally because his front business remains spotless.",
        "Armed dozens of Gotham's elite villains during major citywide wars."
      ]
    },
    {
      id: "spectre",
      name: "The Spectre",
      alias: "Jim Corrigan · Wrath of God",
      universe: "DC",
      alignment: "Antihero / Ally",
      tier: "Multiversal",
      tagline: "Bound Spirit of Divine Vengeance Answering Only to the Presence",
      imageUrl: "assets/characters/spectre.svg",
      theme: { primary: "#10b981", secondary: "#f8fafc", accent: "#6ee7b7", bgDark: "#05140e", emblem: "mystic-eye", monogram: "SP" },
      origin: {
        sourceMedia: "Comics · More Fun Comics #52 (1940) & Kingdom Come / Final Crisis",
        era: "Golden Age → Dawn of DC",
        summary: "When murdered cop Jim Corrigan stood before the gates of the afterlife, the supreme Presence refused to let him rest—binding him to Aztar, the fallen spirit representing the literal Wrath of God. Nearly omnipotent, the Spectre roams the Multiverse punishing wicked souls with absolute cosmic finality."
      },
      stats: { strength: 100, speed: 100, durability: 100, intelligence: 98, energy: 100, combat: 92 },
      powers: [
        { name: "Near-Omnipotent Divine Wrath", category: "Cosmic", description: "Transforms planets, erases gods, stops time, and rewrites magic across infinite dimensions.", rating: 100 },
        { name: "Reality & Soul Manipulation", category: "Magic", description: "Turns criminals to pillars of salt, glass, or dust and judges evil straight across eternity.", rating: 100 },
        { name: "Omnipresent Astral Form", category: "Defense", description: "Virtually indestructible—immune to everything save the Presence and Spear of Destiny.", rating: 100 },
        { name: "Cosmic Omniscience", category: "Intellect", description: "Perceives every sin, timeline, and hidden betrayal instantly across the Multiverse.", rating: 98 },
        { name: "Spear-Bound Judgment", category: "Offense", description: "Held off the Anti-Monitor himself at the dawn of time during Crisis on Infinite Earths.", rating: 99 }
      ],
      strongestForm: {
        name: "Unbound Spectre (Full Wrath of the Presence)",
        source: "Crisis on Infinite Earths #10 (1985) & Day of Vengeance",
        powerScale: "High Outerversal / Divine Executioner",
        description: "Freed of human tether and backed by the full cosmic sanction of DC's supreme God (The Presence), the Unbound Spectre casually destroyed Atlantis, ended the Ninth Age of Magic, and stalemated the Anti-Monitor at creation's very beginning.",
        statsBoost: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 96 }
      },
      feats: [
        "Battled the Anti-Monitor directly at the dawn of creation in Crisis on Infinite Earths.",
        "Demolished virtually every DC magic hero including Phantom Stranger in Day of Vengeance.",
        "Served as the literal conscience and divine judgment of the Justice Society."
      ]
    },
    {
      id: "stargirl",
      name: "Stargirl",
      alias: "Courtney Whitmore",
      universe: "DC",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "Next-Gen JSA Leader Wielding the Cosmic Staff",
      imageUrl: "assets/characters/stargirl.svg",
      theme: { primary: "#0476f2", secondary: "#f5b841", accent: "#fde047", bgDark: "#061224", emblem: "cosmic-staff", monogram: "SG" },
      origin: {
        sourceMedia: "Comics · Stars and S.T.R.I.P.E. #0 (1999) & CW Stargirl Series",
        era: "Modern Age → Dawn of DC",
        summary: "Discovering her stepfather Pat Dugan was once sidekick Stripsey to the Star-Spangled Kid, bold teenager Courtney Whitmore donned the Cosmic Converter Belt—and was soon chosen by Jack Knight's sentient Cosmic Staff itself. Rising into a bright, courageous heart of the Justice Society, she carries legacy forward."
      },
      stats: { strength: 62, speed: 78, durability: 72, intelligence: 78, energy: 88, combat: 82 },
      powers: [
        { name: "The Sentient Cosmic Staff", category: "Artifact", description: "Fires blinding stellar plasma bolts, creates force barriers, and leaps straight to her hand.", rating: 90 },
        { name: "Cosmic Converter Belt", category: "Tech", description: "Boosts strength, agility, stamina, and projects shooting-star energy blasts.", rating: 82 },
        { name: "Supersonic Staff-Flight", category: "Mobility", description: "Soars high across cities and starfields riding smooth gravimetric stellar waves.", rating: 86 },
        { name: "Gymnastic Staff Combat", category: "Combat", description: "Blends kickboxing, acrobatic sweeps, and rapid mid-air staff strikes cleanly.", rating: 82 },
        { name: "JSA Next-Gen Leadership", category: "Intellect", description: "Inspired and united a brand-new Justice Society against Eclipso and the Injustice Society.", rating: 84 }
      ],
      strongestForm: {
        name: "Full Stellar Synergy Stargirl (Belt + Staff Unbound)",
        source: "JSA (Geoff Johns) & Stargirl: The Lost Children",
        powerScale: "High Alpha Stellar Champion",
        description: "Fully synchronizing both the Cosmic Converter Belt and the sentient Cosmic Staff in harmony, Courtney unleashes star-level flares capable of staggering Solomon Grundy, pushing back Eclipso's shadows, and rescuing forgotten Golden Age heroes across time.",
        statsBoost: { strength: 76, speed: 88, durability: 84, intelligence: 84, energy: 94, combat: 88 }
      },
      feats: [
        "Defeated Eclipso and the Injustice Society alongside her rebuilt JSA team.",
        "Carried the legendary legacy of both the Star-Spangled Kid and Starman seamlessly.",
        "Rescued DC's lost Golden Age sidekicks from time displacement."
      ]
    }
  ];

  if (window.BATTLE_HUB_DATA && Array.isArray(window.BATTLE_HUB_DATA.characters)) {
    window.BATTLE_HUB_DATA.characters.push(...moreChars);
  }
})();
