/* Registration form: checks the fields, then hands them to your secure backend.
   Success is shown ONLY when the backend answers { "ok": true }. */
(function () {
  var NS = window.NS, C = NS.config, form = document.getElementById("reg-form");
  if (C.ghlFormId && !C.previewMode) return embedGhl();

  /* GoHighLevel form: takes the place of the site's own fields. GoHighLevel saves the contact,
     sends the welcome email and opens the thank-you page (Form > Settings > On Submit). */
  function embedGhl() {
    var box = document.createElement("div"), f = document.createElement("iframe"), s = document.createElement("script"), fine = form.querySelector(".fine");
    box.className = "regform ghl"; f.id = "inline-" + C.ghlFormId; f.title = "NextSkill 2027 registration form"; f.src = "https://api.leadconnectorhq.com/widget/form/" + encodeURIComponent(C.ghlFormId);
    var d = { layout: '{"id":"INLINE"}', triggerType: "alwaysShow", triggerValue: "", activationType: "alwaysActivated", activationValue: "", deactivationType: "neverDeactivate", deactivationValue: "", formName: "NextSkill 2027 Registration", layoutIframeId: f.id, formId: C.ghlFormId };
    Object.keys(d).forEach(function (k) { f.dataset[k] = d[k]; });
    box.append(f, fine); form.replaceWith(box); s.src = "https://link.msgsndr.com/js/form_embed.js"; document.body.append(s);
  }

  var btn = form.querySelector("[type=submit]"), label = btn.querySelector("[data-label]"), msg = form.querySelector("[data-form-msg]"), labelText = label.textContent, started = Date.now(), busy = false;
  var UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

  // Remember where the visitor came from for this visit
  var q = new URLSearchParams(location.search), utm = {};
  try { utm = JSON.parse(NS.store.get("ns_utm") || "{}"); } catch (e) {}
  if (UTM.some(function (k) { return q.get(k); })) { utm = {}; UTM.forEach(function (k) { if (q.get(k)) utm[k] = q.get(k).slice(0, 200); }); NS.store.set("ns_utm", JSON.stringify(utm)); }

  var checks = {
    first_name: function (v) { return v.trim() ? "" : "Tell me what to call you. A nickname is fine."; },
    email: function (v) { v = v.trim(); return !v ? "I need an email address to send your challenges to." : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "That email doesn't look complete. It should look like name@example.com."; },
    challenge_email_consent: function (v, el) { return el.checked ? "" : "Please tick this box so I'm allowed to email you the challenges."; }
  };
  function check(id) {
    var el = form.elements[id], t = checks[id](el.value, el); document.getElementById("e-" + id).textContent = t;
    if (t) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid"); return !t;
  }
  Object.keys(checks).forEach(function (id) {
    var el = form.elements[id];
    el.addEventListener("blur", function () { if (el.value.trim() && el.type !== "checkbox") check(id); });
    el.addEventListener(el.type === "checkbox" ? "change" : "input", function () { if (el.hasAttribute("aria-invalid")) check(id); });
  });

  function payload() {
    var f = form.elements, p = {
      first_name: f.first_name.value.trim(), email: f.email.value.trim().toLowerCase(), professional_status: f.professional_status.value,
      learning_interests: Array.prototype.map.call(form.querySelectorAll("[name=learning_interests]:checked"), function (x) { return x.value; }),
      challenge_email_consent: f.challenge_email_consent.checked, marketing_consent: f.marketing_consent.checked,
      consent_timestamp: new Date().toISOString(), registration_source: C.registrationSource, company_url: f.company_url.value, form_ms: Date.now() - started
    };
    UTM.forEach(function (k) { p[k] = utm[k] || ""; }); return p;
  }

  /* Kit: same address as the form in your Kit account. No key needed. */
  function sendToKit(d) {
    // Spam traps: a hidden field people never see, and a form sent faster than anyone can type
    if (d.company_url || d.form_ms < 2000) return Promise.resolve({ ok: false, code: "server" });
    var b = new FormData(), ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, 15000);
    b.append("email_address", d.email); b.append("fields[first_name]", d.first_name);
    if (d.professional_status) b.append("fields[professional_status]", d.professional_status);
    if (d.learning_interests.length) b.append("fields[learning_interests]", d.learning_interests.join(", "));
    if (d.marketing_consent) b.append("fields[marketing_consent]", "Yes");
    return fetch("https://app.kit.com/forms/" + encodeURIComponent(C.kitFormId) + "/subscriptions", { method: "POST", headers: { Accept: "application/json" }, body: b, signal: ctl.signal })
      .then(function (res) { return res.json().catch(function () { return {}; }).then(function (j) {
        if (res.ok && j.status === "success") return { ok: true };
        // Kit sometimes asks for a quick "are you human" check on its own page before it accepts a sign-up
        if (res.ok && j.status === "quarantined" && /^https:\/\/([a-z0-9-]+\.)*(kit|convertkit)\.com\//.test(j.url || "")) return { ok: false, code: "check", url: j.url };
        return { ok: false, code: res.status === 429 ? "slow" : "server" };
      }); })
      .catch(function () { return { ok: false, code: navigator.onLine === false ? "offline" : "server" }; })
      .then(function (x) { clearTimeout(t); return x; });
  }

  /* The submission adapter. Swap this one function to use a different backend.
     Must resolve to { ok: true } or { ok: false, code: "..." } and never throw. */
  function submitRegistration(data) {
    if (C.previewMode) return new Promise(function (r) { setTimeout(function () { r({ ok: false, code: NS.demo.result === "error" ? "server" : "preview" }); }, 900); });
    if (!C.registrationEndpoint && C.kitFormId) return sendToKit(data);
    if (!C.registrationEndpoint) return Promise.resolve({ ok: false, code: "closed" });
    var ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, 15000);
    return fetch(C.registrationEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data), signal: ctl.signal })
      .then(function (res) { return res.json().catch(function () { return {}; }).then(function (b) { return res.ok && b.ok === true ? { ok: true } : { ok: false, code: res.status === 429 ? "slow" : res.status === 422 ? "invalid" : "server", fields: b.fields }; }); })
      .catch(function () { return { ok: false, code: navigator.onLine === false ? "offline" : "server" }; })
      .then(function (r) { clearTimeout(t); return r; });
  }

  var words = {
    closed: "Registration isn't open just yet. Please check back soon.",
    offline: "You look offline, so nothing was sent. Reconnect and try again. Your answers are still here.",
    slow: "That's a lot of tries in a short time. Wait a few minutes, then try again.",
    invalid: "Something in the form needs another look. Check the fields and try again.",
    server: "Your registration didn't go through, so you're not signed up yet. Your answers are still here. Please try again in a moment."
  };
  function say(text, note, link) {
    msg.hidden = false; msg.className = "form-msg" + (note ? " note" : ""); msg.textContent = text;
    if (link) { var a = document.createElement("a"); a.href = link[1]; a.textContent = link[0]; msg.append(" ", a); }
  }
  function setBusy(b) { busy = b; form.classList.toggle("busy", b); btn.setAttribute("aria-disabled", b); label.textContent = b ? "Saving your spot" : labelText; }

  // Live site with no backend yet: say so up front instead of after the form is filled in
  var closed = !C.previewMode && !C.registrationEndpoint && !C.kitFormId;
  if (closed) { btn.disabled = true; btn.classList.add("is-closed"); labelText = label.textContent = "Registration opens soon"; say(words.closed, true); form.prepend(msg); }

  form.addEventListener("submit", function (e) {
    e.preventDefault(); if (busy || closed) return; msg.hidden = true; msg.textContent = "";
    var bad = Object.keys(checks).filter(function (id) { return !check(id); });
    if (bad.length) { form.elements[bad[0]].focus(); return; }
    setBusy(true);
    submitRegistration(payload()).then(function (r) {
      setBusy(false);
      if (r && r.ok === true) return done();
      if (r.code === "preview") return say("Preview mode: the form works, but this is a preview, so nothing was saved or sent.", true, ["See the thank-you page preview", C.confirmationUrl]);
      if (r.code === "check") return say("One quick check before you're in:", true, ["confirm you're human", r.url]);
      if (r.fields) Object.keys(r.fields).forEach(function (id) { if (checks[id]) { document.getElementById("e-" + id).textContent = String(r.fields[id]); form.elements[id].setAttribute("aria-invalid", "true"); } });
      say(words[r.code] || words.server);
    });
  });

  function done() {
    NS.store.set("ns_name", form.elements.first_name.value.trim().slice(0, 40)); form.reset();
    if (NS.store.set("ns_registered", "yes")) { location.href = C.confirmationUrl; return; }
    var d = document.querySelector("[data-done]"), h = document.createElement("h3"), p = document.createElement("p"); // browser storage is blocked: confirm right here
    h.textContent = "You're officially on board!"; p.textContent = (C.confirmEmailRequired && !C.registrationEndpoint && C.kitFormId ? "Now check your email and confirm your spot. " : "Your registration is complete. ") + "Our first challenge unlocks in January 2027."; d.append(h, p); form.hidden = true; d.hidden = false; d.focus();
  }
})();
