(function () {
  "use strict";

  /* ---- Dark mode toggle ---- */
  var themeToggle = document.getElementById("theme-toggle");
  var root = document.documentElement;

  themeToggle.addEventListener("click", function () {
    var current = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", current);
    localStorage.setItem("mn-theme", current);
  });

  /* ---- Hamburger menu ---- */
  var hamburger = document.getElementById("hamburger");
  var navLinks = document.getElementById("nav-links");
  var navOverlay = document.getElementById("nav-overlay");

  function openMenu() {
    navLinks.classList.add("is-open");
    navOverlay.classList.add("is-visible");
    hamburger.setAttribute("aria-expanded", "true");
    hamburger.setAttribute("aria-label", "Close menu");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    navLinks.classList.remove("is-open");
    navOverlay.classList.remove("is-visible");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Open menu");
    document.body.style.overflow = "";
  }

  hamburger.addEventListener("click", function () {
    var isOpen = navLinks.classList.contains("is-open");
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navOverlay.addEventListener("click", closeMenu);

  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeMenu();
    }
  });

  /* ---- Sticky nav shadow on scroll ---- */
  var navbar = document.querySelector(".navbar");
  var lastScrolled = false;

  window.addEventListener(
    "scroll",
    function () {
      var scrolled = window.scrollY > 8;
      if (scrolled !== lastScrolled) {
        navbar.classList.toggle("is-scrolled", scrolled);
        lastScrolled = scrolled;
      }
    },
    { passive: true }
  );

  /* ---- Scroll reveal ---- */
  var revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();