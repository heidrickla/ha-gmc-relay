/* airgap-theme 1.0.0
   Optional helper for theme.css: adds the scan sweep when the page has none, and a light/dark
   toggle on any [data-theme-toggle] element, remembered per browser. No dependencies, no network. */
(function () {
  "use strict";
  var KEY = "airgap-theme";
  var root = document.documentElement;

  // Storage can throw (private windows, blocked site data); the theme then lasts for the page only.
  function load() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(v) {
    try { localStorage.setItem(KEY, v); } catch (e) { /* not remembered */ }
  }

  function get() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }
  // Paints the theme and labels the toggles; only an explicit choice is saved.
  function apply(theme) {
    var t = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", t);
    var toggles = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < toggles.length; i++) {
      toggles[i].setAttribute("aria-pressed", String(t === "light"));
      toggles[i].setAttribute("title", t === "light" ? "Switch to dark" : "Switch to light");
    }
  }
  function set(theme) { apply(theme); save(get()); }
  function toggle() { set(get() === "light" ? "dark" : "light"); }

  // Applied before first paint when the script is loaded in <head>.
  var stored = load();
  if (stored === "light" || stored === "dark") root.setAttribute("data-theme", stored);

  function ready() {
    if (document.body && !document.querySelector(".scan")) {
      var scan = document.createElement("div");
      scan.className = "scan";
      scan.setAttribute("aria-hidden", "true");
      document.body.insertBefore(scan, document.body.firstChild);
    }
    apply(get());
    document.addEventListener("click", function (ev) {
      var el = ev.target && ev.target.closest ? ev.target.closest("[data-theme-toggle]") : null;
      if (el) { ev.preventDefault(); toggle(); }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready);
  else ready();

  window.airgapTheme = { get: get, set: set, toggle: toggle };
})();
