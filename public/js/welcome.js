/* Thank-you page */
(function () {
  var NS = window.NS, C = NS.config, $ = function (s) { return document.querySelector(s); };
  var real = NS.store.get("ns_registered") === "yes", preview = !real && C.previewMode;
  if (!real && !preview) return; // nobody sees "You're in" without an accepted registration
  document.querySelectorAll("[data-confirmed]").forEach(function (n) { n.hidden = false; });
  $("[data-unconfirmed]").hidden = true; $("[data-preview-banner]").hidden = !preview;
  if (C.confirmEmailRequired && !C.registrationEndpoint) {
    $("[data-w-conf]").hidden = false; $("[data-w-eye]").textContent = "One last step"; $("[data-w-h1]").textContent = "You're almost in!";
    $("[data-inbox-h]").textContent = "Confirm your email."; $("[data-inbox]").textContent = "Open the email we just sent you and tap the button to confirm your spot. If you can't find it, check your spam or promotions folder.";
  } else if (real && !C.welcomeEmailActive) $("[data-inbox]").textContent = "Challenge updates will go to the email address you registered with. Add NextSkill to your contacts so they don't land in spam.";

  var ph = NS.phase(), jan = NS.months[0];
  if (ph === "open") {
    $("[data-first]").textContent = "January is unlocked, so you can start right away."; $("[data-date-h]").textContent = "Start with January."; var p = $("[data-date-p]"); p.textContent = "Joining later? You're right on time. Earlier challenges stay available throughout 2027. ";
    var a = document.createElement("a"); a.href = NS.safeUrl(jan.url) || "index.html#challenge"; a.textContent = "Open the challenge board"; if (jan.url) a.textContent = jan.buttonText || "Open January"; p.append(a); $(".cal").hidden = true;
  } else if (ph === "waiting") { $("[data-first]").textContent = C.launchUpdateMessage; $("[data-date-h]").textContent = "Watch for the reveal."; $("[data-date-p]").textContent = "January opens very soon. You'll find it on the challenge board."; $(".cal").hidden = true; }

  /* Calendar */
  var z = function (t) { return new Date(t).toISOString().replace(/[-:]|\.\d{3}/g, ""); }, s = z(NS.launch), e = z(NS.launch + C.calendar.durationMinutes * 6e4), k = C.calendar;
  var esc = function (t) { return t.replace(/([\\;,])/g, "\\$1").replace(/\n/g, "\\n"); };
  $("[data-gcal]").href = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(k.title) + "&dates=" + s + "/" + e + "&details=" + encodeURIComponent(k.description + "\n" + C.siteUrl);
  $("[data-ics]").href = "data:text/calendar;charset=utf-8," + encodeURIComponent(["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//NextSkill.ph//EN", "BEGIN:VEVENT", "UID:nextskill-2027-january@nextskillph.com", "DTSTAMP:" + z(Date.now()), "DTSTART:" + s, "DTEND:" + e, "SUMMARY:" + esc(k.title), "DESCRIPTION:" + esc(k.description), "URL:" + C.siteUrl, "END:VEVENT", "END:VCALENDAR", ""].join("\r\n"));
  var cb = $("[data-cal]"), cm = $("#cal-m"), set = function (o) { cm.hidden = !o; cb.setAttribute("aria-expanded", o); };
  cb.addEventListener("click", function () { set(cm.hidden); });
  document.addEventListener("click", function (ev) { if (!ev.target.closest(".cal")) set(false); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && !cm.hidden) { set(false); cb.focus(); } });
  cm.addEventListener("click", function () { set(false); });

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
