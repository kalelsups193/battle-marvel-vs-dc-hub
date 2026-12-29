/* ==========================================================================
   MARVEL vs DC BATTLE HUB — LEGENDARY WEAPONS DATABASE (24 ICONIC ARTIFACTS)
   --------------------------------------------------------------------------
   To add a weapon:
   1. Append an object to `window.BATTLE_HUB_DATA.weapons`.
   2. Set `imageUrl` to any external URL or local path under assets/weapons/.
   3. Drop matching .jpg/.jpeg/.png/.webp files into assets/weapons/ and run
      `node scripts/sync-weapons.js` to auto-link them cleanly.
   ========================================================================== */

(function () {
  "use strict";

  const weapons = [
    /* ===================== MARVEL WEAPONS (12) ===================== */
    {
      id: "mjolnir",
      name: "Mjolnir",
      universe: "Marvel",
      type: "Divine",
      tags: ["Divine", "Artifact"],
      tagline: "Enchanted Uru Hammer of the Worthy",
      imageUrl: "assets/weapons/mjolnir.svg",
      theme: { primary: "#38bdf8", secondary: "#e62429", accent: "#e2e8f0", bgDark: "#0b111c", emblem: "mjolnir" },
      origin: {
        sourceMedia: "Comics · Journey into Mystery #83 (1962) & MCU Thor Saga",
        creator: "Eitri & the Dwarves of Nidavellir (Commissioned by Odin)",
        location: "Forge of Nidavellir · Asgard",
        summary: "Forged from near-indestructible mystic Uru metal inside the heart of a dying star, Mjolnir holds the primal cosmic Mother Tempest trapped within its core. Enchanted by Odin with the Worthiness spell, only those deemed truly noble and steadfast in battle can lift it and inherit the power of Thor."
      },
      wielders: [
        { name: "Thor", id: "thor" },
        { name: "Captain America", id: "captain-america" },
        { name: "Vision", id: "vision" },
        { name: "Beta Ray Bill", id: "beta-ray-bill" },
        { name: "Jane Foster" },
        { name: "Odin" }
      ],
      stats: { destructivePower: 94, versatility: 92, durability: 96, cosmicScale: 88 },
      abilities: [
        { name: "Worthiness Enchantment", category: "Magic", description: "Locks down completely against unworthy titans including Hulk, Thanos, and even Celestials.", rating: 96 },
        { name: "God-Blast Channeling", category: "Energy", description: "Unleashes concentrated life-force energy capable of staggering Galactus and cracking Celestial armor.", rating: 95 },
        { name: "Weather & Dimensional Control", category: "Cosmic", description: "Summons cosmic storms, opens portals across the Ten Realms, and tracks energy signatures.", rating: 91 },
        { name: "Energy Absorption & Reflection", category: "Defense", description: "Drains gamma, mystic, and cosmic blasts harmlessly before launching them back amplified.", rating: 90 }
      ],
      greatestFeat: {
        title: "Staggered a Fed Galactus & Slayed the Midgard Serpent",
        source: "Thor Vol. 1 #160–161 & #380",
        description: "Channeled Thor's full God-Blast through Mjolnir to drive off a hungry Galactus, shattered the dome of Exitar the Celestial, and enabled mortal heroes like Steve Rogers to duel Thanos directly."
      }
    },
    {
      id: "stormbreaker",
      name: "Stormbreaker",
      universe: "Marvel",
      type: "Divine",
      tags: ["Divine", "Artifact"],
      tagline: "A King's Weapon Forged to Slay Titans",
      imageUrl: "assets/weapons/stormbreaker.svg",
      theme: { primary: "#38bdf8", secondary: "#f5b841", accent: "#bae6fd", bgDark: "#08121f", emblem: "stormbreaker" },
      origin: {
        sourceMedia: "MCU Avengers: Infinity War (2018) & Comics · Thor #339 (1984)",
        creator: "Eitri of Nidavellir (with Thor & Groot in MCU)",
        location: "Reignited Star-Forge of Nidavellir",
        summary: "In classic comics, Odin forged Stormbreaker specifically for Beta Ray Bill after he proved worthy of Mjolnir. In the MCU, Thor reignited the dying neutron star forge of Nidavellir to craft the massive Uru hammer-axe—explicitly built as the mightiest weapon in Asgardian history with Groot's arm as its handle."
      },
      wielders: [
        { name: "Thor", id: "thor" },
        { name: "Beta Ray Bill", id: "beta-ray-bill" },
        { name: "Groot", id: "groot" },
        { name: "Captain America", id: "captain-america" }
      ],
      stats: { destructivePower: 96, versatility: 90, durability: 96, cosmicScale: 89 },
      abilities: [
        { name: "Bifrost Summoning", category: "Cosmic", description: "Opens instantaneous rainbow-bridge portals anywhere across the Nine Realms and deep space.", rating: 95 },
        { name: "No Worthiness Restriction", category: "Magic", description: "Allows sheer titanic might to cleave straight through mystic shields and cosmic energy beams.", rating: 90 },
        { name: "Uru Cleave & Storm Projection", category: "Offense", description: "Razor axe-blade and blunt hammer head channel raw lightning strong enough to pierce Uru armor.", rating: 96 },
        { name: "Sentient Bond & Return", category: "Mobility", description: "Answers its master's call across battlefields and grants rapid regeneration upon wielding.", rating: 88 }
      ],
      greatestFeat: {
        title: "Overpowered a Full Six-Stone Infinity Gauntlet Beam",
        source: "Avengers: Infinity War (2018)",
        description: "Hurled straight through a blazing combined energy blast fired by all six Infinity Stones simultaneously, lodging deep into Thanos' chest in Wakanda."
      }
    },
    {
      id: "infinity-gauntlet",
      name: "The Infinity Gauntlet",
      universe: "Marvel",
      type: "Cosmic",
      tags: ["Cosmic", "Artifact"],
      tagline: "Absolute Mastery Over All Six Pillars of Existence",
      imageUrl: "assets/weapons/infinity-gauntlet.svg",
      theme: { primary: "#f5b841", secondary: "#a855f7", accent: "#fde047", bgDark: "#140e06", emblem: "gauntlet" },
      origin: {
        sourceMedia: "Comics · The Infinity Gauntlet #1 (1991) & MCU Infinity Saga",
        creator: "Thanos (Comics) / Eitri of Nidavellir (MCU)",
        location: "Forge of Nidavellir / Deep Cosmos",
        summary: "Designed specifically to harness the combined fury of all six cosmic singularities—Space, Mind, Reality, Power, Time, and Soul—the golden Gauntlet elevates any mortal into a supreme god inside that Stones' native universe. Only beings like the Living Tribunal can effortlessly turn it off."
      },
      wielders: [
        { name: "Thanos", id: "thanos" },
        { name: "Iron Man", id: "iron-man" },
        { name: "Hulk", id: "hulk" },
        { name: "Adam Warlock", id: "adam-warlock" },
        { name: "Black Panther", id: "black-panther" },
        { name: "Nebula" }
      ],
      stats: { destructivePower: 100, versatility: 100, durability: 94, cosmicScale: 99 },
      abilities: [
        { name: "Universal Reality Manipulation", category: "Cosmic", description: "Rewrites matter, physics, gravity, and biological life simultaneously across an entire universe.", rating: 100 },
        { name: "Time & Space Omnipresence", category: "Energy", description: "Halts time universally, rewinds eras, or teleports across distant galaxies in an instant.", rating: 100 },
        { name: "Mind & Soul Command", category: "Mental", description: "Reads, traps, resurrects, or erases trillions of sentient souls with zero effort.", rating: 99 },
        { name: "Infinite Raw Power Output", category: "Offense", description: "Humbles Celestials, Galactus, Master Order, Lord Chaos, and Eternity simultaneously.", rating: 100 }
      ],
      greatestFeat: {
        title: "Erased Half of All Life & Defeated the Cosmic Pantheon",
        source: "Infinity Gauntlet #1–5 (1991) & Avengers: Infinity War (2018)",
        description: "With a casual snap of his fingers, Thanos deleted 50% of all living beings in the universe—then went on to imprison Eternity, Galactus, Love, Hate, and the Celestials at once."
      }
    },
    {
      id: "all-black-necrosword",
      name: "All-Black the Necrosword",
      universe: "Marvel",
      type: "Cosmic",
      tags: ["Cosmic", "Divine"],
      tagline: "The First Symbiote — Living Blade That Slays Gods",
      imageUrl: "assets/weapons/all-black-necrosword.svg",
      theme: { primary: "#dc2626", secondary: "#0f172a", accent: "#ef4444", bgDark: "#0b0507", emblem: "necrosword" },
      origin: {
        sourceMedia: "Comics · Thor: God of Thunder #2 (2012) & Venom #4 (2018)",
        creator: "Knull, King in Black",
        location: "The Primordial Abyss · Dawn of the Seventh Cosmos",
        summary: "Forged in total darkness before the birth of stars by Knull using the severed head of a murdered Celestial as a furnace and its cosmic energy as the flame, All-Black became the ancestor of every symbiote in existence. It grows infinitely stronger with every deity's blood it drinks."
      },
      wielders: [
        { name: "Knull", id: "knull" },
        { name: "Gorr the God Butcher", id: "gorr" },
        { name: "Loki", id: "loki" },
        { name: "Thor", id: "thor" },
        { name: "Galactus", id: "galactus" }
      ],
      stats: { destructivePower: 98, versatility: 92, durability: 97, cosmicScale: 97 },
      abilities: [
        { name: "Deicide God-Slaying Edge", category: "Offense", description: "Slices effortlessly through Celestial plating, Skyfather armor, and immortal godly flesh.", rating: 99 },
        { name: "Living Abyss Constructs", category: "Magic", description: "Spawns endless wings, armor plating, shadow spears, and Black Berserker armies.", rating: 96 },
        { name: "Divine Blood Absorption", category: "Cosmic", description: "Feeds on slain gods to scale from street weapon to star-extinguishing cosmic devastation.", rating: 97 },
        { name: "Symbiote Regeneration", category: "Defense", description: "Grants rapid healing and shapeshifting defense, vulnerable chiefly to pure Enigma Force light.", rating: 94 }
      ],
      greatestFeat: {
        title: "Decapitated a Celestial & Powering the God Bomb",
        source: "Venom Vol. 4 #4 & Thor: God of Thunder #11",
        description: "Beheaded a full-grown Celestial at the dawn of creation (turning its skull into Knowhere), allowed Gorr to solo three Thors, and fueled the Necroverse inside King Thor's final battle."
      }
    },
    {
      id: "ultimate-nullifier",
      name: "The Ultimate Nullifier",
      universe: "Marvel",
      type: "Cosmic",
      tags: ["Cosmic", "Tech"],
      tagline: "Palm-Sized Device Capable of Deleting Entire Timelines",
      imageUrl: "assets/weapons/ultimate-nullifier.svg",
      theme: { primary: "#38bdf8", secondary: "#94a3b8", accent: "#e0f2fe", bgDark: "#06101c", emblem: "nullifier" },
      origin: {
        sourceMedia: "Comics · Fantastic Four #50 (1966) & Abraxas Saga",
        creator: "Galactus (Component Aspect of Himself)",
        location: "Taa II · Galactus' Worldship",
        summary: "Deceptively resembling a tiny metallic gadget fitting in one palm, the Ultimate Nullifier is actually an extension of Galactus' own cosmic essence. In the hands of a mind sharp enough to focus its intent, it completely erases any chosen target from existence—along with the entire timeline containing it."
      },
      wielders: [
        { name: "Galactus", id: "galactus" },
        { name: "Mister Fantastic", id: "mister-fantastic" },
        { name: "Human Torch", id: "human-torch" },
        { name: "Silver Surfer", id: "silver-surfer" }
      ],
      stats: { destructivePower: 100, versatility: 84, durability: 92, cosmicScale: 100 },
      abilities: [
        { name: "Absolute Conceptual Erasure", category: "Cosmic", description: "Completely wipes a target—person, galaxy, or abstract god—from every point in history.", rating: 100 },
        { name: "Multiversal Reset Trigger", category: "Energy", description: "If fired recklessly without supreme willpower, deletes the user and resets the entire Multiverse.", rating: 100 },
        { name: "Cosmic Dread Deterrent", category: "Mental", description: "Even Galactus himself trembles when Reed Richards aims this tiny device at his chest.", rating: 96 },
        { name: "Willpower-Bound Interface", category: "Intellect", description: "Requires cosmic awareness or hyper-genius concentration to target cleanly without backfire.", rating: 88 }
      ],
      greatestFeat: {
        title: "Erased Abraxas & Reset the Entire Marvel Multiverse",
        source: "Fantastic Four Vol. 3 #49 (2002)",
        description: "Mister Fantastic fired the Nullifier directly at Abraxas—an entity born as the living embodiment of universal destruction—completely erasing him across infinite realities and restoring the Multiverse."
      }
    },
    {
      id: "twilight-sword",
      name: "Twilight Sword",
      universe: "Marvel",
      type: "Divine",
      tags: ["Divine", "Cosmic"],
      tagline: "Surtur's Molten Blade Forged to End the Nine Realms",
      imageUrl: "assets/weapons/twilight-sword.svg",
      theme: { primary: "#f97316", secondary: "#dc2626", accent: "#fde047", bgDark: "#1a0704", emblem: "twilight-blade" },
      origin: {
        sourceMedia: "Comics · Thor #337 (1983) & MCU Thor: Ragnarok (2017)",
        creator: "Surtur, Demon Lord of Muspelheim",
        location: "Muspelheim · Hearth of the Burning Galaxy",
        summary: "Ignited by Surtur inside the core of a burning galaxy, the colossal greatsword Twilight embodies pure apocalyptic fire destined to trigger Ragnarok. Enchanted with ancient elder magic, it slices effortlessly through dimensional barriers and shatters Odin's strongest wards."
      },
      wielders: [
        { name: "Surtur" },
        { name: "Loki", id: "loki" },
        { name: "Beta Ray Bill", id: "beta-ray-bill" },
        { name: "Thor", id: "thor" }
      ],
      stats: { destructivePower: 97, versatility: 84, durability: 96, cosmicScale: 94 },
      abilities: [
        { name: "Eternal Flame Destruction", category: "Energy", description: "Projects cataclysmic hellfire waves hot enough to incinerate entire planets and star systems.", rating: 98 },
        { name: "Dimensional Barrier Slicing", category: "Magic", description: "Carves clean breaches between realms and bypasses standard Asgardian enchantments.", rating: 93 },
        { name: "Ragnarok Catalyst", category: "Cosmic", description: "Capable of resetting magic cycles and extinguishing Yggdrasil's golden branches.", rating: 96 },
        { name: "Molten Star-Core Weight", category: "Offense", description: "Empowers wielders to overpower Odin, Hela, and Thor simultaneously in direct clashes.", rating: 94 }
      ],
      greatestFeat: {
        title: "Annihilated Asgard & Overpowered Hela",
        source: "Thor: Ragnarok (2017) & Simonson Thor Run",
        description: "Augmented by the Eternal Flame, Surtur plunged Twilight straight through the foundation of Asgard—instantly obliterating the entire golden realm and halting Hela permanently."
      }
    },
    {
      id: "cosmic-cube",
      name: "Cosmic Cube (Tesseract)",
      universe: "Marvel",
      type: "Cosmic",
      tags: ["Cosmic", "Tech", "Artifact"],
      tagline: "Sentient Containment Matrix Bending Raw Wish-Reality",
      imageUrl: "assets/weapons/cosmic-cube.svg",
      theme: { primary: "#38bdf8", secondary: "#0476f2", accent: "#e0f2fe", bgDark: "#051224", emblem: "cube" },
      origin: {
        sourceMedia: "Comics · Tales of Suspense #79 (1966) & MCU Infinity Saga",
        creator: "A.I.M. Scientists / Beyonders Energy Matrix",
        location: "Earth / Beyond Realm Conduit",
        summary: "Created when scientists pierced a doorway into the Beyond Realm (and housing the Space Stone in MCU canon), a Cosmic Cube grants its holder total power to reshape reality purely through conscious imagination—eventually evolving into a living sentient being like Kubik or Kobik."
      },
      wielders: [
        { name: "Red Skull", id: "red-skull" },
        { name: "Thanos", id: "thanos" },
        { name: "Doctor Doom", id: "doctor-doom" },
        { name: "Loki", id: "loki" },
        { name: "Captain America", id: "captain-america" }
      ],
      stats: { destructivePower: 97, versatility: 99, durability: 90, cosmicScale: 96 },
      abilities: [
        { name: "Wish-Driven Reality Edits", category: "Cosmic", description: "Turns thought directly into physical truth—creating armies, swapping history, or teleporting stars.", rating: 99 },
        { name: "Space-Bridge Teleportation", category: "Mobility", description: "Folds wormholes across any point in the galaxy with effortless precision.", rating: 96 },
        { name: "Infinite Energy Battery", category: "Energy", description: "Powers Hydra arsenals, orbital shields, and planetary terraforming engines indefinitely.", rating: 94 },
        { name: "Sentient Evolution", category: "Mental", description: "Eventually awakens as a childlike cosmic god capable of rivaling Celestials.", rating: 92 }
      ],
      greatestFeat: {
        title: "Rewrote Steve Rogers' History & Created Secret Empire",
        source: "Captain America: Steve Rogers (2016) & Tales of Suspense",
        description: "The sentient cube Kobik literally replaced Steve Rogers' memories with a Hydra past, while Thanos famously used a classic Cosmic Cube to trap Earth inside his absolute will."
      }
    },
    {
      id: "heart-of-the-universe",
      name: "Heart of the Universe",
      universe: "Marvel",
      type: "Cosmic",
      tags: ["Cosmic", "Conceptual"],
      tagline: "Direct Shard of Marvel's Supreme Creator Power",
      imageUrl: "assets/weapons/heart-of-the-universe.svg",
      theme: { primary: "#f5b841", secondary: "#c084fc", accent: "#fef08a", bgDark: "#14091a", emblem: "heart-star" },
      origin: {
        sourceMedia: "Comics · Marvel Universe: The End #1–6 (2003)",
        creator: "The One Above All (Supreme Being of Marvel)",
        location: "Extra-Dimensional Nexus of Creation",
        summary: "Existing far above even the Infinity Gauntlet and Cosmic Cubes, the Heart of the Universe is the raw central wellspring placed by The One Above All to patch cosmic flaws across reality. Whoever absorbs it becomes literally indistinguishable from every atom, mind, and soul in creation."
      },
      wielders: [
        { name: "Thanos", id: "thanos" },
        { name: "Akhenaten" }
      ],
      stats: { destructivePower: 100, versatility: 100, durability: 100, cosmicScale: 100 },
      abilities: [
        { name: "Omniversal Unity", category: "Cosmic", description: "Merges user directly with Eternity, Infinity, Death, and every living being in existence.", rating: 100 },
        { name: "Tribunal-Surpassing Output", category: "Energy", description: "Completely absorbs and erases the Living Tribunal alongside every abstract deity effortlessly.", rating: 100 },
        { name: "Absolute Omniscience", category: "Intellect", description: "Perceives every equation, soul, and timeline simultaneously across infinity.", rating: 100 },
        { name: "Complete Universal Rebirth", category: "Defense", description: "Rebuilds an entirely erased universe from pure nothingness without a single flaw.", rating: 100 }
      ],
      greatestFeat: {
        title: "Absorbed the Living Tribunal, Eternity & All Reality",
        source: "Marvel Universe: The End #5–6 (2003)",
        description: "Thanos absorbed the entire Marvel Universe—including the Living Tribunal and Eternity—into himself, then sacrificed that supreme power to resurrect creation intact."
      }
    },
    {
      id: "ebony-blade",
      name: "Ebony Blade",
      universe: "Marvel",
      type: "Divine",
      tags: ["Divine", "Artifact"],
      tagline: "Cursed Meteoric Greatsword of the Black Knight",
      imageUrl: "assets/weapons/ebony-blade.svg",
      theme: { primary: "#64748b", secondary: "#dc2626", accent: "#e2e8f0", bgDark: "#0b0b10", emblem: "ebony-sword" },
      origin: {
        sourceMedia: "Comics · Black Knight #1 (1955) & MCU Eternals (2021)",
        creator: "Merlin the Magician (from Starstone Meteorite)",
        location: "Camelot · Sixth-Century Britain",
        summary: "Forged by the wizard Merlin alongside King Arthur's Excalibur from an enchanted starstone meteorite, the Ebony Blade can cut straight through any substance in the universe—yet carries a savage blood curse feeding endlessly on the wielder's rage, paranoia, and trauma."
      },
      wielders: [
        { name: "Black Knight (Dane Whitman)" },
        { name: "Blade", id: "blade" },
        { name: "Sersi" },
        { name: "Valkyrie", id: "valkyrie" }
      ],
      stats: { destructivePower: 88, versatility: 78, durability: 96, cosmicScale: 72 },
      abilities: [
        { name: "Adamantium-Cleaving Edge", category: "Offense", description: "Slices effortlessly through solid steel, magic shields, vibranium, and even enchanted metals.", rating: 94 },
        { name: "Magic Absorption & Immunity", category: "Defense", description: "Deflects mystic lightning, curses, and eldritch spells while protecting its holder from death.", rating: 91 },
        { name: "Immortality & Healing Pact", category: "Magic", description: "Prevents fatal bleeding and returns its wielder from lethal trauma at a dark mental cost.", rating: 86 },
        { name: "Blade Summoning Bond", category: "Mobility", description: "Mystically teleports back into its master's grip whenever danger strikes.", rating: 80 }
      ],
      greatestFeat: {
        title: "Cut Clean Through a Celestial-Touched Shield & Ares",
        source: "Avengers / King in Black: Black Knight",
        description: "Dane Whitman shattered demonic elder shields and drove back Knull's symbiote dragon forces using the blade's unbreakable dark edge—though at constant risk to his sanity."
      }
    },
    {
      id: "ten-rings",
      name: "Ten Rings",
      universe: "Marvel",
      type: "Artifact",
      tags: ["Artifact", "Cosmic", "Tech"],
      tagline: "Mystical Cosmic Arm-Rings Granting Immortality & Dragon Force",
      imageUrl: "assets/weapons/ten-rings.svg",
      theme: { primary: "#f5b841", secondary: "#dc2626", accent: "#fde047", bgDark: "#140b05", emblem: "rings-ten" },
      origin: {
        sourceMedia: "Comics · Tales of Suspense #50 (1964) & MCU Shang-Chi (2021)",
        creator: "Makluan Alien Starship (Comics) / Unknown Ancient Origin (MCU)",
        location: "Valley of Spirits / Ta Lo · Earth",
        summary: "Originally discovered by the Mandarin inside a crashed alien Makluan ship—and reimagined in the MCU as ten gleaming indestructible forearm rings granting Wenwu a thousand years of empire—these rings amplify martial skill with blistering kinetic waves and beacon-like cosmic resonance."
      },
      wielders: [
        { name: "Shang-Chi", id: "shang-chi" },
        { name: "Wenwu (The Mandarin)" },
        { name: "Tony Stark (briefly)", id: "iron-man" }
      ],
      stats: { destructivePower: 86, versatility: 90, durability: 94, cosmicScale: 78 },
      abilities: [
        { name: "Kinetic Shockwave Blasts", category: "Energy", description: "Projects golden/blue whip-like plasma arcs and concussive bursts tearing through armies.", rating: 88 },
        { name: "Immortality & Eternal Youth", category: "Defense", description: "Extends its wielder's lifespan indefinitely while shrugging off aging and lethal strikes.", rating: 92 },
        { name: "Mid-Air Acrobatics & Platforms", category: "Mobility", description: "Creates hovering spring-rings for dizzying aerial martial maneuvers and long-range leaps.", rating: 86 },
        { name: "10 Distinct Makluan Powers (Comics)", category: "Magic", description: "Each ring grants unique elemental blasts: ice, flame, vortex, disintegration, and mind-beam.", rating: 91 }
      ],
      greatestFeat: {
        title: "Shattered the Soul-Eating Dweller-in-Darkness",
        source: "Shang-Chi and the Legend of the Ten Rings (2021)",
        description: "Channeled through Ta Lo's dragon-chi flow, Shang-Chi launched all ten rings straight inside the colossal Dweller-in-Darkness and blew the extradimensional demon completely apart."
      }
    },
    {
      id: "hofund",
      name: "Hofund (Heimdall's Sword)",
      universe: "Marvel",
      type: "Divine",
      tags: ["Divine", "Artifact"],
      tagline: "All-Seeing Asgardian Key Unlocking the Bifrost",
      imageUrl: "assets/weapons/hofund.svg",
      theme: { primary: "#f5b841", secondary: "#38bdf8", accent: "#fef08a", bgDark: "#0b111c", emblem: "hofund" },
      origin: {
        sourceMedia: "Comics · Journey into Mystery #85 (1962) & MCU Thor Saga",
        creator: "Odin / Forged in Asgard",
        location: "Himinbjörg · Edge of the Bifrost Bridge",
        summary: "Entrusted exclusively to Heimdall the All-Seeing Guardian of the Bifrost, Hofund is a radiant enchanted Uru greatsword that channels the collective cosmic energy of the Nine Realms—opening interdimensional portals while granting omniscient sight to whoever holds it."
      },
      wielders: [
        { name: "Heimdall" },
        { name: "Daredevil", id: "daredevil" },
        { name: "Thor", id: "thor" }
      ],
      stats: { destructivePower: 84, versatility: 89, durability: 92, cosmicScale: 84 },
      abilities: [
        { name: "Bifrost Portal Key", category: "Cosmic", description: "Channels blazing cosmic rainbow energy connecting all Nine Realms in seconds.", rating: 94 },
        { name: "All-Seeing Cosmic Vision", category: "Sensory", description: "Bestows omniscient perception across trillions of souls, tracking hidden threats instantly.", rating: 96 },
        { name: "Blue Cosmic Flame", category: "Energy", description: "Surrounds blade edge in mystical sapphire fire hotter than ordinary molten steel.", rating: 86 },
        { name: "Dark Magic Teleportation", category: "Mobility", description: "Can summon dark-energy emergency Bifrost jumps even when the main bridge lies broken.", rating: 88 }
      ],
      greatestFeat: {
        title: "Empowered Daredevil as the God Without Fear",
        source: "War of the Realms #5 (2019)",
        description: "When Heimdall fell defending Asgard, Matt Murdock grasped Hofund—gaining omniscient vision across the entire cosmos to coordinate Earth's desperate defense against Malekith."
      }
    },
    {
      id: "casket-ancient-winters",
      name: "Casket of Ancient Winters",
      universe: "Marvel",
      type: "Divine",
      tags: ["Divine", "Artifact", "Cosmic"],
      tagline: "Relic Holding the Eternal Freezing Fury of Ymir",
      imageUrl: "assets/weapons/casket-ancient-winters.svg",
      theme: { primary: "#38bdf8", secondary: "#0284c7", accent: "#e0f2fe", bgDark: "#041220", emblem: "frost-box" },
      origin: {
        sourceMedia: "Comics · Thor #344 (1984) & MCU Thor (2011)",
        creator: "Ancient Frost Giants of Jotunheim (Ymir's Fury)",
        location: "Jotunheim / Odin's Vault · Asgard",
        summary: "Sealed inside a glowing crystalline chest stolen from Jotunheim by Odin after an ancient war, the Casket holds the endless mystical Fimbulwinter of the original Frost Giant Ymir—capable of plunging entire planets into an eternal cosmic ice age in minutes."
      },
      wielders: [
        { name: "Loki", id: "loki" },
        { name: "Laufey" },
        { name: "Malekith" },
        { name: "Odin" }
      ],
      stats: { destructivePower: 91, versatility: 80, durability: 88, cosmicScale: 86 },
      abilities: [
        { name: "Planetary Ice-Age Storm", category: "Energy", description: "Unleashes infinite sub-zero winds strong enough to freeze entire worlds solid within hours.", rating: 95 },
        { name: "Asgardian-Freezing Mist", category: "Offense", description: "Instantly encases Frost Giants, Heimdall, and even gods inside mystical unbreakable frost.", rating: 90 },
        { name: "Endless Magical Reserves", category: "Magic", description: "Never depletes—sustained eternally by primordial Jotunheim winter spirits.", rating: 88 },
        { name: "Rejuvenation for Frost Giants", category: "Defense", description: "Restores vitality and magnifies the cold sorcery of Laufey and Loki's lineage.", rating: 84 }
      ],
      greatestFeat: {
        title: "Encased Earth in Fimbulwinter & Froze Heimdall Solid",
        source: "Thor Vol. 1 #346–348 & MCU Thor (2011)",
        description: "Malekith cracked open the Casket to trap New York and the northern hemisphere in lethal eternal winter, forcing Thor and Beta Ray Bill to race to seal it."
      }
    },

    /* ===================== DC WEAPONS (12) ===================== */
    {
      id: "anti-life-equation",
      name: "The Anti-Life Equation",
      universe: "DC",
      type: "Conceptual",
      tags: ["Conceptual", "Cosmic"],
      tagline: "Mathematical Proof That Free Will Is Meaningless",
      imageUrl: "assets/weapons/anti-life-equation.svg",
      theme: { primary: "#dc2626", secondary: "#0f172a", accent: "#ef4444", bgDark: "#140507", emblem: "omega" },
      origin: {
        sourceMedia: "Comics · Forever People #5 (1971) & Final Crisis (2008)",
        creator: "Discovered via the Source / Primordial Tyranny",
        location: "Sphere of the Gods · Apokolips / Beyond Source Wall",
        summary: "Rather than forged steel, the Anti-Life Equation is a terrifying living formula etched into reality itself: loneliness + alienation + fear + despair = Anti-Life. Spoken aloud or broadcast digitally, it instantly obliterates free will—turning billions of souls into mindless extensions of Darkseid."
      },
      wielders: [
        { name: "Darkseid", id: "darkseid" },
        { name: "Orion" },
        { name: "Batman (briefly)", id: "batman" },
        { name: "Mister Miracle" }
      ],
      stats: { destructivePower: 99, versatility: 96, durability: 100, cosmicScale: 100 },
      abilities: [
        { name: "Total Free-Will Erasure", category: "Mental", description: "Enslaves billions of minds—even Kryptonians and cosmic heroes—upon simply hearing or seeing it.", rating: 100 },
        { name: "Multiversal Broadcast Plague", category: "Cosmic", description: "Spread instantly via email, television, and radio across all of Earth in Final Crisis.", rating: 99 },
        { name: "Conceptual Immortality", category: "Defense", description: "Cannot be shattered or melted because it exists as pure dark mathematical truth.", rating: 100 },
        { name: "Reality Entropy Resonance", category: "Energy", description: "Accelerates the total collapse of multiversal hope, turning heroes into Justifiers.", rating: 98 }
      ],
      greatestFeat: {
        title: "Enslaved Nearly All of Humanity Across Earth in Seconds",
        source: "Final Crisis #3–6 (2008)",
        description: "Darkseid broadcast the Equation digitally across every screen on Earth, instantly bending billions of minds—including Wonder Woman and Catwoman—to his singular will."
      }
    },
    {
      id: "mother-box",
      name: "Mother Box",
      universe: "DC",
      type: "Tech",
      tags: ["Tech", "Cosmic", "Divine"],
      tagline: "Living Supercomputer Forged by the New Gods",
      imageUrl: "assets/weapons/mother-box.svg",
      theme: { primary: "#f5b841", secondary: "#0476f2", accent: "#fde047", bgDark: "#061020", emblem: "mother-box" },
      origin: {
        sourceMedia: "Comics · Forever People #1 (1971) & Zack Snyder's Justice League",
        creator: "Himon of New Genesis (Tied to the Source)",
        location: "New Genesis & Apokolips",
        summary: "Affectionately emitting rhythmic 'Ping!' chimes, a Mother Box is a sentient palm-sized living computer forged by New God genius Himon tapping directly into the Source. Capable of opening Boom Tubes, healing fatal trauma, and reshaping matter, it loves its owner unconditionally."
      },
      wielders: [
        { name: "Cyborg", id: "cyborg" },
        { name: "Darkseid", id: "darkseid" },
        { name: "Green Lantern", id: "green-lantern" },
        { name: "Orion" },
        { name: "Steppenwolf" }
      ],
      stats: { destructivePower: 86, versatility: 99, durability: 94, cosmicScale: 95 },
      abilities: [
        { name: "Boom Tube Dimensional Travel", category: "Mobility", description: "Resizes travelers cleanly between mortal space and the titanic Sphere of the Gods.", rating: 98 },
        { name: "Cellular Repair & Resurrection", category: "Defense", description: "Rebuilds ruined organs, saved Victor Stone's life, and literally revived Superman in DCEU.", rating: 96 },
        { name: "Matter & Gravity Control", category: "Energy", description: "Rearranges atomic structures, absorbs energy surges, and manipulates magnetic fields.", rating: 93 },
        { name: "Source-Linked Sentient AI", category: "Intellect", description: "Hacks alien systems, warns of incoming threats, and fuses with Green Lantern rings.", rating: 97 }
      ],
      greatestFeat: {
        title: "Evolved Hal Jordan Into God of Light & Terraformed Worlds",
        source: "Justice League: Darkseid War (2015) & Snyder Cut (2021)",
        description: "Three unified Mother Boxes nearly terraformed all of Earth into Apokolips—and fusing one to Hal Jordan's ring turned him into the near-omnipotent God of Light."
      }
    },
    {
      id: "green-lantern-ring",
      name: "Green Lantern Power Ring",
      universe: "DC",
      type: "Tech",
      tags: ["Tech", "Cosmic"],
      tagline: "The Most Powerful Weapon in the Universe — Limited Only by Will",
      imageUrl: "assets/weapons/green-lantern-ring.svg",
      theme: { primary: "#10b981", secondary: "#0476f2", accent: "#6ee7b7", bgDark: "#051912", emblem: "lantern" },
      origin: {
        sourceMedia: "Comics · Showcase #22 (1959) & Blackest Night (2009)",
        creator: "Guardians of the Universe (Oa)",
        location: "Central Power Battery · Planet Oa",
        summary: "Engineered by the immortal Guardians of the Universe using crystallized emerald willpower drawn from the Emotional Spectrum entity Ion, a Power Ring chooses fearless sentients across 3,600 space sectors—forging hard-light constructs limited purely by imagination and courage."
      },
      wielders: [
        { name: "Green Lantern", id: "green-lantern" },
        { name: "Green Lantern (John Stewart)", id: "gl-john-stewart" },
        { name: "Green Lantern (Guy Gardner)", id: "gl-guy-gardner" },
        { name: "Green Lantern (Kyle Rayner)", id: "gl-kyle-rayner" },
        { name: "Sinestro", id: "sinestro" }
      ],
      stats: { destructivePower: 93, versatility: 99, durability: 91, cosmicScale: 94 },
      abilities: [
        { name: "Hard-Light Construct Forging", category: "Energy", description: "Creates anything imagined—fighter jets, armor, Kryptonite radiation, or planetary cages.", rating: 98 },
        { name: "Emotional Spectrum Variants", category: "Cosmic", description: "Spans all seven rings (Will, Fear, Rage, Love, Hope, Compassion, Avarice) plus White & Black.", rating: 99 },
        { name: "Interstellar Life-Support", category: "Defense", description: "Shields users inside exploding suns, black holes, and hostile alien atmospheres.", rating: 93 },
        { name: "Universal AI & Translator", category: "Intellect", description: "Scans quantum matter, translates every alien tongue instantly, and projects wormholes.", rating: 92 }
      ],
      greatestFeat: {
        title: "Killed Krona & Powered the White Ring of Life",
        source: "War of the Green Lanterns (2011) & Brightest Day",
        description: "Hal Jordan channeled enough pure willpower to kill Krona holding every Emotional Entity, while Kyle Rayner mastered all seven rings simultaneously to wield the Life Equation."
      }
    },
    {
      id: "miracle-machine",
      name: "The Miracle Machine",
      universe: "DC",
      type: "Tech",
      tags: ["Tech", "Cosmic", "Conceptual"],
      tagline: "30th-Century Wishing Engine That Rebuilt the Multiverse",
      imageUrl: "assets/weapons/miracle-machine.svg",
      theme: { primary: "#f5b841", secondary: "#38bdf8", accent: "#fef08a", bgDark: "#0c111e", emblem: "miracle-orb" },
      origin: {
        sourceMedia: "Comics · Adventure Comics #367 (1968) & Final Crisis #7 (2009)",
        creator: "Controllers (Gifted to the Legion of Super-Heroes)",
        location: "30th Century Metropolis / Superman's Fortress",
        summary: "Compact, glowing, and infinitely dangerous, the Miracle Machine was built by the Controllers to convert pure conscious thought straight into absolute cosmic reality. Batman himself once memorized its impossible schematics—and Superman built one by hand inside Final Crisis to wish for a happy ending."
      },
      wielders: [
        { name: "Superman", id: "superman" },
        { name: "Brainiac 5" },
        { name: "Darkseid (targeted)", id: "darkseid" }
      ],
      stats: { destructivePower: 100, versatility: 100, durability: 92, cosmicScale: 100 },
      abilities: [
        { name: "Thought-to-Reality Conversion", category: "Cosmic", description: "Makes literally any wish true—from erasing cosmic vampires to rebuilding dead universes.", rating: 100 },
        { name: "Multiverse Restoration", category: "Energy", description: "Repaired reality cleanly after True Form Darkseid dragged 52 universes into collapse.", rating: 100 },
        { name: "Infinite Creative Potential", category: "Intellect", description: "Requires pure focused imagination; even a stray dark thought can doom civilizations.", rating: 96 },
        { name: "Solar-Core Fuel Requirement", category: "Tech", description: "Runs on pure stellar matter—Superman literally had to whistle its cosmic frequency to power it.", rating: 88 }
      ],
      greatestFeat: {
        title: "Wished Away Darkseid's Collapse & Rebuilt Reality",
        source: "Final Crisis #7 (2009)",
        description: "Powered by Element X and Superman's pure heart, the Miracle Machine restored the shattered DC Multiverse directly from the edge of oblivion with one simple wish."
      }
    },
    {
      id: "spear-of-destiny",
      name: "The Spear of Destiny",
      universe: "DC",
      type: "Divine",
      tags: ["Divine", "Artifact"],
      tagline: "Holy Lance Capable of Slaying the Spectre Himself",
      imageUrl: "assets/weapons/spear-of-destiny.svg",
      theme: { primary: "#eab308", secondary: "#dc2626", accent: "#fef08a", bgDark: "#140905", emblem: "spear" },
      origin: {
        sourceMedia: "Comics · Weird War Tales #50 (1977), JSA & Legends of Tomorrow",
        creator: "Ancient Roman Forge (Consecrated in Divine Blood)",
        location: "Earth / Vaults of the Justice Society",
        summary: "Known in legend as the Lance of Longinus, the Spear of Destiny absorbs supreme mystical power enabling its holder to bend the minds of any hero entering its sphere—and uniquely pierce even the immortal, nearly omnipotent Wrath of God: The Spectre."
      },
      wielders: [
        { name: "Superman", id: "superman" },
        { name: "Vandal Savage" },
        { name: "The Spectre", id: "spectre" },
        { name: "John Constantine (allied)", id: "john-constantine" }
      ],
      stats: { destructivePower: 96, versatility: 89, durability: 97, cosmicScale: 94 },
      abilities: [
        { name: "Divine Entity Vulnerability", category: "Magic", description: "One of the only weapons in DC capable of genuinely wounding and controlling The Spectre.", rating: 98 },
        { name: "Global Mind-Control Sphere", category: "Mental", description: "Corrupted the entire Justice Society and prevented Allied heroes from entering occupied Europe.", rating: 93 },
        { name: "Reality Rewriting (Legends)", category: "Cosmic", description: "In DC television canon, edits historical destiny across the entire timeline instantaneously.", rating: 94 },
        { name: "Indestructible Relic Edge", category: "Defense", description: "Impervious to physical destruction and magical erasure attempts.", rating: 96 }
      ],
      greatestFeat: {
        title: "Stabbed & Subdued the Wrath of God (The Spectre)",
        source: "Day of Vengeance / Infinite Crisis & JSA",
        description: "Armed with the Spear, mortal villains bent the near-omnipotent Spectre to their will—forcing the entire magical community to unite to stop the fallout."
      }
    },
    {
      id: "sword-of-superman",
      name: "Sword of Superman",
      universe: "DC",
      type: "Cosmic",
      tags: ["Cosmic", "Divine", "Artifact"],
      tagline: "Primordial Golden Blade Forged at the Big Bang",
      imageUrl: "assets/weapons/sword-of-superman.svg",
      theme: { primary: "#f5b841", secondary: "#0476f2", accent: "#fef08a", bgDark: "#061224", emblem: "super-sword" },
      origin: {
        sourceMedia: "Comics · Superman Annual #10 (1984)",
        creator: "Born Directly From the Primordial Big Bang",
        location: "Deep Space (Seeking Kal-El Across Millennia)",
        summary: "Forged literally during the birth of the universe itself—bearing Superman's iconic 'S' crest from the dawn of time—this legendary cosmic blade drifted across galaxies for billions of years until finding Clark Kent, offering total omniscience and omnipresence to whoever claims it."
      },
      wielders: [
        { name: "Superman", id: "superman" }
      ],
      stats: { destructivePower: 99, versatility: 97, durability: 100, cosmicScale: 99 },
      abilities: [
        { name: "Cosmic Omniscience", category: "Intellect", description: "Instantly reveals the entire truth of creation, space, and every atom inside the universe.", rating: 99 },
        { name: "Universal Omnipotence Grant", category: "Cosmic", description: "Elevates Superman far beyond solar limits to merge effortlessly with cosmic destiny.", rating: 99 },
        { name: "Unbreakable Big Bang Alloy", category: "Defense", description: "Forged at creation's spark—immune to heat, magic, and reality distortion.", rating: 100 },
        { name: "Solar-Shattering Edge", category: "Offense", description: "Effortlessly cleaves through cosmic tyrants and energy prisons across space.", rating: 97 }
      ],
      greatestFeat: {
        title: "Offered Superman Total Godhood — Which He Chose to Reject",
        source: "Superman Annual #10 (1984)",
        description: "After grasping the blade and sensing himself becoming literally one with all existence, Clark chose to hurl it back into the stars—refusing absolute godhood to stay human."
      }
    },
    {
      id: "lasso-and-godkiller",
      name: "Lasso of Truth & Godkiller Sword",
      universe: "DC",
      type: "Divine",
      tags: ["Divine", "Artifact"],
      tagline: "Hephaestus' Sacred Instruments Wielded by Wonder Woman",
      imageUrl: "assets/weapons/lasso-and-godkiller.svg",
      theme: { primary: "#f5b841", secondary: "#c92a2a", accent: "#fde047", bgDark: "#160a0d", emblem: "lasso-sword" },
      origin: {
        sourceMedia: "Comics · All Star Comics #8 (1941) & Deathstroke / Wonder Woman (2017)",
        creator: "Hephaestus, God of the Forge (From Gaea's Golden Girdle)",
        location: "Mount Olympus · Forged for the Amazons",
        summary: "Unbreakable golden truth paired with lethal divine steel: the Lasso of Truth compels absolute honesty and shatters illusions across dimensions, while Hephaestus' Godkiller Sword shifts weight and strikes with lethal sharpness specifically engineered to slay immortal Titans and Olympians."
      },
      wielders: [
        { name: "Wonder Woman", id: "wonder-woman" },
        { name: "Deathstroke", id: "deathstroke" },
        { name: "Cheetah", id: "cheetah" }
      ],
      stats: { destructivePower: 93, versatility: 92, durability: 99, cosmicScale: 90 },
      abilities: [
        { name: "Absolute Compulsion of Truth", category: "Mental", description: "Forces even gods, Batman, and Superman to reveal pure unfiltered truth and break illusions.", rating: 97 },
        { name: "Infinite Indestructible Length", category: "Defense", description: "Never snaps—anchored the weight of the entire Earth and restrained Ares and Doomsday.", rating: 99 },
        { name: "God-Slaying Precision Edge", category: "Offense", description: "Splits atomic bonds and pierces divine skin immune to mortal weaponry.", rating: 95 },
        { name: "Anti-Crisis Golden Vessel", category: "Cosmic", description: "Channeled pure Anti-Crisis light in Death Metal to reboot the DC Omniverse.", rating: 96 }
      ],
      greatestFeat: {
        title: "Channeled Anti-Crisis Power & Slew Olympian Gods",
        source: "Dark Nights: Death Metal #7 & Deathstroke #7",
        description: "Diana dipped the Lasso into the Forge of Worlds to defeat The Darkest Knight, while the Godkiller allowed both Deathstroke and Cheetah to battle true mythological gods."
      }
    },
    {
      id: "mobius-chair",
      name: "The Mobius Chair",
      universe: "DC",
      type: "Cosmic",
      tags: ["Cosmic", "Tech"],
      tagline: "Omniscient Space-Time Throne Built by the Anti-Monitor",
      imageUrl: "assets/weapons/mobius-chair.svg",
      theme: { primary: "#0476f2", secondary: "#94a3b8", accent: "#60a5fa", bgDark: "#060e1c", emblem: "mobius" },
      origin: {
        sourceMedia: "Comics · New Gods #1 (1971) & Justice League: Darkseid War",
        creator: "Mobius (Anti-Monitor) · Piloted by Metron",
        location: "Outside Standard Space-Time / New Genesis",
        summary: "Hovering effortlessly across dimensions, the Mobius Chair is the ultimate vessel of cosmic omniscience—capable of answering virtually any question about the universe, opening Boom Tubes instantaneously across realities, and even storing Doctor Manhattan's blue quantum energy."
      },
      wielders: [
        { name: "Metron" },
        { name: "Batman", id: "batman" },
        { name: "The Flash (Wally West)", id: "flash-wally" },
        { name: "Owlman" }
      ],
      stats: { destructivePower: 82, versatility: 100, durability: 96, cosmicScale: 99 },
      abilities: [
        { name: "Near-Total Omniscience", category: "Intellect", description: "Answers every secret instantly—even revealing Joker's three identities to Batman.", rating: 100 },
        { name: "Universal Teleportation & Time", category: "Mobility", description: "Cruises smoothly through the Bleed, alternate Earths, and the beginning or end of time.", rating: 99 },
        { name: "Tractor & Forcefield Defense", category: "Defense", description: "Repels direct assaults from New Gods, Superman, and collapsing reality waves.", rating: 96 },
        { name: "Doctor Manhattan Quantum Vessel", category: "Cosmic", description: "Temporarily infused Wally West with godlike blue connective energy spanning the Multiverse.", rating: 98 }
      ],
      greatestFeat: {
        title: "Turned Batman Into God of Knowledge & Wally Into Quantum God",
        source: "Justice League #42 (2015) & Flash Forward #6 (2020)",
        description: "Transformed Bruce Wayne into the all-knowing God of Knowledge during Darkseid War and later granted Wally West Doctor Manhattan's cosmic awareness across the Multiverse."
      }
    },
    {
      id: "cosmic-rod",
      name: "Cosmic Rod / Cosmic Staff",
      universe: "DC",
      type: "Tech",
      tags: ["Tech", "Cosmic"],
      tagline: "Stellar Energy Conduit of Starman & Stargirl",
      imageUrl: "assets/weapons/cosmic-rod.svg",
      theme: { primary: "#eab308", secondary: "#0476f2", accent: "#fde047", bgDark: "#061124", emblem: "cosmic-staff" },
      origin: {
        sourceMedia: "Comics · Adventure Comics #61 (1941), Starman & CW Stargirl",
        creator: "Ted Knight (Golden Age Starman)",
        location: "Opal City Observatory · Earth",
        summary: "Invented by astronomer Ted Knight after studying gravity and starlight, the Cosmic Rod absorbs stray stellar radiation from outer space and transforms it into flight, glowing energy blasts, magnetic fields, and force barriers—later refined into the legendary sentient Cosmic Staff."
      },
      wielders: [
        { name: "Stargirl (Courtney Whitmore)", id: "stargirl" },
        { name: "Jack Knight (Starman)" },
        { name: "Ted Knight" },
        { name: "Shade (allied)" }
      ],
      stats: { destructivePower: 80, versatility: 86, durability: 82, cosmicScale: 74 },
      abilities: [
        { name: "Stellar Plasma Bolts", category: "Energy", description: "Fires blinding star-powered beams capable of knocking back armored titans and Injustice villains.", rating: 84 },
        { name: "Gravity-Defying Flight", category: "Mobility", description: "Carries its wielder smoothly through skies while allowing acrobatic staff-surfing maneuvers.", rating: 85 },
        { name: "Sentient Loyalty & Bond", category: "Mental", description: "Reacts instinctively to protect Courtney Whitmore and recalls directly to her hand.", rating: 82 },
        { name: "Magnetic & Force Shields", category: "Defense", description: "Creates shimmering defensive domes and redirects incoming energy discharges.", rating: 80 }
      ],
      greatestFeat: {
        title: "Protected Opal City & Held Back the Shade & Eclipso",
        source: "Starman #1–80 (James Robinson) & JSA",
        description: "Generations of Knights and Courtney Whitmore wielded the Cosmic Staff against the Mist, Solomon Grundy, Eclipso, and cosmic threats invading the Justice Society."
      }
    },
    {
      id: "radion-bullet",
      name: "Radion Bullet",
      universe: "DC",
      type: "Tech",
      tags: ["Tech", "Cosmic"],
      tagline: "The One Poison Deadly Enough to Kill a New God",
      imageUrl: "assets/weapons/radion-bullet.svg",
      theme: { primary: "#10b981", secondary: "#dc2626", accent: "#a3e635", bgDark: "#0b1408", emblem: "bullet" },
      origin: {
        sourceMedia: "Comics · Final Crisis #6 (2009) & New Gods Lore",
        creator: "Apokoliptian / Reverse-Engineered by Batman",
        location: "Apokolips / Fired Inside Gotham",
        summary: "To immortal New Gods like Darkseid and Orion, Radion plays the exact same lethal role Kryptonite plays to Superman—corroding their invincible god-cells on contact. Breaking his lifelong rule against firearms for one singular shot, Batman fired a custom Radion bullet backward in time."
      },
      wielders: [
        { name: "Batman", id: "batman" },
        { name: "Orion" },
        { name: "Darkseid (victim)", id: "darkseid" }
      ],
      stats: { destructivePower: 92, versatility: 48, durability: 70, cosmicScale: 86 },
      abilities: [
        { name: "New God Cellular Toxicity", category: "Offense", description: "Bypasses immortal Fourth World durability instantly, poisoning gods from the inside out.", rating: 98 },
        { name: "Chronal Loop Trajectory", category: "Cosmic", description: "Batman fired the exact bullet that originally felled Orion directly back into Darkseid's shoulder.", rating: 90 },
        { name: "God-Shattering Impact", category: "Energy", description: "Destabilized Darkseid's mortal vessel long enough for Superman to sing away his essence.", rating: 92 },
        { name: "Absolute Last-Resort Status", category: "Intellect", description: "Crafted solely as a contingency against universal tyranny—useless against ordinary humans.", rating: 72 }
      ],
      greatestFeat: {
        title: "Batman Mortally Poisoned Darkseid in Final Crisis",
        source: "Final Crisis #6 (2009)",
        description: "Saying 'I'm making a once-in-a-lifetime exception,' Batman dodged Omega Beams long enough to shoot Darkseid straight in the chest—turning the tide to save the Multiverse."
      }
    },
    {
      id: "trident-of-poseidon",
      name: "Trident of Poseidon",
      universe: "DC",
      type: "Divine",
      tags: ["Divine", "Artifact"],
      tagline: "Sacred Royal Scepter Commanding All Seven Seas",
      imageUrl: "assets/weapons/trident-of-poseidon.svg",
      theme: { primary: "#0891b2", secondary: "#f5b841", accent: "#22d3ee", bgDark: "#041618", emblem: "trident" },
      origin: {
        sourceMedia: "Comics · Aquaman Vol. 7 (2011) & DCEU Aquaman (2018)",
        creator: "King Atlan / Blessed by Poseidon, God of the Sea",
        location: "Hidden Sea / Heart of Atlantis",
        summary: "Forged from indestructible Atlantean steel and blessed directly by Olympian sea god Poseidon, the gleaming golden Trident serves as the sacred symbol of Atlantis' rightful throne. Capable of piercing Kryptonians and summoning hurricanes, it obeys only the true King of the Seas."
      },
      wielders: [
        { name: "Aquaman", id: "aquaman" },
        { name: "King Atlan" },
        { name: "Mera" },
        { name: "Poseidon" }
      ],
      stats: { destructivePower: 91, versatility: 88, durability: 96, cosmicScale: 84 },
      abilities: [
        { name: "Tidal & Tempest Sovereignty", category: "Energy", description: "Commands planet-wide tsunamis, lightning strikes, whirlpools, and sudden earthquakes.", rating: 92 },
        { name: "Magic God-Piercing Prongs", category: "Offense", description: "Bypasses Kryptonian and New God resistance—drew blood directly from Darkseid's chest.", rating: 94 },
        { name: "Teleportation & Water Shields", category: "Magic", description: "Transports its master across oceans instantly and projects impenetrable aqua-barriers.", rating: 86 },
        { name: "Total Oceanic Command", category: "Mental", description: "Unifies all seven underwater kingdoms and awakens mythic leviathans like the Karathen.", rating: 90 }
      ],
      greatestFeat: {
        title: "Pierced Darkseid's Chest & Awakened the Karathen",
        source: "Justice League #5 (New 52) & Aquaman (2018)",
        description: "Arthur hurled the Trident straight into Darkseid's armor—making even the Lord of Apokolips bleed—and later claimed Atlantis' crown by calming the colossal Karathen."
      }
    },
    {
      id: "nth-metal-mace",
      name: "Nth Metal Mace & Gear",
      universe: "DC",
      type: "Artifact",
      tags: ["Artifact", "Cosmic", "Divine"],
      tagline: "Anti-Magic Thanagarian Metal Breaking Spells & Gravity",
      imageUrl: "assets/weapons/nth-metal-mace.svg",
      theme: { primary: "#d97706", secondary: "#64748b", accent: "#fbbf24", bgDark: "#140e06", emblem: "mace" },
      origin: {
        sourceMedia: "Comics · Flash Comics #1 (1940), Dark Nights: Metal & JLU",
        creator: "Ancient Thanagarian / Ninth Metal From the Dark Multiverse",
        location: "Thanagar / Ancient Egypt",
        summary: "Mined from the mysterious 'Ninth Metal' native to Thanagar and tied directly to the cosmic Forge of Worlds, Nth Metal grants flight, regeneration, extreme temperature shielding, and devastating anti-magic shockwaves—turning Hawkman and Hawkgirl's winged gear into god-slaying relics."
      },
      wielders: [
        { name: "Hawkman (Carter Hall)", id: "hawkman" },
        { name: "Hawkgirl (Shayera Hol)", id: "hawkgirl" },
        { name: "Black Adam (allied)", id: "black-adam" },
        { name: "Deathstroke (armor)", id: "deathstroke" }
      ],
      stats: { destructivePower: 86, versatility: 89, durability: 94, cosmicScale: 84 },
      abilities: [
        { name: "Supreme Anti-Magic Disruption", category: "Magic", description: "Shatters mystic constructs, breaks Doctor Fate shields, and severs demonic curses cleanly.", rating: 95 },
        { name: "Gravity-Nullifying Flight", category: "Mobility", description: "Allows effortless supersonic gliding and heavy aerial impact dives without jet fuel.", rating: 88 },
        { name: "Healing & Reincarnation Bond", category: "Defense", description: "Seals deep fractures rapidly, regulates temperature, and anchors Hawkman's eternal soul.", rating: 90 },
        { name: "Electro-Shock Mace Strike", category: "Offense", description: "Crushes heavy armor and staggers heavyweights like Solomon Grundy and Black Adam.", rating: 87 }
      ],
      greatestFeat: {
        title: "Held Back Dark Multiverse Barbatos & Shattered Magic Gods",
        source: "Dark Nights: Metal (2017) & Justice League Unlimited",
        description: "Pure Nth Metal proved the single most critical material for wounding Barbatos and Dark Knights invaders, while Hawkgirl famously floored Solomon Grundy and Fate's magic shields."
      }
    }
  ];

  if (!window.BATTLE_HUB_DATA) window.BATTLE_HUB_DATA = {};
  window.BATTLE_HUB_DATA.weapons = weapons;
})();
