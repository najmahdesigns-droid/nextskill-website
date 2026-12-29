/* Landing page interactions */
(function () {
  var NS = window.NS, C = NS.config, M = NS.months, ART = window.NEXTSKILL_ART;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var hover = matchMedia("(hover:hover) and (pointer:fine)");
  var focusForm = function () { setTimeout(function () { var n = $("#first_name"); if (n) n.focus({ preventScroll: true }); }, NS.calm.matches ? 0 : 700); };

  /* ---------- Navigation ---------- */
  var nav = $(".nav"), menu = $("#menu"), burger = $(".burger");
  function setMenu(open, refocus) {
    menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (!open && refocus) burger.focus();
  }
  burger.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("open")) setMenu(false, true); });
  document.addEventListener("click", function (e) { if (menu.classList.contains("open") && !nav.contains(e.target)) setMenu(false); });
  nav.addEventListener("focusout", function (e) { if (menu.classList.contains("open") && e.relatedTarget && !nav.contains(e.relatedTarget)) setMenu(false); });
  addEventListener("scroll", function () { nav.classList.toggle("small", scrollY > 90); }, { passive: true });
  // #top is the nav, which is always in view, so the browser would not move: scroll the page ourselves
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[href='#top']:not([data-gate-open])"); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); setMenu(false); if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    scrollTo({ top: 0, behavior: NS.calm.matches ? "auto" : "smooth" });
  });
  var spied = $$("a[href^='#']", menu).map(function (a) { return [a, document.getElementById(a.hash.slice(1))]; });
  function spy() { // underline the section in the middle of the screen
    spied.forEach(function (p) { var r = p[1].getBoundingClientRect(), on = r.top < innerHeight * .5 && r.bottom > innerHeight * .5; if (on) p[0].setAttribute("aria-current", "true"); else p[0].removeAttribute("aria-current"); });
  }
  addEventListener("scroll", spy, { passive: true }); addEventListener("scrollend", spy); spy();

  /* ---------- Hero: the cabin shifts gently with the pointer and as you scroll in ---------- */
  var cabin = $(".cabin"), heroBox = $(".hero"), mx = 0, queued = false;
  function moveCabin() {
    queued = false; if (NS.calm.matches) return;
    cabin.style.setProperty("--mx", mx.toFixed(3)); cabin.style.setProperty("--walk", Math.min(1, scrollY / 700).toFixed(3));
  }
  function askCabin() { if (!queued && scrollY < heroBox.offsetHeight) { queued = true; requestAnimationFrame(moveCabin); } }
  if (hover.matches) heroBox.addEventListener("pointermove", function (e) { mx = -(e.clientX / innerWidth - .5) * 2; askCabin(); }, { passive: true });
  addEventListener("scroll", askCabin, { passive: true }); askCabin();

  /* ---------- Rotating line ---------- */
  var lines = $$(".rot b"), at = 0, rot = $(".rot");
  function fitLine() { rot.style.width = Math.ceil(lines[at].getBoundingClientRect().width) + "px"; } // keeps the whole line centered
  fitLine(); addEventListener("resize", fitLine); if (document.fonts) document.fonts.ready.then(fitLine);
  setInterval(function () {
    if (NS.calm.matches || document.hidden || document.documentElement.classList.contains("paused")) return;
    var old = lines[at]; at = (at + 1) % lines.length;
    old.className = "off"; lines[at].className = "on"; rot.classList.toggle("alt"); fitLine();
    setTimeout(function () { if (old !== lines[at]) { old.style.transition = "none"; old.className = ""; old.offsetWidth; old.style.transition = ""; } }, 600);
  }, 2800);

  $(".mq-pause").addEventListener("click", function () {
    var p = document.documentElement.classList.toggle("paused"); this.setAttribute("aria-pressed", p); this.setAttribute("aria-label", p ? "Play moving text" : "Pause moving text");
  });

  /* ---------- Countdown ---------- */
  var box = $("[data-countdown]"), wrap = $("#launch"), ltext = $("[data-launch-text]"), cta = $("[data-launch-cta]"), shown = {}, timer;
  function tick() {
    var ph = NS.phase();
    if (ph !== "before") {
      clearInterval(timer); box.hidden = true; wrap.classList.add("done"); wrap.classList.toggle("open", ph === "open");
      ltext.textContent = ph === "open" ? "JANUARY IS UNLOCKED." : C.launchUpdateMessage;
      if (ph === "open") {
        cta.firstElementChild.textContent = "Start your journey";
        $$("[data-after]").forEach(function (n) { n.textContent = n.dataset.after; });
      }
      return;
    }
    if (!NS.launch) { clearInterval(timer); return; } // no date, no countdown
    box.hidden = false;
    var s = Math.max(0, Math.floor((NS.launch - Date.now()) / 1000)), v = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
    Object.keys(v).forEach(function (k) {
      var t = ("0" + v[k]).slice(-2); if (v[k] > 99) t = String(v[k]);
      if (shown[k] === t) return; var el = $('[data-u="' + k + '"]', box); el.textContent = t;
      if (shown[k] !== undefined) { el.classList.remove("tick"); el.offsetWidth; el.classList.add("tick"); } shown[k] = t;
    });
  }
  timer = setInterval(tick, 1000); tick();

  /* ---------- Challenge board ---------- */
  var board = $("[data-board]"), colors = "o w b k l p b w l k p b".split(" ");
  var LOCK = '<svg class="f-lock" viewBox="0 0 24 28" aria-hidden="true"><path class="sh" d="M7 13V8.5a5 5 0 0 1 10 0V13"/><rect class="bd" x="3" y="13" width="18" height="13" rx="2"/></svg>';
  var el = function (tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  var fullDate = function (iso) { var d = iso && iso.split("-"); return d && d.length === 3 ? new Date(+d[0], d[1] - 1, +d[2]).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : ""; };
  M.forEach(function (m, i) {
    var open = NS.isOpen(m) || (i === 0 && NS.phase() === "open"), li = el("li"), b = el("button", "folder c-" + colors[i % 12]);
    b.type = "button"; b.setAttribute("aria-haspopup", "dialog");
    if (i === 0) b.classList.add("can"); if (open) b.classList.add("is-open");
    var fd = el("span", "fd"), pane = el("span", "pane"), view = el("span", "f-art"), shade = el("span", "shade"), tx = el("span", "f-txt");
    view.innerHTML = ART.months[m.illustration] || ""; shade.innerHTML = LOCK + "<i></i>"; pane.append(view, shade); fd.append(pane);
    tx.append(el("span", "f-num", ("0" + (i + 1)).slice(-2)), el("b", "", m.month), el("span", "f-note", m.status === "archived" ? (m.title || "In the archive") : open ? (m.title || "Unlocked") : m.status === "coming-soon" ? "Coming soon" : m.teaser));
    b.append(fd, tx); li.append(b); board.append(li);
    b.addEventListener("click", function () { openMonth(i, b); });
    if (hover.matches) {
      b.addEventListener("pointermove", function (e) { if (NS.calm.matches) return; var r = b.getBoundingClientRect(); b.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 14 + "deg"); b.style.setProperty("--rx", -((e.clientY - r.top) / r.height - .5) * 10 + "deg"); });
      b.addEventListener("pointerleave", function () { b.style.setProperty("--rx", "0deg"); b.style.setProperty("--ry", "0deg"); });
    }
  });

  var modal = $("#modal"), opener = null, toForm = false, closing = false;
  function openMonth(i, from) {
    if (modal.open || opener) return;
    var m = M[i], open = NS.isOpen(m), b = $$(".folder")[i], simulated = i === 0 && !open && NS.phase() === "open", paras, link = $("a.btn", modal), href = "#register", label, title, date = "";
    if (open) { title = m.title || m.month + " is unlocked."; paras = [].concat(m.description, m.previewContent); date = fullDate(m.releaseDate); href = NS.safeUrl(m.url) || "#register"; label = href === "#register" ? "Join the challenge" : m.buttonText || "Open the challenge"; }
    else if (simulated) { title = "January is unlocked."; paras = ["Preview only. Your January title, description and lesson button appear here once you add them in challenges.js."]; label = "Join the challenge"; }
    else if (m.status === "revealed") { title = m.title; paras = [].concat(m.description); date = "Unlocks " + (fullDate(m.releaseDate) || "in " + m.month + " " + m.year); label = "Count me in"; }
    else if (i === 0) { title = "Your first challenge awaits."; date = fullDate(m.releaseDate); paras = ["We're putting together your first collection of AI and tech discoveries, practical lessons, and a hands-on project to kick-start your year.", "Register for free and be among the first to receive the reveal."]; label = "Count me in"; }
    else { title = "Still under wraps."; paras = [m.status === "coming-soon" && m.previewContent ? m.previewContent : "This month's challenge is a surprise. We'll reveal what's inside when the time comes.", "Want to know as soon as it unlocks?"]; label = "Join the challenge"; }
    var told = open || m.status === "revealed" && !simulated;
    $(".md-k", modal).textContent = told && m.eyebrow || m.month + " " + m.year; $(".md-hook", modal).textContent = told && m.hook || ""; $("#md-h").textContent = title; $(".md-date", modal).textContent = date;
    var body = $(".md-body", modal); body.textContent = ""; paras.filter(Boolean).forEach(function (t) { body.append(el("p", "", t)); });
    link.firstElementChild.textContent = label; link.href = href;
    var art = $(".md-art", modal); art.className = "md-art c-" + colors[i % 12]; art.innerHTML = ART.months[m.illustration] || "";
    opener = from; b.classList.add("open"); if (i && !open && m.status !== "revealed") b.classList.add("nope");
    setTimeout(function () { toForm = false; modal.showModal(); document.documentElement.style.overflow = "hidden"; }, NS.calm.matches ? 0 : 420);
  }
  function closeModal() {
    if (!modal.open || closing) return; closing = true;
    if (NS.calm.matches) return modal.close();
    modal.classList.add("bye"); setTimeout(function () { modal.close(); }, 190);
  }
  modal.addEventListener("close", function () {
    closing = false; modal.classList.remove("bye"); document.documentElement.style.overflow = ""; $$(".folder").forEach(function (f) { f.classList.remove("open", "nope"); });
    if (toForm) { document.getElementById("register").scrollIntoView(); focusForm(); } else if (opener) opener.focus({ preventScroll: true });
    opener = null;
  });
  modal.addEventListener("cancel", function (e) { e.preventDefault(); closeModal(); });
  modal.addEventListener("click", function (e) {
    if (e.target === modal || e.target.closest(".md-x")) return closeModal();
    var a = e.target.closest("a"); if (a && a.getAttribute("href") === "#register") { e.preventDefault(); toForm = true; closeModal(); }
  });

  /* ---------- Portrait ---------- */
  var photo = $("[data-founder]");
  if (C.founderPhoto && photo.getAttribute("src") !== C.founderPhoto) photo.src = C.founderPhoto;
  photo.alt = C.founderPhotoAlt;

  /* ---------- The boarding pass fills in your name as you type ---------- */
  var pax = $("[data-pax]"), nameBox = $("#first_name");
  if (nameBox) nameBox.addEventListener("input", function () { pax.textContent = nameBox.value.trim().slice(0, 22) || "You"; });

  /* ---------- Late join card: off while January is being promoted ---------- */
  if (C.lateJoinCardEnabled) $("[data-late-join]").hidden = false;

  /* ---------- FAQ ---------- */
  if (!C.certificateFaqEnabled) { var cq = $("[data-certificate]"); if (cq) cq.remove(); }
  $$(".q button").forEach(function (b) {
    b.addEventListener("click", function () { var o = b.getAttribute("aria-expanded") !== "true"; b.setAttribute("aria-expanded", o); document.getElementById(b.getAttribute("aria-controls")).classList.toggle("open", o); });
  });
})();
