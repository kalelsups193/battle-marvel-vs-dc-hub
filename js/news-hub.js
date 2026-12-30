/* ==========================================================================
   MARVEL vs DC BATTLE HUB — WEEKLY NEWS SIDEBAR ENGINE
   --------------------------------------------------------------------------
   Pure Client-Side JavaScript + localStorage — NO Firebase, NO Auth, NO Bot.
   - Fetches Marvel & DC headlines from Google News RSS via api.rss2json.com
   - Smart 7-day (weekly) caching in localStorage (`battlehub_news_cache_v1`)
   - Manual Refresh button forces a fresh fetch anytime
   - Resilient built-in late-2026 / 2027 fallback slate so the sidebar never
     renders empty or broken offline or when RSS endpoints are blocked
   - Strict XSS sanitization on all external RSS headlines & descriptions
   ========================================================================== */

(function () {
  "use strict";

  const CACHE_KEY = "battlehub_news_cache_v1";
  const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days (weekly)
  const FETCH_TIMEOUT_MS = 6000;

  const RSS_FEEDS = [
    {
      universe: "Marvel",
      url: "https://api.rss2json.com/v1/api.json?rss_url=" +
        encodeURIComponent("https://news.google.com/rss/search?q=Marvel+Studios+OR+Marvel+Comics+news&hl=en-US&gl=US&ceid=US:en")
    },
    {
      universe: "DC",
      url: "https://api.rss2json.com/v1/api.json?rss_url=" +
        encodeURIComponent("https://news.google.com/rss/search?q=DC+Studios+OR+DC+Comics+news&hl=en-US&gl=US&ceid=US:en")
    }
  ];

  /* -------------------- Built-in Late-2026 / 2027 Fallback Slate -------------------- */
  function buildFallbackNews() {
    const now = Date.now();
    const day = 24 * 60 * 60 * 1000;
    return [
      {
        id: "fb-avengers-doomsday",
        universe: "Marvel",
        category: "Movie",
        title: "Avengers: Doomsday Opens in Theaters Worldwide",
        summary: "Directed by the Russo brothers and starring Robert Downey Jr. as Doctor Doom, Phase Six's centerpiece event officially arrived Dec 18, 2026—setting up Battleworld.",
        source: "Wikipedia / Marvel Slate",
        url: "https://en.wikipedia.org/wiki/Avengers:_Doomsday",
        publishedAt: now - 12 * day
      },
      {
        id: "fb-avengers-secret-wars",
        universe: "Marvel",
        category: "Movie",
        title: "Avengers: Secret Wars Sets Dec 17, 2027 Release & Production Start",
        summary: "Following Doomsday's multiverse cliffhanger, principal photography begins January 2027 in England ahead of its December 17, 2027 theatrical finale.",
        source: "SlashFilm / Wikipedia",
        url: "https://en.wikipedia.org/wiki/Avengers:_Secret_Wars",
        publishedAt: now - 2 * day
      },
      {
        id: "fb-superman-man-of-tomorrow",
        universe: "DC",
        category: "Movie",
        title: "Man of Tomorrow (Superman 2) On Track for July 9, 2027",
        summary: "David Corenswet's Superman and Nicholas Hoult's Lex Luthor reluctantly team up against Lars Eidinger's Brainiac in DC Studios' summer 2027 tentpole.",
        source: "Wikipedia / DC Slate",
        url: "https://en.wikipedia.org/wiki/Man_of_Tomorrow_(film)",
        publishedAt: now - 1 * day
      },
      {
        id: "fb-dc-studios-2027",
        universe: "DC",
        category: "Studio",
        title: "Big Changes Ahead for DC Studios & The Batman Part II in 2027",
        summary: "DC Studios outlines its 2027 roadmap covering Lanterns, Creature Commandos Season 2, Man of Tomorrow, and ongoing filming updates for The Batman Part II.",
        source: "SlashFilm",
        url: "https://www.slashfilm.com/2329230/dc-universe-2027-changes-explained/",
        publishedAt: now - 3 * day
      },
      {
        id: "fb-spidey-fn-s2",
        universe: "Marvel",
        category: "Series",
        title: "Your Friendly Neighborhood Spider-Man Season 2 Hits Jan 13, 2027",
        summary: "Marvel Animation's breakout Spidey series returns to Disney+ with deeper Oscorp intrigue, classic street villains, and fresh Peter Parker team-ups.",
        source: "Marvel.com",
        url: "https://www.marvel.com/tv-shows",
        publishedAt: now - 4 * day
      },
      {
        id: "fb-daredevil-s3",
        universe: "Marvel",
        category: "Series",
        title: "Daredevil: Born Again Season 3 Eyes March 2027 Premiere",
        summary: "Hell's Kitchen heats back up as Matt Murdock faces Kingpin's escalating crackdown and rumored Defenders crossovers heading into spring 2027.",
        source: "Marvel.com",
        url: "https://www.marvel.com/tv-shows",
        publishedAt: now - 5 * day
      },
      {
        id: "fb-xmen-movie-2028",
        universe: "Marvel",
        category: "Studio",
        title: "Marvel's X-Men Reboot Targets May 5, 2028 Theatrical Debut",
        summary: "Kevin Feige confirms Secret Wars will act as a launching pad for Marvel Studios' mutant era, targeting a May 2028 premiere during the MCU's 20th anniversary.",
        source: "Marvel.com",
        url: "https://www.marvel.com/movies",
        publishedAt: now - 6 * day
      },
      {
        id: "fb-marvel-xmen-comics",
        universe: "Marvel",
        category: "Comics",
        title: "Landmark 2027 X-Men Milestones: X-Men #350 & Uncanny X-Men #750",
        summary: "Marvel Comics kicks off its weekly 2027 mutant lineup with oversized anniversary issues, new creative arcs, and cosmic tie-ins.",
        source: "Marvel Comics",
        url: "https://www.marvel.com/comics",
        publishedAt: now - 3 * day
      },
      {
        id: "fb-creature-commandos-s2",
        universe: "DC",
        category: "Series",
        title: "Creature Commandos Season 2 & 2027 DC Animated Slate Updates",
        summary: "Following Season 1's breakout debut, DC Studios expands its animated roster with fresh Task Force M missions and Elseworlds storytelling.",
        source: "DC.com",
        url: "https://www.dc.com/tv",
        publishedAt: now - 5 * day
      },
      {
        id: "fb-dc-comics-2027",
        universe: "DC",
        category: "Comics",
        title: "DC Comics All In & Absolute Universe Weekly Drops Continue Into 2027",
        summary: "Fresh issues across Absolute Batman, Absolute Superman, Justice League Unlimited, and Cosmic DC crossovers headline Wednesday comic shop shelves.",
        source: "DC Comics",
        url: "https://www.dc.com/comics",
        publishedAt: now - 2 * day
      }
    ];
  }

  /* -------------------- Safe Helpers -------------------- */
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeUrl(url) {
    const t = String(url || "").trim();
    if (/^https?:\/\//i.test(t)) return t;
    return "#";
  }

  function stripHtml(html) {
    return String(html || "")
      .replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'")
      .replace(/\s+/g, " ")
      .trim();
  }

  function formatRelativeDate(ts) {
    if (!ts) return "Recently";
    const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diffSec < 3600) {
      const m = Math.max(1, Math.floor(diffSec / 60));
      return `${m} min${m === 1 ? "" : "s"} ago`;
    }
    const diffHr = Math.floor(diffSec / 3600);
    if (diffHr < 24) return `${diffHr}h ago`;
    const diffDay = Math.floor(diffHr / 24);
    if (diffDay === 1) return "1 day ago";
    if (diffDay < 30) return `${diffDay} days ago`;
    return new Date(ts).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  }

  function formatTimestamp(ts) {
    if (!ts) return "Never";
    return new Date(ts).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  function classifyCategory(title, summary) {
    const txt = `${title} ${summary}`.toLowerCase();
    if (/\b(comic|issue|graphic novel|run|writer|artist|penciler|variant cover|#\d+|omnibus)\b/.test(txt)) return "Comics";
    if (/\b(season|series|episode|disney\+|hbo|max|streaming|showrunner|animated series)\b/.test(txt)) return "Series";
    if (/\b(movie|film|trailer|box office|theaters|theatrical|premiere|sequel|director|cast|cinema)\b/.test(txt)) return "Movie";
    return "Studio";
  }

  function cleanHeadline(rawTitle, source) {
    let t = stripHtml(rawTitle);
    if (source) {
      const suffix = ` - ${source}`;
      if (t.endsWith(suffix)) t = t.slice(0, -suffix.length).trim();
    }
    return t;
  }

  function loadCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.items) || !parsed.items.length) return null;
      return parsed;
    } catch {
      return null;
    }
  }

  function saveCache(items, mode) {
    const payload = {
      updatedAt: Date.now(),
      mode: mode || "fallback",
      items
    };
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota errors
    }
    return payload;
  }

  /* -------------------- Module State -------------------- */
  const state = {
    open: false,
    filter: "All", // All | Marvel | DC | Movies/TV | Comics
    loading: false,
    items: [],
    updatedAt: null,
    mode: "fallback" // "live" | "fallback"
  };

  /* -------------------- RSS Fetching -------------------- */
  async function fetchFeed(feed) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    try {
      const res = await fetch(feed.url, { signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (!json || json.status !== "ok" || !Array.isArray(json.items)) {
        throw new Error("Invalid RSS JSON");
      }
      return json.items.slice(0, 8).map((item, idx) => {
        const source = stripHtml(item.author || (json.feed && json.feed.title) || "Google News").replace(/\s*-\s*Google News$/i, "");
        const title = cleanHeadline(item.title, source);
        const rawDesc = stripHtml(item.description || "");
        const summary = rawDesc && rawDesc !== title
          ? rawDesc.slice(0, 145) + (rawDesc.length > 145 ? "…" : "")
          : `Latest ${feed.universe} coverage via ${source}. Click to read the full story.`;
        const pubMs = item.pubDate ? Date.parse(item.pubDate) : NaN;
        return {
          id: `rss-${feed.universe.toLowerCase()}-${idx}-${Date.now()}`,
          universe: feed.universe,
          category: classifyCategory(title, summary),
          title,
          summary,
          source: source || `${feed.universe} News`,
          url: sanitizeUrl(item.link),
          publishedAt: Number.isFinite(pubMs) ? pubMs : Date.now()
        };
      }).filter((it) => it.title && it.url !== "#");
    } finally {
      clearTimeout(timer);
    }
  }

  async function refreshNews(force) {
    if (state.loading) return;

    const cached = loadCache();
    const isFresh = cached && (Date.now() - Number(cached.updatedAt || 0) < CACHE_TTL_MS);

    if (!force && isFresh) {
      state.items = cached.items;
      state.updatedAt = cached.updatedAt;
      state.mode = cached.mode || "fallback";
      renderNews();
      return;
    }

    // Show cached or fallback immediately while checking live RSS
    if (!state.items.length) {
      state.items = cached ? cached.items : buildFallbackNews();
      state.updatedAt = cached ? cached.updatedAt : Date.now();
      state.mode = cached ? (cached.mode || "fallback") : "fallback";
    }

    state.loading = true;
    renderNews();

    try {
      const results = await Promise.allSettled(RSS_FEEDS.map((f) => fetchFeed(f)));
      const collected = [];
      const seenTitles = new Set();

      results.forEach((r) => {
        if (r.status === "fulfilled" && Array.isArray(r.value)) {
          r.value.forEach((item) => {
            const key = item.title.toLowerCase().slice(0, 60);
            if (!seenTitles.has(key)) {
              seenTitles.add(key);
              collected.push(item);
            }
          });
        }
      });

      if (collected.length >= 4) {
        collected.sort((a, b) => (b.publishedAt || 0) - (a.publishedAt || 0));
        const saved = saveCache(collected, "live");
        state.items = saved.items;
        state.updatedAt = saved.updatedAt;
        state.mode = "live";
      } else {
        throw new Error("Insufficient live RSS items");
      }
    } catch {
      // Offline, blocked, or rate-limited -> store clean built-in fallback slate in weekly cache
      const saved = saveCache(buildFallbackNews(), "fallback");
      state.items = saved.items;
      state.updatedAt = saved.updatedAt;
      state.mode = "fallback";
    } finally {
      state.loading = false;
      renderNews();
    }
  }

  /* -------------------- Filtering & Rendering -------------------- */
  function getFilteredItems() {
    const f = state.filter;
    return state.items.filter((item) => {
      if (f === "All") return true;
      if (f === "Marvel" || f === "DC") return item.universe === f;
      if (f === "Movies/TV") return item.category === "Movie" || item.category === "Series" || item.category === "Studio";
      if (f === "Comics") return item.category === "Comics";
      return true;
    });
  }

  function renderNews() {
    const listEl = document.getElementById("news-list");
    const updatedEl = document.getElementById("news-last-updated");
    const modeEl = document.getElementById("news-mode-pill");
    const refreshBtn = document.getElementById("news-refresh-btn");
    if (!listEl) return;

    if (refreshBtn) {
      refreshBtn.classList.toggle("is-spinning", state.loading);
      refreshBtn.disabled = state.loading;
    }

    if (updatedEl) {
      updatedEl.textContent = state.loading
        ? "Updating feeds…"
        : `Last Updated: ${formatTimestamp(state.updatedAt)}`;
    }

    if (modeEl) {
      if (state.mode === "live") {
        modeEl.textContent = "Live RSS";
        modeEl.className = "news-mode-pill is-live";
      } else {
        modeEl.textContent = "Curated Slate";
        modeEl.className = "news-mode-pill is-fallback";
      }
    }

    const filtered = getFilteredItems();
    if (!filtered.length) {
      listEl.innerHTML = `
        <div class="news-empty">
          <p>No ${escapeHtml(state.filter)} headlines right now.</p>
          <button type="button" class="btn btn-secondary btn-sm" data-news-filter="All">Show All News</button>
        </div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((item) => {
        const uCls = item.universe === "Marvel" ? "badge-marvel" : "badge-dc";
        const catCls = `is-${item.category.toLowerCase()}`;
        return `
        <article class="news-card ${item.universe === "Marvel" ? "is-marvel" : "is-dc"}">
          <div class="news-card-badges">
            <span class="badge ${uCls}">${escapeHtml(item.universe)}</span>
            <span class="news-cat-tag ${catCls}">${escapeHtml(item.category)}</span>
          </div>
          <h4 class="news-card-title">
            <a href="${escapeHtml(sanitizeUrl(item.url))}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(item.title)} <span aria-hidden="true" class="news-ext">↗</span>
            </a>
          </h4>
          <p class="news-card-summary">${escapeHtml(item.summary)}</p>
          <div class="news-card-meta">
            <span class="news-source">${escapeHtml(item.source)}</span>
            <span class="news-date">${escapeHtml(formatRelativeDate(item.publishedAt))}</span>
          </div>
        </article>`;
      })
      .join("");
  }

  function toggleSidebar(forceState) {
    const drawer = document.getElementById("news-sidebar");
    const backdrop = document.getElementById("news-backdrop");
    const toggleBtn = document.getElementById("fab-news");
    if (!drawer || !backdrop || !toggleBtn) return;

    state.open = typeof forceState === "boolean" ? forceState : !state.open;
    drawer.hidden = false;
    backdrop.hidden = false;
    requestAnimationFrame(() => {
      drawer.classList.toggle("open", state.open);
      backdrop.classList.toggle("open", state.open);
      toggleBtn.setAttribute("aria-expanded", String(state.open));
    });
    if (!state.open) {
      setTimeout(() => {
        if (!state.open) {
          drawer.hidden = true;
          backdrop.hidden = true;
        }
      }, 260);
    }
  }

  function bindEvents() {
    const fab = document.getElementById("fab-news");
    const closeBtn = document.getElementById("news-close-btn");
    const backdrop = document.getElementById("news-backdrop");
    const refreshBtn = document.getElementById("news-refresh-btn");
    const drawer = document.getElementById("news-sidebar");

    if (fab) fab.addEventListener("click", () => toggleSidebar());
    if (closeBtn) closeBtn.addEventListener("click", () => toggleSidebar(false));
    if (backdrop) backdrop.addEventListener("click", () => toggleSidebar(false));
    if (refreshBtn) refreshBtn.addEventListener("click", () => refreshNews(true));

    if (drawer) {
      drawer.addEventListener("click", (e) => {
        const tab = e.target.closest("[data-news-filter]");
        if (!tab) return;
        state.filter = tab.dataset.newsFilter;
        drawer.querySelectorAll(".news-tab").forEach((b) =>
          b.classList.toggle("active", b.dataset.newsFilter === state.filter)
        );
        renderNews();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.open) {
        toggleSidebar(false);
      }
    });
  }

  function init() {
    bindEvents();
    refreshNews(false);
  }

  window.BattleHubNews = {
    open: () => toggleSidebar(true),
    close: () => toggleSidebar(false),
    refresh: () => refreshNews(true),
    CACHE_KEY
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
