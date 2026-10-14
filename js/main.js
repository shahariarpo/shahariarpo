/* ==========================================================================
   main.js — minimal progressive enhancement
   --------------------------------------------------------------------------
   Only two jobs: the mobile nav toggle and keeping the footer year current.
   The site is fully usable with JavaScript disabled.
   ========================================================================== */

(function () {
  "use strict";

  /* --- Mobile nav toggle ------------------------------------------------ */
  var toggle = document.querySelector(".nav__toggle");
  var links = document.getElementById("nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.getAttribute("data-open") === "true";
      links.setAttribute("data-open", String(!open));
      toggle.setAttribute("aria-expanded", String(!open));
    });

    // Close the menu after following an in-page link.
    links.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        links.setAttribute("data-open", "false");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    // Reset state if the viewport grows back to desktop.
    window.matchMedia("(min-width: 48.01rem)").addEventListener("change", function (event) {
      if (event.matches) {
        links.setAttribute("data-open", "false");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* --- Footer year ------------------------------------------------------ */
  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
