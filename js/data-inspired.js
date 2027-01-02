/* ==========================================================================
   MARVEL vs DC BATTLE HUB — INSPIRED / COPYCATS DATABASE
   --------------------------------------------------------------------------
   Strictly uses characters that ALREADY exist in the 169-character roster.
   Every pair is verified chronologically so `original.year <= inspired.year`.
   Directions: "DC → Marvel" or "Marvel → DC"
   Relation Types: "Direct Inspiration", "Creator-Acknowledged Influence",
                   "Parody / Homage", "Counterpart"
   ========================================================================== */

(function () {
  "use strict";

  const inspiredPairs = [
    {
      id: "deathstroke-deadpool",
      original: {
        id: "deathstroke",
        name: "Deathstroke",
        universe: "DC",
        firstAppearance: "The New Teen Titans #2",
        year: 1980
      },
      inspired: {
        id: "deadpool",
        name: "Deadpool",
        universe: "Marvel",
        firstAppearance: "The New Mutants #98",
        year: 1991
      },
      direction: "DC → Marvel",
      relationType: "Parody / Homage",
      summary: "When Rob Liefeld showed Deadpool's sleek masked, sword-and-gun mercenary design to Fabian Nicieza, Nicieza famously joked he was DC's Deathstroke—naming him Wade Wilson as a direct parody of Slade Wilson. Over time, Deadpool broke completely away into fourth-wall-breaking comedy and immortal chaos, while Deathstroke stayed a calculating tactical assassin."
    },
    {
      id: "darkseid-thanos",
      original: {
        id: "darkseid",
        name: "Darkseid",
        universe: "DC",
        firstAppearance: "Superman's Pal Jimmy Olsen #134",
        year: 1970
      },
      inspired: {
        id: "thanos",
        name: "Thanos",
        universe: "Marvel",
        firstAppearance: "The Invincible Iron Man #55",
        year: 1973
      },
      direction: "DC → Marvel",
      relationType: "Creator-Acknowledged Influence",
      summary: "Jim Starlin originally sketched Thanos closer to DC's Metron until Marvel editor Roy Thomas reportedly told him: 'Beef him up—if you're going to swipe one of the New Gods, at least swipe Darkseid!' Both evolved into iconic cosmic titans, with Darkseid embodying literal tyranny and the Anti-Life Equation while Thanos became defined by obsession, philosophy, and the Infinity Gauntlet."
    },
    {
      id: "namor-aquaman",
      original: {
        id: "namor",
        name: "Namor the Sub-Mariner",
        universe: "Marvel",
        firstAppearance: "Motion Picture Funnies Weekly #1",
        year: 1939
      },
      inspired: {
        id: "aquaman",
        name: "Aquaman",
        universe: "DC",
        firstAppearance: "More Fun Comics #73",
        year: 1941
      },
      direction: "Marvel → DC",
      relationType: "Direct Inspiration",
      summary: "Namor debuted two years earlier as comics' first aquatic antihero—flying, super-strong, and fiercely protective of Atlantis against the surface world. DC followed with Aquaman in 1941 as a heroic oceanic counterpart, who eventually forged a very different legacy centered on telepathic sea-life command, peace between realms, and Justice League leadership."
    },
    {
      id: "green-arrow-hawkeye",
      original: {
        id: "green-arrow",
        name: "Green Arrow",
        universe: "DC",
        firstAppearance: "More Fun Comics #73",
        year: 1941
      },
      inspired: {
        id: "hawkeye",
        name: "Hawkeye",
        universe: "Marvel",
        firstAppearance: "Tales of Suspense #57",
        year: 1964
      },
      direction: "DC → Marvel",
      relationType: "Counterpart",
      summary: "Both universes built flagship sharpshooters armed with trick arrows who stand beside literal gods on the Justice League and Avengers. Green Arrow debuted in 1941 as a Robin Hood billionaire vigilante focused on social justice, whereas Hawkeye arrived in 1964 as a circus-raised reluctant villain who redeemed himself as the Avengers' grounded heart."
    },
    {
      id: "batman-moon-knight",
      original: {
        id: "batman",
        name: "Batman",
        universe: "DC",
        firstAppearance: "Detective Comics #27",
        year: 1939
      },
      inspired: {
        id: "moon-knight",
        name: "Moon Knight",
        universe: "Marvel",
        firstAppearance: "Werewolf by Night #32",
        year: 1975
      },
      direction: "DC → Marvel",
      relationType: "Counterpart",
      summary: "Moon Knight drew clear street-level comparisons to Batman—wealthy nocturnal vigilante, crescent throwing weapons, cape, gadgets, and theatrical intimidation. However, Marvel sharply differentiated Marc Spector through Dissociative Identity Disorder, Egyptian mysticism, and his volatile pact with the moon god Khonshu."
    },
    {
      id: "superman-sentry",
      original: {
        id: "superman",
        name: "Superman",
        universe: "DC",
        firstAppearance: "Action Comics #1",
        year: 1938
      },
      inspired: {
        id: "sentry",
        name: "Sentry",
        universe: "Marvel",
        firstAppearance: "The Sentry #1",
        year: 2000
      },
      direction: "DC → Marvel",
      relationType: "Parody / Homage",
      summary: "While Marvel's Hyperion is the literal Squadron Supreme pastiche of Superman, Sentry brings the 'Golden Guardian' archetype—bright cape, 'S' belt emblem, godlike strength and flight—directly into Earth-616. Writer Paul Jenkins subverted the hopeful Man of Steel template by tying Robert Reynolds's million-exploding-suns power to crippling anxiety and his murderous shadow self, The Void."
    },
    {
      id: "doctor-fate-doctor-strange",
      original: {
        id: "doctor-fate",
        name: "Doctor Fate",
        universe: "DC",
        firstAppearance: "More Fun Comics #55",
        year: 1940
      },
      inspired: {
        id: "doctor-strange",
        name: "Doctor Strange",
        universe: "Marvel",
        firstAppearance: "Strange Tales #110",
        year: 1963
      },
      direction: "DC → Marvel",
      relationType: "Counterpart",
      summary: "Doctor Fate pioneered DC's mystical sorcerer-hero role over two decades before Stephen Strange debuted—complete with golden artifacts, ancient mentorship, and interdimensional threats. Doctor Strange evolved in a distinct direction, trading Fate's rigid Lord of Order possession for human arrogance turned selfless surgical mastery of the Mystic Arts."
    },
    {
      id: "doctor-doom-ras-al-ghul",
      original: {
        id: "doctor-doom",
        name: "Doctor Doom",
        universe: "Marvel",
        firstAppearance: "The Fantastic Four #5",
        year: 1962
      },
      inspired: {
        id: "ras-al-ghul",
        name: "Ra's al Ghul",
        universe: "DC",
        firstAppearance: "Batman #232",
        year: 1971
      },
      direction: "Marvel → DC",
      relationType: "Counterpart",
      summary: "Both stand as regal, green-cloaked sovereign masterminds driven by unshakable conviction that only their ruthless order can save humanity. Doctor Doom combines Latverian monarchy, armor, and sorcery to rival cosmic gods, while DC's Ra's al Ghul brings centuries of eco-terrorist philosophy, Lazarus Pit immortality, and the League of Assassins."
    },
    {
      id: "wolverine-lobo",
      original: {
        id: "wolverine",
        name: "Wolverine",
        universe: "Marvel",
        firstAppearance: "The Incredible Hulk #180–181",
        year: 1974
      },
      inspired: {
        id: "lobo",
        name: "Lobo",
        universe: "DC",
        firstAppearance: "Omega Men #3",
        year: 1983
      },
      direction: "Marvel → DC",
      relationType: "Parody / Homage",
      summary: "Created by Roger Slifer and Keith Giffen, Lobo evolved into an outrageous over-the-top satire of grim-and-gritty 1980s/90s antiheroes—most famously Marvel's Wolverine (cigars, unstoppable healing factor, barroom brawls, 'I'm the Main Man'). Irony kicked in when fans loved the parody seriously, cementing Lobo as DC's premier cosmic bounty hunter."
    },
    {
      id: "scarecrow-mysterio",
      original: {
        id: "scarecrow",
        name: "Scarecrow",
        universe: "DC",
        firstAppearance: "World's Finest Comics #3",
        year: 1941
      },
      inspired: {
        id: "mysterio",
        name: "Mysterio",
        universe: "Marvel",
        firstAppearance: "The Amazing Spider-Man #13",
        year: 1964
      },
      direction: "DC → Marvel",
      relationType: "Counterpart",
      summary: "Both villains weaponize perception rather than raw brawn—forcing Gotham's and New York's greatest heroes to doubt their own senses. Scarecrow relies on chemical fear toxin and morbid psychology, whereas Mysterio leans into Hollywood special effects, holograms, robotics, and theatrical deception."
    },
    {
      id: "joker-green-goblin",
      original: {
        id: "joker",
        name: "Joker",
        universe: "DC",
        firstAppearance: "Batman #1",
        year: 1940
      },
      inspired: {
        id: "green-goblin",
        name: "Green Goblin",
        universe: "Marvel",
        firstAppearance: "The Amazing Spider-Man #14",
        year: 1964
      },
      direction: "DC → Marvel",
      relationType: "Direct Inspiration",
      summary: "The grinning purple-and-green nemesis archetype began with the Joker in 1940, redefining comic villainy through theatrical madness and personal obsession with the hero. Green Goblin carried that torch for Spider Man with maniacal laughter and psychological warfare—yet diverged by adding super-strength, Goblin Tech, and deeply personal family tragedy as Norman Osborn."
    },
    {
      id: "batman-black-panther",
      original: {
        id: "batman",
        name: "Batman",
        universe: "DC",
        firstAppearance: "Detective Comics #27",
        year: 1939
      },
      inspired: {
        id: "black-panther",
        name: "Black Panther",
        universe: "Marvel",
        firstAppearance: "Fantastic Four #52",
        year: 1966
      },
      direction: "DC → Marvel",
      relationType: "Counterpart",
      summary: "Often compared by fans as peak-human genius strategists in dark animal-themed suits with near-limitless resources and stealth mastery, Batman and Black Panther share a strong structural parallel. T'Challa carved out groundbreaking identity as Wakanda's sovereign warrior-king, blending Vibranium science, ancestral mysticism, and responsibility to an entire nation."
    },
    {
      id: "green-lantern-nova",
      original: {
        id: "green-lantern",
        name: "Green Lantern (Hal Jordan)",
        universe: "DC",
        firstAppearance: "Showcase #22",
        year: 1959
      },
      inspired: {
        id: "nova",
        name: "Nova (Richard Rider)",
        universe: "Marvel",
        firstAppearance: "The Man Called Nova #1",
        year: 1976
      },
      direction: "DC → Marvel",
      relationType: "Creator-Acknowledged Influence",
      summary: "A dying alien cosmic cop bequeaths an extraordinary power source to an ordinary Earthman, inducting him into an intergalactic peacekeeping corps—the unmistakable Silver Age DNA of Hal Jordan's Green Lantern Corps echoed directly in Richard Rider joining the Nova Corps. Nova differentiated itself by channeling gravimetric Xandarian Worldmind energy and balancing teenage humility early on."
    },
    {
      id: "brainiac-ultron",
      original: {
        id: "brainiac",
        name: "Brainiac",
        universe: "DC",
        firstAppearance: "Action Comics #242",
        year: 1958
      },
      inspired: {
        id: "ultron",
        name: "Ultron",
        universe: "Marvel",
        firstAppearance: "The Avengers #54",
        year: 1968
      },
      direction: "DC → Marvel",
      relationType: "Counterpart",
      summary: "DC's Brainiac established the chilling standard for hyper-intelligent alien/cybernetic collectors obsessed with perfection and bottling worlds. Ten years later, Marvel introduced Ultron—shifting the origin inward as Hank Pym's rogue Earth-born AI driven by Oedipal rage, relentless Adamantium upgrades, and existential contempt for humanity."
    },
    {
      id: "spider-man-blue-beetle",
      original: {
        id: "spider-man",
        name: "Spider Man",
        universe: "Marvel",
        firstAppearance: "Amazing Fantasy #15",
        year: 1962
      },
      inspired: {
        id: "blue-beetle-jaime",
        name: "Blue Beetle (Jaime Reyes)",
        universe: "DC",
        firstAppearance: "Infinite Crisis #3",
        year: 2006
      },
      direction: "Marvel → DC",
      relationType: "Counterpart",
      summary: "Marvel's Spider Man revolutionized teen superheroes by juggling high school, family warmth, wisecracks, and overwhelming responsibility. DC's modern reboot of Blue Beetle with Jaime Reyes openly captured that heartfelt teenage everyman energy—updating it with a snarky, sentient alien Scarab weapon glued permanently to his spine."
    }
  ];

  // Ensure every consumer can access the database safely without altering characters
  window.BATTLE_HUB_DATA = window.BATTLE_HUB_DATA || {};
  window.BATTLE_HUB_DATA.inspiredPairs = inspiredPairs;

  // Brief non-roster honorable mentions for historical completeness
  window.BATTLE_HUB_DATA.inspiredHonorableMentions = [
    "Swamp Thing (DC, Jul 1971) & Man-Thing (Marvel, May 1971) — famous near-simultaneous muck-monster debuts created by roommates Len Wein and Gerry Conway.",
    "Catwoman (DC, 1940) → Black Cat (Marvel, 1979) — agile feline burglar & complex romantic foil archetype.",
    "The Flash (DC, 1940/1956) → Quicksilver (Marvel, 1964) — iconic flagship super-speedsters.",
    "Plastic Man (DC, 1941) → Mister Fantastic (Marvel, 1961) — elastic, stretching hero pioneers."
  ];
})();
