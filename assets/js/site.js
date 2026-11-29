(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- email ---------- */

  var config = window.SITE_CONFIG || {};

  if (config.email) {
    document.querySelectorAll("[data-email]").forEach(function (el) {
      var subject = el.getAttribute("data-email-subject");
      var href = "mailto:" + config.email;

      if (subject) {
        href += "?subject=" + encodeURIComponent(subject);
      }

      el.setAttribute("href", href);

      if (el.hasAttribute("data-email-text")) {
        el.textContent = config.email;
      }
    });
  }

  /* ---------- social / profile icons ---------- */

  var social = config.social || {};

  document.querySelectorAll("[data-social]").forEach(function (el) {
    var url = social[el.getAttribute("data-social")];

    if (url) {
      el.setAttribute("href", url);
      el.removeAttribute("hidden");
    } else {
      el.setAttribute("hidden", "");
    }
  });

  /* ---------- privacy-friendly analytics (optional) ---------- */

  if (
    config.cloudflareAnalyticsToken &&
    /^https?:$/.test(window.location.protocol)
  ) {
    var beacon = document.createElement("script");
    beacon.type = "module";
    beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
    beacon.setAttribute(
      "data-cf-beacon",
      JSON.stringify({ token: config.cloudflareAnalyticsToken })
    );
    document.head.appendChild(beacon);
  }

  /* ---------- light / dark theme ---------- */

  var themeToggle = document.querySelector(".theme-toggle");
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function effectiveTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function syncThemeButton() {
    var dark = effectiveTheme() === "dark";
    var label = dark ? "Switch to light theme" : "Switch to dark theme";

    if (themeMeta) {
      themeMeta.setAttribute("content", dark ? "#1f1b17" : "#faf9f6");
    }

    if (!themeToggle) return;
    themeToggle.setAttribute("aria-label", label);
    themeToggle.setAttribute("title", label);
  }

  syncThemeButton();

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = effectiveTheme() === "dark" ? "light" : "dark";

      if (next === "dark") {
        root.setAttribute("data-theme", "dark");
      } else {
        root.removeAttribute("data-theme");
      }

      try {
        localStorage.setItem("theme", next);
      } catch (e) {}

      syncThemeButton();
    });
  }

  /* ---------- header height (keeps sticky in-page nav aligned) ---------- */

  var masthead = document.querySelector(".masthead");

  function syncHeaderHeight() {
    if (!masthead) return;
    document.documentElement.style.setProperty(
      "--header-h",
      masthead.offsetHeight + "px"
    );
  }

  syncHeaderHeight();
  window.addEventListener("resize", syncHeaderHeight);

  /* ---------- CV print button ---------- */

  var printButton = document.getElementById("print-cv");

  if (printButton) {
    printButton.addEventListener("click", function () {
      window.print();
    });
  }

  /* ---------- hero choice buttons ---------- */

  var choiceButtons = Array.prototype.slice.call(
    document.querySelectorAll("[data-choice]")
  );

  if (choiceButtons.length) {
    var restoreChoice = null;

    try {
      restoreChoice = sessionStorage.getItem("heroChoice");
    } catch (e) {}

    function selectChoice(name) {
      choiceButtons.forEach(function (button) {
        button.classList.toggle(
          "is-selected",
          button.getAttribute("data-choice") === name
        );
      });
    }

    if (restoreChoice) selectChoice(restoreChoice);

    choiceButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var choice = button.getAttribute("data-choice");
        selectChoice(choice);

        try {
          sessionStorage.setItem("heroChoice", choice);
        } catch (e) {}
      });
    });
  }

  /* ---------- profile photo gallery ---------- */

  var gallery = document.getElementById("photo-gallery");

  if (gallery) {
    var photos = Array.prototype.slice.call(
      gallery.querySelectorAll(".profile-card__img")
    );
    var dots = Array.prototype.slice.call(
      gallery.querySelectorAll(".profile-card__dot")
    );

    var photoTimer = null;

    function currentPhoto() {
      for (var i = 0; i < photos.length; i += 1) {
        if (photos[i].classList.contains("is-active")) return i;
      }
      return 0;
    }

    function stopRotation() {
      if (photoTimer) {
        clearInterval(photoTimer);
        photoTimer = null;
      }
    }

    function startRotation() {
      if (photos.length < 2) return;
      stopRotation();
      photoTimer = setInterval(function () {
        showPhoto((currentPhoto() + 1) % photos.length);
      }, 5000);
    }

    function showPhoto(index) {
      photos.forEach(function (img, i) {
        var active = i === index;
        img.classList.toggle("is-active", active);
        img.setAttribute("aria-hidden", active ? "false" : "true");
      });

      dots.forEach(function (dot, i) {
        dot.setAttribute("aria-pressed", String(i === index));
      });

      var active = photos[index];
      if (active) {
        // currentSrc is already absolute, so the url() resolves against the page
        // rather than against the stylesheet that consumes the custom property.
        var src = active.currentSrc || active.src;
        if (src) {
          gallery.style.setProperty("--photo-src", 'url("' + src + '")');
        }
      }
    }

    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        var index = parseInt(dot.getAttribute("data-photo"), 10);
        if (!isNaN(index)) {
          showPhoto(index);
          if (gallery.matches(":hover")) startRotation();
        }
      });
    });

    gallery.addEventListener("mouseenter", startRotation);
    gallery.addEventListener("mouseleave", stopRotation);

    showPhoto(0);
  }

  /* ---------- mobile navigation ---------- */

  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");

  if (toggle && links) {
    var setOpen = function (open) {
      links.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      var label = toggle.querySelector(".sr-only");
      if (label) label.textContent = open ? "Close menu" : "Menu";
      syncHeaderHeight();
    };

    toggle.addEventListener("click", function () {
      setOpen(!links.classList.contains("open"));
    });

    links.addEventListener("click", function (event) {
      if (
        event.target.closest("a") &&
        window.matchMedia("(max-width: 900px)").matches
      ) {
        setOpen(false);
      }
    });

    document.addEventListener("click", function (event) {
      if (
        links.classList.contains("open") &&
        !links.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && links.classList.contains("open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900 && links.classList.contains("open")) {
        setOpen(false);
      }
    });
  }

  /* ---------- publication filter ---------- */

  var filters = Array.prototype.slice.call(
    document.querySelectorAll(".pub-filter")
  );
  var pubRows = Array.prototype.slice.call(
    document.querySelectorAll("#pub-list .pub-row")
  );
  var pubEmpty = document.getElementById("pub-empty");
  var pubStatus = document.getElementById("pub-status");

  if (filters.length && pubRows.length) {
    filters.forEach(function (button) {
      button.addEventListener("click", function () {
        var filter = button.getAttribute("data-filter");
        var shown = 0;

        filters.forEach(function (other) {
          other.setAttribute(
            "aria-pressed",
            String(other === button)
          );
        });

        pubRows.forEach(function (row) {
          var visible =
            filter === "all" || row.getAttribute("data-author") === filter;
          row.hidden = !visible;
          if (visible) shown += 1;
        });

        if (pubEmpty) pubEmpty.hidden = shown !== 0;

        if (pubStatus) {
          pubStatus.textContent =
            "Showing " +
            shown +
            (shown === 1 ? " publication." : " publications.");
        }
      });
    });
  }

  /* ---------- in-page navigation scrollspy ---------- */

  var pageMap = document.querySelector(".page-map");

  if (pageMap) {
    var mapLinks = Array.prototype.slice.call(
      pageMap.querySelectorAll('a[href^="#"]')
    );
    var sections = mapLinks
      .map(function (link) {
        return document.querySelector(link.getAttribute("href"));
      })
      .filter(Boolean);

    var setCurrent = function (id) {
      mapLinks.forEach(function (link) {
        if (id && link.getAttribute("href") === "#" + id) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    var updateCurrent = function () {
      var marker =
        window.scrollY +
        (masthead ? masthead.offsetHeight : 0) +
        72;
      var current = null;

      sections.forEach(function (section) {
        if (section.offsetTop <= marker) current = section.id;
      });

      setCurrent(current);
    };

    var ticking = false;
    window.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          updateCurrent();
          ticking = false;
        });
      },
      { passive: true }
    );

    window.addEventListener("resize", updateCurrent);
    updateCurrent();

    mapLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setCurrent(link.getAttribute("href").slice(1));
      });
    });
  }

  /* ---------- back to top ---------- */

  var toTop = document.createElement("button");
  toTop.className = "to-top";
  toTop.type = "button";
  toTop.setAttribute("aria-label", "Back to top");
  toTop.textContent = "↑";
  document.body.appendChild(toTop);

  var syncToTop = function () {
    toTop.classList.toggle(
      "is-visible",
      !footerVisible && window.scrollY > 640
    );
  };

  var footer = document.querySelector(".page-footer");
  var footerVisible = false;

  window.addEventListener("scroll", syncToTop, { passive: true });

  if (footer && "IntersectionObserver" in window) {
    var footerObserver = new IntersectionObserver(
      function (entries) {
        footerVisible = entries[0].isIntersecting;
        syncToTop();
      },
      { rootMargin: "0px 0px 80px 0px", threshold: 0 }
    );
    footerObserver.observe(footer);
  }

  syncToTop();

  toTop.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth"
    });
  });
})();
