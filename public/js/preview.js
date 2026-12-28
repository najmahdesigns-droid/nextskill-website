/* Preview controls. Does nothing at all when previewMode is false. */
(function () {
  var NS = window.NS; if (!NS.config.previewMode) return;
  var d = document.createElement("div"); d.className = "pv";
  var radio = function (n, v, t, cur) { return '<label><input type="radio" name="' + n + '" value="' + v + '"' + (cur === v ? " checked" : "") + ">" + t + "</label>"; };
  d.innerHTML = '<div class="pv-box" id="pv-box" hidden><p>Only you see this panel. Set previewMode to false in config.js to remove it.</p><h3>Show the site as if</h3>' +
    radio("pv_phase", "real", "It's right now", NS.demo.phase) + radio("pv_phase", "waiting", "Launch time passed, January not published", NS.demo.phase) + radio("pv_phase", "open", "January is unlocked", NS.demo.phase) +
    "<h3>When the form is sent</h3>" + radio("pv_result", "note", "Explain that nothing was saved", NS.demo.result) + radio("pv_result", "error", "Pretend the server failed", NS.demo.result) + '</div><button type="button" aria-expanded="false" aria-controls="pv-box">Preview mode</button>';
  document.body.append(d);
  var box = d.firstChild, b = d.lastChild;
  b.addEventListener("click", function () { box.hidden = !box.hidden; b.setAttribute("aria-expanded", !box.hidden); });
  var again = document.createElement("button"); again.type = "button"; again.className = "pv-ticket"; again.textContent = "Show the ticket again";
  if (NS.config.ticketIntroEnabled && document.querySelector(".hero")) box.append(again);
  again.addEventListener("click", function () { NS.store.del("ns_ticket"); location.replace(location.pathname + location.search); });
  d.addEventListener("change", function (e) { NS.store.set(e.target.name, e.target.value); if (e.target.name === "pv_result") NS.demo.result = e.target.value; else { scrollTo({ top: 0, behavior: "instant" }); location.reload(); } });
  var need = ["kitFormId", "privacyPolicyUrl", "termsUrl", "contactUrl", "founderPhoto"].filter(function (k) { return !NS.config[k]; });
  if (need.length) console.info("NextSkill, still to fill in config.js before launch: " + need.join(", "));
})();
