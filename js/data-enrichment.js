/* ==========================================================================
   MARVEL vs DC BATTLE HUB — CREDIBILITY SOURCES, KEY ISSUES & BEST MEDIA
   --------------------------------------------------------------------------
   Enriches every character (142) and every weapon (24) with:
   - `sources`: genuine reference links (Marvel.com, DC.com, Fandom Wikis,
     Wikipedia, Comic Vine) opened safely with target="_blank" rel="noopener noreferrer"
   - `keyIssues`: exact comic runs, arcs, movies & series citations
   - `bestAppearances`: compact "Must-Watch & Must-Read" titles-only lists
     across Comics, Movies, TV Shows / Series, Animated, and Video Games
     (only non-empty categories are populated/shown).
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.BATTLE_HUB_DATA;
  if (!DATA) return;

  function wikiEncode(slug) {
    return encodeURIComponent(String(slug || "").replace(/ /g, "_"))
      .replace(/%2F/g, "/")
      .replace(/%28/g, "(")
      .replace(/%29/g, ")")
      .replace(/%27/g, "'")
      .replace(/%2C/g, ",");
  }

  /* ---------- Curated Official Portal & Best Appearances Overrides ---------- */
  const CHAR_OFFICIAL = {
    superman: {
      official: "https://www.dc.com/characters/superman",
      wiki: "https://en.wikipedia.org/wiki/Superman",
      fandom: "https://dc.fandom.com/wiki/Superman_(Clark_Kent)",
      keyIssues: ["Action Comics #1 (1938)", "All-Star Superman (2005–2008)", "Final Crisis: Superman Beyond #1–2", "Kingdom Come (1996)", "Superman: Birthright"],
      media: {
        comics: ["All-Star Superman", "Superman for All Seasons", "Kingdom Come", "Red Son", "Final Crisis: Superman Beyond"],
        movies: ["Superman (1978)", "Man of Steel (2013)", "Zack Snyder's Justice League"],
        tvSeries: ["Smallville", "Superman & Lois"],
        animated: ["Superman: The Animated Series", "Justice League Unlimited", "My Adventures with Superman", "All-Star Superman (2011)"],
        games: ["Injustice: Gods Among Us", "Injustice 2", "DC Universe Online"]
      }
    },
    batman: {
      official: "https://www.dc.com/characters/batman",
      wiki: "https://en.wikipedia.org/wiki/Batman",
      fandom: "https://dc.fandom.com/wiki/Batman_(Bruce_Wayne)",
      keyIssues: ["Detective Comics #27 (1939)", "Batman: Year One (1987)", "JLA: Tower of Babel (2000)", "Justice League Vol. 4 #24–25 (Final Batsuit)", "The Dark Knight Returns"],
      media: {
        comics: ["Batman: Year One", "The Long Halloween", "The Dark Knight Returns", "Court of Owls", "Hush"],
        movies: ["The Dark Knight (2008)", "The Batman (2022)", "Batman Begins (2005)", "Batman (1989)"],
        tvSeries: ["Batman (1966)", "Gotham"],
        animated: ["Batman: The Animated Series", "Mask of the Phantasm", "Under the Red Hood", "Justice League Unlimited"],
        games: ["Batman: Arkham Asylum", "Batman: Arkham City", "Batman: Arkham Knight", "Injustice 2"]
      }
    },
    "wonder-woman": {
      official: "https://www.dc.com/characters/wonder-woman",
      wiki: "https://en.wikipedia.org/wiki/Wonder_Woman",
      fandom: "https://dc.fandom.com/wiki/Wonder_Woman_(Diana_Prince)",
      keyIssues: ["All Star Comics #8 (1941)", "Wonder Woman: The Hiketeia", "Dark Nights: Death Metal #7 (2021)", "New 52 Wonder Woman (Azzarello)"],
      media: {
        comics: ["Wonder Woman: Year One", "Gods and Mortals", "The Hiketeia", "Spirit of Truth", "Dark Nights: Death Metal"],
        movies: ["Wonder Woman (2017)", "Zack Snyder's Justice League"],
        tvSeries: ["Wonder Woman (1975)"],
        animated: ["Justice League Unlimited", "Wonder Woman (2009)", "Justice League: War"],
        games: ["Injustice: Gods Among Us", "Injustice 2", "MultiVersus"]
      }
    },
    "green-lantern": {
      official: "https://www.dc.com/characters/green-lantern",
      wiki: "https://en.wikipedia.org/wiki/Hal_Jordan",
      fandom: "https://dc.fandom.com/wiki/Green_Lantern_(Hal_Jordan)",
      keyIssues: ["Showcase #22 (1959)", "Sinestro Corps War (2007)", "Blackest Night (2009–2010)", "Darkseid War: Green Lantern #1"],
      media: {
        comics: ["Green Lantern: Secret Origin", "Sinestro Corps War", "Blackest Night", "Green Lantern: Rebirth"],
        movies: ["Green Lantern (2011)"],
        animated: ["Green Lantern: First Flight", "Green Lantern: The Animated Series", "Justice League: Doom"],
        games: ["Injustice: Gods Among Us", "Injustice 2", "LEGO Batman 3"]
      }
    },
    "john-constantine": {
      official: "https://www.dc.com/characters/john-constantine",
      wiki: "https://en.wikipedia.org/wiki/John_Constantine",
      fandom: "https://dc.fandom.com/wiki/John_Constantine_(New_Earth)",
      keyIssues: ["Swamp Thing #37 (1985)", "Hellblazer: Dangerous Habits #41–46", "Hellblazer #188–249", "Justice League Dark (2018)"],
      media: {
        comics: ["Hellblazer: Dangerous Habits", "Original Sins", "All His Engines", "Justice League Dark (Tynion)"],
        movies: ["Constantine (2005)"],
        tvSeries: ["Constantine (2014)", "Legends of Tomorrow", "The Sandman"],
        animated: ["Justice League Dark (2017)", "City of Demons", "Apokolips War"],
        games: ["DC Universe Online", "Injustice (Mobile)"]
      }
    },
    darkseid: {
      official: "https://www.dc.com/characters/darkseid",
      wiki: "https://en.wikipedia.org/wiki/Darkseid",
      fandom: "https://dc.fandom.com/wiki/Darkseid_(Prime_Earth)",
      keyIssues: ["Superman's Pal Jimmy Olsen #134 (1970)", "Final Crisis #1–7 (2008–2009)", "Justice League: Darkseid War", "Infinite Frontier #0 (2021)"],
      media: {
        comics: ["Jack Kirby's Fourth World", "The Great Darkness Saga", "Final Crisis", "Darkseid War", "Rock of Ages"],
        movies: ["Zack Snyder's Justice League"],
        tvSeries: ["Smallville (Season 10)"],
        animated: ["Superman: The Animated Series", "Justice League Unlimited", "Superman/Batman: Apocalypse", "Justice League: War"],
        games: ["Injustice 2", "LEGO DC Super-Villains", "DC Universe Online"]
      }
    },
    joker: {
      official: "https://www.dc.com/characters/the-joker",
      wiki: "https://en.wikipedia.org/wiki/Joker_(character)",
      fandom: "https://dc.fandom.com/wiki/Joker_(Prime_Earth)",
      keyIssues: ["Batman #1 (1940)", "The Killing Joke (1988)", "Superman: Emperor Joker (2000)", "Batman: Endgame (2015)"],
      media: {
        comics: ["The Killing Joke", "The Man Who Laughs", "A Death in the Family", "Endgame", "Emperor Joker"],
        movies: ["The Dark Knight (2008)", "Joker (2019)", "Batman (1989)"],
        tvSeries: ["Batman (1966)", "Gotham"],
        animated: ["Batman: The Animated Series", "Mask of the Phantasm", "Batman Beyond: Return of the Joker", "Harley Quinn"],
        games: ["Batman: Arkham Asylum", "Batman: Arkham City", "Injustice 2", "Mortal Kombat 11"]
      }
    },
    "lex-luthor": {
      official: "https://www.dc.com/characters/lex-luthor",
      wiki: "https://en.wikipedia.org/wiki/Lex_Luthor",
      fandom: "https://dc.fandom.com/wiki/Lex_Luthor_(Prime_Earth)",
      keyIssues: ["Action Comics #23 (1940)", "Lex Luthor: Man of Steel", "Forever Evil (2013–2014)", "Justice League Vol. 4 #25–39"],
      media: {
        comics: ["Lex Luthor: Man of Steel", "All-Star Superman", "Forever Evil", "Superman: Red Son", "Black Ring"],
        movies: ["Superman (1978)", "Batman v Superman (2016)"],
        tvSeries: ["Smallville", "Superman & Lois"],
        animated: ["Superman: The Animated Series", "Justice League Unlimited", "Young Justice", "All-Star Superman"],
        games: ["Injustice: Gods Among Us", "LEGO DC Super-Villains", "DC Universe Online"]
      }
    },
    doomsday: {
      official: "https://www.dc.com/characters/doomsday",
      wiki: "https://en.wikipedia.org/wiki/Doomsday_(DC_Comics)",
      fandom: "https://dc.fandom.com/wiki/Doomsday_(Prime_Earth)",
      keyIssues: ["Superman: The Man of Steel #18 (1992)", "The Death of Superman (1992)", "Hunter/Prey (1994)", "Superman Vol. 6 #19–20 (2024)"],
      media: {
        comics: ["The Death of Superman", "Superman/Doomsday: Hunter/Prey", "Our Worlds at War", "Time Trapper Doomsday"],
        movies: ["Batman v Superman (2016)"],
        tvSeries: ["Smallville", "Krypton", "Superman & Lois"],
        animated: ["The Death of Superman (2018)", "Superman: Doomsday (2007)", "Justice League Unlimited"],
        games: ["Injustice: Gods Among Us", "DC Universe Online", "LEGO Batman 3"]
      }
    },
    thor: {
      official: "https://www.marvel.com/characters/thor-thor-odinson",
      wiki: "https://en.wikipedia.org/wiki/Thor_(Marvel_Comics)",
      fandom: "https://marvel.fandom.com/wiki/Thor_Odinson_(Earth-616)",
      keyIssues: ["Journey into Mystery #83 (1962)", "Thor Vol. 2 #80–85 (Rune King)", "Thor: God of Thunder (Aaron)", "Immortal Thor (2023)"],
      media: {
        comics: ["Thor: God of Thunder (God Butcher)", "Ragnarok (Rune King)", "Simonson's Thor", "Immortal Thor", "War of the Realms"],
        movies: ["Thor (2011)", "Thor: Ragnarok (2017)", "Avengers: Infinity War (2018)", "Avengers: Endgame (2019)"],
        animated: ["Avengers: Earth's Mightiest Heroes", "What If...?", "Hulk vs. Thor"],
        games: ["Marvel's Avengers", "Marvel Ultimate Alliance 3", "Marvel Rivals"]
      }
    },
    "iron-man": {
      official: "https://www.marvel.com/characters/iron-man-tony-stark",
      wiki: "https://en.wikipedia.org/wiki/Iron_Man",
      fandom: "https://marvel.fandom.com/wiki/Anthony_Stark_(Earth-616)",
      keyIssues: ["Tales of Suspense #39 (1963)", "Iron Man: Extremis (2005)", "Civil War (2006)", "Iron Man Vol. 6 #14–19 (Iron God)"],
      media: {
        comics: ["Demon in a Bottle", "Extremis", "Armor Wars", "Civil War", "Invincible Iron Man (Fraction)"],
        movies: ["Iron Man (2008)", "The Avengers (2012)", "Captain America: Civil War (2016)", "Avengers: Endgame (2019)"],
        animated: ["Avengers: Earth's Mightiest Heroes", "Iron Man: Armored Adventures", "What If...?"],
        games: ["Marvel's Iron Man VR", "Marvel vs. Capcom 3", "Marvel Rivals", "Marvel's Midnight Suns"]
      }
    },
    hulk: {
      official: "https://www.marvel.com/characters/hulk-bruce-banner",
      wiki: "https://en.wikipedia.org/wiki/Hulk",
      fandom: "https://marvel.fandom.com/wiki/Bruce_Banner_(Earth-616)",
      keyIssues: ["The Incredible Hulk #1 (1962)", "Planet Hulk (2006)", "World War Hulk (2007)", "Immortal Hulk #25 (2019)"],
      media: {
        comics: ["Planet Hulk", "World War Hulk", "Immortal Hulk", "Future Imperfect", "Hulk: Gray"],
        movies: ["The Incredible Hulk (2008)", "The Avengers (2012)", "Thor: Ragnarok (2017)"],
        tvSeries: ["The Incredible Hulk (1978)", "She-Hulk: Attorney at Law"],
        animated: ["Avengers: Earth's Mightiest Heroes", "Planet Hulk (2010)", "Hulk vs. Wolverine"],
        games: ["The Incredible Hulk: Ultimate Destruction", "Marvel vs. Capcom 3", "Marvel Rivals"]
      }
    },
    "spider-man": {
      official: "https://www.marvel.com/characters/spider-man-peter-parker",
      wiki: "https://en.wikipedia.org/wiki/Spider-Man",
      fandom: "https://marvel.fandom.com/wiki/Peter_Parker_(Earth-616)",
      keyIssues: ["Amazing Fantasy #15 (1962)", "Amazing Spider-Man #327–329 (Cosmic)", "Kraven's Last Hunt", "Spider-Verse (2014)"],
      media: {
        comics: ["Ultimate Spider-Man (Bendis)", "Kraven's Last Hunt", "Spider-Man: Blue", "The Night Gwen Stacy Died", "Spider-Verse"],
        movies: ["Spider-Man 2 (2004)", "Spider-Man: Homecoming", "Spider-Man: No Way Home (2021)", "Into the Spider-Verse"],
        animated: ["Spider-Man: The Animated Series (1994)", "The Spectacular Spider-Man", "Your Friendly Neighborhood Spider-Man"],
        games: ["Marvel's Spider-Man (2018)", "Marvel's Spider-Man 2 (2023)", "Ultimate Spider-Man (2005)", "Marvel Rivals"]
      }
    },
    "scarlet-witch": {
      official: "https://www.marvel.com/characters/scarlet-witch-wanda-maximoff",
      wiki: "https://en.wikipedia.org/wiki/Scarlet_Witch",
      fandom: "https://marvel.fandom.com/wiki/Wanda_Maximoff_(Earth-616)",
      keyIssues: ["X-Men #4 (1964)", "House of M #1–8 (2005)", "Darkhold Omega (2021)", "Scarlet Witch (Robinson & Orlando)"],
      media: {
        comics: ["House of M", "Avengers Disassembled", "The Vision & The Scarlet Witch", "Scarlet Witch (2015)", "Darkhold"],
        movies: ["Avengers: Age of Ultron", "Doctor Strange in the Multiverse of Madness"],
        tvSeries: ["WandaVision (2021)"],
        animated: ["X-Men: Evolution", "Wolverine and the X-Men", "What If...?"],
        games: ["Marvel's Midnight Suns", "Marvel Rivals", "Marvel Ultimate Alliance 3"]
      }
    },
    "doctor-doom": {
      official: "https://www.marvel.com/characters/doctor-doom-victor-von-doom",
      wiki: "https://en.wikipedia.org/wiki/Doctor_Doom",
      fandom: "https://marvel.fandom.com/wiki/Victor_von_Doom_(Earth-616)",
      keyIssues: ["Fantastic Four #5 (1961)", "Books of Doom (2005)", "Secret Wars #1–9 (2015)", "One World Under Doom (2025)"],
      media: {
        comics: ["Secret Wars (2015)", "Books of Doom", "Triumph and Torment", "Secret Wars (1984)", "Infamous Iron Man"],
        movies: ["Fantastic Four (2005)"],
        animated: ["Avengers: Earth's Mightiest Heroes", "Fantastic Four: World's Greatest Heroes"],
        games: ["Marvel vs. Capcom 3", "Marvel Ultimate Alliance", "Marvel Rivals", "Fortnite (Chapter 5)"]
      }
    },
    thanos: {
      official: "https://www.marvel.com/characters/thanos",
      wiki: "https://en.wikipedia.org/wiki/Thanos",
      fandom: "https://marvel.fandom.com/wiki/Thanos_(Earth-616)",
      keyIssues: ["Iron Man #55 (1973)", "The Infinity Gauntlet #1–6 (1991)", "Marvel Universe: The End #1–6 (2003)", "Infinity (2013)", "Thanos Wins (2018)"],
      media: {
        comics: ["The Infinity Gauntlet", "Thanos Quest", "Infinity", "Thanos Wins", "Marvel Universe: The End"],
        movies: ["Avengers: Infinity War (2018)", "Avengers: Endgame (2019)"],
        animated: ["Avengers Assemble", "What If...?", "Guardians of the Galaxy"],
        games: ["Marvel vs. Capcom: Infinite", "Marvel Ultimate Alliance 3", "LEGO Marvel Super Heroes 2"]
      }
    },
    knull: {
      official: "https://www.marvel.com/characters/knull",
      wiki: "https://en.wikipedia.org/wiki/Knull_(comics)",
      fandom: "https://marvel.fandom.com/wiki/Knull_(Earth-616)",
      keyIssues: ["Venom Vol. 4 #3 (2018)", "King in Black #1–5 (2020–2021)", "Silver Surfer: Black (2019)"],
      media: {
        comics: ["Venom (Donny Cates)", "Silver Surfer: Black", "Absolute Carnage", "King in Black"],
        movies: ["Venom: The Last Dance (2024)"],
        games: ["Marvel Future Fight", "Marvel Snap", "Marvel Contest of Champions"]
      }
    },
    loki: {
      official: "https://www.marvel.com/characters/loki",
      wiki: "https://en.wikipedia.org/wiki/Loki_(Marvel_Comics)",
      fandom: "https://marvel.fandom.com/wiki/Loki_Laufeyson_(Earth-616)",
      keyIssues: ["Journey into Mystery #85 (1962)", "Loki: Agent of Asgard #14–17 (2015)", "Defenders: Beyond (2022)", "Thor & Loki: Blood Brothers"],
      media: {
        comics: ["Loki: Agent of Asgard", "Journey into Mystery (Gillen)", "Vote Loki", "Defenders: Beyond"],
        movies: ["The Avengers (2012)", "Thor: Ragnarok (2017)"],
        tvSeries: ["Loki (Seasons 1 & 2)"],
        animated: ["Avengers: Earth's Mightiest Heroes", "What If...?"],
        games: ["Marvel Rivals", "LEGO Marvel Super Heroes", "Marvel Snap"]
      }
    },
    magneto: {
      official: "https://www.marvel.com/characters/magneto-max-eisenhardt",
      wiki: "https://en.wikipedia.org/wiki/Magneto_(Marvel_Comics)",
      fandom: "https://marvel.fandom.com/wiki/Max_Eisenhardt_(Earth-616)",
      keyIssues: ["X-Men #1 (1963)", "Fatal Attractions (1993)", "Magneto Testament", "X-Men: Red Vol. 2 (2022)"],
      media: {
        comics: ["Magneto Testament", "Fatal Attractions", "House of M", "X-Men: Red (Ewing)", "God Loves, Man Kills"],
        movies: ["X-Men (2000)", "X2 (2003)", "X-Men: First Class (2011)", "Days of Future Past (2014)"],
        animated: ["X-Men: The Animated Series", "X-Men '97 (2024)", "Wolverine and the X-Men"],
        games: ["Marvel vs. Capcom 3", "Marvel Rivals", "X-Men Legends II"]
      }
    },
    "reverse-flash": {
      official: "https://www.dc.com/characters/reverse-flash",
      wiki: "https://en.wikipedia.org/wiki/Eobard_Thawne",
      fandom: "https://dc.fandom.com/wiki/Eobard_Thawne_(Prime_Earth)",
      keyIssues: ["The Flash #139 (1963)", "Flashpoint #1–5 (2011)", "The Flash: Rebirth (2009)", "The Button (2017)"],
      media: {
        comics: ["The Return of Barry Allen", "The Flash: Rebirth", "Flashpoint", "The Button", "Finish Line"],
        tvSeries: ["The Flash (CW)", "Legends of Tomorrow"],
        animated: ["Justice League: The Flashpoint Paradox (2013)", "Suicide Squad: Hell to Pay"],
        games: ["Injustice 2", "LEGO DC Super-Villains", "DC Universe Online"]
      }
    },
    "miles-morales": {
      official: "https://www.marvel.com/characters/spider-man-miles-morales",
      wiki: "https://en.wikipedia.org/wiki/Miles_Morales",
      fandom: "https://marvel.fandom.com/wiki/Miles_Morales_(Earth-1610)",
      keyIssues: ["Ultimate Fallout #4 (2011)", "Secret Wars (2015)", "Spider-Geddon #5 (2018)", "Miles Morales: Spider-Man (Ziglar)"],
      media: {
        comics: ["Ultimate Comics Spider-Man", "Spider-Men", "Spider-Geddon", "Miles Morales: Spider-Man (Ahmed/Ziglar)"],
        movies: ["Spider-Man: Into the Spider-Verse (2018)", "Spider-Man: Across the Spider-Verse (2023)"],
        animated: ["Ultimate Spider-Man", "Spidey and His Amazing Friends"],
        games: ["Marvel's Spider-Man: Miles Morales (2020)", "Marvel's Spider-Man 2 (2023)"]
      }
    },
    "captain-america": {
      official: "https://www.marvel.com/characters/captain-america-steve-rogers",
      wiki: "https://en.wikipedia.org/wiki/Captain_America",
      fandom: "https://marvel.fandom.com/wiki/Steven_Rogers_(Earth-616)",
      keyIssues: ["Captain America Comics #1 (1941)", "The Winter Soldier (Brubaker)", "Civil War (2006)", "Fear Itself #7"],
      media: {
        comics: ["Captain America: The Winter Soldier", "Civil War", "Man Out of Time", "Infinity"],
        movies: ["Captain America: The First Avenger", "The Winter Soldier (2014)", "Civil War (2016)", "Avengers: Endgame (2019)"],
        animated: ["Avengers: Earth's Mightiest Heroes", "What If...?"],
        games: ["Marvel Rivals", "Marvel's Avengers", "Marvel Ultimate Alliance 3"]
      }
    },
    "doctor-strange": {
      official: "https://www.marvel.com/characters/doctor-strange-stephen-strange",
      wiki: "https://en.wikipedia.org/wiki/Doctor_Strange",
      fandom: "https://marvel.fandom.com/wiki/Stephen_Strange_(Earth-616)",
      keyIssues: ["Strange Tales #110 (1963)", "Doctor Strange & Doctor Doom: Triumph and Torment", "The Oath (2006)", "New Avengers (2015)"],
      media: {
        comics: ["The Oath", "Triumph and Torment", "Doctor Strange: The Way of the Weird", "Strange Tales (Ditko)"],
        movies: ["Doctor Strange (2016)", "Avengers: Infinity War (2018)", "Multiverse of Madness (2022)"],
        animated: ["What If...?", "Doctor Strange: The Sorcerer Supreme (2007)"],
        games: ["Marvel's Midnight Suns", "Marvel Rivals", "Marvel vs. Capcom 3"]
      }
    },
    sentry: {
      official: "https://www.marvel.com/characters/sentry-robert-reynolds",
      wiki: "https://en.wikipedia.org/wiki/Sentry_(Robert_Reynolds)",
      fandom: "https://marvel.fandom.com/wiki/Robert_Reynolds_(Earth-616)",
      keyIssues: ["The Sentry #1–5 (2000)", "World War Hulk #5", "Siege #1–4 (2010)", "Sentry Vol. 3 #5 (2018)"],
      media: {
        comics: ["The Sentry (Jenkins)", "New Avengers", "Dark Avengers", "Siege", "Sentry (Lemire)"],
        movies: ["Thunderbolts* (2025)"],
        games: ["Marvel Contest of Champions", "Marvel Future Fight", "Marvel Snap"]
      }
    },
    galactus: {
      official: "https://www.marvel.com/characters/galactus",
      wiki: "https://en.wikipedia.org/wiki/Galactus",
      fandom: "https://marvel.fandom.com/wiki/Galan_(Earth-616)",
      keyIssues: ["Fantastic Four #48–50 (1966)", "Ultimates Vol. 2 (Lifebringer)", "Annihilation (2006)"],
      media: {
        comics: ["The Coming of Galactus (FF #48–50)", "Ultimates (Ewing)", "Silver Surfer: Parable", "Annihilation"],
        movies: ["The Fantastic Four: First Steps (2025)"],
        animated: ["Silver Surfer (1998)", "Avengers: Earth's Mightiest Heroes"],
        games: ["LEGO Marvel Super Heroes", "Marvel Ultimate Alliance", "Marvel Snap"]
      }
    },
    deadpool: {
      official: "https://www.marvel.com/characters/deadpool-wade-wilson",
      wiki: "https://en.wikipedia.org/wiki/Deadpool",
      fandom: "https://marvel.fandom.com/wiki/Wade_Wilson_(Earth-616)",
      keyIssues: ["New Mutants #98 (1991)", "Deadpool Kills the Marvel Universe", "Uncanny X-Force (Remender)"],
      media: {
        comics: ["Cable & Deadpool", "Uncanny X-Force", "The Good, the Bad and the Ugly", "Deadpool Kills the Marvel Universe"],
        movies: ["Deadpool (2016)", "Deadpool 2 (2018)", "Deadpool & Wolverine (2024)"],
        animated: ["Hulk vs. Wolverine", "Ultimate Spider-Man"],
        games: ["Deadpool (2013)", "Marvel's Midnight Suns", "Marvel vs. Capcom 3"]
      }
    },
    wolverine: {
      official: "https://www.marvel.com/characters/wolverine-james-howlett",
      wiki: "https://en.wikipedia.org/wiki/Wolverine_(character)",
      fandom: "https://marvel.fandom.com/wiki/James_Howlett_(Earth-616)",
      keyIssues: ["Incredible Hulk #181 (1974)", "Weapon X (1991)", "Old Man Logan (2008)", "Thor Vol. 5 #5–6 (Phoenix)"],
      media: {
        comics: ["Weapon X", "Old Man Logan", "Wolverine (Claremont/Miller)", "Uncanny X-Force"],
        movies: ["X2 (2003)", "Logan (2017)", "Deadpool & Wolverine (2024)"],
        animated: ["X-Men: The Animated Series", "X-Men '97", "Wolverine and the X-Men"],
        games: ["X-Men Origins: Wolverine", "Marvel's Midnight Suns", "Marvel Rivals"]
      }
    },
    "flash-barry": {
      official: "https://www.dc.com/characters/the-flash",
      wiki: "https://en.wikipedia.org/wiki/Barry_Allen",
      fandom: "https://dc.fandom.com/wiki/Flash_(Barry_Allen)",
      keyIssues: ["Showcase #4 (1956)", "Crisis on Infinite Earths #8", "Flashpoint #1–5 (2011)", "Darkseid War (2015)"],
      media: {
        comics: ["The Flash: Rebirth", "Flashpoint", "The Button", "The Dastardly Death of the Rogues"],
        movies: ["Zack Snyder's Justice League", "The Flash (2023)"],
        tvSeries: ["The Flash (CW)", "The Flash (1990)"],
        animated: ["Justice League: The Flashpoint Paradox", "Young Justice", "Justice League: Doom"],
        games: ["Injustice: Gods Among Us", "Injustice 2", "DC Universe Online"]
      }
    },
    "flash-wally": {
      official: "https://www.dc.com/characters/wally-west",
      wiki: "https://en.wikipedia.org/wiki/Wally_West",
      fandom: "https://dc.fandom.com/wiki/Flash_(Wally_West)",
      keyIssues: ["The Flash #110 (1959)", "The Return of Barry Allen", "Terminal Velocity", "Flash Forward #6 (Mobius Chair)"],
      media: {
        comics: ["The Return of Barry Allen", "Terminal Velocity", "DC Universe: Rebirth", "The Flash (Adams)"],
        tvSeries: ["The Flash (CW)"],
        animated: ["Justice League Unlimited", "Young Justice"],
        games: ["DC Universe Online", "LEGO DC Super-Villains"]
      }
    },
    deathstroke: {
      official: "https://www.dc.com/characters/deathstroke",
      wiki: "https://en.wikipedia.org/wiki/Deathstroke",
      fandom: "https://dc.fandom.com/wiki/Slade_Wilson_(Prime_Earth)",
      keyIssues: ["New Teen Titans #2 (1980)", "The Judas Contract (1984)", "Identity Crisis #3", "Deathstroke Rebirth (Priest)"],
      media: {
        comics: ["The Judas Contract", "Deathstroke (Christopher Priest)", "Identity Crisis", "Dark Crisis"],
        movies: ["Zack Snyder's Justice League (cameo)"],
        tvSeries: ["Arrow (Season 2)", "Titans"],
        animated: ["Teen Titans (2003)", "Teen Titans: The Judas Contract", "Son of Batman"],
        games: ["Batman: Arkham Origins", "Injustice: Gods Among Us", "Batman: Arkham Knight"]
      }
    },
    "superboy-prime": {
      official: "https://www.dc.com/characters/superboy-prime",
      wiki: "https://en.wikipedia.org/wiki/Superboy-Prime",
      fandom: "https://dc.fandom.com/wiki/Kal-El_(Earth-Prime)",
      keyIssues: ["DC Comics Presents #87 (1985)", "Infinite Crisis #1–7 (2005)", "Sinestro Corps War", "Death Metal: Secret Origin (2020)"],
      media: {
        comics: ["Infinite Crisis", "Sinestro Corps War", "Legion of 3 Worlds", "Dark Nights: Death Metal: Secret Origin"],
        games: ["DC Universe Online", "Injustice (Mobile)"]
      }
    },
    "beta-ray-bill": {
      official: "https://www.marvel.com/characters/beta-ray-bill",
      wiki: "https://en.wikipedia.org/wiki/Beta_Ray_Bill",
      fandom: "https://marvel.fandom.com/wiki/Beta_Ray_Bill_(Earth-616)",
      keyIssues: ["Thor #337–340 (1983)", "Stormbreaker: The Saga of Beta Ray Bill", "Beta Ray Bill: Argent Star (2021)"],
      media: {
        comics: ["The Ballad of Beta Ray Bill", "Annihilators", "Beta Ray Bill: Argent Star"],
        animated: ["Avengers: Earth's Mightiest Heroes", "Planet Hulk (2010)"],
        games: ["Marvel Ultimate Alliance", "LEGO Marvel Super Heroes 2", "Marvel Snap"]
      }
    },
    "she-hulk": {
      official: "https://www.marvel.com/characters/she-hulk-jennifer-walters",
      wiki: "https://en.wikipedia.org/wiki/She-Hulk",
      fandom: "https://marvel.fandom.com/wiki/Jennifer_Walters_(Earth-616)",
      keyIssues: ["Savage She-Hulk #1 (1980)", "Sensational She-Hulk (Byrne)", "She-Hulk (Dan Slott)"],
      media: {
        comics: ["The Sensational She-Hulk (Byrne)", "She-Hulk (Slott)", "She-Hulk (Soule)", "She-Hulk (Rowell)"],
        tvSeries: ["She-Hulk: Attorney at Law (2022)"],
        animated: ["Hulk and the Agents of S.M.A.S.H.", "Fantastic Four: World's Greatest Heroes"],
        games: ["Marvel vs. Capcom 3", "LEGO Marvel Super Heroes", "Marvel Snap"]
      }
    },
    rogue: {
      official: "https://www.marvel.com/characters/rogue-anna-marie",
      wiki: "https://en.wikipedia.org/wiki/Rogue_(Marvel_Comics)",
      fandom: "https://marvel.fandom.com/wiki/Rogue_(Anna_Marie)_(Earth-616)",
      keyIssues: ["Avengers Annual #10 (1981)", "Uncanny X-Men #171", "Uncanny Avengers #21 (2014)", "Mr. and Mrs. X"],
      media: {
        comics: ["Uncanny Avengers", "Mr. and Mrs. X", "X-Men: Legacy", "Uncanny X-Men (2024)"],
        movies: ["X-Men (2000)", "X2 (2003)", "Days of Future Past (Rogue Cut)"],
        animated: ["X-Men: The Animated Series", "X-Men '97 (2024)", "X-Men: Evolution"],
        games: ["X-Men vs. Street Fighter", "Marvel vs. Capcom 2", "Marvel Snap"]
      }
    },
    spectre: {
      official: "https://www.dc.com/characters/the-spectre",
      wiki: "https://en.wikipedia.org/wiki/Spectre_(DC_Comics)",
      fandom: "https://dc.fandom.com/wiki/Spectre",
      keyIssues: ["More Fun Comics #52 (1940)", "Crisis on Infinite Earths #10", "Kingdom Come (1996)", "Day of Vengeance (2005)"],
      media: {
        comics: ["The Spectre (Ostrander)", "Kingdom Come", "Crisis on Infinite Earths", "Day of Vengeance"],
        tvSeries: ["Crisis on Infinite Earths (Arrowverse)"],
        animated: ["DC Showcase: The Spectre (2010)", "Batman: The Brave and the Bold"],
        games: ["DC Universe Online", "LEGO DC Super-Villains"]
      }
    }
  };

  /* ---------- Exact Wiki Slug Helper for Auto-Enrichment ---------- */
  function buildDefaultCharSources(c) {
    const cleanName = c.name.replace(/\([^)]*\)/g, "").split("/")[0].trim();
    const wikiSlug = wikiEncode(cleanName);
    const fandomHost = c.universe === "Marvel" ? "https://marvel.fandom.com/wiki/" : "https://dc.fandom.com/wiki/";
    const comicVineQuery = encodeURIComponent(cleanName);
    const officialSearch =
      c.universe === "Marvel"
        ? `https://www.marvel.com/search?limit=20&query=${comicVineQuery}&offset=0&content_type=characters`
        : `https://www.dc.com/search?q=${comicVineQuery}`;

    const base = [
      { label: `${c.universe}.com Profile`, site: c.universe === "Marvel" ? "Marvel.com" : "DC.com", url: officialSearch },
      { label: `${c.universe} Database (Fandom)`, site: "Fandom Wiki", url: `${fandomHost}${wikiSlug}` },
      { label: `Wikipedia: ${cleanName}`, site: "Wikipedia", url: `https://en.wikipedia.org/wiki/${wikiSlug}` },
      { label: `Comic Vine: ${cleanName}`, site: "Comic Vine", url: `https://comicvine.gamespot.com/search/?q=${comicVineQuery}&indices=character` }
    ];

    const override = CHAR_OFFICIAL[c.id];
    if (override) {
      base[0] = { label: `${c.universe}.com Official`, site: c.universe === "Marvel" ? "Marvel.com" : "DC.com", url: override.official };
      base[1] = { label: `${c.universe} Database (Fandom)`, site: "Fandom Wiki", url: override.fandom };
      base[2] = { label: `Wikipedia: ${cleanName}`, site: "Wikipedia", url: override.wiki };
    }
    return base;
  }

  function parseKeyIssuesFromText(c) {
    const issues = [];
    if (c.origin && c.origin.sourceMedia) {
      c.origin.sourceMedia
        .replace(/^[^·]+·\s*/i, "")
        .split(/\s*&\s*|\s*,\s*/)
        .map((s) => s.trim())
        .filter((s) => s.length >= 3)
        .forEach((s) => issues.push(s));
    }
    if (c.strongestForm && c.strongestForm.source) {
      c.strongestForm.source
        .split(/\s*&\s*/)
        .map((s) => s.trim())
        .filter((s) => s.length >= 3)
        .forEach((s) => {
          if (!issues.includes(s)) issues.push(s);
        });
    }
    return issues.slice(0, 6);
  }

  function deriveBestAppearances(c) {
    const ov = CHAR_OFFICIAL[c.id];
    if (ov && ov.media) return ov.media;

    const media = {};
    const srcText = `${c.origin.sourceMedia || ""} ${c.strongestForm.source || ""}`;
    const comics = [];
    const movies = [];
    const tvSeries = [];
    const animated = [];
    const games = [];

    srcText
      .replace(/^[^·]+·\s*/i, "")
      .split(/\s*&\s*|\s*,\s*/)
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((entry) => {
        if (/animated|tas|x-men '97|what if|unlimited|young justice|teen titans|brave and the bold/i.test(entry)) {
          animated.push(entry);
        } else if (/series|cw |netflix|disney\+|hbo|show|wanda|loki|peacemaker|she-hulk|daredevil|ms\. marvel|penguin/i.test(entry)) {
          tvSeries.push(entry);
        } else if (/film|movie|trilogy|saga|mcu|dceu|dark knight|spider-verse|endgame|infinity war|ragnarok|love and thunder|quantumania|black adam|blue beetle|suicide squad|man of steel|the batman|the marvels/i.test(entry)) {
          movies.push(entry);
        } else if (/arkham|injustice|marvel vs|game/i.test(entry)) {
          games.push(entry);
        } else {
          comics.push(entry);
        }
      });

    if (c.strongestForm && c.strongestForm.source) {
      const sf = c.strongestForm.source.split("&")[0].trim();
      if (sf && !comics.includes(sf) && !/what if|mcu|series|film/i.test(sf)) {
        comics.push(sf);
      }
    }

    if (comics.length) media.comics = [...new Set(comics)].slice(0, 4);
    if (movies.length) media.movies = [...new Set(movies)].slice(0, 3);
    if (tvSeries.length) media.tvSeries = [...new Set(tvSeries)].slice(0, 3);
    if (animated.length) media.animated = [...new Set(animated)].slice(0, 3);
    if (games.length) media.games = [...new Set(games)].slice(0, 3);

    // Ensure major comics characters always have clean comic titles
    if (!media.comics && c.origin.sourceMedia) {
      media.comics = [c.origin.sourceMedia.replace(/^[^·]+·\s*/i, "").split("&")[0].trim()];
    }

    // Add reputable ensemble games for core DC/Marvel icons
    if (!media.games && c.tier !== "Street") {
      media.games =
        c.universe === "Marvel"
          ? ["Marvel Snap", "Marvel Future Fight"]
          : ["DC Universe Online"];
    } else if (!media.games) {
      media.games =
        c.universe === "Marvel"
          ? ["LEGO Marvel Super Heroes"]
          : ["LEGO DC Super-Villains"];
    }

    return media;
  }

  /* ---------- Enrich ALL Characters ---------- */
  (DATA.characters || []).forEach((c) => {
    const ov = CHAR_OFFICIAL[c.id];
    if (!Array.isArray(c.sources) || !c.sources.length) {
      c.sources = buildDefaultCharSources(c);
    }
    if (!Array.isArray(c.keyIssues) || !c.keyIssues.length) {
      c.keyIssues = ov && ov.keyIssues ? ov.keyIssues : parseKeyIssuesFromText(c);
    }
    if (!c.bestAppearances || !Object.keys(c.bestAppearances).length) {
      c.bestAppearances = deriveBestAppearances(c);
    }
  });

  /* ---------- Curated Weapon Sources & Key Issues ---------- */
  const WEAPON_META = {
    mjolnir: {
      wiki: "https://en.wikipedia.org/wiki/Mjolnir_(comics)",
      fandom: "https://marvel.fandom.com/wiki/Mjolnir",
      keyIssues: ["Journey into Mystery #83 (1962)", "Thor Vol. 1 #160–161", "Avengers: Endgame (2019)", "Fear Itself #7"]
    },
    stormbreaker: {
      wiki: "https://en.wikipedia.org/wiki/Stormbreaker_(comics)",
      fandom: "https://marvel.fandom.com/wiki/Stormbreaker",
      keyIssues: ["Thor #339 (1984)", "Avengers: Infinity War (2018)", "Beta Ray Bill: Argent Star"]
    },
    "infinity-gauntlet": {
      wiki: "https://en.wikipedia.org/wiki/Infinity_Gauntlet",
      fandom: "https://marvel.fandom.com/wiki/Infinity_Gauntlet_(Item)",
      keyIssues: ["The Infinity Gauntlet #1–6 (1991)", "Secret Wars #9 (2015)", "Avengers: Infinity War (2018)"]
    },
    "all-black-necrosword": {
      wiki: "https://en.wikipedia.org/wiki/All-Black_the_Necrosword",
      fandom: "https://marvel.fandom.com/wiki/All-Black_the_Necrosword",
      keyIssues: ["Thor: God of Thunder #2–11 (2012)", "Venom Vol. 4 #4 (2018)", "King in Black #1–5"]
    },
    "ultimate-nullifier": {
      wiki: "https://en.wikipedia.org/wiki/Ultimate_Nullifier",
      fandom: "https://marvel.fandom.com/wiki/Ultimate_Nullifier",
      keyIssues: ["Fantastic Four #50 (1966)", "Fantastic Four Vol. 3 #49 (Abraxas)"]
    },
    "twilight-sword": {
      wiki: "https://en.wikipedia.org/wiki/Twilight_Sword",
      fandom: "https://marvel.fandom.com/wiki/Twilight_(Sword)",
      keyIssues: ["Thor #337 (1983)", "Thor: Ragnarok (2017)", "Beta Ray Bill #5 (2021)"]
    },
    "cosmic-cube": {
      wiki: "https://en.wikipedia.org/wiki/Cosmic_Cube",
      fandom: "https://marvel.fandom.com/wiki/Cosmic_Cube",
      keyIssues: ["Tales of Suspense #79 (1966)", "Captain America: Steve Rogers (2016)", "The Avengers (2012)"]
    },
    "heart-of-the-universe": {
      fandom: "https://marvel.fandom.com/wiki/Heart_of_the_Universe",
      wiki: "https://en.wikipedia.org/wiki/Marvel_Universe:_The_End",
      keyIssues: ["Marvel Universe: The End #1–6 (2003)"]
    },
    "ebony-blade": {
      wiki: "https://en.wikipedia.org/wiki/Ebony_Blade",
      fandom: "https://marvel.fandom.com/wiki/Ebony_Blade",
      keyIssues: ["Black Knight #1 (1955)", "King in Black: Black Knight", "Eternals (2021)"]
    },
    "ten-rings": {
      wiki: "https://en.wikipedia.org/wiki/Ten_Rings",
      fandom: "https://marvel.fandom.com/wiki/Ten_Rings_(Makluan)",
      keyIssues: ["Tales of Suspense #50 (1964)", "Shang-Chi and the Legend of the Ten Rings (2021)"]
    },
    hofund: {
      fandom: "https://marvel.fandom.com/wiki/Hofund",
      wiki: "https://en.wikipedia.org/wiki/Heimdall_(character)",
      keyIssues: ["Journey into Mystery #85 (1962)", "War of the Realms #5 (2019)"]
    },
    "casket-ancient-winters": {
      fandom: "https://marvel.fandom.com/wiki/Casket_of_Ancient_Winters",
      wiki: "https://en.wikipedia.org/wiki/Thor_(film)",
      keyIssues: ["Thor #344–348 (1984)", "Thor (2011)"]
    },
    "anti-life-equation": {
      wiki: "https://en.wikipedia.org/wiki/Anti-Life_Equation",
      fandom: "https://dc.fandom.com/wiki/Anti-Life_Equation",
      keyIssues: ["Forever People #5 (1971)", "Final Crisis #3–6 (2008)", "DCeased (2019)"]
    },
    "mother-box": {
      wiki: "https://en.wikipedia.org/wiki/Mother_Box",
      fandom: "https://dc.fandom.com/wiki/Mother_Box",
      keyIssues: ["Forever People #1 (1971)", "Justice League: Darkseid War", "Zack Snyder's Justice League"]
    },
    "green-lantern-ring": {
      wiki: "https://en.wikipedia.org/wiki/Power_ring_(DC_Comics)",
      fandom: "https://dc.fandom.com/wiki/Green_Lantern_Ring",
      keyIssues: ["Showcase #22 (1959)", "Sinestro Corps War", "Blackest Night (2009)"]
    },
    "miracle-machine": {
      wiki: "https://en.wikipedia.org/wiki/Miracle_Machine",
      fandom: "https://dc.fandom.com/wiki/Miracle_Machine",
      keyIssues: ["Adventure Comics #367 (1968)", "Final Crisis #7 (2009)"]
    },
    "spear-of-destiny": {
      wiki: "https://en.wikipedia.org/wiki/Spear_of_Destiny_(DC_Comics)",
      fandom: "https://dc.fandom.com/wiki/Spear_of_Destiny",
      keyIssues: ["Weird War Tales #50 (1977)", "Day of Vengeance", "Legends of Tomorrow (Season 2)"]
    },
    "sword-of-superman": {
      fandom: "https://dc.fandom.com/wiki/Sword_of_Superman",
      wiki: "https://en.wikipedia.org/wiki/Superman_Annual",
      keyIssues: ["Superman Annual #10 (1984)"]
    },
    "lasso-and-godkiller": {
      wiki: "https://en.wikipedia.org/wiki/Lasso_of_Truth",
      fandom: "https://dc.fandom.com/wiki/Lasso_of_Truth",
      keyIssues: ["All Star Comics #8 (1941)", "Dark Nights: Death Metal #7 (2021)", "Deathstroke #7 (Godkiller)"]
    },
    "mobius-chair": {
      wiki: "https://en.wikipedia.org/wiki/Mobius_Chair",
      fandom: "https://dc.fandom.com/wiki/Mobius_Chair",
      keyIssues: ["New Gods #1 (1971)", "Justice League #42 (2015)", "Flash Forward #6 (2020)"]
    },
    "cosmic-rod": {
      wiki: "https://en.wikipedia.org/wiki/Cosmic_Rod",
      fandom: "https://dc.fandom.com/wiki/Cosmic_Staff",
      keyIssues: ["Adventure Comics #61 (1941)", "Starman #1–80", "Stargirl (CW Series)"]
    },
    "radion-bullet": {
      fandom: "https://dc.fandom.com/wiki/Radion",
      wiki: "https://en.wikipedia.org/wiki/Final_Crisis",
      keyIssues: ["Final Crisis #6 (2009)", "New Gods (Jack Kirby)"]
    },
    "trident-of-poseidon": {
      wiki: "https://en.wikipedia.org/wiki/Trident_of_Neptune",
      fandom: "https://dc.fandom.com/wiki/Trident_of_Neptune",
      keyIssues: ["Justice League #5 (New 52)", "Aquaman (2018 Film)"]
    },
    "nth-metal-mace": {
      wiki: "https://en.wikipedia.org/wiki/Nth_metal",
      fandom: "https://dc.fandom.com/wiki/Nth_Metal",
      keyIssues: ["Flash Comics #1 (1940)", "Dark Nights: Metal (2017)", "Justice League Unlimited"]
    }
  };

  /* ---------- Enrich ALL Weapons ---------- */
  (DATA.weapons || []).forEach((w) => {
    const meta = WEAPON_META[w.id];
    const query = encodeURIComponent(w.name.replace(/\([^)]*\)/g, "").trim());
    const fandomBase = w.universe === "Marvel" ? "https://marvel.fandom.com/wiki/" : "https://dc.fandom.com/wiki/";
    w.sources = [
      { label: `${w.universe} Database (Fandom)`, site: "Fandom Wiki", url: meta ? meta.fandom : `${fandomBase}${wikiEncode(w.name)}` },
      { label: `Wikipedia Reference`, site: "Wikipedia", url: meta ? meta.wiki : `https://en.wikipedia.org/wiki/${wikiEncode(w.name)}` },
      { label: `Comic Vine: ${w.name}`, site: "Comic Vine", url: `https://comicvine.gamespot.com/search/?q=${query}&indices=object` },
      {
        label: `${w.universe}.com Archive`,
        site: w.universe === "Marvel" ? "Marvel.com" : "DC.com",
        url: w.universe === "Marvel" ? `https://www.marvel.com/search?query=${query}` : `https://www.dc.com/search?q=${query}`
      }
    ];
    w.keyIssues =
      meta && meta.keyIssues
        ? meta.keyIssues
        : [w.origin.sourceMedia, w.greatestFeat.source].filter(Boolean);

    const ws = w.stats || {};
    const wOvr = ((ws.destructivePower || 0) + (ws.versatility || 0) + (ws.durability || 0) + (ws.cosmicScale || 0)) / 4;
    if ((ws.cosmicScale || 0) >= 96 || wOvr >= 95) {
      w.powerTier = "Omniversal / Cosmic";
    } else if (wOvr >= 88) {
      w.powerTier = "Universal";
    } else {
      w.powerTier = "Planetary";
    }
  });

  /* ---------- Canonical Power Tier Normalization (Base & Peak) ---------- */
  const BOUNDLESS_IDS = new Set([
    "the-presence",
    "the-one-above-all",
    "the-source-overvoid",
    "elaine-belloc",
    "the-one-below-all"
  ]);

  const OUTERVERSAL_IDS = new Set([
    "michael-demiurgos",
    "lucifer-morningstar",
    "the-fulcrum",
    "living-tribunal",
    "beyonder",
    "mandrakk",
    "the-darkest-knight",
    "doctor-manhattan",
    "mr-mxyzptlk",
    "spectre",
    "eternity",
    "infinity",
    "mistress-death",
    "oblivion",
    "death-endless",
    "destiny-endless",
    "dream-endless",
    "destruction-endless",
    "desire-endless",
    "despair-endless",
    "delirium-endless"
  ]);

  // Characters whose Peak Multiversal Form reaches Outerversal tier
  const PEAK_OUTERVERSAL_IDS = new Set([
    "superman",       // Cosmic Armor Superman (Thought Robot)
    "doctor-doom",    // God Emperor Doom
    "thor",           // Rune King Thor
    "darkseid",       // True Form Darkseid
    "jean-grey",      // White Phoenix of the Crown
    "scarlet-witch",  // Chaos Nexus / Unbound Wanda
    "doctor-strange", // Classic / Black Priest / Heart of the Universe
    "thanos",         // Astral Regulator / Heart of the Universe Thanos
    "knull",          // Full King in Black / Primordial Abyss
    "galactus"        // Lifebringer Galactus
  ]);

  const TIER_RANK_MAP = {
    "Boundless / Omniversal": 1,
    "Outerversal": 2,
    "Multiversal": 3,
    "Universal": 4,
    "Planetary": 5,
    "Street Level": 6
  };

  (DATA.characters || []).forEach((c) => {
    if (BOUNDLESS_IDS.has(c.id)) {
      c.tier = "Boundless / Omniversal";
      c.peakTier = "Boundless / Omniversal";
    } else if (OUTERVERSAL_IDS.has(c.id)) {
      c.tier = "Outerversal";
      c.peakTier = "Outerversal";
    } else if (c.tier === "Multiversal") {
      c.tier = "Multiversal";
      c.peakTier = PEAK_OUTERVERSAL_IDS.has(c.id) ? "Outerversal" : "Multiversal";
    } else if (c.tier === "Cosmic" || c.tier === "Omega") {
      c.tier = "Universal";
      c.peakTier = PEAK_OUTERVERSAL_IDS.has(c.id) ? "Outerversal" : "Multiversal";
    } else if (c.tier === "Alpha") {
      c.tier = "Planetary";
      c.peakTier = PEAK_OUTERVERSAL_IDS.has(c.id) ? "Outerversal" : "Universal";
    } else {
      c.tier = "Street Level";
      c.peakTier = "Planetary";
    }
    c.tierRank = TIER_RANK_MAP[c.tier] || 6;
    c.peakTierRank = TIER_RANK_MAP[c.peakTier] || c.tierRank;
    c.isCosmicOuterversal = c.tier === "Boundless / Omniversal" || c.tier === "Outerversal";
    c.isPeakCosmicOuterversal = c.isCosmicOuterversal || PEAK_OUTERVERSAL_IDS.has(c.id);
  });
})();
