/* ==========================================================================
   MARVEL vs DC BATTLE HUB — CHARACTER & POLL DATABASE
   --------------------------------------------------------------------------
   To add or customize a character:
   1. Append an object to `CHARACTERS` below following the same schema.
   2. Set `imageUrl` to any external URL (https://...) or local image path
      (e.g., "assets/characters/my-hero.png"). If an image fails to load, the
      built-in fallback portrait generator renders a stylized comic card.
   3. Update `FEATURED_POLLS` with any matchup referencing character `id`s.
   ========================================================================== */

window.BATTLE_HUB_DATA = {
  characters: [
    /* ===================== DC HEROES ===================== */
    {
      id: "superman",
      name: "Superman",
      alias: "Clark Kent / Kal-El",
      universe: "DC",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "The Last Son of Krypton & Symbol of Hope",
      // Replace with your own image URL or local file (e.g., "assets/characters/superman.jpg")
      imageUrl: "/images/superman.jpg",
      theme: {
        primary: "#0476f2",
        secondary: "#e62429",
        accent: "#f5c542",
        bgDark: "#061224",
        emblem: "diamond-s",
        monogram: "S"
      },
      origin: {
        sourceMedia: "Comics · Action Comics #1 (1938) & Man of Steel (2013)",
        era: "Golden Age → Dawn of DC",
        summary:
          "Rocketed from the dying planet Krypton as an infant by scientist Jor-El, Kal-El crash-landed in Smallville, Kansas, where Jonathan and Martha Kent raised him with unwavering moral conviction. Under Earth's yellow sun, his Kryptonian cellular matrix absorbs solar radiation, granting godlike physical might, flight, and energy projection that anchor the Justice League."
      },
      stats: {
        strength: 99,
        speed: 98,
        durability: 98,
        intelligence: 82,
        energy: 91,
        combat: 84
      },
      powers: [
        {
          name: "Solar-Fueled Super Strength",
          category: "Physical",
          description: "Capable of bench-pressing planetary masses and trading blows with New Gods under yellow or blue starlight.",
          rating: 99
        },
        {
          name: "Hypersonic Flight & Speed",
          category: "Mobility",
          description: "Crosses interstellar distances faster than light and perceives world events in attoseconds.",
          rating: 98
        },
        {
          name: "Invulnerability & Bio-Electric Aura",
          category: "Defense",
          description: "Withstands supernovas, black hole gravity wells, and Omega-level kinetic strikes.",
          rating: 98
        },
        {
          name: "Heat Vision & Solar Flare",
          category: "Energy",
          description: "Projects focused beams hotter than a star's core or releases all stored solar energy in a massive blast.",
          rating: 93
        },
        {
          name: "Super-Senses & Kryptonian Mind",
          category: "Sensory",
          description: "Telescopic, microscopic, and X-ray vision paired with eidetic memory and rapid tactical processing.",
          rating: 85
        },
        {
          name: "Torquasm-Rao & Boxing",
          category: "Combat",
          description: "Trained by Batman, Wonder Woman, and Kryptonian martial arts masters to fight without relying purely on brute force.",
          rating: 84
        }
      ],
      strongestForm: {
        name: "Cosmic Armor Superman (Thought Robot)",
        imageUrl: "/images/cosmic-armor-superman.jpg",
        source: "Final Crisis: Superman Beyond #1–2 (2008)",
        powerScale: "High Outerversal / Narrative Guardian",
        description:
          "Forged by the Monitors from pure thought and powered by the merged essences of Superman and Ultraman, the Thought Robot exists in the Monitor Sphere outside the multiverse. It instantly adapts to counter any future threat, perceives the comic reader beyond the fourth wall, and defeated Mandrakk—a vampire capable of consuming entire universes.",
        statsBoost: {
          strength: 100,
          speed: 100,
          durability: 100,
          intelligence: 96,
          energy: 100,
          combat: 95
        }
      },
      feats: [
        "Bench-pressed the weight of the Earth for 5 consecutive days without sunlight.",
        "Lifted the Book of Infinite Pages alongside Shazam inside Limbo.",
        "Shattered the World Forger's multiverse anvil with a sun-dipped strike."
      ]
    },
    {
      id: "batman",
      name: "Batman",
      alias: "Bruce Wayne",
      universe: "DC",
      alignment: "Hero",
      tier: "Street",
      tagline: "The World's Greatest Detective & Master Strategist",
      imageUrl: "assets/characters/batman.jpg",
      theme: {
        primary: "#2a4168",
        secondary: "#f5c542",
        accent: "#60a5fa",
        bgDark: "#080b12",
        emblem: "bat",
        monogram: "B"
      },
      origin: {
        sourceMedia: "Comics · Detective Comics #27 (1939) & Batman: Year One",
        era: "Golden Age → Modern",
        summary:
          "After witnessing the murder of his parents in Gotham's Crime Alley, billionaire orphan Bruce Wayne spent over a decade circling the globe mastering 127 martial arts, forensic science, escapology, and psychological warfare. Returning home under the mantle of the Bat, he wages an obsessive war on crime—routinely outsmarting cosmic gods with prep time and contingency plans."
      },
      stats: {
        strength: 45,
        speed: 48,
        durability: 52,
        intelligence: 99,
        energy: 38,
        combat: 98
      },
      powers: [
        {
          name: "Peak Human Conditioning",
          category: "Physical",
          description: "Mastered every athletic discipline to the absolute biological ceiling without metahuman enhancement.",
          rating: 50
        },
        {
          name: "Tactical & Detective Genius",
          category: "Intellect",
          description: "Architect of the Tower of Babel contingencies; solves impossible crimes and predicts godlike opponents' moves.",
          rating: 99
        },
        {
          name: "127 Martial Arts Mastery",
          category: "Combat",
          description: "One of DC's finest hand-to-hand combatants, blending pressure-point strikes, stealth takedowns, and weapon disarms.",
          rating: 98
        },
        {
          name: "Batsuit & Utility Arsenal",
          category: "Tech",
          description: "Reinforced Kevlar-titanium weave, EMP batarangs, sonic disruptors, grapple rigs, and Kryptonite countermeasures.",
          rating: 86
        },
        {
          name: "Indomitable Willpower",
          category: "Mental",
          description: "Resistant to Scarecrow fear toxins, Poison Ivy pheromones, and psychic assaults through iron discipline.",
          rating: 95
        },
        {
          name: "Stealth & Shadowcraft",
          category: "Mobility",
          description: "Evades Superman's super-hearing and League sensors by mastering acoustics, thermals, and distraction.",
          rating: 94
        }
      ],
      strongestForm: {
        name: "Final Batsuit Batman",
        source: "Justice League Vol. 4 #24–25 (2019)",
        powerScale: "Multiversal Threat / Reality-Rewriting Armor",
        description:
          "Constructed in the Sixth Dimension by the World Forger out of pure Element X—the element of creation itself—the Final Batsuit reads the desires of every cell in a target's body and can rewrite the minds of entire planets, including the Justice League. It puts Bruce Wayne toe-to-toe with cosmic architects.",
        statsBoost: {
          strength: 92,
          speed: 90,
          durability: 96,
          intelligence: 100,
          energy: 95,
          combat: 99
        }
      },
      feats: [
        "Dodged Darkseid's Omega Beams and poisoned him with a Radion bullet in Final Crisis.",
        "Created fail-safe protocols capable of neutralizing every core Justice League member.",
        "Defeated the Mutant Leader, Bane, and Ra's al Ghul in grueling combat."
      ]
    },
    {
      id: "wonder-woman",
      name: "Wonder Woman",
      alias: "Diana of Themyscira",
      universe: "DC",
      alignment: "Hero",
      tier: "Omega",
      tagline: "Warrior Princess of the Amazons & God of War",
      imageUrl: "/images/wonder-woman.jpg",
      theme: {
        primary: "#c92a2a",
        secondary: "#f5b841",
        accent: "#3b82f6",
        bgDark: "#160a10",
        emblem: "ww-wings",
        monogram: "W"
      },
      origin: {
        sourceMedia: "Comics · All Star Comics #8 (1941) & New 52 / Rebirth",
        era: "Golden Age → Dawn of DC",
        summary:
          "Sculpted from clay on the hidden island of Themyscira and blessed by the Olympian gods—or revealed as the demigod daughter of Zeus in modern canon—Diana Prince left paradise as ambassador of peace and warrior of truth. Armed with divine artifacts forged by Hephaestus, she stands as the Justice League's deadliest melee duelist."
      },
      stats: {
        strength: 95,
        speed: 93,
        durability: 92,
        intelligence: 82,
        energy: 78,
        combat: 99
      },
      powers: [
        {
          name: "Olympian Demigod Strength",
          category: "Physical",
          description: "Matches blows with Superman, Doomsday, and Ares; removing her bracelets unleashes berserk divine power.",
          rating: 95
        },
        {
          name: "Combat Reflexes & Speed",
          category: "Mobility",
          description: "Intercepts Shattered God shards moving trillions of times faster than light using her Bracelets of Submission.",
          rating: 94
        },
        {
          name: "Master Weapon & Melee Skill",
          category: "Combat",
          description: "Thousands of years of Amazonian battle discipline make her the premier duelist in the DC Universe.",
          rating: 99
        },
        {
          name: "Lasso of Truth",
          category: "Artifact",
          description: "Unbreakable golden cord forged from Gaea's girdle that compels absolute truth and breaks illusions.",
          rating: 93
        },
        {
          name: "Bracelets & Atom-Slicing Sword",
          category: "Defense/Offense",
          description: "Indestructible Aegis gauntlets absorb energy blasts; Hephaestus' blade splits electrons on impact.",
          rating: 92
        },
        {
          name: "Divine Energy Projection",
          category: "Energy",
          description: "Channels Zeus' lightning and shockwave claps capable of leveling mountains and shattering shields.",
          rating: 80
        }
      ],
      strongestForm: {
        name: "Anti-Crisis Wonder Woman (Golden God)",
        source: "Dark Nights: Death Metal #7 (2021)",
        powerScale: "Outerversal / Cosmic Restorer",
        description:
          "By dipping her Invisible Jet and Lasso into the Forge of Worlds and fusing with pure Anti-Crisis energy, Diana ascended into a radiant golden goddess capable of dueling The Darkest Knight—who held Doctor Manhattan's omnipotent power—across the birth and death of time itself, ultimately rebooting the entire DC Omniverse.",
        statsBoost: {
          strength: 100,
          speed: 100,
          durability: 100,
          intelligence: 94,
          energy: 100,
          combat: 100
        }
      },
      feats: [
        "Deflected billions of pieces of the Shattered God at lightspeed across the globe.",
        "Restrained and stalemated a mind-controlled Superman without aiming to kill.",
        "Hurled the Darkest Knight into the Death Sun to restore the DC Multiverse."
      ]
    },
    {
      id: "green-lantern",
      name: "Green Lantern",
      alias: "Hal Jordan",
      universe: "DC",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "The Fearless Emerald Knight of Sector 2814",
      imageUrl: "assets/characters/green-lantern.svg",
      theme: {
        primary: "#10b981",
        secondary: "#0476f2",
        accent: "#6ee7b7",
        bgDark: "#051912",
        emblem: "lantern",
        monogram: "GL"
      },
      origin: {
        sourceMedia: "Comics · Showcase #22 (1959) & Blackest Night (2009)",
        era: "Silver Age → Dawn of DC",
        summary:
          "Fearless test pilot Hal Jordan was chosen by the dying alien Abin Sur to inherit one of the most powerful weapons in creation: a Green Lantern Power Ring fueled by pure willpower. Rising from cocky rookie to the greatest warrior of the Green Lantern Corps, Hal routinely wills impossibilities into solid emerald light across the cosmos."
      },
      stats: {
        strength: 86,
        speed: 92,
        durability: 87,
        intelligence: 78,
        energy: 97,
        combat: 82
      },
      powers: [
        {
          name: "Hard-Light Construct Forging",
          category: "Energy",
          description: "Manifests anything his imagination can design—jets, mechs, cages, or planetary anchors—from green plasma.",
          rating: 97
        },
        {
          name: "Pure Willpower Output",
          category: "Mental",
          description: "Forged his own ring from pure willpower when depleted, shattering the upper limits of the Emotional Spectrum.",
          rating: 99
        },
        {
          name: "Wormhole Travel & Flight",
          category: "Mobility",
          description: "Crosses light-years in moments and sustains life inside deep space, toxic suns, and black holes.",
          rating: 92
        },
        {
          name: "Forcefield & Absorption",
          category: "Defense",
          description: "Generates passive shielding that shrugs off supernova blasts and redirects hostile energy signatures.",
          rating: 88
        },
        {
          name: "Universal Translation & AI",
          category: "Tech/Cosmic",
          description: "Ring database grants instant cosmic schematics, hacking, quantum scanning, and alien dialect fluency.",
          rating: 84
        },
        {
          name: "Air Force Combat Instinct",
          category: "Combat",
          description: "Top-tier dogfighter and brawler who improvises dazzling multi-axis attacks under extreme pressure.",
          rating: 82
        }
      ],
      strongestForm: {
        name: "God of Light Hal Jordan",
        source: "Justice League: Darkseid War — Green Lantern #1 (2015)",
        powerScale: "Multiversal / Omnipresent Living Light",
        description:
          "During the Darkseid War, Hal's Power Ring fused with a Mother Box, evolving him into the New God of Light. Granting near-omniscience, omnipresence, and absolute control over the universe's primal illumination, he effortlessly rewound cosmic devastation and healed planets—before choosing to reject godhood to remain human.",
        statsBoost: {
          strength: 95,
          speed: 100,
          durability: 98,
          intelligence: 99,
          energy: 100,
          combat: 88
        }
      },
      feats: [
        "Contained an exploding star and forged a brand-new Green Lantern ring out of sheer will.",
        "Killed Krona—a Guardian holding every Emotional Entity—with a single willpower blast.",
        "Staggered Sinestro while powered by Parallax across the cosmos."
      ]
    },
    {
      id: "john-constantine",
      name: "John Constantine",
      alias: "The Hellblazer",
      universe: "DC",
      alignment: "Hero",
      tier: "Omega",
      tagline: "Occult Con-Artist Who Outsmarts Heaven & Hell",
      imageUrl: "assets/characters/john-constantine.svg",
      theme: {
        primary: "#d97706",
        secondary: "#991b1b",
        accent: "#fbbf24",
        bgDark: "#141008",
        emblem: "sigil",
        monogram: "JC"
      },
      origin: {
        sourceMedia: "Comics · Swamp Thing #37 (1985), Hellblazer & Justice League Dark",
        era: "Vertigo → DC Universe",
        summary:
          "Born in Liverpool as a cynical working-class magician, John Constantine learned the dark arts the hard way—trading pieces of his soul and losing friends in the tragic Newcastle incident. Armed with a trench coat, forbidden grimoires, and lethal cunning, he tricks demons, angels, and cosmic lords into defeating themselves."
      },
      stats: {
        strength: 32,
        speed: 38,
        durability: 45,
        intelligence: 96,
        energy: 91,
        combat: 68
      },
      powers: [
        {
          name: "Synchronicity Wave Traveling",
          category: "Probability",
          description: "Reality itself subtly bends to place John in the right place at the right time to survive impossible odds.",
          rating: 96
        },
        {
          name: "Forbidden Occult Sorcery",
          category: "Magic",
          description: "Casts blood wards, summoning traps, necromancy, illusions, and dimensional locks rivaling Doctor Fate.",
          rating: 92
        },
        {
          name: "Master Con-Artist & Intellect",
          category: "Intellect",
          description: "Sold his own soul to all three Triumvirate lords of Hell simultaneously to force them to cure his cancer.",
          rating: 97
        },
        {
          name: "Demon Blood (Nergal)",
          category: "Defense",
          description: "Tainted blood grants accelerated recovery, immunity to minor curses, and resistance to hellfire.",
          rating: 58
        },
        {
          name: "House of Mystery Command",
          category: "Artifact",
          description: "Commands a sentient interdimensional mansion stocked with relics that sever angelic and demonic ties.",
          rating: 90
        },
        {
          name: "Street Fighting & Dirty Tricks",
          category: "Combat",
          description: "Rarely fights fair—relies on cursed sigils, blinding dust, concealed blades, and ruthless timing.",
          rating: 68
        }
      ],
      strongestForm: {
        name: "Laughing Magician (Full Synchronicity Wave)",
        source: "Hellblazer #188–249 & Justice League Dark",
        powerScale: "Multiversal Trickster / Cosmic Loophole",
        description:
          "As the living embodiment of the Laughing Magician archetype, John taps the full cosmic Synchronicity Wave—an innate metaphysical force capable of fooling gods, rewriting fates, and redirecting the wrath of entities like the First of the Fallen, Phantom Stranger, and even Nabu himself without raw physical might.",
        statsBoost: {
          strength: 48,
          speed: 78,
          durability: 84,
          intelligence: 100,
          energy: 98,
          combat: 76
        }
      },
      feats: [
        "Conned the First of the Fallen and the entire hierarchy of Hell into sparing his life.",
        "Tricked the Phantom Stranger and bound Doctor Fate's Helmet of Nabu.",
        "Outmaneuvered Trigon and the Upside-Down Man alongside Justice League Dark."
      ]
    },

    /* ===================== DC VILLAINS ===================== */
    {
      id: "darkseid",
      name: "Darkseid",
      alias: "Uxas · Lord of Apokolips",
      universe: "DC",
      alignment: "Villain",
      tier: "Multiversal",
      tagline: "God of Tyranny & Seeker of the Anti-Life Equation",
      imageUrl: "assets/characters/darkseid.svg",
      theme: {
        primary: "#dc2626",
        secondary: "#475569",
        accent: "#ef4444",
        bgDark: "#120608",
        emblem: "omega",
        monogram: "Ω"
      },
      origin: {
        sourceMedia: "Comics · Superman's Pal Jimmy Olsen #134 (1970) & Final Crisis",
        era: "Fourth World → Infinite Frontier",
        summary:
          "Born Prince Uxas on the hellworld Apokolips, he murdered his brother Drax and stole the primordial Omega Force to become Darkseid—the absolute tyranny of the Fourth World. Driven by cold, calculating malice, he wages eternal war against New Genesis and the Justice League to claim the Anti-Life Equation and enslave all free will."
      },
      stats: {
        strength: 99,
        speed: 90,
        durability: 99,
        intelligence: 94,
        energy: 99,
        combat: 91
      },
      powers: [
        {
          name: "The Omega Effect & Beams",
          category: "Energy",
          description: "Zero-miss crimson optic beams capable of erasing beings from existence, resurrecting them, or teleporting them across time.",
          rating: 99
        },
        {
          name: "New God Strength",
          category: "Physical",
          description: "Regularly dominates Superman, Orion, and entire Justice League rosters single-handedly with casual strikes.",
          rating: 99
        },
        {
          name: "Immortality & Avatar Physiology",
          category: "Defense",
          description: "Every Darkseid encountered in the multiverse is merely a lesser projection of his true conceptual essence.",
          rating: 99
        },
        {
          name: "Grand Strategist & Tyrant",
          category: "Intellect",
          description: "Orchestrates millennia-long cosmic wars, dimensional invasions, and psychological collapses of entire empires.",
          rating: 94
        },
        {
          name: "Telepathy & Matter Manipulation",
          category: "Cosmic",
          description: "Bends molecular structures, bends space via Boom Tubes, and overwhelms lesser minds with pure dread.",
          rating: 93
        },
        {
          name: "Apokoliptian Warfare",
          category: "Combat",
          description: "Centuries of ruthless close-quarters command, blending crushing strikes with tactical Omega blasts.",
          rating: 91
        }
      ],
      strongestForm: {
        name: "True Form Darkseid (Composite Godhead)",
        source: "Final Crisis #5–7 (2009) & Infinite Frontier #0 (2021)",
        powerScale: "Outerversal / Platonic Concept of Evil",
        description:
          "Existing in the Sphere of the Gods above the standard DC Multiverse, True Form Darkseid is so unimaginably vast that merely dying and falling onto reality began dragging all 52 universes down into a multiversal black hole. In Infinite Frontier, he re-forged his composite form, effortlessly erasing the Quintessence—including Highfather and the Spectre—in one blow.",
        statsBoost: {
          strength: 100,
          speed: 98,
          durability: 100,
          intelligence: 98,
          energy: 100,
          combat: 95
        }
      },
      feats: [
        "Casually crushed Green Lantern rings and broke the Anti-Monitor in Darkseid War.",
        "Shattered the fabric of reality simply by falling backward across the Multiverse.",
        "Slaughtered the cosmic Quintessence simultaneously upon returning in Infinite Frontier."
      ]
    },
    {
      id: "joker",
      name: "Joker",
      alias: "The Clown Prince of Crime",
      universe: "DC",
      alignment: "Villain",
      tier: "Street",
      tagline: "Agent of Pure Chaos & Batman's Eternal Opposite",
      imageUrl: "assets/characters/joker.svg",
      theme: {
        primary: "#22c55e",
        secondary: "#e11d48",
        accent: "#f43f5e",
        bgDark: "#0b140d",
        emblem: "jester",
        monogram: "J"
      },
      origin: {
        sourceMedia: "Comics · Batman #1 (1940), The Killing Joke & The Dark Knight (2008)",
        era: "Golden Age → Dawn of DC",
        summary:
          "Without a single verified origin—'multiple choice,' as he prefers—the man who plunged into a vat of ACE Chemicals emerged with bleached skin, emerald hair, and a fractured grin. A brilliant chemist and terrifying psychological mastermind, the Joker seeks only to prove that one bad day can shatter any hero's moral order."
      },
      stats: {
        strength: 30,
        speed: 38,
        durability: 42,
        intelligence: 91,
        energy: 25,
        combat: 65
      },
      powers: [
        {
          name: "Criminal & Chemical Genius",
          category: "Intellect",
          description: "Engineered lethal Joker Venom, engineered planetary blackouts, and repeatedly outmaneuvered the Bat-Family.",
          rating: 91
        },
        {
          name: "Chaotic Unpredictability",
          category: "Mental",
          description: "Immune to conventional psychological profiling and even disorients psychic readers like Martian Manhunter.",
          rating: 98
        },
        {
          name: "Toxin & Pain Immunity",
          category: "Defense",
          description: "Total immunity to acid toxins, fear gases, and extreme physical punishment due to shattered pain pathways.",
          rating: 74
        },
        {
          name: "Deadly Gag Arsenal",
          category: "Tech",
          description: "Lethal joy-buzzers, razor playing cards, acid boutonnieres, explosives, and neurotoxic laughing gas.",
          rating: 78
        },
        {
          name: "Manipulative Charisma",
          category: "Social",
          description: "Turns innocent minds, hardened inmates, and even supervillains into fanatical accomplices.",
          rating: 92
        },
        {
          name: "Dirty Street Brawling",
          category: "Combat",
          description: "Unorthodox, acrobatic slashing style that catches trained martial artists off guard.",
          rating: 65
        }
      ],
      strongestForm: {
        name: "Emperor Joker",
        source: "Superman: Emperor Joker (2000)",
        powerScale: "High Multiversal / 5th-Dimensional Reality Warper",
        description:
          "After tricking Mister Mxyzptlk into granting him 99.9% of his fifth-dimensional omnipotence, Joker remade the entire universe in his twisted image—turning the Spectre into a laughing puppet, devouring all of China as a joke, and killing and resurrecting Batman endlessly every day until Superman exploited his obsession to break him.",
        statsBoost: {
          strength: 95,
          speed: 98,
          durability: 99,
          intelligence: 96,
          energy: 100,
          combat: 82
        }
      },
      feats: [
        "Infected Superman with Kryptonite-laced fear toxin to force him to see Doomsday.",
        "Seized 99.9% of 5th-dimensional reality-warping power from Mister Mxyzptlk.",
        "Single-handedly crippled Gotham's infrastructure during Endgame and Joker War."
      ]
    },
    {
      id: "lex-luthor",
      name: "Lex Luthor",
      alias: "Alexander Joseph Luthor",
      universe: "DC",
      alignment: "Villain",
      tier: "Alpha",
      tagline: "Humanity's Apex Intellect & Superman's Nemesis",
      imageUrl: "assets/characters/lex-luthor.svg",
      theme: {
        primary: "#10b981",
        secondary: "#38bdf8",
        accent: "#a3e635",
        bgDark: "#061412",
        emblem: "hex-core",
        monogram: "LX"
      },
      origin: {
        sourceMedia: "Comics · Action Comics #23 (1940) & Forever Evil",
        era: "Golden Age → Dawn of DC",
        summary:
          "Rising from a ruthless childhood through sheer intellect and ambition, Lex Luthor built LexCorp into a technological empire controlling Metropolis. Convinced that Superman stunts humanity's greatness by acting as a crutch, Luthor turns a twelfth-level mind, billions in weaponry, and powered Warsuits toward proving human supremacy."
      },
      stats: {
        strength: 80,
        speed: 72,
        durability: 84,
        intelligence: 100,
        energy: 86,
        combat: 74
      },
      powers: [
        {
          name: "12th-Level Hyper-Intellect",
          category: "Intellect",
          description: "Widely recognized as the smartest human in DC—engineers dimensional portals, clone gods, and cures for terminal disease.",
          rating: 100
        },
        {
          name: "Kryptonite Warsuit",
          category: "Tech",
          description: "Apokoliptian-upgraded battle armor projecting Kryptonite plasma blasts, hard-light shields, and flight thrusters.",
          rating: 86
        },
        {
          name: "Energy Weaponry & Forcefields",
          category: "Energy",
          description: "Deploys red-solar emitters, antimatter gauntlets, and automated satellite orbital defense grids.",
          rating: 85
        },
        {
          name: "Armor Durability & Life Support",
          category: "Defense",
          description: "Withstands repeated brawls with enraged Kryptonians and shrugs off heavy ballistic warfare.",
          rating: 84
        },
        {
          name: "Global Influence & Manipulation",
          category: "Social",
          description: "Former U.S. President and architect of the Legion of Doom; commands corporate, political, and scientific empires.",
          rating: 97
        },
        {
          name: "Tactical Combat Training",
          category: "Combat",
          description: "Conditioned in boxing, jiu-jitsu, and armored skirmish maneuvers against superpowered adversaries.",
          rating: 74
        }
      ],
      strongestForm: {
        name: "Apex Lex (Perpetua-Ascended)",
        source: "Justice League Vol. 4 #25–39 (2019)",
        powerScale: "Multiversal / Apex Human-Martian Hybrid",
        description:
          "Fusing his own DNA with Martian biology and absorbing the cosmic Doom energy granted by Perpetua—the mother of the Multiverse—Apex Lex transcended mortality entirely. Armed with shapeshifting, god-tier telepathy, regeneration, and cosmic authority, he commanded the Legion of Doom and nearly rewrote all creation.",
        statsBoost: {
          strength: 95,
          speed: 93,
          durability: 96,
          intelligence: 100,
          energy: 97,
          combat: 88
        }
      },
      feats: [
        "Outsmarted Brainiac and saved the Multiverse from the Crime Syndicate in Forever Evil.",
        "Engineered a warsuit that temporarily held its own against Larfleeze and Superman.",
        "Achieved the Orange Lantern Ring of Avarice during Blackest Night."
      ]
    },
    {
      id: "doomsday",
      name: "Doomsday",
      alias: "The Ultimate · Monster of Krypton",
      universe: "DC",
      alignment: "Villain",
      tier: "Cosmic",
      tagline: "The Unstoppable Beast That Killed Superman",
      imageUrl: "assets/characters/doomsday.svg",
      theme: {
        primary: "#78716c",
        secondary: "#ef4444",
        accent: "#f87171",
        bgDark: "#140b0b",
        emblem: "spikes",
        monogram: "DD"
      },
      origin: {
        sourceMedia: "Comics · Superman: The Man of Steel #18 (1992) & Hunter/Prey",
        era: "Modern Age → DC All In",
        summary:
          "Born from brutal forced evolution on prehistoric Krypton, the scientist Bertron repeatedly sent an infant creature to die in the planet's lethal wilderness, cloning its remains each time. Over centuries it evolved adaptive immortality—incapable of dying the same way twice—and tore across galaxies until crashing on Earth to kill Superman."
      },
      stats: {
        strength: 99,
        speed: 87,
        durability: 99,
        intelligence: 34,
        energy: 72,
        combat: 83
      },
      powers: [
        {
          name: "Adaptive Resurrection",
          category: "Defense",
          description: "Returns from death completely immune to whatever killed him previously—be it energy, trauma, or psychic deletion.",
          rating: 100
        },
        {
          name: "Cataclysmic Physical Force",
          category: "Physical",
          description: "Shattered the Justice League's strongest brawlers, Green Lantern constructs, and Darkseid's avatars with bare fists.",
          rating: 99
        },
        {
          name: "Bone-Spur Protrusions",
          category: "Offense",
          description: "Razor-sharp osteo-spikes slice straight through Kryptonian skin and inject corrosive evolutionary toxins.",
          rating: 94
        },
        {
          name: "Kinetic Leap & Blitz Speed",
          category: "Mobility",
          description: "Covers miles in single seismic bounds and matches Superman's combat reactions despite colossal mass.",
          rating: 87
        },
        {
          name: "Self-Sustaining Biology",
          category: "Defense",
          description: "Requires zero food, water, oxygen, or sleep; operates purely on relentless destructive drive.",
          rating: 96
        },
        {
          name: "Energy Adaptation / Spores",
          category: "Energy",
          description: "Mimics and counters enemy energy emissions while emitting volatile spores that weaken nearby foes.",
          rating: 78
        }
      ],
      strongestForm: {
        name: "Time Trapper Doomsday",
        source: "Superman Vol. 6 #19–20 (2024)",
        powerScale: "Multiversal Temporal Entity",
        description:
          "Having died and regenerated countless times across the history of the universe, Doomsday eventually evolved into the Time Trapper at the very end of time. Gaining supreme chronokinesis, high intellect, and mastery over alternate timelines, he can freeze time, erase futures, and walk freely through reality's final hour.",
        statsBoost: {
          strength: 100,
          speed: 98,
          durability: 100,
          intelligence: 92,
          energy: 97,
          combat: 94
        }
      },
      feats: [
        "Killed Superman in Metropolis while tanking the full might of the Justice League.",
        "Walked off Darkseid's full-power Omega Beams and beat him senseless in Hunter/Prey.",
        "Adapted on the fly to escape Hell and tear through the Phantom Zone."
      ]
    },
    {
      id: "reverse-flash",
      name: "Reverse-Flash",
      alias: "Eobard Thawne · Professor Zoom",
      universe: "DC",
      alignment: "Villain",
      tier: "Cosmic",
      tagline: "The Living Paradox of the Negative Speed Force",
      imageUrl: "assets/characters/reverse-flash.svg",
      theme: {
        primary: "#eab308",
        secondary: "#dc2626",
        accent: "#facc15",
        bgDark: "#141004",
        emblem: "bolt-rev",
        monogram: "RF"
      },
      origin: {
        sourceMedia: "Comics · The Flash #139 (1963) & The Flash TV Series",
        era: "Silver Age → Infinite Frontier",
        summary:
          "A 25th-century scientist obsessed with Barry Allen, Eobard Thawne duplicated the Flash's accident—only to discover he was destined to become his idol's greatest enemy. Driven insane by hatred, he forged the corrupted Negative Speed Force and rewrote his own existence into a living temporal paradox."
      },
      stats: {
        strength: 62,
        speed: 100,
        durability: 76,
        intelligence: 93,
        energy: 90,
        combat: 84
      },
      powers: [
        {
          name: "Negative Speed Force",
          category: "Mobility",
          description: "Matches and exceeds the Flash's maximum velocity while consuming positive Speed Force energy like a parasite.",
          rating: 100
        },
        {
          name: "Temporal Paradox Immortality",
          category: "Defense",
          description: "Exists outside linear cause and effect—even being killed or erased from his birth era fails to stop his return.",
          rating: 96
        },
        {
          name: "Molecular Phasing & Strikes",
          category: "Offense",
          description: "Vibrates his hand through armor, flesh, and energy barriers for instantaneous lethal precision.",
          rating: 94
        },
        {
          name: "Time Manipulation & Aging",
          category: "Energy",
          description: "Travels seamlessly across millennia, alters historical memory, and rapidly ages victims to dust.",
          rating: 95
        },
        {
          name: "25th-Century Genius",
          category: "Intellect",
          description: "Engineers cosmic treadmills, future toxins, and ruthless temporal traps against the Justice League.",
          rating: 93
        },
        {
          name: "Hyper-Accelerated Perception",
          category: "Combat",
          description: "Thinks and plans entire campaigns inside a single picosecond before foes finish blinking.",
          rating: 90
        }
      ],
      strongestForm: {
        name: "Living Paradox Reverse-Flash",
        source: "Flashpoint / The Button / Finish Line (2020)",
        powerScale: "Multiversal Time Hazard",
        description:
          "During the Flashpoint crisis and DC Rebirth, Eobard severed himself entirely from time itself, becoming an unkillable paradox echoing across every timeline simultaneously. He even tanked Doctor Manhattan's blue disintegration briefly and orchestrated Barry Allen's entire misery across centuries.",
        statsBoost: {
          strength: 76,
          speed: 100,
          durability: 94,
          intelligence: 96,
          energy: 97,
          combat: 90
        }
      },
      feats: [
        "Murdered Nora Allen and framed Barry's father without destabilizing his own future.",
        "Outmaneuvered Thomas Wayne's Batman and beat Bruce Wayne in the Batcave in seconds.",
        "Survived being stabbed, snapped, and erased from history multiple times."
      ]
    },

    /* ===================== MARVEL HEROES ===================== */
    {
      id: "thor",
      name: "Thor",
      alias: "Thor Odinson · God of Thunder",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "Heir of Asgard & Wielder of the Storm",
      imageUrl: "assets/characters/thor.svg",
      theme: {
        primary: "#e62429",
        secondary: "#38bdf8",
        accent: "#fbbf24",
        bgDark: "#0b111c",
        emblem: "mjolnir",
        monogram: "T"
      },
      origin: {
        sourceMedia: "Comics · Journey into Mystery #83 (1962) & MCU Thor Saga",
        era: "Silver Age → Immortal Thor",
        summary:
          "Arrogant prince of Asgard humbled by his father Odin to learn compassion on Midgard, Thor Odinson proved himself worthy to lift the enchanted Uru hammer Mjolnir. Blending the might of Asgard with Elder Goddess Gaea's lineage, he defends the Ten Realms and stands as one of the Avengers' ultimate powerhouses."
      },
      stats: {
        strength: 98,
        speed: 91,
        durability: 96,
        intelligence: 74,
        energy: 96,
        combat: 93
      },
      powers: [
        {
          name: "Asgardian God Strength",
          category: "Physical",
          description: "Trades galaxy-shaking blows with Hulk, Gorr, Silver Surfer, and Celestials across deep space.",
          rating: 98
        },
        {
          name: "Weather & Elder Storm Mastery",
          category: "Energy",
          description: "Summons cosmic tempests, God-Blasts capable of staggering Galactus, and lightning across dimensions.",
          rating: 96
        },
        {
          name: "Mjolnir & Odinforce",
          category: "Artifact",
          description: "Enchanted Uru hammer focuses teleportation, energy absorption, antimatter strikes, and planetary flight.",
          rating: 95
        },
        {
          name: "Immortal God Durability",
          category: "Defense",
          description: "Endures the core of dying stars, cosmic blasts, and millennia of relentless warfare without tiring.",
          rating: 96
        },
        {
          name: "Millennia of Battle Mastery",
          category: "Combat",
          description: "Centuries fighting frost giants, cosmic gods, and dark elves with hammer, axe, or bare fists.",
          rating: 93
        },
        {
          name: "Bifrost Dimensional Flight",
          category: "Mobility",
          description: "Travels faster than light between star systems and opens dimensional gateways across the Ten Realms.",
          rating: 91
        }
      ],
      strongestForm: {
        name: "Rune King Thor",
        source: "Thor Vol. 2 #80–85 (2004)",
        powerScale: "Outerversal / Beyond-Ragnarok God",
        description:
          "Sacrificing both of his eyes and hanging himself from Yggdrasil—going even further than Odin himself—Thor unlocked the primordial magic of the Runes alongside the full Odinforce. Becoming one with the universe, he effortlessly destroyed Those Who Sit Above in Shadow (beings who fed on gods) and shattered the eternal cycle of Ragnarok forever.",
        statsBoost: {
          strength: 100,
          speed: 99,
          durability: 100,
          intelligence: 97,
          energy: 100,
          combat: 98
        }
      },
      feats: [
        "Cracked the armor of Exitar the Celestial and staggered a fed Galactus with his God-Blast.",
        "Lifted the Midgard Serpent coiled around Earth with sheer physical strength.",
        "As Rune King, erased Mangog with a mere thought and severed the Loom of Fate."
      ]
    },
    {
      id: "iron-man",
      name: "Iron Man",
      alias: "Anthony Edward Stark",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Alpha",
      tagline: "Genius Billionaire Futurist in Armored Perfection",
      imageUrl: "/images/ironman.jpg",
      theme: {
        primary: "#e62429",
        secondary: "#f5b841",
        accent: "#38bdf8",
        bgDark: "#190808",
        emblem: "arc",
        monogram: "IM"
      },
      origin: {
        sourceMedia: "Comics · Tales of Suspense #39 (1963) & MCU Iron Man (2008)",
        era: "Silver Age → Invincible Iron Man",
        summary:
          "Captured by terrorists after a shrapnel injury threatened his heart, brilliant arms manufacturer Tony Stark forged the first Arc Reactor and armored suit in a cave. Escaping his captors, he dedicated his intellect and fortune to evolving ever-deadlier cybernetic armors—from Extremis to Celestial-slaying mechs—as co-founder of the Avengers."
      },
      stats: {
        strength: 82,
        speed: 84,
        durability: 84,
        intelligence: 99,
        energy: 89,
        combat: 79
      },
      powers: [
        {
          name: "Futurist Hyper-Genius",
          category: "Intellect",
          description: "Master of quantum engineering, nanotech, AI, and biomechanics; builds god-countering armors overnight.",
          rating: 99
        },
        {
          name: "Modular Nano-Armor Arsenal",
          category: "Tech",
          description: "Instant shape-shifting suits (Bleeding Edge, Model Prime, Endo-Sym) adapting seamlessly to any threat.",
          rating: 91
        },
        {
          name: "Unibeam & Repulsor Grids",
          category: "Energy",
          description: "Arc-reactor-powered plasma beams, EMP shockwaves, and thermal lasers capable of staggering heavyweights.",
          rating: 89
        },
        {
          name: "Supersonic Flight & Targeting",
          category: "Mobility",
          description: "MACH-10+ orbital flight aided by predictive AI combat algorithms that read opponents' fighting patterns.",
          rating: 85
        },
        {
          name: "Forcefield & Extreme Tanking",
          category: "Defense",
          description: "Withstands nuclear explosions, Odin-tier blasts (briefly), and hostile alien atmospheric conditions.",
          rating: 84
        },
        {
          name: "Buster Protocols & Prep",
          category: "Combat",
          description: "Custom specialized platforms—Hulkbuster, Thorbuster, Phoenix-Killer, and Mysterium-forged armors.",
          rating: 86
        }
      ],
      strongestForm: {
        name: "Iron God (Power Cosmic Armor)",
        source: "Iron Man Vol. 6 #14–19 (2022)",
        powerScale: "High Multiversal / Cosmic Architect",
        description:
          "After tapping straight into Galactus' ship Taa II during a confrontation with Korvac, Tony absorbed the boundless Power Cosmic. Becoming 'Iron God,' his intelligence expanded to omniscient cosmic scale—capable of teleporting planets, resurrecting the dead, warping reality at will, and even upgrading humanity's IQ simultaneously.",
        statsBoost: {
          strength: 97,
          speed: 98,
          durability: 98,
          intelligence: 100,
          energy: 100,
          combat: 90
        }
      },
      feats: [
        "Built the Phoenix-Killer armor that successfully shattered the cosmic Phoenix Force into five pieces.",
        "Outwitted Korvac while wielding the Power Cosmic across the cosmos.",
        "Engineered Mysterium-based Sentinel-buster armor immune to magic and Spider-Sense."
      ]
    },
    {
      id: "hulk",
      name: "Hulk",
      alias: "Dr. Robert Bruce Banner",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Cosmic",
      tagline: "The Strongest One There Is · Avatar of Gamma Rage",
      imageUrl: "assets/characters/hulk.svg",
      theme: {
        primary: "#22c55e",
        secondary: "#15803d",
        accent: "#84cc16",
        bgDark: "#061409",
        emblem: "gamma",
        monogram: "H"
      },
      origin: {
        sourceMedia: "Comics · The Incredible Hulk #1 (1962) & Immortal Hulk (2018)",
        era: "Silver Age → Fractured Son",
        summary:
          "Racing out onto a New Mexico test site to save teenager Rick Jones, nuclear physicist Bruce Banner absorbed a lethal dose of experimental gamma radiation. Rather than dying, the blast opened the mystic 'Green Door,' unleashing an unstoppable emerald titan whose physical strength scales infinitely alongside his fury."
      },
      stats: {
        strength: 100,
        speed: 82,
        durability: 99,
        intelligence: 80,
        energy: 78,
        combat: 84
      },
      powers: [
        {
          name: "Infinite Rage-Driven Strength",
          category: "Physical",
          description: "No upper ceiling discovered—shattered planets, held together tectonic plates, and punched through dimensional walls.",
          rating: 100
        },
        {
          name: "Green Door Immortality",
          category: "Defense",
          description: "Heals from total dismemberment or cellular incineration in seconds; resurrects each night if killed.",
          rating: 99
        },
        {
          name: "Gamma Emission & Worldbreaker Aura",
          category: "Energy",
          description: "At peak fury radiates destructive gamma shockwaves capable of cracking continents simply by stepping forward.",
          rating: 86
        },
        {
          name: "Banner's Nuclear Intellect",
          category: "Intellect",
          description: "Bruce Banner ranks among Marvel's top eight geniuses, crafting gamma tech and strategic fail-safes.",
          rating: 88
        },
        {
          name: "Seismic Leaps & Blitz Speed",
          category: "Mobility",
          description: "Vaults into orbit and crosses continents in moments, moving shockingly fast despite colossal mass.",
          rating: 82
        },
        {
          name: "Thunderclap & Gladiatorial Skill",
          category: "Combat",
          description: "Hardened as Sakaar's gladiator king—pairs devastating thunderclaps with relentless brawling instincts.",
          rating: 84
        }
      ],
      strongestForm: {
        name: "Breaker of Worlds (The One Below All Avatar)",
        source: "Immortal Hulk #25 (2019)",
        powerScale: "Outerversal / Destroyer of the Ninth Cosmos",
        description:
          "At the end of the Eighth Cosmos, the One Below All—the dark shadow opposite Marvel's supreme God, The One Above All—emptied Bruce Banner's mind and possessed Hulk's immortal vessel. Swelling to celestial size, he extinguished stars, swallowed Franklin Richards, and devoured Galactus himself to become the lonely Breaker of Worlds.",
        statsBoost: {
          strength: 100,
          speed: 95,
          durability: 100,
          intelligence: 86,
          energy: 100,
          combat: 92
        }
      },
      feats: [
        "Held together the tectonic plates of Sakaar while submerged in molten magma.",
        "Shattered the Dark Crawler's entire dimension with a single thunderclap.",
        "Defeated Sentry, Black Bolt, and nearly every Avenger during World War Hulk."
      ]
    },
    {
      id: "spider-man",
      name: "Spider Man",
      alias: "Peter Benjamin Parker",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Street",
      tagline: "Friendly Neighborhood Genius With Great Responsibility",
      imageUrl: "/images/spider-man.jpg",
      theme: {
        primary: "#e62429",
        secondary: "#0476f2",
        accent: "#60a5fa",
        bgDark: "#14070d",
        emblem: "spider",
        monogram: "SM"
      },
      origin: {
        sourceMedia: "Comics · Amazing Fantasy #15 (1962) & Spider-Verse Films",
        era: "Silver Age → Modern",
        summary:
          "Bitten by an irradiated spider during a school science trip, Queens nerd Peter Parker gained proportional arachnid strength, agility, and a precognitive Spider-Sense. Only after failing to stop a burglar who later murdered his Uncle Ben did Peter embrace the timeless credo: 'With great power, there must also come great responsibility.'"
      },
      stats: {
        strength: 70,
        speed: 83,
        durability: 68,
        intelligence: 93,
        energy: 42,
        combat: 87
      },
      powers: [
        {
          name: "Precognitive Spider-Sense",
          category: "Sensory",
          description: "Near-instantaneous danger warning allowing him to evade bullets, lasers, and speedsters blindfolded.",
          rating: 96
        },
        {
          name: "Proportional Spider Strength",
          category: "Physical",
          description: "Routinely holds back—at full force lifts 10–50+ tons, punches Scorpion's jaw clean off, and catches collapsing jets.",
          rating: 72
        },
        {
          name: "Wall-Crawling & Hyper-Agility",
          category: "Mobility",
          description: "Atomic electrostatic grip plus unmatched mid-air acrobatics that baffle even Captain America and Wolverine.",
          rating: 91
        },
        {
          name: "Biochemical Genius",
          category: "Intellect",
          description: "Designed his own high-tensile web-fluid and shooters in high school; praised by Reed Richards and Hank Pym.",
          rating: 93
        },
        {
          name: "Way of the Spider",
          category: "Combat",
          description: "Personal martial art co-developed with Shang-Chi blending unpredictable speed, webbing, and acrobatic counters.",
          rating: 87
        },
        {
          name: "Web-Fluid & Gadgets",
          category: "Tech",
          description: "Impact webbing, taser webs, spider-tracers, and custom EMP modifications tailored to each supervillain.",
          rating: 78
        }
      ],
      strongestForm: {
        name: "Cosmic Spider Man (Captain Universe)",
        source: "The Amazing Spider-Man #327–329 (1990)",
        powerScale: "Multiversal / Uni-Power Host",
        description:
          "Bonded with the sentient Uni-Power—the enigmatic energy of the Enigma Force—Peter's spider abilities skyrocketed to cosmic godhood. Capable of faster-than-light flight, matter transmutation, energy blasts, and punching Grey Hulk straight into outer space with effortless ease, Cosmic Spider Man protected the entire Spider-Verse from the Inheritors.",
        statsBoost: {
          strength: 95,
          speed: 96,
          durability: 94,
          intelligence: 96,
          energy: 97,
          combat: 92
        }
      },
      feats: [
        "Lifted the colossal Daily Bugle structural foundation and caught a landing jetliner.",
        "Outsmarted and defeated Firelord—a Herald of Galactus—through sheer speed and tenacity.",
        "As Captain Universe, casually launched Hulk into orbit with a single punch."
      ]
    },
    {
      id: "scarlet-witch",
      name: "Scarlet Witch",
      alias: "Wanda Maximoff",
      universe: "Marvel",
      alignment: "Hero",
      tier: "Multiversal",
      tagline: "Nexus Being & Sovereign of Chaos Magic",
      imageUrl: "assets/characters/scarlet-witch.svg",
      theme: {
        primary: "#dc2626",
        secondary: "#9f1239",
        accent: "#fb7185",
        bgDark: "#1a050b",
        emblem: "crown",
        monogram: "SW"
      },
      origin: {
        sourceMedia: "Comics · X-Men #4 (1964), House of M & WandaVision (2021)",
        era: "Silver Age → Modern",
        summary:
          "Touched at birth by the Elder God Chthon beneath Mount Wundagore, Wanda Maximoff grew up alongside her twin Pietro before joining the Avengers. Discovering she is a rare Nexus Being capable of wielding primordial Chaos Magic, Wanda can bend probability, rewrite cosmic laws, and reshape reality with just three whispered words."
      },
      stats: {
        strength: 38,
        speed: 62,
        durability: 60,
        intelligence: 82,
        energy: 99,
        combat: 72
      },
      powers: [
        {
          name: "Chaos Magic & Reality Warping",
          category: "Magic",
          description: "Directly rewrites probability, matter, time, and biological reality across planetary or multiversal scales.",
          rating: 100
        },
        {
          name: "Nexus Being Anchor",
          category: "Cosmic",
          description: "Serves as Earth-616's living focal point of probability, uniquely immune to standard multiversal convergence.",
          rating: 96
        },
        {
          name: "Hex Bolts & Energy Constructs",
          category: "Energy",
          description: "Instantaneous crimson waves that destabilize molecular bonds, undo enchantments, and shatter vibranium.",
          rating: 97
        },
        {
          name: "Witchcraft & Darkhold Lore",
          category: "Intellect",
          description: "Mastery of elder spells, spirit communion, astral shields, and even absorbing Chthon himself into her soul.",
          rating: 88
        },
        {
          name: "Hex Shielding & Flight",
          category: "Defense",
          description: "Reactive magical barriers deflect cosmic beams, Thor's lightning, and telepathic intrusions from Professor X.",
          rating: 84
        },
        {
          name: "Telekinesis & Mind Control",
          category: "Mental",
          description: "Projects vivid alternate realities directly into minds and manipulates thousands of bodies simultaneously.",
          rating: 90
        }
      ],
      strongestForm: {
        name: "House of M / Darkhold-Absorbed Scarlet Witch",
        source: "House of M #7 (2005) & Trial of Magneto / Darkhold Omega (2021)",
        powerScale: "High Multiversal / Probability Omnipotence",
        description:
          "Channeling the Life Force during House of M—and later devouring the Elder God Chthon and the true Darkhold itself—Wanda ascended beyond the Sorcerer Supreme. With a single whisper ('No more mutants'), her Chaos wave erased over 98% of the mutant genome across the entire Marvel Multiverse, rippling into the Omniverse.",
        statsBoost: {
          strength: 62,
          speed: 88,
          durability: 92,
          intelligence: 94,
          energy: 100,
          combat: 84
        }
      },
      feats: [
        "Depowered 98% of all mutants across the multiverse with three whispered words.",
        "Absorbed the primordial Elder God Chthon and the complete Darkhold into her soul.",
        "Battled and temporarily overwhelmed Phoenix Force Five hosts in Avengers vs X-Men."
      ]
    },

    /* ===================== MARVEL VILLAINS ===================== */
    {
      id: "doctor-doom",
      name: "Doctor Doom",
      alias: "Victor Von Doom · Ruler of Latveria",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Multiversal",
      tagline: "Supreme Monarch of Science, Sorcery & Iron Will",
      imageUrl: "assets/characters/doctor-doom.svg",
      theme: {
        primary: "#16a34a",
        secondary: "#94a3b8",
        accent: "#4ade80",
        bgDark: "#06140c",
        emblem: "doom-mask",
        monogram: "D"
      },
      origin: {
        sourceMedia: "Comics · Fantastic Four #5 (1961) & Secret Wars (2015)",
        era: "Silver Age → One World Under Doom",
        summary:
          "Born in a Latverian Romani camp, prodigy Victor Von Doom lost his mother to Mephisto and his face to a dimensional machine explosion he blamed on Reed Richards. Forging an enchanted titanium suit among Tibetan monks, he claimed Latveria's throne and fused peerless science with dark sorcery—driven by the certainty that only Doom can save reality."
      },
      stats: {
        strength: 82,
        speed: 74,
        durability: 89,
        intelligence: 99,
        energy: 95,
        combat: 86
      },
      powers: [
        {
          name: "Twin Mastery: Science & Sorcery",
          category: "Intellect",
          description: "Rivals Reed Richards in physics and Doctor Strange in mysticism—invented the first working Time Platform.",
          rating: 99
        },
        {
          name: "Titanium Mystic Armor",
          category: "Defense",
          description: "Enchanted splinter-of-the-True-Cross armor deflects Iron Man blasts, Hulk punches, and dimensional magic.",
          rating: 90
        },
        {
          name: "Power Siphon & Cosmic Theft",
          category: "Energy",
          description: "Engineered syphons capable of stealing power from Silver Surfer, Galactus, the Beyonder, and Molecule Man.",
          rating: 97
        },
        {
          name: "Eldritch Sorcery & Ovoid Mind-Swap",
          category: "Magic",
          description: "Casts Crimson Bands, demonic summonings, temporal locks, and instantly swaps bodies with eye contact.",
          rating: 93
        },
        {
          name: "Doombot Legion & Resources",
          category: "Tech",
          description: "Commands an empire and thousands of virtually indistinguishable robotic doubles capable of fighting Avengers.",
          rating: 92
        },
        {
          name: "Absolute Sovereign Will",
          category: "Mental",
          description: "Unbreakable ego allows him to stare down gods, shrug off Emma Frost's telepathy, and rule Battleworld.",
          rating: 98
        }
      ],
      strongestForm: {
        name: "God Emperor Doom",
        source: "Secret Wars #1–9 (2015)",
        powerScale: "Outerversal / Master of Battleworld",
        description:
          "After slaughtering the omnipotent Beyonders using Molecule Man as a bomb, Victor absorbed their boundless power and salvaged the dying fragments of the destroyed Multiverse to stitch together Battleworld. As God Emperor Doom, he effortlessly ripped out Thanos' spine in one second and defeated Black Panther wielding the Infinity Gauntlet.",
        statsBoost: {
          strength: 100,
          speed: 98,
          durability: 100,
          intelligence: 100,
          energy: 100,
          combat: 96
        }
      },
      feats: [
        "Stole the powers of the Beyonders to become the absolute ruler of Secret Wars Battleworld.",
        "Ripped out Thanos' skeleton cleanly with a single effortless motion.",
        "Engineered time travel before Reed Richards and regularly outsmarts cosmic entities."
      ]
    },
    {
      id: "thanos",
      name: "Thanos",
      alias: "The Mad Titan",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Multiversal",
      tagline: "Conqueror of Galaxies & Master of the Infinity Stones",
      imageUrl: "assets/characters/thanos.svg",
      theme: {
        primary: "#c084fc",
        secondary: "#f5b841",
        accent: "#facc15",
        bgDark: "#120919",
        emblem: "gauntlet",
        monogram: "TH"
      },
      origin: {
        sourceMedia: "Comics · Iron Man #55 (1973), Infinity Gauntlet & MCU Saga",
        era: "Bronze Age → Modern",
        summary:
          "Born on Saturn's moon Titan as a mutant Eternal carrying the Deviant syndrome, Thanos was feared by his own people from birth. Obsessed with nihilism and cosmic balance—courting Mistress Death herself—he honed his mind, body, and cybernetic augmentations into a titan feared by galaxies, forever hunting artifacts like the Infinity Gauntlet."
      },
      stats: {
        strength: 97,
        speed: 82,
        durability: 98,
        intelligence: 96,
        energy: 95,
        combat: 92
      },
      powers: [
        {
          name: "Eternal-Deviant Strength",
          category: "Physical",
          description: "Casually overpowers Hulk, Thor, Thing, and Silver Surfer simultaneously without needing any stones.",
          rating: 97
        },
        {
          name: "Cosmic Energy Projection",
          category: "Energy",
          description: "Projects optic and hand plasma blasts capable of knocking Galactus off his feet and shattering planets.",
          rating: 95
        },
        {
          name: "Near-Absolute Durability",
          category: "Defense",
          description: "Walks off Black Bolt's full scream, Silver Surfer bursts, and Odin's cosmic wrath with only bloodied armor.",
          rating: 98
        },
        {
          name: "Cosmic Strategist & Genius",
          category: "Intellect",
          description: "Master manipulator who deceived the Elders of the Universe and solved multiversal equations effortlessly.",
          rating: 96
        },
        {
          name: "Telepathy & Mysticism",
          category: "Mental",
          description: "Resists Moondragon and Mantis while weaving protective energy shields, curses, and teleportation.",
          rating: 86
        },
        {
          name: "Titan War-Master",
          category: "Combat",
          description: "Centuries of conquering planets grant ruthless precision against speedsters, flyers, and cosmic bruisers.",
          rating: 92
        }
      ],
      strongestForm: {
        name: "Heart of the Universe / Astral Regulator Thanos",
        source: "Marvel: The End #1–6 (2003) & Thanos: The Infinity Ending (2019)",
        powerScale: "Outerversal / One With All Reality",
        description:
          "Far surpassing even the Infinity Gauntlet, absorbing the Heart of the Universe made Thanos literally one with every atom, thought, and soul in Marvel's multiverse—erasing Eternity, Infinity, and the Living Tribunal effortlessly before choosing to restore all creation. With the Astral Regulator, he absorbed even The One Above All's aspect.",
        statsBoost: {
          strength: 100,
          speed: 100,
          durability: 100,
          intelligence: 100,
          energy: 100,
          combat: 97
        }
      },
      feats: [
        "Wiped out half of all life in the universe with a casual snap of the Infinity Gauntlet.",
        "Absorbed the Living Tribunal, Eternity, and cosmic pantheon via the Astral Regulator.",
        "Withstood Black Bolt's full point-blank voice at zero distance in Infinity."
      ]
    },
    {
      id: "knull",
      name: "Knull",
      alias: "The King in Black · God of the Symbiotes",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Multiversal",
      tagline: "Primordial Lord of the Abyss & Creator of All-Black",
      imageUrl: "assets/characters/knull.svg",
      theme: {
        primary: "#dc2626",
        secondary: "#0f172a",
        accent: "#ef4444",
        bgDark: "#080608",
        emblem: "symbiote",
        monogram: "K"
      },
      origin: {
        sourceMedia: "Comics · Venom Vol. 4 #3 (2018) & King in Black (2020–2021)",
        era: "Modern Age",
        summary:
          "Existing before light, stars, or the Celestials inside the primordial Abyss of the Sixth Cosmos, Knull was outraged when the Celestials sparked creation. Forging the living shadow sword All-Black the Necrosword from a severed Celestial's head, he became the Creator of the Symbiotes and waged a billion-year war against light itself."
      },
      stats: {
        strength: 99,
        speed: 88,
        durability: 98,
        intelligence: 85,
        energy: 96,
        combat: 93
      },
      powers: [
        {
          name: "All-Black the Necrosword",
          category: "Artifact",
          description: "The first symbiote—slays Celestials, Elder Gods, and cosmic beings, drinking their divine blood for power.",
          rating: 99
        },
        {
          name: "Living Abyss & Hive-Mind",
          category: "Cosmic",
          description: "Controls billions of symbiotes simultaneously, shaping dragons, armor, and planetary cocoons from darkness.",
          rating: 97
        },
        {
          name: "God-Slayer Strength",
          category: "Physical",
          description: "Ripped the Sentry clean in half with his bare hands and overpowered Odinforce Thor in open combat.",
          rating: 99
        },
        {
          name: "Dark Immortality",
          category: "Defense",
          description: "Wields armor formed from primordial void; only the divine opposing light of the Enigma Force can destroy him.",
          rating: 98
        },
        {
          name: "Eldritch Tendrils & Flight",
          category: "Mobility",
          description: "Manifests colossal dragon wings to traverse galaxies and ensnare entire planets like Earth in seconds.",
          rating: 89
        },
        {
          name: "Ancient War Instinct",
          category: "Combat",
          description: "Billions of years hunting pantheons across every corner of the cosmos make him utterly merciless.",
          rating: 93
        }
      ],
      strongestForm: {
        name: "King in Black (Full Abyssal Ascension)",
        source: "King in Black #1–5 (2020–2021)",
        powerScale: "High Multiversal / Celestial Slayer",
        description:
          "Armed with All-Black at full cosmic pitch and commanding an armada of symbiote dragons, Knull descended upon Earth, casually shattered Sentry like paper, corrupted multiple Celestials into undead thralls, entombed Earth in a living black sun-blocking shell, and required the combined Enigma Force/Captain Universe power of Eddie Brock to fall.",
        statsBoost: {
          strength: 100,
          speed: 94,
          durability: 99,
          intelligence: 90,
          energy: 99,
          combat: 96
        }
      },
      feats: [
        "Decapitated a Celestial at the dawn of time and forged Knowhere from its skull.",
        "Literally tore the Sentry in half without breaking a sweat during King in Black #1.",
        "Defeated Odinforce Thor and shrouded the entire Earth in living darkness."
      ]
    },
    {
      id: "loki",
      name: "Loki",
      alias: "Loki Laufeyson · God of Mischief",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Cosmic",
      tagline: "Prince of Lies, Sorcerer Supreme & Weaver of Stories",
      imageUrl: "assets/characters/loki.svg",
      theme: {
        primary: "#10b981",
        secondary: "#f5b841",
        accent: "#34d399",
        bgDark: "#061510",
        emblem: "horns",
        monogram: "L"
      },
      origin: {
        sourceMedia: "Comics · Venus #6 (1949), Journey into Mystery #85 & MCU Loki",
        era: "Silver Age → Immortal Thor",
        summary:
          "Orphaned Frost Giant prince adopted by Odin and raised in Thor's shadow, Loki forged a legendary mastery of illusion, shapeshifting, and forbidden magic. Forever dancing between villain, anti-hero, and cosmic trickster, Loki's wit has sparked the formation of the Avengers—and ultimately reshaped the very fabric of Marvel's multiverse."
      },
      stats: {
        strength: 78,
        speed: 80,
        durability: 84,
        intelligence: 96,
        energy: 93,
        combat: 82
      },
      powers: [
        {
          name: "Master Illusion & Shapeshifting",
          category: "Magic",
          description: "Indistinguishable astral clones, sensory deception, and effortless transformation into any creature or object.",
          rating: 96
        },
        {
          name: "Asgardian Sorcery",
          category: "Energy",
          description: "Former Sorcerer Supreme wielding dimensional rifts, molecular transmutation, soul-binding, and frost blasts.",
          rating: 94
        },
        {
          name: "Frost Giant–Asgardian Body",
          category: "Defense",
          description: "Dense frost-god physiology shrugs off bullets, heavy falls, Thor blows, and magical backlash.",
          rating: 84
        },
        {
          name: "Silver-Tongued Strategist",
          category: "Intellect",
          description: "Manipulates heroes, demons, and Elder Gods alike into fulfilling his layered, century-long gambits.",
          rating: 97
        },
        {
          name: "Astral Projection & Teleport",
          category: "Mobility",
          description: "Projects his mind across realms and leaps freely through shadows and pocket dimensions.",
          rating: 88
        },
        {
          name: "Enchanted Daggers & Agility",
          category: "Combat",
          description: "Lethal blade specialist combining misdirection, teleport flanks, and enchanted frost-forged weaponry.",
          rating: 82
        }
      ],
      strongestForm: {
        name: "God of Stories Loki",
        source: "Loki: Agent of Asgard #14–17 (2015) & Defenders: Beyond (2022)",
        powerScale: "Outerversal / Narrative Weaver",
        description:
          "Rejecting the old destiny of the God of Lies during the Secret Wars incursions, Loki stepped outside reality itself and ascended into the God of Stories. Capable of plucking entire comic narratives from thin air, preserving Asgard inside a single golden orb, walking past Those Who Sit Above in Shadow, and rewriting the plot itself, he became meta-omnipotent.",
        statsBoost: {
          strength: 86,
          speed: 96,
          durability: 98,
          intelligence: 100,
          energy: 100,
          combat: 88
        }
      },
      feats: [
        "Walked cleanly outside the destroyed multiverse carrying Asgard's story in his palm.",
        "Temporarily claimed the title of Sorcerer Supreme of Earth from Doctor Strange.",
        "Outsmarted Mephisto, Apocalypse, and Those Who Sit Above in Shadow."
      ]
    },
    {
      id: "magneto",
      name: "Magneto",
      alias: "Max Eisenhardt / Erik Lehnsherr",
      universe: "Marvel",
      alignment: "Villain",
      tier: "Omega",
      tagline: "Master of Magnetism & Omega Mutant Sovereign",
      imageUrl: "assets/characters/magneto.svg",
      theme: {
        primary: "#dc2626",
        secondary: "#94a3b8",
        accent: "#f87171",
        bgDark: "#14070a",
        emblem: "helmet",
        monogram: "M"
      },
      origin: {
        sourceMedia: "Comics · X-Men #1 (1963) & X-Men Film Saga / X-Men '97",
        era: "Silver Age → Dawn of X",
        summary:
          "Surviving the horrors of Auschwitz as a child, Erik Lehnsherr vowed never again to let humanity oppress mutantkind. An Omega-level manipulator of the entire electromagnetic spectrum, Magneto clashes endlessly with his oldest friend Charles Xavier—alternating between ruthless mutant liberator and fierce defender of his people."
      },
      stats: {
        strength: 50,
        speed: 74,
        durability: 84,
        intelligence: 94,
        energy: 97,
        combat: 82
      },
      powers: [
        {
          name: "Electromagnetic Mastery",
          category: "Energy",
          description: "Commands Earth's magnetic poles, solar flares, subatomic bonds, and light bending at an Omega-level scale.",
          rating: 98
        },
        {
          name: "Forcefields & Atomic Shields",
          category: "Defense",
          description: "Personal electromagnetic spheres survive nuclear detonations, Thor lightning, and Phoenix shockwaves.",
          rating: 91
        },
        {
          name: "Ferrous & Blood Manipulation",
          category: "Offense",
          description: "Tears adamantium straight from Wolverine's skeleton and halts blood flow through internal iron ions.",
          rating: 96
        },
        {
          name: "Magnetic Flight & Railgun Speed",
          category: "Mobility",
          description: "Travels hypersonically via planetary magnetic lines and launches metal projectiles at relativistic speeds.",
          rating: 82
        },
        {
          name: "Scientific Genius & Tactics",
          category: "Intellect",
          description: "Expert geneticist, physicist, and military commander who built Asteroid M and led mutantkind on Krakoa.",
          rating: 94
        },
        {
          name: "Psychic-Proof Helmet",
          category: "Mental",
          description: "Iconic engineered helm blocks Professor X, Emma Frost, and Shadow King telepathic intrusions completely.",
          rating: 92
        }
      ],
      strongestForm: {
        name: "Unified Field Omega Magneto (Krakoa/Arakko Peak)",
        source: "X-Men: Red Vol. 2 #1–6 (2022) & Fatal Attractions",
        powerScale: "Planetary / Solar-System Force Weaver",
        description:
          "Unleashing the full unified electromagnetic spectrum without moral restraint, Magneto literally stopped an Earth-sized planet-killing bullet hurtling from another galaxy, forged a blood-metal artificial heart to keep fighting after Uranos tore his chest open, and manipulated Mars' iron core and orbital satellites effortlessly.",
        statsBoost: {
          strength: 72,
          speed: 88,
          durability: 92,
          intelligence: 96,
          energy: 100,
          combat: 88
        }
      },
      feats: [
        "Ripped the liquid adamantium completely off Wolverine's bones in Fatal Attractions.",
        "Reversed Earth's magnetic poles and pulled an interstellar giant bullet across light-years.",
        "Kept his own blood pumping manually with magnetism after losing his literal heart on Arakko."
      ]
    }
  ],

  /* ===================== FEATURED LIVE BATTLE POLLS ===================== */
  featuredPolls: [
    {
      id: "poll-cas-vs-doom",
      title: "Cosmic Armor Superman vs God Emperor Doom",
      subtitle: "Multiversal Narrative Clash · Peak Forms",
      tag: "MAIN EVENT",
      leftId: "superman",
      rightId: "doctor-doom",
      leftLabel: "Cosmic Armor Superman",
      leftImageUrl: "/images/cosmic-armor-superman.jpg",
      rightLabel: "God Emperor Doom",
      usePeakForm: true,
      seedVotes: { left: 14820, right: 13290 }
    },
    {
      id: "poll-rkt-vs-darkseid",
      title: "Rune King Thor vs True Form Darkseid",
      subtitle: "God of Runes vs God of Tyranny · Peak Forms",
      tag: "GOD TIER",
      leftId: "thor",
      rightId: "darkseid",
      leftLabel: "Rune King Thor",
      rightLabel: "True Form Darkseid",
      usePeakForm: true,
      seedVotes: { left: 9640, right: 11210 }
    },
    {
      id: "poll-batman-vs-ironman",
      title: "Batman vs Iron Man",
      subtitle: "Ultimate Prep-Time Rivalry · Standard Arsenal",
      tag: "FAN FAVORITE",
      leftId: "batman",
      rightId: "iron-man",
      leftLabel: "Batman",
      rightLabel: "Iron Man",
      usePeakForm: false,
      seedVotes: { left: 18430, right: 16950 }
    },
    {
      id: "poll-scarlet-vs-constantine",
      title: "Scarlet Witch vs John Constantine",
      subtitle: "Chaos Magic vs Synchronicity Wave",
      tag: "MYSTIC WAR",
      leftId: "scarlet-witch",
      rightId: "john-constantine",
      leftLabel: "Scarlet Witch",
      rightLabel: "John Constantine",
      usePeakForm: false,
      seedVotes: { left: 8240, right: 5710 }
    },
    {
      id: "poll-knull-vs-doomsday",
      title: "Knull vs Doomsday",
      subtitle: "Necrosword God-Slayer vs Adaptive Evolution",
      tag: "BRUTAL CLASH",
      leftId: "knull",
      rightId: "doomsday",
      leftLabel: "Knull",
      rightLabel: "Doomsday",
      usePeakForm: false,
      seedVotes: { left: 7490, right: 6980 }
    },
    {
      id: "poll-thanos-vs-darkseid",
      title: "Thanos vs Darkseid",
      subtitle: "Mad Titan vs Lord of Apokolips",
      tag: "TITAN DUEL",
      leftId: "thanos",
      rightId: "darkseid",
      leftLabel: "Thanos",
      rightLabel: "Darkseid",
      usePeakForm: false,
      seedVotes: { left: 12180, right: 14650 }
    },
    {
      id: "poll-sentry-vs-superman",
      title: "Sentry vs Superman",
      subtitle: "Million Exploding Suns vs Last Son of Krypton",
      tag: "COSMIC DUEL",
      leftId: "sentry",
      rightId: "superman",
      leftLabel: "Void-Merged Sentry",
      rightLabel: "Superman",
      usePeakForm: true,
      seedVotes: { left: 8930, right: 11840 }
    },
    {
      id: "poll-galactus-vs-darkseid",
      title: "Galactus vs Darkseid",
      subtitle: "Devourer of Worlds vs Godhead of Apokolips",
      tag: "GODHEAD WAR",
      leftId: "galactus",
      rightId: "darkseid",
      leftLabel: "Lifebringer Galactus",
      rightLabel: "True Form Darkseid",
      usePeakForm: true,
      seedVotes: { left: 10420, right: 11690 }
    },
    {
      id: "poll-deadpool-vs-deathstroke",
      title: "Deadpool vs Deathstroke",
      subtitle: "Merc With a Mouth vs The Terminator",
      tag: "SWORD & GUN",
      leftId: "deadpool",
      rightId: "deathstroke",
      leftLabel: "Deadpool",
      rightLabel: "Deathstroke",
      usePeakForm: false,
      seedVotes: { left: 15810, right: 14370 }
    },
    {
      id: "poll-presence-vs-toaa",
      title: "The Presence vs The One Above All",
      subtitle: "Supreme Creator of DC vs Supreme Creator of Marvel",
      tag: "TIER 0 SHOWDOWN",
      leftId: "the-presence",
      rightId: "the-one-above-all",
      leftLabel: "The Presence",
      rightLabel: "The One Above All",
      usePeakForm: true,
      seedVotes: { left: 19420, right: 20180 }
    },
    {
      id: "poll-lucifer-vs-beyonder",
      title: "Lucifer Morningstar vs The Beyonder",
      subtitle: "Infinite Will of the Lightbringer vs Pre-Retcon Beyond Realm",
      tag: "OUTERVERSAL CLASH",
      leftId: "lucifer-morningstar",
      rightId: "beyonder",
      leftLabel: "Lucifer Morningstar",
      rightLabel: "Pre-Retcon Beyonder",
      usePeakForm: true,
      seedVotes: { left: 16850, right: 15290 }
    },
    {
      id: "poll-mandrakk-vs-cas",
      title: "Mandrakk vs Cosmic Armor Superman",
      subtitle: "Vampire of Story vs Narrative Guardian of the Overvoid",
      tag: "NIL SPHERE WAR",
      leftId: "mandrakk",
      rightId: "superman",
      leftLabel: "Mandrakk",
      rightLabel: "Cosmic Armor Superman",
      rightImageUrl: "/images/cosmic-armor-superman.jpg",
      usePeakForm: true,
      seedVotes: { left: 8420, right: 14910 }
    },
    {
      id: "poll-darkest-knight-vs-doom",
      title: "The Darkest Knight vs God Emperor Doom",
      subtitle: "Crisis-Energy Batgod vs Master of Battleworld",
      tag: "GOD-KILLER DUEL",
      leftId: "the-darkest-knight",
      rightId: "doctor-doom",
      leftLabel: "The Darkest Knight",
      rightLabel: "God Emperor Doom",
      usePeakForm: true,
      seedVotes: { left: 13640, right: 15980 }
    }
  ],

  statMeta: [
    { key: "strength", label: "Strength", short: "STR", desc: "Raw physical lifting, striking, and grappling power" },
    { key: "speed", label: "Speed", short: "SPD", desc: "Travel velocity, combat reflexes, and perception speed" },
    { key: "durability", label: "Durability", short: "DUR", desc: "Resilience, regeneration, armor, and survival capacity" },
    { key: "intelligence", label: "Intelligence", short: "INT", desc: "Tactical acumen, invention, deduction, and cosmic knowledge" },
    { key: "energy", label: "Energy Projection", short: "ENE", desc: "Blasts, magic, cosmic powers, and reality manipulation" },
    { key: "combat", label: "Combat Skill", short: "CMB", desc: "Martial arts discipline, experience, and weapon mastery" }
  ]
};
