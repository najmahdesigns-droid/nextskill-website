/* Helpers used by both pages */
(function () {
  // Only the home page has the opening ticket. Every other page must scroll straight away.
  if (!document.querySelector("[data-gate]")) document.documentElement.classList.remove("ticket");
  var C = window.NEXTSKILL_CONFIG, M = window.NEXTSKILL_CHALLENGES;
  var store = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); return sessionStorage.getItem(k) === v; } catch (e) { return false; } },
    del: function (k) { try { sessionStorage.removeItem(k); } catch (e) {} }
  };
  // Preview-only switches. They are ignored completely when previewMode is false.
  var demo = C.previewMode ? { phase: store.get("pv_phase") || "real", result: store.get("pv_result") || "note" } : { phase: "real", result: "" };
  var launch = Date.parse(C.launchAt) || 0; // 0 = no date set
  var openStates = { available: 1, archived: 1 };

  function phase() { // "before" | "waiting" (date passed, January not published) | "open"
    if (demo.phase !== "real") return demo.phase;
    if (Date.now() < launch) return "before";
    return openStates[M[0].status] ? "open" : launch ? "waiting" : "before";
  }
  function safeUrl(u) { return typeof u === "string" && /^(https?:\/\/|mailto:|tel:|\/|#|[\w.-]+(\/|\.html|$))/i.test(u) && !/^\s*javascript:/i.test(u) ? u : ""; }

  // Links stay hidden until they are filled in config.js
  document.querySelectorAll("[data-link]").forEach(function (a) {
    var u = safeUrl(C[a.dataset.link]);
    if (!u) return;
    a.href = u; a.hidden = false;
    if (/^https?:/.test(u)) { a.target = "_blank"; a.rel = "noopener"; }
    var li = a.closest("li[hidden],[data-privacy]"); if (li) li.hidden = false;
  });
  var legal = document.querySelector(".foot-legal");
  (C.socialLinks || []).forEach(function (s) {
    var u = safeUrl(s.url); if (!u || !legal) return;
    var li = document.createElement("li"), a = document.createElement("a");
    a.href = u; a.textContent = s.label; a.target = "_blank"; a.rel = "noopener"; li.appendChild(a); legal.appendChild(li);
  });
  document.querySelectorAll("[data-year]").forEach(function (y) { y.textContent = Math.max(2027, new Date().getFullYear()); });

  // Back to top, on every page: #top is the nav, which is always in view, so the browser would not move by itself
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[href='#top']:not([data-gate-open])"); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });

  // Things that appear as you scroll
  var seen = document.querySelectorAll(".reveal,.pile,.takeoff");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in"); io.unobserve(e.target);
        if (e.target.matches(".pile")) setTimeout(function () { e.target.classList.add("settled"); }, 1200);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    seen.forEach(function (n) { io.observe(n); });
  } else seen.forEach(function (n) { n.classList.add("in"); });

  window.NS = { config: C, months: M, store: store, demo: demo, launch: launch, phase: phase, safeUrl: safeUrl, isOpen: function (m) { return !!openStates[m.status]; },
    calm: matchMedia("(prefers-reduced-motion: reduce)") };
  window.NEXTSKILL_READY = true;

  // Visitor counts (Vercel Web Analytics, no cookies). Live address only. /welcome opens only after a sign-up,
  // so sign-up rate = visitors to /welcome divided by visitors to the home page.
  if (!C.previewMode && /^(www\.)?nextskillph\.com$/.test(location.hostname)) {
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    // Never send anything typed into the form: keep only campaign tags from the address
    window.va("beforeSend", function (e) {
      var u = new URL(e.url), keep = new URLSearchParams();
      u.searchParams.forEach(function (v, k) { if (/^utm_(source|medium|campaign|content|term)$/.test(k)) keep.set(k, v); });
      u.search = keep.toString(); e.url = u.href; return e;
    });
    var va = document.createElement("script"); va.defer = true; va.src = "/_vercel/insights/script.js"; document.head.appendChild(va);
  }
})();
