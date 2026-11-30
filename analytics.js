/* pixelGrafik — lightweight, dependency-free analytics.
   No third-party IDs or credentials required. To send events to a real
   service, set ENDPOINT below; otherwise events are kept locally so the
   site owner can inspect them via window.pixelAnalytics.events(). */
(function () {
  "use strict";

  // ------------------------------------------------------------------
  // CONFIG — add your real collection endpoint here when you have one.
  // Example: "https://analytics.example.com/collect"
  var ENDPOINT = "";
  // ------------------------------------------------------------------

  var STORAGE_KEY = "pg.analytics.events";
  var MAX_EVENTS = 100;
  var sessionId = makeId();
  var events = read();

  // Respect Do Not Track and blocked storage / fetch.
  if (navigator.doNotTrack === "1" || window.doNotTrack === "1") {
    expose();
    return;
  }

  function makeId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function read() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.slice(-MAX_EVENTS) : [];
    } catch (e) {
      return [];
    }
  }

  function persist() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(events.slice(-MAX_EVENTS)));
    } catch (e) { /* storage unavailable — events stay in memory */ }
  }

  function track(type, detail) {
    var event = {
      type: type,
      path: window.location.pathname,
      title: document.title,
      referrer: document.referrer || null,
      session: sessionId,
      ts: Date.now()
    };
    if (detail) {
      for (var key in detail) {
        if (Object.prototype.hasOwnProperty.call(detail, key)) event[key] = detail[key];
      }
    }
    events.push(event);
    if (events.length > MAX_EVENTS) events = events.slice(-MAX_EVENTS);
    persist();
    if (ENDPOINT && window.fetch) {
      try {
        window.fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(event),
          keepalive: true
        }).catch(function () {});
      } catch (e) { /* never break the page for analytics */ }
    }
    return event;
  }

  function expose() {
    window.pixelAnalytics = {
      track: track,
      events: function () { return events.slice(); },
      clear: function () { events = []; persist(); },
      session: sessionId
    };
  }

  // Page view on load.
  track("page_view");

  // Time-on-page heartbeat (once, after 10 seconds visible).
  var engaged = false;
  window.setTimeout(function () {
    if (!document.hidden && !engaged) {
      engaged = true;
      track("engagement", { seconds: 10 });
    }
  }, 10000);

  // Scroll depth milestones.
  var marks = { 25: false, 50: false, 75: false, 100: false };
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.round((window.scrollY / max) * 100) : 0;
      for (var m in marks) {
        if (!marks[m] && pct >= Number(m)) {
          marks[m] = true;
          track("scroll", { depth: Number(m) });
        }
      }
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  // Outbound link clicks (excluding same-host and in-page anchors).
  document.addEventListener("click", function (e) {
    var link = e.target.closest && e.target.closest("a[href]");
    if (!link) return;
    var href = link.getAttribute("href") || "";
    if (link.origin && link.origin !== window.location.origin && href !== "#") {
      track("outbound", { href: href, text: (link.textContent || "").trim().slice(0, 80) });
    } else if (link.hasAttribute("data-analytics")) {
      track("interaction", { id: link.getAttribute("data-analytics") });
    }
  });

  // Tab selections in the logo service section.
  document.addEventListener("click", function (e) {
    var tab = e.target.closest && e.target.closest('[role="tab"][aria-controls]');
    if (tab) track("tab", { id: tab.id, label: (tab.textContent || "").trim() });
  });

  expose();
})();
