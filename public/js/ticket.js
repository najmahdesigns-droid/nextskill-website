/* The ticket: tears along the perforation, then opens into the page */
(function () {
  var root = document.documentElement, gate = document.querySelector("[data-gate]");
  if (!gate) return;
  if (!root.classList.contains("ticket")) { gate.remove(); return; }
  var behind = Array.prototype.filter.call(document.body.children, function (n) { return n !== gate && n.tagName !== "SCRIPT"; });
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches, busy = false;
  behind.forEach(function (n) { n.inert = true; });
  gate.tabIndex = -1; gate.focus({ preventScroll: true }); // Tab goes to the button next

  function open(target) {
    if (busy) return; busy = true;
    try { sessionStorage.setItem("ns_ticket", "1"); } catch (e) {}
    gate.classList.add("tear");
    setTimeout(function () {
      behind.forEach(function (n) { n.inert = false; });
      gate.classList.add("gone"); root.classList.remove("ticket");
      var to = document.querySelector(target);
      if (target === "#register") to.scrollIntoView({ behavior: "instant" });
      to.setAttribute("tabindex", "-1"); to.focus({ preventScroll: true });
      setTimeout(function () { gate.remove(); }, calm ? 0 : 900);
    }, calm ? 0 : 620);
  }
  gate.addEventListener("click", function (e) {
    var a = e.target.closest("[data-gate-open]"); if (!a) return;
    e.preventDefault(); open(a.getAttribute("href"));
  });
  addEventListener("keydown", function (e) { if (e.key === "Escape" && !busy && root.classList.contains("ticket")) open("#top"); });
})();
