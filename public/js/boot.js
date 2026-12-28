/* Motion only switches on when scripts work. If the main script never starts, everything is shown. */
(function () {
  var root = document.documentElement, C = window.NEXTSKILL_CONFIG || {}, seen;
  root.classList.add("js");
  // The ticket shows once per visit, and never to someone following a link to a section such as #register
  try { seen = sessionStorage.getItem("ns_ticket"); } catch (e) {}
  if (C.ticketIntroEnabled && !seen && !location.hash) root.classList.add("ticket");
  setTimeout(function () { if (!window.NEXTSKILL_READY) root.classList.remove("js", "ticket"); }, 3000);
})();
