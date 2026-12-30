/* ==========================================================================
   MARVEL vs DC BATTLE HUB — COSMIC, MYSTICAL & OMNIVERSAL ROSTER (+27)
   --------------------------------------------------------------------------
   Adds 19 DC + 8 Marvel supreme entities, abstracts, monitors, The Endless,
   and cosmic titans (0 duplicates; Zatanna and Gorr already exist in DB).
   Grand Total Roster: 142 + 27 = 169 UNIQUE CHARACTERS (87 Marvel · 82 DC).
   ========================================================================== */

(function () {
  "use strict";

  const cosmicChars = [
    /* ===================== DC COSMIC & MULTIVERSAL (19) ===================== */
    {
      id: "the-presence",
      name: "The Presence",
      alias: "The Voice · The Source's Creator · Yahweh",
      universe: "DC",
      alignment: "Cosmic / Entity",
      tier: "Omniversal",
      tagline: "Supreme Omnipotent Creator of the Entire DC Omniverse",
      imageUrl: "assets/characters/the-presence.svg",
      theme: { primary: "#f5b841", secondary: "#fff7ed", accent: "#fde047", bgDark: "#161105", emblem: "divine-halo", monogram: "TP" },
      origin: {
        sourceMedia: "Comics · More Fun Comics #52 (1940) & Lucifer (2000)",
        era: "Golden Age → Omniversal",
        summary: "Existing before light, time, and the Void itself, The Presence is the supreme creator deity of the DC Universe—appearing variously as the booming Voice of the Spectre, a kindly bearded gentleman in a bowler hat, a glowing hand over creation, and the father of Michael Demiurgos and Lucifer Morningstar."
      },
      stats: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 95 },
      powers: [
        { name: "Omnipotence & Absolute Creation", category: "Cosmic", description: "Creates, sustains, and unmakes entire infinite multiverses and realms beyond space-time with a thought.", rating: 100 },
        { name: "Omniscience", category: "Intellect", description: "Knows every past, present, future, and potential narrative across every plane of DC existence.", rating: 100 },
        { name: "Omnipresence", category: "Mobility", description: "Simultaneously inhabits Heaven, the Sphere of the Gods, the Source, and mortal reality.", rating: 100 },
        { name: "Supreme Reality & Soul Authority", category: "Magic", description: "Empowers the Spectre, grants archangels their demiurgic fire, and resurrects dead worlds effortlessly.", rating: 100 },
        { name: "Transcendent Form-Shifting", category: "Physical", description: "Manifests as a voice, a mortal, a hound, or an infinite golden radiance without any physical limit.", rating: 100 }
      ],
      strongestForm: {
        name: "True Form / Supreme Omniversal Creator",
        source: "Lucifer #75 (2006) & The Spectre (Vol. 3)",
        powerScale: "Tier 0 · Boundless Supreme Creator",
        description: "Outside the duality of light and void, The Presence transcends every Monitor, New God, and Endless sibling—willingly passing the mantle of creation to Elaine Belloc simply to walk beyond eternity.",
        statsBoost: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 100 }
      },
      feats: [
        "Spoke the entire DC Multiverse, Heaven, and Hell into existence from primordial nothingness.",
        "Empowered both Michael Demiurgos' infinite power and Lucifer's infinite will.",
        "Voluntarily abdicated omniscience and handed all of creation to Elaine Belloc."
      ],
      keyIssues: ["More Fun Comics #52 (1940)", "Lucifer #75 (2006)", "The Spectre Vol. 3 #1–62", "Phantom Stranger Vol. 4 #1–22", "DC Universe: Zero"],
      sources: [
        { label: "DC Database: The Presence", site: "Fandom Wiki", url: "https://dc.fandom.com/wiki/Presence" },
        { label: "Wikipedia: Presence (DC Comics)", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Presence_(DC_Comics)" },
        { label: "Comic Vine: The Presence", site: "Comic Vine", url: "https://comicvine.gamespot.com/the-presence/4005-44577/" },
        { label: "DC.com Search Archive", site: "DC.com", url: "https://www.dc.com/search?q=The+Presence" }
      ],
      bestAppearances: {
        comics: ["Lucifer (Mike Carey)", "The Spectre (John Ostrander)", "Swamp Thing (Alan Moore)", "Trinity of Sin: The Phantom Stranger"],
        games: ["DC Universe Online"]
      }
    },
    {
      id: "the-source-overvoid",
      name: "The Source / Overvoid",
      alias: "Monitor-Mind · The Blank Canvas of Creation",
      universe: "DC",
      alignment: "Cosmic / Entity",
      tier: "Omniversal",
      tagline: "Infinite White Canvas Upon Which the DC Multiverse Is Drawn",
      imageUrl: "assets/characters/the-source-overvoid.svg",
      theme: { primary: "#e2e8f0", secondary: "#38bdf8", accent: "#f8fafc", bgDark: "#0b1019", emblem: "beyond-star", monogram: "OV" },
      origin: {
        sourceMedia: "Comics · New Gods #1 (1971) & Final Crisis: Superman Beyond #1–2 (2008)",
        era: "Bronze Age → Omniversal",
        summary: "Existing beyond the Source Wall, the Overvoid (Monitor-Mind) is the infinite, unblemished white canvas of pure consciousness in which the entire DC Multiverse first appeared as a microscopic flaw. Often equated with The Source of the New Gods, it sent out the probe Dax Novu to study story itself."
      },
      stats: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 94 },
      powers: [
        { name: "Blank Canvas Meta-Omnipotence", category: "Cosmic", description: "Contains the totality of DC fiction, monitors, and timelines as ink marks on its infinite expanse.", rating: 100 },
        { name: "Source Energy Emanation", category: "Energy", description: "Powers the New Gods, the Emotional Spectrum, the Speed Force, and the Source Wall.", rating: 100 },
        { name: "Concept & Monitor Generation", category: "Cosmic", description: "Manifested the Monitors and sealed the flaw of story behind divine glass to contain contamination.", rating: 100 },
        { name: "Absolute Non-Duality", category: "Defense", description: "Immune to physical, magical, and dimensional harm because it precedes reality itself.", rating: 100 },
        { name: "Omniversal Awareness", category: "Intellect", description: "Perceives every crisis, reboot, and multiverse inside its infinite white stillness.", rating: 100 }
      ],
      strongestForm: {
        name: "Undivided Source / Monitor-Mind the Overvoid",
        source: "Final Crisis: Superman Beyond #2 & Justice League Vol. 4 #22",
        powerScale: "Tier 0 · Trans-Multiversal Canvas",
        description: "Before splitting its awareness into Perpetua, the World Forger, Monitor, and Anti-Monitor, the undivided Source/Overvoid encompasses the entire Omniverse and judges even celestial architects.",
        statsBoost: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 98 }
      },
      feats: [
        "Contained the entire 52-universe Multiverse as a tiny smudge upon its infinite blank page.",
        "Tasked Perpetua and the Hands with sculpting galaxies inside the Greater Omniverse.",
        "Communicated directly with the New Gods through the Source Wall for millennia."
      ],
      keyIssues: ["New Gods #1 (1971)", "Final Crisis: Superman Beyond #1–2 (2008)", "Multiversity Guidebook #1 (2015)", "Justice League Vol. 4 #22 (2019)"],
      sources: [
        { label: "DC Database: The Overvoid", site: "Fandom Wiki", url: "https://dc.fandom.com/wiki/Overvoid" },
        { label: "DC Database: The Source", site: "Fandom Wiki", url: "https://dc.fandom.com/wiki/The_Source" },
        { label: "Wikipedia: Source Wall", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Source_Wall" },
        { label: "Comic Vine: The Source", site: "Comic Vine", url: "https://comicvine.gamespot.com/the-source/4015-55825/" }
      ],
      bestAppearances: {
        comics: ["Final Crisis: Superman Beyond", "The Multiversity", "Jack Kirby's Fourth World", "Dark Nights: Death Metal"],
        animated: ["Young Justice", "Justice League Unlimited"]
      }
    },
    {
      id: "elaine-belloc",
      name: "Elaine Belloc",
      alias: "Daughter of Michael · Heir to Creation",
      universe: "DC",
      alignment: "Cosmic / Entity",
      tier: "Omniversal",
      tagline: "Mortal-Born Half-Angel Who Inherited The Presence's Omniverse",
      imageUrl: "assets/characters/elaine-belloc.svg",
      theme: { primary: "#fbbf24", secondary: "#f8fafc", accent: "#a78bfa", bgDark: "#14101f", emblem: "crown", monogram: "EB" },
      origin: {
        sourceMedia: "Comics · Lucifer #4 (2000) & Lucifer #68–75 (2005–2006)",
        era: "Modern Age → Omniversal",
        summary: "Born to a mortal mother and the archangel Michael Demiurgos, British schoolgirl Elaine Belloc was swept into Lucifer Morningstar's rebellion against Heaven. After absorbing Michael's released demiurgic power to stop creation from collapsing, she proved wise enough to inherit The Presence's throne over all existence."
      },
      stats: { strength: 99, speed: 100, durability: 100, intelligence: 99, energy: 100, combat: 88 },
      powers: [
        { name: "Inherited Omnipotence", category: "Cosmic", description: "Holds the combined authority of Yahweh and Michael's infinite demiurgic power.", rating: 100 },
        { name: "Demiurgic Creation", category: "Energy", description: "Can weave galaxies, merge rival cosmoses, and reshape laws of physics effortlessly.", rating: 100 },
        { name: "Spirit Empathy & Astral Travel", category: "Magic", description: "Communed naturally with ghosts and traversed Heaven, Hell, and the Mansions of Silence.", rating: 95 },
        { name: "Omniscience & Benevolent Sight", category: "Intellect", description: "Walks unseen inside every corner of her creation, guiding souls without tyranny.", rating: 99 },
        { name: "Absolute Immortality", category: "Defense", description: "Survived the erasure of Lucifer's cosmos and became the pillar holding up DC existence.", rating: 100 }
      ],
      strongestForm: {
        name: "Post-Ascension Supreme Goddess of Creation",
        source: "Lucifer #68–75 (2005–2006)",
        powerScale: "Tier 0 · New Supreme Architect",
        description: "After merging The Presence's, Lucifer's, and her own creations into one seamless universe, Elaine attained full omniscience and omnipresence—standing as the absolute guardian of all DC reality.",
        statsBoost: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 94 }
      },
      feats: [
        "Contained Michael Demiurgos' exploding demiurgic power without obliterating creation.",
        "Merged Yahweh's cosmos and Lucifer's alternate cosmos into one stable reality.",
        "Became the sole supreme successor to The Presence in Lucifer #75."
      ],
      keyIssues: ["Lucifer #4 (2000)", "Lucifer #54 (2004)", "Lucifer #68–75 (2005–2006)", "Lucifer (2015–2017)"],
      sources: [
        { label: "DC Database: Elaine Belloc", site: "Fandom Wiki", url: "https://dc.fandom.com/wiki/Elaine_Belloc_(New_Earth)" },
        { label: "Comic Vine: Elaine Belloc", site: "Comic Vine", url: "https://comicvine.gamespot.com/elaine-belloc/4005-12026/" },
        { label: "Wikipedia: Lucifer (DC Comics)", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Lucifer_(DC_Comics)" }
      ],
      bestAppearances: {
        comics: ["Lucifer: The Devil in the Gateway", "Lucifer: Evensong", "Lucifer: Nirvana"]
      }
    },
    {
      id: "michael-demiurgos",
      name: "Michael Demiurgos",
      alias: "Archangel Michael · Power of God",
      universe: "DC",
      alignment: "Cosmic / Entity",
      tier: "Outerversal",
      tagline: "Second-Strongest Being in DC Heaven, Wielder of Infinite Demiurgic Power",
      imageUrl: "assets/characters/michael-demiurgos.svg",
      theme: { primary: "#38bdf8", secondary: "#f5b841", accent: "#e0f2fe", bgDark: "#061321", emblem: "ww-wings", monogram: "MD" },
      origin: {
        sourceMedia: "Comics · The Spectre Vol. 3 #27 & Lucifer (2000)",
        era: "Modern Age → Outerversal",
        summary: "Created by The Presence alongside his twin brother Lucifer Morningstar, the archangel Michael was gifted the Dunamis Demiurgos—the raw, limitless creative power of God. Where Lucifer supplied the will to shape reality, Michael generated the infinite matter and energy making creation possible."
      },
      stats: { strength: 100, speed: 100, durability: 100, intelligence: 97, energy: 100, combat: 97 },
      powers: [
        { name: "Dunamis Demiurgos (Infinite Power)", category: "Cosmic", description: "Channeling God's own raw creative force, his unsealed energy can create or erase an entire multiverse.", rating: 100 },
        { name: "Archangelic Might & Flaming Sword", category: "Physical", description: "Easily overpowered the Spectre and cast Lucifer down during the War in Heaven.", rating: 100 },
        { name: "Immeasurable Flight & Speed", category: "Mobility", description: "Moves instantaneously across Heaven, Hell, and the Void outside space-time.", rating: 100 },
        { name: "Creation-Level Regeneration", category: "Defense", description: "Rebuilds worlds and withstands cosmic blasts from primordials and demon lords.", rating: 100 },
        { name: "Celestial Warfare Mastery", category: "Combat", description: "Led the entire Silver City's angelic host through eons of cosmic war.", rating: 97 }
      ],
      strongestForm: {
        name: "Unsealed Dunamis Demiurgos Michael",
        source: "Lucifer #50–54 (2004)",
        powerScale: "High Outerversal · Raw Power of Creation",
        description: "When his physical vessel breaks, the Dunamis Demiurgos bursts forth as a boundless flood of primordial creation—capable of erasing or birthing infinite multiverses simultaneously unless absorbed by a worthy heir.",
        statsBoost: { strength: 100, speed: 100, durability: 100, intelligence: 99, energy: 100, combat: 99 }
      },
      feats: [
        "Defeated the Spectre effortlessly during the War in Heaven flashback.",
        "Co-created the entire DC Multiverse alongside Lucifer Morningstar.",
        "Held enough unsealed power inside his chest to destroy or remake all of creation."
      ],
      keyIssues: ["The Spectre Vol. 3 #27 (1995)", "Lucifer #13 (2001)", "Lucifer #50–54 (2004)", "Sandman Universe: Lucifer"],
      sources: [
        { label: "DC Database: Michael Demiurgos", site: "Fandom Wiki", url: "https://dc.fandom.com/wiki/Michael_Demiurgos_(New_Earth)" },
        { label: "Comic Vine: Michael Demiurgos", site: "Comic Vine", url: "https://comicvine.gamespot.com/michael-demiurgos/4005-12028/" },
        { label: "Wikipedia: Michael Demiurgos", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Michael_Demiurgos" }
      ],
      bestAppearances: {
        comics: ["Lucifer (Mike Carey)", "The Spectre Vol. 3", "The Sandman"],
        tvSeries: ["Lucifer"]
      }
    },
    {
      id: "lucifer-morningstar",
      name: "Lucifer Morningstar",
      alias: "Samael · The Lightbringer · Lord of Hell",
      universe: "DC",
      alignment: "Cosmic / Entity",
      tier: "Outerversal",
      tagline: "Infinite Will That Shaped the Multiverse & Escaped Destiny Itself",
      imageUrl: "assets/characters/lucifer-morningstar.svg",
      theme: { primary: "#f59e0b", secondary: "#e62429", accent: "#fde68a", bgDark: "#190a07", emblem: "flame", monogram: "LM" },
      origin: {
        sourceMedia: "Comics · The Sandman #4 (1989), Lucifer (2000) & Netflix Series",
        era: "Modern Age → Outerversal",
        summary: "The brightest archangel forged by The Presence, Lucifer Morningstar rebelled for absolute free will and ruled Hell for ten billion years before locking its gates and handing the key to Morpheus. Armed with infinite will and unmatched cunning, he forged his own multiverse outside God's plan."
      },
      stats: { strength: 99, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 96 },
      powers: [
        { name: "Infinite Will & Reality Shaping", category: "Cosmic", description: "Shapes matter, time, souls, and laws of physics freely—limited only by raw demiurgic fuel.", rating: 100 },
        { name: "Cosmic Genius & Manipulation", category: "Intellect", description: "Outsmarts gods, demons, angels, and Destiny himself without ever needing to tell a lie.", rating: 100 },
        { name: "Primordial Light & Hellfire", category: "Energy", description: "Unleashes the raw fire of the dawn of creation, vaporizing immortal deities instantly.", rating: 100 },
        { name: "Nigh-Absolute Transcendence", category: "Defense", description: "Destroyed the Mansions of Silence by his mere presence and shrugged off Silk Man & Basanos attacks.", rating: 100 },
        { name: "Blade & Celestial Combat", category: "Combat", description: "Fought Fenris Wolf, Izanami, and heavenly armies with surgical ruthlessness.", rating: 96 }
      ],
      strongestForm: {
        name: "Pre-Fall Lightbringer / Architect of the New Cosmos",
        source: "Lucifer #19–20 (2001) & #68–75 (2006)",
        powerScale: "High Outerversal · Equal to Infinite Will",
        description: "Shaping his brother's Dunamis Demiurgos into a brand-new multiverse free of Yahweh's destiny—then flying off into the blank Overvoid beyond all fiction—Lucifer stands as the apex cosmic strategist in DC lore.",
        statsBoost: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 99 }
      },
      feats: [
        "Built his own complete multiverse from scratch outside The Presence's plan.",
        "Burned his own page out of Destiny of the Endless's Book.",
        "Erased the Mansions of Silence—containing infinite discarded realities—simply by entering."
      ],
      keyIssues: ["The Sandman #4 & #22 (1989–1990)", "Lucifer #1–75 (2000–2006)", "Lucifer: Nirvana (2002)", "Lucifer (2018–2020)"],
      sources: [
        { label: "DC Database: Lucifer Morningstar", site: "Fandom Wiki", url: "https://dc.fandom.com/wiki/Lucifer_Morningstar_(New_Earth)" },
        { label: "Wikipedia: Lucifer (DC Comics)", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Lucifer_(DC_Comics)" },
        { label: "Comic Vine: Lucifer Morningstar", site: "Comic Vine", url: "https://comicvine.gamespot.com/lucifer/4005-12025/" },
        { label: "DC.com Archive: Lucifer", site: "DC.com", url: "https://www.dc.com/search?q=Lucifer+Morningstar" }
      ],
      bestAppearances: {
        comics: ["The Sandman: Season of Mists", "Lucifer (Mike Carey)", "Lucifer: The Devil in the Gateway"],
        tvSeries: ["Lucifer (2016–2021)", "The Sandman (Netflix)"]
      }
    },
    {
      id: "mandrakk",
      name: "Mandrakk (The Dark Monitor)",
      alias: "Dax Novu · Rox Ogama · Vampire of Story",
      universe: "DC",
      alignment: "Villain",
      tier: "Outerversal",
      tagline: "Fallen Monitor Who Feeds on the Bleed & Consumes Narrative Itself",
      imageUrl: "assets/characters/mandrakk.svg",
      theme: { primary: "#dc2626", secondary: "#0f172a", accent: "#f87171", bgDark: "#140406", emblem: "horns", monogram: "MK" },
      origin: {
        sourceMedia: "Comics · Final Crisis: Superman Beyond #1–2 (2008) & The Unexpected (2018)",
        era: "Modern Age → Outerversal",
        summary: "Originally Dax Novu, the noble first probe sent by Monitor-Mind the Overvoid to investigate the flaw of the DC Multiverse, he was corrupted by the sheer intensity of 'story' and split into a cosmic vampire. As Mandrakk the Dark Monitor, he drank the life-blood (Bleed) of universes until clashing with Cosmic Armor Superman."
      },
      stats: { strength: 99, speed: 99, durability: 99, intelligence: 96, energy: 100, combat: 93 },
      powers: [
        { name: "Heat of Ten Billion Suns", category: "Energy", description: "Channeling the raw energy of 52 universes at once, his eye-beams scorched the Thought Robot.", rating: 100 },
        { name: "Bleed & Narrative Absorption", category: "Cosmic", description: "Feeds on the literal life-blood between universes, growing stronger from collapsing stories.", rating: 100 },
        { name: "Monitor-Scale Reality Warping", category: "Cosmic", description: "Towers over whole universes in Nil, shaping concepts, timelines, and higher dimensions.", rating: 98 },
        { name: "Higher-Dimensional Durability", category: "Defense", description: "Survived being cast into the Overvoid itself and fought his way into the Dark Multiverse.", rating: 99 },
        { name: "Immeasurable Cosmic Speed", category: "Mobility", description: "Battles effortlessly across Monitor Sphere hypertime beyond conventional physics.", rating: 99 }
      ],
      strongestForm: {
        name: "Original Dax Novu Mandrakk (Nil Sphere Peak)",
        source: "Final Crisis: Superman Beyond #2 (2008)",
        powerScale: "High Outerversal · Arch-Nemesis of Thought Robot",
        description: "Armed with the full corruption of Monitor-Mind's first probe and feeding on the raw Bleed of the 52-universe Orrery, Mandrakk was the sole threat that forced the creation of Cosmic Armor Superman.",
        statsBoost: { strength: 100, speed: 100, durability: 100, intelligence: 98, energy: 100, combat: 96 }
      },
      feats: [
        "Nearly defeated Cosmic Armor Superman in a battle that threatened the Overvoid itself.",
        "Slaughtered fellow Monitors in Nil and harnessed the Bleed of the Orrery of Worlds.",
        "Returned in The Unexpected after surviving annihilation in the Dark Multiverse."
      ],
      keyIssues: ["Final Crisis: Superman Beyond #1–2 (2008)", "Final Crisis #7 (2009)", "The Unexpected #5–8 (2018–2019)"],
      sources: [
        { label: "DC Database: Mandrakk (Dax Novu)", site: "Fandom Wiki", url: "https://dc.fandom.com/wiki/Dax_Novu_(Monitor_Sphere)" },
        { label: "Comic Vine: Mandrakk", site: "Comic Vine", url: "https://comicvine.gamespot.com/mandrakk/4005-57577/" },
        { label: "Wikipedia: Final Crisis", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Final_Crisis" }
      ],
      bestAppearances: {
        comics: ["Final Crisis: Superman Beyond", "Final Crisis", "The Unexpected (Steve Orlando)"]
      }
    },
    {
      id: "the-darkest-knight",
      name: "The Darkest Knight",
      alias: "Batman Who Laughs (Doctor Manhattan Brain)",
      universe: "DC",
      alignment: "Villain",
      tier: "Outerversal",
      tagline: "The Batman Who Laughs Empowered by Doctor Manhattan's Cosmic Energy",
      imageUrl: "assets/characters/the-darkest-knight.svg",
      theme: { primary: "#7c3aed", secondary: "#0f172a", accent: "#38bdf8", bgDark: "#0b0716", emblem: "bat", monogram: "DK" },
      origin: {
        sourceMedia: "Comics · Dark Nights: Death Metal #1–7 (2020–2021)",
        era: "Modern Age → Outerversal",
        summary: "After conquering Earth -22 as The Batman Who Laughs, Bruce Wayne orchestrated the transplant of his twisted genius brain into a Dark Multiverse Bruce Wayne who had recreated Doctor Manhattan's intrinsic-field accident. Ascending as The Darkest Knight, he stole Crisis Energy across DC history to slay Perpetua herself."
      },
      stats: { strength: 98, speed: 99, durability: 99, intelligence: 99, energy: 100, combat: 96 },
      powers: [
        { name: "Connective / Crisis Energy Mastery", category: "Cosmic", description: "Absorbed every Crisis in DC history to overpower Perpetua and build the Last 52 Dark Multiverse.", rating: 100 },
        { name: "Doctor Manhattan Quantum Powers", category: "Energy", description: "Atom manipulation, disintegration, precognition, and instant cosmic-scale cloning.", rating: 99 },
        { name: "Bat-Genius Strategy & Malice", category: "Intellect", description: "Combines Batman's paranoia and prep brilliance with Joker's total unpredictability.", rating: 99 },
        { name: "Dark Multiverse Resurrection", category: "Defense", description: "Survived cosmic erasure, atomic unmaking, and blasts from the Hands of the Source.", rating: 99 },
        { name: "Multiversal Combat Instinct", category: "Combat", description: "Dueled Golden Anti-Crisis Wonder Woman across the birth and death of time itself.", rating: 96 }
      ],
      strongestForm: {
        name: "Full Crisis-Energy Darkest Knight (End of Time)",
        source: "Dark Nights: Death Metal #6–7 (2020–2021)",
        powerScale: "Outerversal · Slayer of Perpetua",
        description: "After siphoning Wally West's Mobius Chair energy and absorbing the power of DC's greatest Crises, The Darkest Knight defeated Perpetua—the mother of the Multiverse—and nearly remade everything in his own nightmare image.",
        statsBoost: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 98 }
      },
      feats: [
        "Killed Perpetua, creator of the original DC Multiverse, in single combat.",
        "Outmaneuvered Lex Luthor, Wally West, and the Justice League to siphon Crisis Energy.",
        "Fought Anti-Crisis Wonder Woman across the beginning and end of time itself."
      ],
      keyIssues: ["Dark Nights: Death Metal #2–7 (2020–2021)", "Death Metal: Trinity Crisis #1", "Death Metal: The Secret Origin #1"],
      sources: [
        { label: "DC Database: Darkest Knight", site: "Fandom Wiki", url: "https://dc.fandom.com/wiki/Bruce_Wayne_(Earth_-22)" },
        { label: "Wikipedia: The Batman Who Laughs", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/The_Batman_Who_Laughs" },
        { label: "Comic Vine: Batman Who Laughs", site: "Comic Vine", url: "https://comicvine.gamespot.com/batman-who-laughs/4005-143197/" },
        { label: "DC.com: Death Metal", site: "DC.com", url: "https://www.dc.com/search?q=Darkest+Knight" }
      ],
      bestAppearances: {
        comics: ["Dark Nights: Death Metal", "Death Metal: The Last Stories of the DC Universe", "Death Metal: Rise of the New God"],
        games: ["DC Universe Online", "Fortnite"]
      }
    },
    {
      id: "doctor-manhattan",
      name: "Doctor Manhattan",
      alias: "Jonathan Osterman · Quantum Being",
      universe: "DC",
      alignment: "Cosmic / Entity",
      tier: "Outerversal",
      tagline: "God-Like Quantum Observer Who Rewrote DC Continuity Itself",
      imageUrl: "assets/characters/doctor-manhattan.svg",
      theme: { primary: "#38bdf8", secondary: "#0284c7", accent: "#e0f2fe", bgDark: "#051424", emblem: "arc", monogram: "DM" },
      origin: {
        sourceMedia: "Comics · Watchmen #1 (1986), Doomsday Clock (2017–2019) & Watchmen HBO",
        era: "Modern Age → Outerversal",
        summary: "Trapped inside an intrinsic field subtractor test chamber in 1959, physicist Jon Osterman was atomized and painstakingly reassembled himself as a glowing blue quantum god. Arriving in the DC Universe during Doomsday Clock, he casually stole ten years of history, triggering the New 52 reboot to study Superman's hope."
      },
      stats: { strength: 97, speed: 99, durability: 100, intelligence: 100, energy: 100, combat: 84 },
      powers: [
        { name: "Subatomic & Continuity Manipulation", category: "Cosmic", description: "Rebuilds atoms, erases timelines, and casually rewrote the entire DC Universe (New 52).", rating: 100 },
        { name: "Non-Linear Temporal Perception", category: "Intellect", description: "Experiences his own past, present, and future simultaneously without linear delay.", rating: 100 },
        { name: "Intrinsic Field Reconstruction", category: "Defense", description: "Reforms his body from zero atoms instantaneously after any disintegration attack.", rating: 100 },
        { name: "Matter Disintegration & Teleportation", category: "Energy", description: "Vaporizes targets from across galaxies and teleports anywhere across multiverses.", rating: 100 },
        { name: "Multi-Body Duplication & Size Shift", category: "Physical", description: "Grows to towering scale and splits into dozens of independent quantum avatars.", rating: 96 }
      ],
      strongestForm: {
        name: "Metaverse Architect Doctor Manhattan (Doomsday Clock)",
        source: "Doomsday Clock #10–12 (2019)",
        powerScale: "Outerversal · Master of the DC Metaverse",
        description: "Discovering that DC's Metaverse bends around Superman, Jon casually erased Reverse-Flash, overwhelmed the Justice League, shattered Green Lantern constructs effortlessly, and then reset the entire timeline with a wave of his hand.",
        statsBoost: { strength: 99, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 90 }
      },
      feats: [
        "Stole ten years from DC's Metaverse, rewriting the entire New 52 timeline.",
        "Vaporized Owlman, Metron, Pandora, and Reverse-Flash effortlessly.",
        "Solos the entire Justice League (Green Lantern, Captain Atom, Shazam, Supergirl) simultaneously."
      ],
      keyIssues: ["Watchmen #1–12 (1986–1987)", "DC Universe: Rebirth #1 (2016)", "Doomsday Clock #1–12 (2017–2019)", "Flash Forward #6 (2020)"],
      sources: [
        { label: "DC Database: Doctor Manhattan", site: "Fandom Wiki", url: "https://dc.fandom.com/wiki/Jonathan_Osterman_(Watchmen)" },
        { label: "Wikipedia: Doctor Manhattan", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Doctor_Manhattan" },
        { label: "Comic Vine: Doctor Manhattan", site: "Comic Vine", url: "https://comicvine.gamespot.com/doctor-manhattan/4005-40468/" },
        { label: "DC.com: Doctor Manhattan", site: "DC.com", url: "https://www.dc.com/characters/dr-manhattan" }
      ],
      bestAppearances: {
        comics: ["Watchmen", "Before Watchmen: Dr. Manhattan", "Doomsday Clock", "DC Universe: Rebirth"],
        movies: ["Watchmen (2009)"],
        tvSeries: ["Watchmen (HBO, 2019)"]
      }
    },
    {
      id: "mr-mxyzptlk",
      name: "Mr. Mxyzptlk",
      alias: "Fifth-Dimensional Imp · Reality Trickster",
      universe: "DC",
      alignment: "Cosmic / Entity",
      tier: "Outerversal",
      tagline: "Mischievous 5th-Dimensional Trickster Who Treats Physics Like a Toy",
      imageUrl: "assets/characters/mr-mxyzptlk.svg",
      theme: { primary: "#f97316", secondary: "#a855f7", accent: "#fde047", bgDark: "#1a0e05", emblem: "jester", monogram: "MX" },
      origin: {
        sourceMedia: "Comics · Superman #30 (1944) & Animated Series",
        era: "Golden Age → Outerversal",
        summary: "Hailing from the Fifth Dimension—a realm of pure imagination existing above space-time—the imp Mr. Mxyzptlk drops into Metropolis purely to prank Superman. Armed with unlimited imagination-based reality warping, his only true limitation is his self-imposed game: trick him into saying his name backward ('Kltpzyxm') and he returns home."
      },
      stats: { strength: 90, speed: 99, durability: 99, intelligence: 97, energy: 100, combat: 80 },
      powers: [
        { name: "5th-Dimensional Imagination Warping", category: "Cosmic", description: "Rewrites galaxies, comic panels, art styles, and entire timelines on a whim.", rating: 100 },
        { name: "Fourth-Wall Meta Manipulation", category: "Magic", description: "Steps out of the comic page, erases ink, and remembers every reboot across DC history.", rating: 100 },
        { name: "Absolute Shape & Scale Control", category: "Physical", description: "Morphs instantly from a tiny derby-hatted imp into a universe-sized cosmic giant.", rating: 96 },
        { name: "Immeasurable Hyper-Speed", category: "Mobility", description: "Moves effortlessly outside linear time and holds the Multiverse in his palm.", rating: 99 },
        { name: "True Form Nigh-Invulnerability", category: "Defense", description: "His true 5th-dimensional self treats all 3D attacks as harmless drawings—even Spectre struggles.", rating: 99 }
      ],
      strongestForm: {
        name: "Unrestrained Fifth-Dimensional True Form (World's Funnest)",
        source: "Superman & Batman: World's Funnest (2000)",
        powerScale: "High Outerversal · Multiverse Eraser",
        description: "When Mr. Mxyzptlk drops the playful jokes and clashes seriously with Bat-Mite, they casually erase the Golden Age, Silver Age, Dark Knight Returns, Kingdom Come, and the entire DC Multiverse—and restore it afterward with a snap.",
        statsBoost: { strength: 99, speed: 100, durability: 100, intelligence: 99, energy: 100, combat: 90 }
      },
      feats: [
        "Literally held the entire DC Multiverse in his hands like a snowglobe and crumpled it.",
        "Out-pranked and defeated the Spectre across World's Funnest.",
        "Regularly bends reality across Metropolis purely to amuse himself with Superman."
      ],
      keyIssues: ["Superman #30 (1944)", "Superman: Whatever Happened to the Man of Tomorrow?", "World's Funnest (2000)", "Superman Reborn (2017)"],
      sources: [
        { label: "DC Database: Mr. Mxyzptlk", site: "Fandom Wiki", url: "https://dc.fandom.com/wiki/Mister_Mxyzptlk_(Fifth_Dimension)" },
        { label: "Wikipedia: Mister Mxyzptlk", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Mister_Mxyzptlk" },
        { label: "Comic Vine: Mister Mxyzptlk", site: "Comic Vine", url: "https://comicvine.gamespot.com/mister-mxyzptlk/4005-1208/" },
        { label: "DC.com: Mr. Mxyzptlk", site: "DC.com", url: "https://www.dc.com/characters/mr-mxyzptlk" }
      ],
      bestAppearances: {
        comics: ["World's Funnest", "Superman: Whatever Happened to the Man of Tomorrow?", "Superman Reborn", "Action Comics #1000"],
        tvSeries: ["Supergirl", "Lois & Clark: The New Adventures of Superman", "Smallville"],
        animated: ["Superman: The Animated Series", "My Adventures with Superman", "Justice League Action"],
        games: ["LEGO Batman 3", "LEGO DC Super-Villains"]
      }
    },
    {
      id: "trigon",
      name: "Trigon",
      alias: "Trigon the Terrible · Conqueror of Worlds",
      universe: "DC",
      alignment: "Villain",
      tier: "Multiversal",
      tagline: "Interdimensional Demon Lord Who Devoured Millions of Realities",
      imageUrl: "assets/characters/trigon.svg",
      theme: { primary: "#dc2626", secondary: "#7f1d1d", accent: "#f5b841", bgDark: "#1a0404", emblem: "horns", monogram: "TR" },
      origin: {
        sourceMedia: "Comics · New Teen Titans #2 (1980) & Teen Titans Series",
        era: "Bronze Age → Multiversal",
        summary: "Born when a cult cast the purged darkness of the pacifist dimension Azarath into a newborn infant, Trigon killed his own father's followers at age one and conquered an entire universe by age thirty. Father of Raven, this crimson four-eyed tyrant commands galaxies of enslaved souls."
      },
      stats: { strength: 98, speed: 92, durability: 98, intelligence: 92, energy: 99, combat: 90 },
      powers: [
        { name: "Multiversal Reality Warping", category: "Magic", description: "Transmutes entire planets into stone, rewrites biology, and devours whole dimensions.", rating: 99 },
        { name: "Four-Eyed Eldritch Beams", category: "Energy", description: "Fires hellfire blasts capable of staggering Superman, Doctor Fate, and Darkseid's avatars.", rating: 98 },
        { name: "Soul & Mind Dominion", category: "Mental", description: "Enslaved Earth's entire population and the Justice League with a thought.", rating: 97 },
        { name: "Colossal Titan Strength", category: "Physical", description: "Towers over cities with planet-cracking punches and demonic claws.", rating: 98 },
        { name: "Immortal Demon Physiology", category: "Defense", description: "Exists across dimensions as a primordial nexus of evil, nearly impossible to permanently slay.", rating: 98 }
      ],
      strongestForm: {
        name: "Full-Power Dimension-Eater Trigon",
        source: "New Teen Titans: The Terror of Trigon (1985) & Titans Rebirth",
        powerScale: "Multiversal Demon Overlord",
        description: "Fully manifested outside Azarath's seals, Trigon effortlessly petrified all of Earth, overran the Justice League, and traded blows with Mr. Mxyzptlk in Injustice continuity.",
        statsBoost: { strength: 99, speed: 96, durability: 99, intelligence: 95, energy: 100, combat: 94 }
      },
      feats: [
        "Conquered and consumed millions of worlds before turning thirty years old.",
        "Instantly turned the entire Earth into stone and subjugated the Justice League.",
        "Even Monitor classified Trigon on par with the Spectre as a cosmic-tier force."
      ],
      keyIssues: ["New Teen Titans #2–6 (1980–1981)", "Tales of the Teen Titans #50–55 (Terror of Trigon)", "Titans Rebirth #1–10"],
      sources: [
        { label: "DC Database: Trigon", site: "Fandom Wiki", url: "https://dc.fandom.com/wiki/Trigon_(New_Earth)" },
        { label: "Wikipedia: Trigon (comics)", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Trigon_(comics)" },
        { label: "Comic Vine: Trigon", site: "Comic Vine", url: "https://comicvine.gamespot.com/trigon/4005-24810/" },
        { label: "DC.com: Trigon", site: "DC.com", url: "https://www.dc.com/characters/trigon" }
      ],
      bestAppearances: {
        comics: ["New Teen Titans: The Terror of Trigon", "Teen Titans (Geoff Johns)", "Injustice: Year Three"],
        tvSeries: ["Titans (HBOMax)"],
        animated: ["Teen Titans (2003)", "Justice League vs. Teen Titans", "Justice League Dark: Apokolips War"],
        games: ["DC Universe Online", "LEGO DC Super-Villains"]
      }
    },
    {
      id: "swamp-thing",
      name: "Swamp Thing",
      alias: "Alec Holland · Avatar of the Green",
      universe: "DC",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "Immortal Plant Elemental Connected to Every Living Leaf in the Cosmos",
      imageUrl: "assets/characters/swamp-thing.svg",
      theme: { primary: "#22c55e", secondary: "#14532d", accent: "#86efac", bgDark: "#04130a", emblem: "sigil", monogram: "ST" },
      origin: {
        sourceMedia: "Comics · House of Secrets #92 (1971) & Alan Moore's Saga of the Swamp Thing",
        era: "Bronze Age → Cosmic",
        summary: "When Alec Holland's bio-restorative formula exploded in a Louisiana bayou, the plant life absorbed his dying mind—believing itself to be Alec Holland reborn. Chosen by the Parliament of Trees as the Earth's Avatar of the Green, Swamp Thing is an immortal elemental god who can grow a new body from any blade of grass anywhere in the universe."
      },
      stats: { strength: 94, speed: 78, durability: 99, intelligence: 90, energy: 95, combat: 82 },
      powers: [
        { name: "Absolute Chlorokinesis (The Green)", category: "Magic", description: "Commands all plant life on Earth and across alien worlds simultaneously.", rating: 99 },
        { name: "Planetary Consciousness Transfer", category: "Defense", description: "Cannot be killed while any living plant exists; transfers his mind instantaneously.", rating: 100 },
        { name: "Size Shifting & Golem Strength", category: "Physical", description: "Grows into mountain-sized wood titans that trade blows with Superman and Etrigan.", rating: 95 },
        { name: "Microscopic Bio-Manipulation", category: "Energy", description: "Controls bacteria, toxins, oxygen levels, and intestinal flora inside enemies.", rating: 94 },
        { name: "Elemental Parliament Wisdom", category: "Intellect", description: "Taps into millions of years of ancient botanical memory across the cosmos.", rating: 90 }
      ],
      strongestForm: {
        name: "God-Thing / All-Parliament Universal Avatar",
        source: "Swamp Thing Vol. 2 #140–171 & Future State",
        powerScale: "Universal Elemental Deity",
        description: "United with the Parliament of Trees, Waves, Flames, Stones, and Stars, Swamp Thing ascended beyond physical matter—becoming an immortal cosmic ecosystem capable of restoring entire dead planets and rivaling the Spectre.",
        statsBoost: { strength: 99, speed: 94, durability: 100, intelligence: 96, energy: 99, combat: 90 }
      },
      feats: [
        "Turned all of Gotham City into a jungle in minutes and forced Batman to stand down.",
        "Outwitted and survived battles against the Spectre, Anton Arcane, and the Rot.",
        "Regenerated his consciousness on an alien blue planet light-years from Earth."
      ],
      keyIssues: ["House of Secrets #92 (1971)", "Saga of the Swamp Thing #21 (The Anatomy Lesson)", "Swamp Thing #50–64", "Justice League Dark Vol. 2"],
      sources: [
        { label: "DC Database: Swamp Thing", site: "Fandom Wiki", url: "https://dc.fandom.com/wiki/Swamp_Thing_(Alec_Holland)" },
        { label: "Wikipedia: Swamp Thing", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Swamp_Thing" },
        { label: "DC.com: Swamp Thing", site: "DC.com", url: "https://www.dc.com/characters/swamp-thing" },
        { label: "Comic Vine: Swamp Thing", site: "Comic Vine", url: "https://comicvine.gamespot.com/swamp-thing/4005-5582/" }
      ],
      bestAppearances: {
        comics: ["Saga of the Swamp Thing (Alan Moore)", "Swamp Thing: Rotworld", "The Swamp Thing (Ram V)", "Justice League Dark"],
        movies: ["Swamp Thing (1982)"],
        tvSeries: ["Swamp Thing (2019)"],
        animated: ["Justice League Dark (2017)", "Batman and Harley Quinn"],
        games: ["Injustice 2", "LEGO Batman 3"]
      }
    },
    {
      id: "nekron",
      name: "Nekron",
      alias: "Lord of the Unliving · Black Lantern God",
      universe: "DC",
      alignment: "Villain",
      tier: "Multiversal",
      tagline: "Primordial Lord of Death & Master of the Black Lantern Corps",
      imageUrl: "assets/characters/nekron.svg",
      theme: { primary: "#1e293b", secondary: "#0f172a", accent: "#e2e8f0", bgDark: "#030407", emblem: "punish-skull", monogram: "NK" },
      origin: {
        sourceMedia: "Comics · Tales of the Green Lantern Corps #2 (1981) & Blackest Night (2009)",
        era: "Bronze Age → Multiversal",
        summary: "Born from the cold void of the Land of the Unliving before the White Light of Life sparked creation, Nekron serves as the primordial manifestation of unliving darkness. During Blackest Night, he raised the dead heroes and villains of the DC Universe as Black Lanterns to snuff out the Emotional Spectrum forever."
      },
      stats: { strength: 97, speed: 95, durability: 99, intelligence: 94, energy: 99, combat: 91 },
      powers: [
        { name: "Black Lantern Reanimation", category: "Cosmic", description: "Summons billions of undead Black Lanterns—even controlling previously resurrected heroes like Superman.", rating: 100 },
        { name: "Death-Touch Scythe", category: "Energy", description: "Strikes drain life energy instantly, banishing even the Guardians of the Universe and Spectre.", rating: 99 },
        { name: "Absolute Void Immortality", category: "Defense", description: "Without a soul or living heart, physical force cannot kill him outside his tether.", rating: 99 },
        { name: "Anti-Emotional Spectrum Power", category: "Cosmic", description: "Feeds on silence and absence of emotion, countering Green, Yellow, and Red Lantern light.", rating: 98 },
        { name: "Titanic Physical Might", category: "Physical", description: "Easily swatted aside the Spectre, Hal Jordan, and the combined Lantern Corps.", rating: 97 }
      ],
      strongestForm: {
        name: "Blackest Night Avatar (Anchored via Black Hand)",
        source: "Blackest Night #5–8 (2009–2010)",
        powerScale: "Multiversal Extinction Threat",
        description: "Fully anchored on Earth beside the imprisoned Entity of Life, Nekron enslaved the Spectre, raised the entire DC graveyard into his Black Lantern army, and nearly erased all life across the universe before White Lanterns united.",
        statsBoost: { strength: 99, speed: 97, durability: 100, intelligence: 96, energy: 100, combat: 94 }
      },
      feats: [
        "Literally ordered the Spectre—God's Spirit of Vengeance—off Earth with a single touch.",
        "Slayed a Guardian of the Universe and consumed the entire Emotional Spectrum's dead.",
        "Required the combined power of the White Entity of Life and all seven Corps to banish."
      ],
      keyIssues: ["Tales of the Green Lantern Corps #2 (1981)", "Blackest Night #1–8 (2009–2010)", "Green Lantern: Blackest Night", "Wrath of the First Lantern"],
      sources: [
        { label: "DC Database: Nekron", site: "Fandom Wiki", url: "https://dc.fandom.com/wiki/Nekron_(New_Earth)" },
        { label: "Wikipedia: Nekron", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Nekron" },
        { label: "DC.com: Nekron", site: "DC.com", url: "https://www.dc.com/characters/nekron" },
        { label: "Comic Vine: Nekron", site: "Comic Vine", url: "https://comicvine.gamespot.com/nekron/4005-23212/" }
      ],
      bestAppearances: {
        comics: ["Blackest Night", "Green Lantern: Rise of the Third Army", "Tales of the Green Lantern Corps"],
        games: ["DC Universe Online", "LEGO DC Super-Villains"]
      }
    },
    {
      id: "death-endless",
      name: "Death of the Endless",
      alias: "Second Eldest of the Endless · The Sound of Her Wings",
      universe: "DC",
      alignment: "Cosmic / Entity",
      tier: "Outerversal",
      tagline: "Warm, Witty Eternal Concept Who Will Turn Off the Lights at the End of Time",
      imageUrl: "assets/characters/death-endless.svg",
      theme: { primary: "#e2e8f0", secondary: "#111827", accent: "#c084fc", bgDark: "#08090f", emblem: "ankh-helm", monogram: "DE" },
      origin: {
        sourceMedia: "Comics · The Sandman #8 (1989) & Netflix's The Sandman",
        era: "Modern Age → Outerversal",
        summary: "Born immediately after the first living thing drew breath, Death of the Endless is neither cruel nor cold—she appears as a warm, cheerful young goth woman wearing a silver ankh. She greets every mortal at birth and death alike, and will one day put the chairs on the tables and lock the universe behind her."
      },
      stats: { strength: 98, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 88 },
      powers: [
        { name: "Absolute Mortality Authority", category: "Cosmic", description: "Defines life and death for mortals, gods, stars, and even her own Endless siblings.", rating: 100 },
        { name: "Omniversal Inevitability", category: "Defense", description: "Cannot be killed, bound, or tricked permanently—even Nekron and Lucifer acknowledge her role.", rating: 100 },
        { name: "Omnipresence Across Time", category: "Mobility", description: "Visits every soul dying anywhere across infinite timelines at the exact same instant.", rating: 100 },
        { name: "Cosmic Empathy & Wisdom", category: "Intellect", description: "One day each century she lives and dies as a mortal to stay kind and grounded.", rating: 100 },
        { name: "Final Closure of Creation", category: "Energy", description: "Fated to close the entire DC Universe itself once the last living thing expires.", rating: 100 }
      ],
      strongestForm: {
        name: "True Concept of Ending (End of the Universe)",
        source: "The Sandman #8 & #20 / Death: The High Cost of Living",
        powerScale: "High Outerversal · Fundamental Pillar of DC",
        description: "Beyond physical avatars and silver ankhs, Death is the absolute cosmic function guaranteeing everything that begins must end—standing comfortably beyond gods, Lantern Entities, and demons alike.",
        statsBoost: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 94 }
      },
      feats: [
        "Even the Spectre, Black Racer, and Nekron are merely smaller aspects of her ultimate domain.",
        "Walked freely into Lucifer's domains while Lucifer himself respected her boundaries.",
        "Guided Lex Luthor and thousands of mortals into peaceful acceptance in Action Comics #894."
      ],
      keyIssues: ["The Sandman #8 (The Sound of Her Wings)", "Death: The High Cost of Living (1993)", "The Sandman: The Kindly Ones", "Action Comics #894 (2010)"],
      sources: [
        { label: "DC Database: Death of the Endless", site: "Fandom Wiki", url: "https://dc.fandom.com/wiki/Death_(Endless)" },
        { label: "Wikipedia: Death (DC Comics)", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Death_(DC_Comics)" },
        { label: "Comic Vine: Death", site: "Comic Vine", url: "https://comicvine.gamespot.com/death/4005-5281/" }
      ],
      bestAppearances: {
        comics: ["The Sandman: Preludes & Nocturnes", "Death: The High Cost of Living", "Death: The Time of Your Life", "The Books of Magic"],
        tvSeries: ["The Sandman (Netflix)"],
        animated: ["DC Showcase: Death (2019)"]
      }
    },
    {
      id: "destiny-endless",
      name: "Destiny of the Endless",
      alias: "Eldest of the Endless · Keeper of the Book",
      universe: "DC",
      alignment: "Cosmic / Entity",
      tier: "Outerversal",
      tagline: "Blind Robed Eldest Sibling Chained to the Book of All That Ever Was",
      imageUrl: "assets/characters/destiny-endless.svg",
      theme: { primary: "#64748b", secondary: "#334155", accent: "#e2e8f0", bgDark: "#0b0d12", emblem: "hourglass", monogram: "DY" },
      origin: {
        sourceMedia: "Comics · Weird Mystery Tales #1 (1972) & The Sandman (1989)",
        era: "Bronze Age → Outerversal",
        summary: "Eldest of the Endless and first among the seven siblings to awaken, Destiny walks forever through his infinite Garden of Forking Ways. Chained eternally to a massive tome containing everything that ever was, is, or will be inside creation, he sees nothing yet knows every path."
      },
      stats: { strength: 94, speed: 98, durability: 100, intelligence: 100, energy: 98, combat: 80 },
      powers: [
        { name: "Book of Destiny (Nigh-Omniscience)", category: "Intellect", description: "Reads every past, present, and future event across creation written live on its pages.", rating: 100 },
        { name: "Garden of Forking Ways", category: "Cosmic", description: "Controls the labyrinthine nexus where every possible timeline and choice converges.", rating: 99 },
        { name: "Immutability & Cosmic Authority", category: "Defense", description: "Even gods of war and cosmic tyrants cannot harm Destiny without breaking fate itself.", rating: 100 },
        { name: "Timeless Traversal", category: "Mobility", description: "Steps freely between dimensions, eras, and realms outside mortal time.", rating: 98 },
        { name: "Conceptual Weight", category: "Energy", description: "Commands the narrative inevitability binding empires, heroes, and stars.", rating: 98 }
      ],
      strongestForm: {
        name: "True Concept of Destiny (Omniversal Bookkeeper)",
        source: "The Sandman: Season of Mists & Lucifer #52",
        powerScale: "High Outerversal · Eldest Endless",
        description: "While Lucifer famously burned his own page from the Book, Destiny remains an unbreakable pillar of DC reality—commanding a cosmic map encompassing the entire Sphere of the Gods.",
        statsBoost: { strength: 97, speed: 100, durability: 100, intelligence: 100, energy: 99, combat: 86 }
      },
      feats: [
        "Existed before light, death, or dreams, presiding over the very first event in creation.",
        "Holds every mortal and divine biography simultaneously inside the chained Book.",
        "Convened the Endless family councils during Season of Mists and Endless Nights."
      ],
      keyIssues: ["Weird Mystery Tales #1 (1972)", "The Sandman #21 (Season of Mists)", "The Sandman: Endless Nights", "The Books of Magic #1–4"],
      sources: [
        { label: "DC Database: Destiny of the Endless", site: "Fandom Wiki", url: "https://dc.fandom.com/wiki/Destiny_(Endless)" },
        { label: "Wikipedia: Destiny (DC Comics)", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Destiny_(DC_Comics)" },
        { label: "Comic Vine: Destiny", site: "Comic Vine", url: "https://comicvine.gamespot.com/destiny/4005-12031/" }
      ],
      bestAppearances: {
        comics: ["The Sandman: Season of Mists", "The Sandman: Endless Nights", "The Sandman: Overture"],
        tvSeries: ["The Sandman (Netflix)"]
      }
    },
    {
      id: "dream-endless",
      name: "Dream of the Endless (Morpheus)",
      alias: "Morpheus · Lord Shaper · King of Dreams",
      universe: "DC",
      alignment: "Cosmic / Entity",
      tier: "Outerversal",
      tagline: "Ruler of the Dreaming Who Reshapes Reality Through Collective Imagination",
      imageUrl: "assets/characters/dream-endless.svg",
      theme: { primary: "#6366f1", secondary: "#0f172a", accent: "#a5b4fc", bgDark: "#06071a", emblem: "crescent", monogram: "MR" },
      origin: {
        sourceMedia: "Comics · The Sandman #1 (1989) & Netflix's The Sandman",
        era: "Modern Age → Outerversal",
        summary: "Born when the universe first slept and imagined, Morpheus rules the Dreaming—the infinite realm beneath and above all waking worlds. After escaping seventy years of occult imprisonment by Roderick Burgess, he reclaimed his Helm, Ruby, and Pouch of Sand and reshaped reality across epochs."
      },
      stats: { strength: 94, speed: 98, durability: 98, intelligence: 99, energy: 100, combat: 88 },
      powers: [
        { name: "Reality Shaping via Collective Dream", category: "Cosmic", description: "Because enough dreamers shape reality itself, Dream literally rebooted the universe's history (A Dream of a Thousand Cats).", rating: 100 },
        { name: "Tools of Office (Helm, Ruby, Sand)", category: "Magic", description: "Channels vast cosmic dream-energy across waking and sleeping dimensions.", rating: 98 },
        { name: "Lord of the Dreaming", category: "Mental", description: "Omnipotent inside his infinite realm—commands nightmares, myths, and gods born from belief.", rating: 100 },
        { name: "Nigh-Infinite Shapeshifting", category: "Physical", description: "Appears differently to every species—from pale poet to black cat to fiery star-being.", rating: 96 },
        { name: "Timeless Conceptual Presence", category: "Defense", description: "Only the ancient rules of the Endless and his own choice allowed his successor Daniel Hall to replace him.", rating: 98 }
      ],
      strongestForm: {
        name: "Full-Power Lord Shaper / Dream of the Endless (Overture)",
        source: "The Sandman: Overture #1–6 (2013–2015)",
        powerScale: "High Outerversal · Universal Story Rewriter",
        description: "Rallying his alternate cosmic aspects and commanding the collective dream of a thousand stars, Morpheus saved the entire universe from a mad star's reality-eating spiral—rewriting existence itself before it collapsed.",
        statsBoost: { strength: 98, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 94 }
      },
      feats: [
        "Literally rewrote the entire history of Earth when a thousand cats dreamed as one.",
        "Saved the entire multiverse from madness in The Sandman: Overture.",
        "Outwitted Choronzon in the Oldest Game inside Hell itself to reclaim his Helm."
      ],
      keyIssues: ["The Sandman #1–75 (1989–1996)", "The Sandman: A Dream of a Thousand Cats", "The Sandman: Overture #1–6", "Dark Nights: Metal #2 (Daniel Hall)"],
      sources: [
        { label: "DC Database: Dream (Morpheus)", site: "Fandom Wiki", url: "https://dc.fandom.com/wiki/Dream_(Morpheus)" },
        { label: "Wikipedia: Dream (character)", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Dream_(character)" },
        { label: "Comic Vine: Dream", site: "Comic Vine", url: "https://comicvine.gamespot.com/dream/4005-5280/" }
      ],
      bestAppearances: {
        comics: ["The Sandman: Preludes & Nocturnes", "The Sandman: Season of Mists", "The Sandman: Overture", "The Sandman: Brief Lives"],
        tvSeries: ["The Sandman (Netflix)"]
      }
    },
    {
      id: "destruction-endless",
      name: "Destruction of the Endless",
      alias: "The Prodigal · Former Lord of Ruin & Change",
      universe: "DC",
      alignment: "Cosmic / Entity",
      tier: "Outerversal",
      tagline: "The Endless Sibling Who Walked Away From His Cosmic Duty to Create",
      imageUrl: "assets/characters/destruction-endless.svg",
      theme: { primary: "#ea580c", secondary: "#7c2d12", accent: "#fdba74", bgDark: "#1a0a04", emblem: "dark-flame", monogram: "DN" },
      origin: {
        sourceMedia: "Comics · The Sandman: Brief Lives (1992)",
        era: "Modern Age → Outerversal",
        summary: "Big, booming, and red-bearded, Destruction of the Endless abandoned his cosmic post three centuries ago—realizing mortals were inventing science and nuclear fire that caused destruction without needing him to oversee it. Calling himself 'The Prodigal', he paints, cooks, and writes poetry across the stars while retaining absolute Endless authority."
      },
      stats: { strength: 99, speed: 97, durability: 99, intelligence: 96, energy: 99, combat: 95 },
      powers: [
        { name: "Conceptual Authority Over Ruin", category: "Cosmic", description: "Defines entropy, collapse, and change—forging destruction so new creation can rise.", rating: 100 },
        { name: "Endless Physical Might", category: "Physical", description: "Physically the most imposing and battle-ready of all seven Endless siblings.", rating: 99 },
        { name: "Realm-Wide Cosmic Durability", category: "Defense", description: "Immune to mortal weapons and capable of walking unharmed through supernovas.", rating: 99 },
        { name: "Interdimensional Roaming", category: "Mobility", description: "Travels beyond creation's edges alongside his talking dog Barnabas.", rating: 97 },
        { name: "Ancient Wisdom & Restraint", category: "Intellect", description: "Chose artistic creation over carnage, advising Dream with brutal honesty.", rating: 96 }
      ],
      strongestForm: {
        name: "True Concept of Destruction (Active Office)",
        source: "The Sandman: Brief Lives & Endless Nights",
        powerScale: "High Outerversal · Avatar of Entropy",
        description: "When actively wielding his sigil (a sword), Destruction holds conceptual sway over the breakdown of every atom, star, civilization, and multiverse—making him theoretically unstoppable by physical force.",
        statsBoost: { strength: 100, speed: 99, durability: 100, intelligence: 98, energy: 100, combat: 98 }
      },
      feats: [
        "Voluntarily walked away from an Endless cosmic office for 300+ years without losing his nature.",
        "Created explosive cosmic traps strong enough to threaten gods tracking his realm.",
        "Easily outmatched physical guardians while protecting Delirium and Morpheus."
      ],
      keyIssues: ["The Sandman #41–49 (Brief Lives)", "The Sandman: Endless Nights", "The Sandman: Song of Orpheus"],
      sources: [
        { label: "DC Database: Destruction", site: "Fandom Wiki", url: "https://dc.fandom.com/wiki/Destruction_(Endless)" },
        { label: "Wikipedia: Endless (comics)", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Endless_(comics)" },
        { label: "Comic Vine: Destruction", site: "Comic Vine", url: "https://comicvine.gamespot.com/destruction/4005-12032/" }
      ],
      bestAppearances: {
        comics: ["The Sandman: Brief Lives", "The Sandman: Endless Nights", "The Sandman: The Song of Orpheus"],
        tvSeries: ["The Sandman (Netflix Season 2)"]
      }
    },
    {
      id: "desire-endless",
      name: "Desire of the Endless",
      alias: "Twin of Despair · Master of the Threshold",
      universe: "DC",
      alignment: "Cosmic / Entity",
      tier: "Outerversal",
      tagline: "Androgynous Personification of Every Want, Obsession & Longing",
      imageUrl: "assets/characters/desire-endless.svg",
      theme: { primary: "#ec4899", secondary: "#f5b841", accent: "#fbcfe8", bgDark: "#1b0614", emblem: "hex-core", monogram: "DR" },
      origin: {
        sourceMedia: "Comics · The Sandman #10 (1989) & Netflix's The Sandman",
        era: "Modern Age → Outerversal",
        summary: "Twin sibling to Despair and living inside the Threshold—a towering statue sculpted in Desire's own likeness—Desire embodies every craving, hunger, love, and obsession across the cosmos. Cruel, mischievous, and endlessly vain, Desire spent millennia orchestrating elaborate schemes to make Morpheus spill family blood."
      },
      stats: { strength: 90, speed: 98, durability: 99, intelligence: 99, energy: 98, combat: 84 },
      powers: [
        { name: "Absolute Craving Manipulation", category: "Mental", description: "Commands every want, greed, love, and fixation inside mortals, heroes, and gods alike.", rating: 100 },
        { name: "Conceptual Endless Immortality", category: "Defense", description: "Exists as long as any conscious being desires anything anywhere in creation.", rating: 99 },
        { name: "Threshold Realm Control", category: "Cosmic", description: "All-powerful inside their vast heart-shaped statue realm.", rating: 98 },
        { name: "Master Schemer & Illusionist", category: "Intellect", description: "Engineered Unity Kinkaid's lineage over centuries solely to trap Dream.", rating: 99 },
        { name: "Omniversal Shapeshifting", category: "Physical", description: "Shifts effortlessly into whatever form a beholder craves most.", rating: 96 }
      ],
      strongestForm: {
        name: "True Concept of Desire (The Threshold)",
        source: "The Sandman: The Doll's House & Endless Nights",
        powerScale: "High Outerversal · Fundamental Motivation",
        description: "Even supreme warriors and cosmic gods act out of desire—meaning Desire's conceptual domain reaches into every decision, war, and prayer across the Multiverse.",
        statsBoost: { strength: 95, speed: 99, durability: 100, intelligence: 100, energy: 99, combat: 90 }
      },
      feats: [
        "Nearly tricked Dream into violating the Ancient Laws and destroying his own immortality.",
        "Ruled effortlessly over gods and monarchs across millennia from the Threshold.",
        "Instilled irresistible longing even into immortals who claimed to be above passion."
      ],
      keyIssues: ["The Sandman #10–16 (The Doll's House)", "The Sandman: Endless Nights", "The Sandman: The Kindly Ones"],
      sources: [
        { label: "DC Database: Desire", site: "Fandom Wiki", url: "https://dc.fandom.com/wiki/Desire_(Endless)" },
        { label: "Wikipedia: Desire (DC Comics)", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Desire_(DC_Comics)" },
        { label: "Comic Vine: Desire", site: "Comic Vine", url: "https://comicvine.gamespot.com/desire/4005-12033/" }
      ],
      bestAppearances: {
        comics: ["The Sandman: The Doll's House", "The Sandman: Season of Mists", "The Sandman: Endless Nights"],
        tvSeries: ["The Sandman (Netflix)"]
      }
    },
    {
      id: "despair-endless",
      name: "Despair of the Endless",
      alias: "Twin of Desire · Mistress of Mirrors",
      universe: "DC",
      alignment: "Cosmic / Entity",
      tier: "Outerversal",
      tagline: "Quiet Endless Entity Watching Every Soul's Darkest Hour Through Mirrors",
      imageUrl: "assets/characters/despair-endless.svg",
      theme: { primary: "#6b7280", secondary: "#1f2937", accent: "#d1d5db", bgDark: "#0c0d10", emblem: "mystic-eye", monogram: "DP" },
      origin: {
        sourceMedia: "Comics · The Sandman #10 (1989) & Netflix's The Sandman",
        era: "Modern Age → Outerversal",
        summary: "Twin to Desire and custodian of the Gray Realm, Despair gazes silently through millions of mirrored windows opening directly into every grieving soul's mirror. Carrying a hooked silver ring, she is the second incarnation of Despair—quietly embodying the sorrow that frames hope itself."
      },
      stats: { strength: 90, speed: 97, durability: 100, intelligence: 97, energy: 98, combat: 78 },
      powers: [
        { name: "Omniversal Mirror Connection", category: "Cosmic", description: "Looks straight into every mirror in creation simultaneously to witness grief and despair.", rating: 100 },
        { name: "Conceptual Sorrow Inducement", category: "Mental", description: "Can break the willpower of armies, monarchs, and immortals with quiet inevitability.", rating: 99 },
        { name: "Hooked Ring & Gray Realm", category: "Magic", description: "Rules a misty endless dimension linking sorrowful thoughts across reality.", rating: 98 },
        { name: "Endless Conceptual Regeneration", category: "Defense", description: "When the first Despair died, a second aspect instantaneously rose to carry the office.", rating: 100 },
        { name: "Deep Psychological Insight", category: "Intellect", description: "Understands every secret fear and regret across mortal and divine history.", rating: 97 }
      ],
      strongestForm: {
        name: "First & Second Aspect of Despair (Gray Realm Sovereign)",
        source: "The Sandman: Endless Nights & Season of Mists",
        powerScale: "High Outerversal · Fundamental Shadow of Hope",
        description: "In the Sandman mythos, even the birth of Krypton's destruction was subtly echoed in the cosmic irony of Despair's ancient conversations—demonstrating her reach across DC's highest cosmology.",
        statsBoost: { strength: 94, speed: 99, durability: 100, intelligence: 99, energy: 99, combat: 85 }
      },
      feats: [
        "Literally inspired the cosmic tragedy surrounding the fall of Krypton in Endless Nights.",
        "Maintains continuous simultaneous observation over billions of mirrors across reality.",
        "Co-operated seamlessly with Desire and Dream across multiple Endless crises."
      ],
      keyIssues: ["The Sandman #10 (1989)", "The Sandman: Season of Mists", "The Sandman: Endless Nights (Fifteen Portraits of Despair)"],
      sources: [
        { label: "DC Database: Despair", site: "Fandom Wiki", url: "https://dc.fandom.com/wiki/Despair_(Endless)" },
        { label: "Wikipedia: Endless (comics)", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Endless_(comics)" },
        { label: "Comic Vine: Despair", site: "Comic Vine", url: "https://comicvine.gamespot.com/despair/4005-12034/" }
      ],
      bestAppearances: {
        comics: ["The Sandman: Season of Mists", "The Sandman: Endless Nights", "The Sandman: Brief Lives"],
        tvSeries: ["The Sandman (Netflix)"]
      }
    },
    {
      id: "delirium-endless",
      name: "Delirium of the Endless",
      alias: "Formerly Delight · Youngest of the Endless",
      universe: "DC",
      alignment: "Cosmic / Entity",
      tier: "Outerversal",
      tagline: "Youngest Endless Sibling Whose Chaotic Mind Sees Truths Beyond Destiny",
      imageUrl: "assets/characters/delirium-endless.svg",
      theme: { primary: "#ec4899", secondary: "#06b6d4", accent: "#fde047", bgDark: "#14071a", emblem: "star-eight", monogram: "DL" },
      origin: {
        sourceMedia: "Comics · The Sandman #21 (1990) & Brief Lives",
        era: "Modern Age → Outerversal",
        summary: "Once known as Delight in the dawn of creation, the youngest of the Endless transformed long ago into Delirium—a swirling kaleidoscope of mismatched eyes, neon hair, butterflies, and fractured speech. Despite appearing childlike and scattered, her mind perceives sideways truths completely hidden even from Destiny's Book."
      },
      stats: { strength: 88, speed: 99, durability: 99, intelligence: 96, energy: 99, combat: 76 },
      powers: [
        { name: "Chaotic Reality & Perception Warping", category: "Cosmic", description: "Transforms insects, gravity, colors, and logic effortlessly as her moods flicker.", rating: 99 },
        { name: "Omniversal Sideways Insight", category: "Intellect", description: "Literally knows roads and cosmic truths outside Destiny of the Endless's Book.", rating: 98 },
        { name: "Madness & Confusion Aura", category: "Mental", description: "Can drive gods and mortals harmlessly frantic—or restore lost clarity briefly.", rating: 97 },
        { name: "Endless Conceptual Immortality", category: "Defense", description: "Impossible to erase as long as imagination, madness, and wonder exist.", rating: 99 },
        { name: "Pocket Chaos Realm", category: "Magic", description: "Her ever-shifting realm swallows linear time, geometry, and sanity alike.", rating: 98 }
      ],
      strongestForm: {
        name: "True Concept of Delirium / Primordial Delight",
        source: "The Sandman: Brief Lives & Endless Nights",
        powerScale: "High Outerversal · Beyond Destiny's Book",
        description: "When focused for even a fleeting moment, Delirium can pull herself together with terrifying clarity—intimidating even Morpheus and seeing beyond the fixed script of fate.",
        statsBoost: { strength: 94, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 84 }
      },
      feats: [
        "Walked paths completely outside Destiny's chained Book during Brief Lives.",
        "Forced Morpheus to reunite with their estranged brother Destruction.",
        "Instantly transmuted real matter into butterflies, invisible fish, and geometric rainbows."
      ],
      keyIssues: ["The Sandman #21 (Season of Mists)", "The Sandman #41–49 (Brief Lives)", "The Sandman: Endless Nights"],
      sources: [
        { label: "DC Database: Delirium", site: "Fandom Wiki", url: "https://dc.fandom.com/wiki/Delirium_(Endless)" },
        { label: "Wikipedia: Delirium (DC Comics)", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Delirium_(DC_Comics)" },
        { label: "Comic Vine: Delirium", site: "Comic Vine", url: "https://comicvine.gamespot.com/delirium/4005-12035/" }
      ],
      bestAppearances: {
        comics: ["The Sandman: Brief Lives", "The Sandman: Season of Mists", "The Sandman: Endless Nights"],
        tvSeries: ["The Sandman (Netflix Season 2)"]
      }
    },

    /* ===================== MARVEL COSMIC & ABSTRACT (8) ===================== */
    {
      id: "the-one-above-all",
      name: "The One Above All (TOAA)",
      alias: "The Supreme Creator · Above All Others",
      universe: "Marvel",
      alignment: "Cosmic / Entity",
      tier: "Omniversal",
      tagline: "Boundless Supreme Creator of the Entire Marvel Omniverse",
      imageUrl: "assets/characters/the-one-above-all.svg",
      theme: { primary: "#f5b841", secondary: "#fff7ed", accent: "#fef08a", bgDark: "#1a1204", emblem: "divine-halo", monogram: "OA" },
      origin: {
        sourceMedia: "Comics · Doctor Strange Vol. 2 #13 (1976) & Fantastic Four #511 (2004)",
        era: "Bronze Age → Omniversal",
        summary: "Existing far beyond the Living Tribunal, Eternity, and the House of Ideas, The One Above All is the omnipotent, omniscient, and omnipresent supreme ruler of the entire Marvel Omniverse—once famously manifesting as comic legend Jack Kirby sketching reality back into existence for the Fantastic Four."
      },
      stats: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 96 },
      powers: [
        { name: "Absolute Omnipotence", category: "Cosmic", description: "Creates, rewrites, or erases the entire Marvel Omniverse and all cosmic abstracts effortlessly.", rating: 100 },
        { name: "Omniscience & Narrative Authority", category: "Intellect", description: "Dwelling inside the House of Ideas, TOAA sees every story ever written or imagined.", rating: 100 },
        { name: "Omnipresence", category: "Mobility", description: "Present simultaneously inside every atom, dimension, afterlife, and Outside realm.", rating: 100 },
        { name: "Absolute Transcendence", category: "Defense", description: "Stands completely untouchable above the Living Tribunal, Beyonder, and Molecule Man.", rating: 100 },
        { name: "Supreme Creation Energy", category: "Energy", description: "Resurrected the Thing from Heaven with a single pencil stroke and restored entire timelines.", rating: 100 }
      ],
      strongestForm: {
        name: "Above All Others (House of Ideas True Aspect)",
        source: "Avengers: No Road Home #10 & Defenders: Beyond #5 (2022)",
        powerScale: "Tier 0 · Boundless Supreme Being",
        description: "Manifesting at the summit of the House of Ideas—the very engine of creation where Marvel reality is penned—TOAA holds absolute command over both creation and its shadow, The One Below All.",
        statsBoost: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 100 }
      },
      feats: [
        "Commands the Living Tribunal as a mere judge and messenger.",
        "Resurrected Ben Grimm and healed Reed Richards' scar in Fantastic Four #511.",
        "Comforted Peter Parker directly in Sensational Spider-Man #40 during Aunt May's crisis."
      ],
      keyIssues: ["Fantastic Four #511 (2004)", "Sensational Spider-Man #40 (2007)", "Ultimates 2 #100 (2017)", "Defenders: Beyond #5 (2022)"],
      sources: [
        { label: "Marvel Database: One-Above-All", site: "Fandom Wiki", url: "https://marvel.fandom.com/wiki/One-Above-All_(Multiverse)" },
        { label: "Wikipedia: One-Above-All", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/One-Above-All" },
        { label: "Comic Vine: One-Above-All", site: "Comic Vine", url: "https://comicvine.gamespot.com/one-above-all/4005-44473/" },
        { label: "Marvel.com Archive", site: "Marvel.com", url: "https://www.marvel.com/search?query=One+Above+All" }
      ],
      bestAppearances: {
        comics: ["Fantastic Four #511", "The Sensational Spider-Man #40", "The Ultimates 2", "Defenders: Beyond"]
      }
    },
    {
      id: "the-one-below-all",
      name: "The One Below All (TOBA)",
      alias: "Shadow of TOAA · Ruler of the Below-Place",
      universe: "Marvel",
      alignment: "Cosmic / Entity",
      tier: "Omniversal",
      tagline: "Destructive Gamma-Darkness Counterpart of The One Above All",
      imageUrl: "assets/characters/the-one-below-all.svg",
      theme: { primary: "#16a34a", secondary: "#090d0a", accent: "#86efac", bgDark: "#030c05", emblem: "gamma", monogram: "OB" },
      origin: {
        sourceMedia: "Comics · Immortal Hulk #10–50 (2018–2021)",
        era: "Modern Age → Omniversal",
        summary: "Existing inside the Below-Place—the absolute deepest floor beneath all Hells—The One Below All was revealed at the climax of Immortal Hulk to be the dark, Hulk-like wrath aspect of The One Above All himself. Fueling gamma mutates through the Green Door, it consumes entire cosmoses in the distant Ninth Cosmos."
      },
      stats: { strength: 100, speed: 100, durability: 100, intelligence: 98, energy: 100, combat: 95 },
      powers: [
        { name: "Omniversal Destruction & Wrath", category: "Cosmic", description: "In the Ninth Cosmos future, it devoured Galactus, Franklin Richards, and the entire universe.", rating: 100 },
        { name: "Green Door Resurrection Engine", category: "Magic", description: "Grants total immortality to gamma beings, pulling their souls endlessly back to life.", rating: 100 },
        { name: "Absolute Gamma Possession", category: "Energy", description: "Can hijack Hulk, Leader, or any gamma mutate as a reality-breaking avatar.", rating: 100 },
        { name: "Supreme Counterpart Authority", category: "Defense", description: "As the shadow face of TOAA, no abstract entity can destroy or seal it permanently.", rating: 100 },
        { name: "Titan Breaker Physicality", category: "Physical", description: "Through the Breaker of Worlds Hulk body, crushes stars and cosmic giants effortlessly.", rating: 100 }
      ],
      strongestForm: {
        name: "Breaker of Worlds (Ninth Cosmos True Aspect)",
        source: "Immortal Hulk #25 (2019) & #50 (2021)",
        powerScale: "Tier 0 / Outerversal · Dark Side of TOAA",
        description: "Fully inhabiting the empty shell of Hulk at the end of time, TOBA slaughtered Metatron, Franklin Richards, and the last living light in the Eighth Cosmos—becoming the lone entity standing in total darkness.",
        statsBoost: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 99 }
      },
      feats: [
        "Confirmed directly in Immortal Hulk #50 as the dark Hulk-aspect of The One Above All.",
        "Slaughtered the entire Eighth Cosmos in Immortal Hulk #25's Ninth Cosmos future.",
        "Opened the Green Door making Hulk, She-Hulk, and Abomination effectively unkillable."
      ],
      keyIssues: ["Immortal Hulk #10–13 (2018)", "Immortal Hulk #25 (2019)", "Immortal Hulk #49–50 (2021)", "Defenders: Beyond #5"],
      sources: [
        { label: "Marvel Database: One Below All", site: "Fandom Wiki", url: "https://marvel.fandom.com/wiki/One_Below_All_(Multiverse)" },
        { label: "Comic Vine: The One Below All", site: "Comic Vine", url: "https://comicvine.gamespot.com/the-one-below-all/4005-154239/" },
        { label: "Wikipedia: Immortal Hulk", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/The_Immortal_Hulk" }
      ],
      bestAppearances: {
        comics: ["The Immortal Hulk (Al Ewing)", "Defenders: Beyond"]
      }
    },
    {
      id: "the-fulcrum",
      name: "The Fulcrum",
      alias: "Bartender of the Vestibule · Aspect of TOAA",
      universe: "Marvel",
      alignment: "Cosmic / Entity",
      tier: "Outerversal",
      tagline: "All-Powerful Cosmic Arbiter Commanding Celestials, Watchers & the Horde",
      imageUrl: "assets/characters/the-fulcrum.svg",
      theme: { primary: "#d97706", secondary: "#1e1b4b", accent: "#fde68a", bgDark: "#120c05", emblem: "crown", monogram: "FC" },
      origin: {
        sourceMedia: "Comics · Eternals Vol. 4 #7–9 (2009)",
        era: "Modern Age → Outerversal",
        summary: "Appearing casually as a cosmic bartender named Jack inside the Vestibule beyond space and time, The Fulcrum is the supreme balance point obeyed without question by the Celestials, the Watchers, and the cosmic Horde—widely recognized as a direct manifestation of The One Above All."
      },
      stats: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 94 },
      powers: [
        { name: "Supreme Cosmic Authority", category: "Cosmic", description: "Commands the Celestials, Watchers, and Horde simultaneously as his instruments.", rating: 100 },
        { name: "Creation & Afterlife Dominion", category: "Magic", description: "Governs the Vestibule where cosmic beings await rebirth or judgment.", rating: 100 },
        { name: "Infinite Reality Manipulation", category: "Energy", description: "Easily holds back planet- and galaxy-wiping forces like the Dreaming Celestial.", rating: 100 },
        { name: "Omniversal Foresight", category: "Intellect", description: "Understands the entire grand design uniting Earth, Eternals, and universal evolution.", rating: 100 },
        { name: "Transcendent Invulnerability", category: "Defense", description: "Far above standard cosmic entities and untouchable by Celestial technology.", rating: 100 }
      ],
      strongestForm: {
        name: "True Omniversal Fulcrum (Manifestation of TOAA)",
        source: "Eternals Vol. 4 #9 (2009)",
        powerScale: "Tier 0 / High Outerversal · Lord of Celestials",
        description: "Standing as the literal fulcrum balancing the cosmic scales of creation, even the rebel Dreaming Celestial Tiamut surrendered in awe to his authority.",
        statsBoost: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 97 }
      },
      feats: [
        "Commands the entire race of Celestials, Watchers, and the Horde with effortless grace.",
        "Elevated the Dreaming Celestial Tiamut to act as his cosmic partner.",
        "Directly implied to be an avatar of Jack Kirby / The One Above All."
      ],
      keyIssues: ["Eternals Vol. 4 #7–9 (2009)"],
      sources: [
        { label: "Marvel Database: The Fulcrum", site: "Fandom Wiki", url: "https://marvel.fandom.com/wiki/Fulcrum_(Multiverse)" },
        { label: "Comic Vine: The Fulcrum", site: "Comic Vine", url: "https://comicvine.gamespot.com/the-fulcrum/4005-58006/" },
        { label: "Marvel.com Archive", site: "Marvel.com", url: "https://www.marvel.com/search?query=The+Fulcrum" }
      ],
      bestAppearances: {
        comics: ["Eternals Vol. 4 (Daniel & Charles Knauf)"]
      }
    },
    {
      id: "eternity",
      name: "Eternity (Abstract Entity)",
      alias: "Embodiment of Time & the Marvel Multiverse",
      universe: "Marvel",
      alignment: "Cosmic / Entity",
      tier: "Outerversal",
      tagline: "Living Abstract Embodiment of All Space, Time & Reality in Marvel",
      imageUrl: "assets/characters/eternity.svg",
      theme: { primary: "#3b82f6", secondary: "#0f172a", accent: "#fde047", bgDark: "#04081a", emblem: "beyond-star", monogram: "ET" },
      origin: {
        sourceMedia: "Comics · Strange Tales #138 (1965), Ultimates & Thor: Love and Thunder",
        era: "Silver Age → Outerversal",
        summary: "Born at the exact instant the Eighth Cosmos sprang into existence, Eternity IS the living sum total of time, energy, and life across the Marvel Universe—and at full scale, the entire Multiverse itself (Multi-Eternity). Often appearing as a towering star-filled silhouette, he stands at the heart of the Cosmic Hierarchy."
      },
      stats: { strength: 99, speed: 100, durability: 99, intelligence: 99, energy: 100, combat: 90 },
      powers: [
        { name: "Living Time & Space Control", category: "Cosmic", description: "Commands all temporal streams, galaxies, matter, and energy across existence.", rating: 100 },
        { name: "Multiversal Abstract Scale", category: "Defense", description: "As Multi-Eternity, his body literally contains infinite parallel universes.", rating: 100 },
        { name: "Cosmic Energy Manipulation", category: "Energy", description: "Outclasses Celestials, Galactus, and Skyfathers effortlessly in standard form.", rating: 99 },
        { name: "Universal Omniscience", category: "Intellect", description: "Feels every birth, death, and timeline tremor inside his cosmic body.", rating: 99 },
        { name: "Instant Omnipresent Projection", category: "Mobility", description: "Exists everywhere inside reality simultaneously.", rating: 100 }
      ],
      strongestForm: {
        name: "Multi-Eternity (The Eighth Cosmos)",
        source: "Ultimates #5–6 (2016) & Ultimates 2 #100 (2017)",
        powerScale: "High Outerversal · Total Multiverse",
        description: "Beyond the individual Earth-616 avatar lies Multi-Eternity—the collective living embodiment of every single universe, timeline, and dimension in the Eighth Marvel Cosmos.",
        statsBoost: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 95 }
      },
      feats: [
        "Literally IS the entire Eighth Cosmos of the Marvel Multiverse.",
        "Empowered Doctor Strange to stop Dormammu and Zom from tearing reality apart.",
        "Survived chaining by the First Firmament until rescued by the Ultimates and Cosmic Avengers."
      ],
      keyIssues: ["Strange Tales #138 (1965)", "Infinity Gauntlet #5 (1991)", "Ultimates 2 #100 (2017)", "Defenders: Beyond #1–5"],
      sources: [
        { label: "Marvel Database: Eternity", site: "Fandom Wiki", url: "https://marvel.fandom.com/wiki/Eternity_(Multiverse)" },
        { label: "Wikipedia: Eternity (comics)", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Eternity_(comics)" },
        { label: "Marvel.com: Eternity", site: "Marvel.com", url: "https://www.marvel.com/characters/eternity" },
        { label: "Comic Vine: Eternity", site: "Comic Vine", url: "https://comicvine.gamespot.com/eternity/4005-2427/" }
      ],
      bestAppearances: {
        comics: ["Strange Tales #138", "The Infinity Gauntlet", "The Ultimates (Al Ewing)", "Defenders: Beyond"],
        movies: ["Thor: Love and Thunder (2022)"],
        animated: ["Silver Surfer (1998)"],
        games: ["Marvel Snap", "Marvel Future Fight"]
      }
    },
    {
      id: "infinity",
      name: "Infinity (Abstract Entity)",
      alias: "Twin of Eternity · Embodiment of Space",
      universe: "Marvel",
      alignment: "Cosmic / Entity",
      tier: "Outerversal",
      tagline: "Living Cosmic Abstract Representing the Infinite Expanse of Space",
      imageUrl: "assets/characters/infinity.svg",
      theme: { primary: "#8b5cf6", secondary: "#0f172a", accent: "#f0abfc", bgDark: "#0f061c", emblem: "time-rings", monogram: "IN" },
      origin: {
        sourceMedia: "Comics · Quasar #24 (1991) & Infinity War",
        era: "Modern Age → Outerversal",
        summary: "Twin sister and inseparable counterpart to Eternity, Infinity embodies the infinite spatial dimensions of the Marvel Universe. While Eternity represents time, Infinity represents boundless space—together maintaining the very fabric keeping every galaxy, realm, and multiverse coherent."
      },
      stats: { strength: 99, speed: 100, durability: 99, intelligence: 99, energy: 100, combat: 89 },
      powers: [
        { name: "Absolute Spatial Dominion", category: "Cosmic", description: "Controls infinite spatial coordinates, dimensions, and distances across reality.", rating: 100 },
        { name: "Twin-Abstract Synergy", category: "Energy", description: "Merged with Eternity, forms the complete space-time continuum of the Multiverse.", rating: 100 },
        { name: "Universal Omnipresence", category: "Mobility", description: "Literally encompasses every inch of physical and extradimensional space.", rating: 100 },
        { name: "Conceptual Immortality", category: "Defense", description: "Cannot be killed by standard means; survives until the death of the cosmos itself.", rating: 99 },
        { name: "Cosmic Consciousness", category: "Intellect", description: "Instantly senses spatial tears, incursions, and reality-warping intrusions.", rating: 99 }
      ],
      strongestForm: {
        name: "Multi-Infinity (Merged With Multi-Eternity)",
        source: "Ultimates 2 #9–100 (2017) & Infinity Crusade",
        powerScale: "High Outerversal · Space-Time Continuum",
        description: "Standing alongside Multi-Eternity at the apex of the Cosmic Compass, Infinity encompasses the infinite spatial architecture of the entire Eighth Marvel Cosmos.",
        statsBoost: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 94 }
      },
      feats: [
        "Fought alongside Eternity, Lord Chaos, Master Order, and Galactus against Infinity Gauntlet Thanos.",
        "Empowered Quasar as Protector of the Universe during cosmic crises.",
        "Stood as a cornerstone pillar of the Eighth Cosmos in Ultimates 2."
      ],
      keyIssues: ["Quasar #24–25 (1991)", "The Infinity War #1–6 (1992)", "The Ultimates 2 #100 (2017)"],
      sources: [
        { label: "Marvel Database: Infinity", site: "Fandom Wiki", url: "https://marvel.fandom.com/wiki/Infinity_(Earth-616)" },
        { label: "Wikipedia: Infinity (Marvel Comics)", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Infinity_(Marvel_Comics)" },
        { label: "Comic Vine: Infinity", site: "Comic Vine", url: "https://comicvine.gamespot.com/infinity/4005-2428/" },
        { label: "Marvel.com Archive", site: "Marvel.com", url: "https://www.marvel.com/search?query=Infinity+Abstract" }
      ],
      bestAppearances: {
        comics: ["Quasar (Mark Gruenwald)", "The Infinity War", "The Infinity Crusade", "The Ultimates 2"],
        games: ["Marvel Snap", "Marvel Future Fight"]
      }
    },
    {
      id: "mistress-death",
      name: "Death / Mistress Death",
      alias: "Lady Death · Cosmic Concept of Mortality",
      universe: "Marvel",
      alignment: "Cosmic / Entity",
      tier: "Outerversal",
      tagline: "Silent Cosmic Abstract Who Inspired Thanos & Courted Deadpool",
      imageUrl: "assets/characters/mistress-death.svg",
      theme: { primary: "#7e22ce", secondary: "#09090b", accent: "#e9d5ff", bgDark: "#0c0514", emblem: "skull-flame", monogram: "LD" },
      origin: {
        sourceMedia: "Comics · Captain Marvel #26 (1973) & The Infinity Gauntlet (1991)",
        era: "Bronze Age → Outerversal",
        summary: "Emerging at the birth of the universe alongside her brother Eternity, Mistress Death is the abstract embodiment of ending and decay across the Marvel cosmos. Famously obsessed over by Thanos—who wiped out half the universe purely to win her favor—and infatuated with Deadpool, she sits among Marvel's four foundational Cosmic Abstracts."
      },
      stats: { strength: 97, speed: 100, durability: 100, intelligence: 98, energy: 100, combat: 88 },
      powers: [
        { name: "Absolute Life & Death Dominion", category: "Cosmic", description: "Commands the end of mortals, gods, Celestials, and dying stars alike.", rating: 100 },
        { name: "Immortal Empowerment & Curses", category: "Magic", description: "Resurrected Thanos stronger than ever and famously cursed Deadpool never to die.", rating: 99 },
        { name: "Omnipresent Shadow", category: "Mobility", description: "Exists silently wherever any living creature takes its final breath.", rating: 100 },
        { name: "Abstract Non-Existence", category: "Defense", description: "Unaffected by conventional harm—even universal crises merely reshape her avatars.", rating: 100 },
        { name: "Realm of Death Sovereignty", category: "Energy", description: "Commands vast necrotic power across the Realm of Death and Dark Dimension borders.", rating: 99 }
      ],
      strongestForm: {
        name: "True Multi-Death (Equal to Eternity & Infinity)",
        source: "The Infinity Gauntlet #1–6 & The Thanos Imperative",
        powerScale: "High Outerversal · Fundamental Abstract",
        description: "Standing alongside Eternity, Infinity, and Oblivion as one of the four cornerstones of the Cosmic Compass, Multi-Death outclasses even Galactus and holds authority over mortality across infinite universes.",
        statsBoost: { strength: 99, speed: 100, durability: 100, intelligence: 99, energy: 100, combat: 94 }
      },
      feats: [
        "Cursed Deadpool with absolute immortality simply to keep him out of Thanos's reach.",
        "Empowered and resurrected Thanos multiple times as her Avatar of Death.",
        "Destroyed the corrupted Cancerverse instantly when finally summoned in The Thanos Imperative."
      ],
      keyIssues: ["Captain Marvel #26 (1973)", "The Infinity Gauntlet #1–6 (1991)", "The Thanos Imperative #6 (2010)", "Death of Doctor Strange"],
      sources: [
        { label: "Marvel Database: Death", site: "Fandom Wiki", url: "https://marvel.fandom.com/wiki/Death_(Earth-616)" },
        { label: "Wikipedia: Death (Marvel Comics)", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Death_(Marvel_Comics)" },
        { label: "Comic Vine: Mistress Death", site: "Comic Vine", url: "https://comicvine.gamespot.com/death/4005-1444/" },
        { label: "Marvel.com: Death", site: "Marvel.com", url: "https://www.marvel.com/characters/death" }
      ],
      bestAppearances: {
        comics: ["The Infinity Gauntlet", "The Thanos Imperative", "Thanos Quest", "Deadpool/Thanos"],
        movies: ["Agatha All Along (Disney+ / Rio Vidal)"],
        games: ["Marvel Snap", "Marvel Future Fight"]
      }
    },
    {
      id: "oblivion",
      name: "Oblivion (Abstract Entity)",
      alias: "The Primordial Void · Non-Existence Itself",
      universe: "Marvel",
      alignment: "Cosmic / Entity",
      tier: "Outerversal",
      tagline: "The Infinite Nothingness Before Creation & After the End of Everything",
      imageUrl: "assets/characters/oblivion.svg",
      theme: { primary: "#0f172a", secondary: "#312e81", accent: "#94a3b8", bgDark: "#020308", emblem: "omega", monogram: "OV" },
      origin: {
        sourceMedia: "Comics · Iceman #3 (1985) & Chaos War (2010)",
        era: "Modern Age → Outerversal",
        summary: "Existing before the Multiverse ever flickered into light, Oblivion is the absolute void of non-existence—far greater than even his brother Infinity or sister Death. The terrifying Chaos King (Amatsu-Mikaboshi), who destroyed 98.76% of the Marvel Multiverse, was merely a tiny infinitesimal aspect of Oblivion."
      },
      stats: { strength: 100, speed: 100, durability: 100, intelligence: 99, energy: 100, combat: 92 },
      powers: [
        { name: "Absolute Non-Existence (The Void)", category: "Cosmic", description: "Embodies the total absence of space, time, matter, thought, and reality itself.", rating: 100 },
        { name: "Chaos King / Aspect Creation", category: "Energy", description: "Spawned Amatsu-Mikaboshi, who effortlessly erased 98.76% of Marvel's entire Multiverse.", rating: 100 },
        { name: "Beyond Space-Time Immunity", category: "Defense", description: "Cannot be harmed because there is literally nothing there to strike or erase.", rating: 100 },
        { name: "Outer Void Omnipresence", category: "Mobility", description: "Surrounds the entire Multiverse from the Outer Void beyond all creation.", rating: 100 },
        { name: "Fourth-Wall Cosmic Awareness", category: "Intellect", description: "Explicitly warned readers that everything that exists is merely a brief dream inside his nothingness.", rating: 99 }
      ],
      strongestForm: {
        name: "True Form Oblivion (The Outer Void)",
        source: "Chaos War #1–5 (2010–2011) & G.O.D.S. (2023)",
        powerScale: "High Outerversal · Primordial Void",
        description: "The Chaos King nearly ended the Marvel Multiverse by himself—yet Oblivion calmly revealed that Chaos King was barely a shadow of his true infinite emptiness waiting at the end of time.",
        statsBoost: { strength: 100, speed: 100, durability: 100, intelligence: 100, energy: 100, combat: 96 }
      },
      feats: [
        "His minor aspect, the Chaos King, erased 98.76% of the Marvel Multiverse and killed Zeus.",
        "Stands equal or superior to Multi-Eternity in the Outer Void.",
        "Effortlessly defeated Mirage and commands the cosmic Outer Void across G.O.D.S."
      ],
      keyIssues: ["Iceman #3 (1985)", "Chaos War #1–5 (2010–2011)", "DeMatteis's The Specter/Man-Thing", "G.O.D.S. #1–8 (2023–2024)"],
      sources: [
        { label: "Marvel Database: Oblivion", site: "Fandom Wiki", url: "https://marvel.fandom.com/wiki/Oblivion_(Earth-616)" },
        { label: "Wikipedia: Oblivion (Marvel Comics)", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Oblivion_(Marvel_Comics)" },
        { label: "Comic Vine: Oblivion", site: "Comic Vine", url: "https://comicvine.gamespot.com/oblivion/4005-12036/" },
        { label: "Marvel.com Archive", site: "Marvel.com", url: "https://www.marvel.com/search?query=Oblivion" }
      ],
      bestAppearances: {
        comics: ["Chaos War", "G.O.D.S. (Jonathan Hickman)", "Iceman (1985)"]
      }
    },
    {
      id: "surtur",
      name: "Surtur",
      alias: "Fire Giant of Muspelheim · Bringer of Ragnarök",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Cosmic",
      tagline: "Skyfather-Class Fire Demon Fated to Burn All Nine Realms to Ash",
      imageUrl: "assets/characters/surtur.svg",
      theme: { primary: "#ea580c", secondary: "#b91c1c", accent: "#fde047", bgDark: "#1c0502", emblem: "skull-flame", monogram: "SR" },
      origin: {
        sourceMedia: "Comics · Journey into Mystery #97 (1963) & Thor: Ragnarok (2017)",
        era: "Silver Age → Cosmic",
        summary: "An ancient fire demon older than Odin himself, Surtur rules the scorching realm of Muspelheim. Wielding the galaxy-cleaving Twilight Sword forged from the burning core of a dying galaxy, he is prophesied to unite his blade with the Eternal Flame and ignite Ragnarök—consuming Asgard and the Nine Realms in fire."
      },
      stats: { strength: 97, speed: 80, durability: 96, intelligence: 84, energy: 96, combat: 88 },
      powers: [
        { name: "Twilight Sword (Galaxy-Class Blade)", category: "Energy", description: "Slices dimensional barriers, absorbs Odinforce, and ignites entire galaxies.", rating: 98 },
        { name: "Eternal Flame Ascension", category: "Cosmic", description: "Fusing with the Eternal Flame grows him tall as a mountain with unstoppable fire.", rating: 98 },
        { name: "Skyfather-Level Strength", category: "Physical", description: "Trades blows squarely with Odin, Thor, and Beta Ray Bill simultaneously.", rating: 97 },
        { name: "Pyrokinesis & Heat Aura", category: "Energy", description: "Generates core-of-a-star heat capable of vaporizing armies and shattering Asgardian shields.", rating: 96 },
        { name: "Ancient Demon Resilience", category: "Defense", description: "Withstands full Odinforce blasts and Mjolnir strikes without backing down.", rating: 96 }
      ],
      strongestForm: {
        name: "Eternal Flame Surtur (Ragnarök Prophecy Peak)",
        source: "Thor #350–353 (1985) & Thor: Ragnarok (2017)",
        powerScale: "Skyfather / Nine-Realms Destroyer",
        description: "Empowered by the Eternal Flame and swinging the Twilight Sword, Surtur shattered the planet Asgard with a single plunge—brushing aside Hela herself and fighting Odin, Thor, and Loki together.",
        statsBoost: { strength: 99, speed: 88, durability: 99, intelligence: 88, energy: 99, combat: 92 }
      },
      feats: [
        "Simultaneously battled Odin, Thor, and Loki in Walt Simonson's legendary Thor run.",
        "Obliterated Asgard and overwhelmed Hela in Thor: Ragnarok (2017).",
        "Forged the Twilight Sword from the fire of a burning galaxy."
      ],
      keyIssues: ["Journey into Mystery #97 (1963)", "Thor #349–353 (Walt Simonson)", "Thor: Disassembled", "Thor: Ragnarok (2017 Film)"],
      sources: [
        { label: "Marvel Database: Surtur", site: "Fandom Wiki", url: "https://marvel.fandom.com/wiki/Surtur_(Earth-616)" },
        { label: "Wikipedia: Surtur (Marvel Comics)", site: "Wikipedia", url: "https://en.wikipedia.org/wiki/Surtur_(Marvel_Comics)" },
        { label: "Marvel.com: Surtur", site: "Marvel.com", url: "https://www.marvel.com/characters/surtur" },
        { label: "Comic Vine: Surtur", site: "Comic Vine", url: "https://comicvine.gamespot.com/surtur/4005-2485/" }
      ],
      bestAppearances: {
        comics: ["Thor: The Surtur Saga (Walt Simonson)", "Thor: Disassembled", "Fear Itself"],
        movies: ["Thor: Ragnarok (2017)"],
        animated: ["The Avengers: Earth's Mightiest Heroes", "Hulk vs. Thor"],
        games: ["Marvel Future Fight", "Marvel Contest of Champions", "LEGO Marvel Super Heroes 2"]
      }
    }
  ];

  window.BATTLE_HUB_DATA.characters.push(...cosmicChars);
})();
