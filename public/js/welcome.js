/* Thank-you page */
(function () {
  var NS = window.NS, C = NS.config, $ = function (s) { return document.querySelector(s); };
  var real = NS.store.get("ns_registered") === "yes", preview = !real && C.previewMode;
  if (!real && !preview) return; // nobody sees "You're in" without an accepted registration
  document.querySelectorAll("[data-confirmed]").forEach(function (n) { n.hidden = false; });
  $("[data-unconfirmed]").hidden = true; $("[data-preview-banner]").hidden = !preview;
  var name = (NS.store.get("ns_name") || "").trim(); if (name) $("[data-name]").textContent = ", " + name;
  if (C.confirmEmailRequired && !C.registrationEndpoint) {
    // Kit sends the confirmation email first. Nobody is "officially on board" until they click it.
    $("[data-w-conf]").hidden = false; $("[data-w-eye]").textContent = "One last step before takeoff"; $("[data-w-h1]").textContent = "You're almost on board!";
    $("[data-w-lead]").innerHTML = "Once you confirm, you're officially one of our <strong>Founding Beta Members</strong>,";
    if (C.welcomeEmailActive) $("[data-w-after]").textContent = "Your welcome email comes right after.";
    $("[data-inbox-h]").textContent = "Confirm your email.";
    $("[data-inbox]").textContent = "Open the email from Najmah from NextSkill and click \"Confirm my spot.\" " + (C.welcomeEmailActive ? "Once you do, your welcome email will be on its way! " : "") + "If you don't see it, check your spam or promotions folder and mark us as a safe sender so you don't miss future announcements.";
  } else if (real && !C.welcomeEmailActive) $("[data-inbox]").textContent = "Challenge updates will go to the email address you registered with. Mark us as a safe sender so you don't miss future announcements.";

  var ph = NS.phase(), jan = NS.months[0];
  if (ph === "open") {
    $("[data-first]").textContent = "January is unlocked, so you can start right away.";
    var a = document.createElement("a"); a.href = NS.safeUrl(jan.url) || "index.html#challenge"; a.textContent = jan.url ? jan.buttonText || "Open January" : "Open the challenge board"; $("[data-soon]").replaceChildren(a); $(".cal").hidden = true;
  } else if (ph === "waiting") { $("[data-first]").textContent = C.launchUpdateMessage; $(".cal").hidden = true; }

  /* Calendar */
  if (!NS.launch) $(".cal").hidden = true;
  else {
    var z = function (t) { return new Date(t).toISOString().replace(/[-:]|\.\d{3}/g, ""); }, s = z(NS.launch), e = z(NS.launch + C.calendar.durationMinutes * 6e4), k = C.calendar;
    var esc = function (t) { return t.replace(/([\\;,])/g, "\\$1").replace(/\n/g, "\\n"); };
    $("[data-gcal]").href = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(k.title) + "&dates=" + s + "/" + e + "&details=" + encodeURIComponent(k.description + "\n" + C.siteUrl);
    $("[data-ics]").href = "data:text/calendar;charset=utf-8," + encodeURIComponent(["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Next Skill//EN", "BEGIN:VEVENT", "UID:nextskill-2027-january@nextskillph.com", "DTSTAMP:" + z(Date.now()), "DTSTART:" + s, "DTEND:" + e, "SUMMARY:" + esc(k.title), "DESCRIPTION:" + esc(k.description), "URL:" + C.siteUrl, "END:VEVENT", "END:VCALENDAR", ""].join("\r\n"));
    var cb = $("[data-cal]"), cm = $("#cal-m"), set = function (o) { cm.hidden = !o; cb.setAttribute("aria-expanded", o); };
    cb.addEventListener("click", function () { set(cm.hidden); });
    document.addEventListener("click", function (ev) { if (!ev.target.closest(".cal")) set(false); });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && !cm.hidden) { set(false); cb.focus(); } });
    cm.addEventListener("click", function () { set(false); });
  }

  /* Share */
  var note = $("[data-share-msg]"), text = C.shareMessage + "\n\n" + C.siteUrl;
  function legacyCopy() { var t = document.createElement("textarea"); t.value = text; t.style.cssText = "position:fixed;opacity:0"; document.body.append(t); t.select(); var ok = false; try { ok = document.execCommand("copy"); } catch (x) {} t.remove(); return ok; }
  function copy() {
    var good = function () { note.textContent = "Message and link copied. Paste it anywhere."; }, bad = function () { note.textContent = legacyCopy() ? "Message and link copied. Paste it anywhere." : "Copy this link to share: " + C.siteUrl; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(good, bad); else bad();
  }
  $("[data-share]").addEventListener("click", function () {
    note.textContent = "";
    if (navigator.share) navigator.share({ title: "NextSkill 2027", text: C.shareMessage, url: C.siteUrl }).catch(function (x) { if (x.name !== "AbortError") copy(); }); else copy();
  });
})();
