// Small helpers used on every page: the phone menu.
(function () {
  "use strict";
  var btn = document.querySelector("[data-menu]");
  var nav = document.getElementById("top-nav");
  if (!btn || !nav) return;
  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    setOpen(!nav.classList.contains("is-open"));
  });
  document.addEventListener("click", function (e) {
    if (nav.classList.contains("is-open") && !nav.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
})();

// Cookie choices: remember Accept/Decline and tell Google (Consent Mode). Footer link reopens the banner.
(function () {
  "use strict";
  var bar = document.getElementById("consent-bar");
  if (!bar) return;
  var KEY = "aj_consent";
  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function apply(v) {
    if (typeof window.gtag !== "function") return;
    window.gtag("consent", "update", { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
  }
  if (!read()) bar.hidden = false;
  bar.addEventListener("click", function (e) {
    var b = e.target.closest("[data-consent]");
    if (!b) return;
    var v = b.getAttribute("data-consent") === "granted" ? "granted" : "denied";
    save(v); apply(v); bar.hidden = true;
  });
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-consent-open]")) bar.hidden = false;
  });
})();
