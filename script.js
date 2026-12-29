// Language toggle, live header line, scroll reveal and reading progress.
(function () {
  var KEY = "im-lang";
  var root = document.documentElement;
  var toggle = document.getElementById("lang-toggle");
  var metaDesc = document.querySelector('meta[name="description"]');
  var nowLine = document.getElementById("now-line");
  var nowText = document.getElementById("now-text");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var titles = {
    en: "Islam Madyn — Flutter Developer & Instructor",
    ar: "إسلام مدين — مطوّر Flutter ومدرّب برمجة"
  };
  var descs = {
    en: "Islam Madyn is a Flutter developer and programming instructor in Cairo. Cross-platform apps with Clean Architecture, Bloc and Firebase, and teaching programming at Academy Plus.",
    ar: "إسلام مدين، مطوّر Flutter ومدرّب برمجة في القاهرة. تطبيقات متعددة المنصات بـ Clean Architecture وBloc وFirebase، وتدريس البرمجة في Academy Plus."
  };

  var phrases = [];
  var phraseIndex = 0;
  var timer = null;

  function readPhrases(lang) {
    if (!nowLine) return [];
    var raw = nowLine.getAttribute(lang === "ar" ? "data-ar" : "data-en") || "";
    return raw.split("|").filter(Boolean);
  }

  function showPhrase(i, animate) {
    if (!nowText || !phrases.length) return;
    var next = phrases[i % phrases.length];
    if (!animate || reduce) {
      nowText.textContent = next;
      return;
    }
    nowText.classList.add("is-out");
    window.setTimeout(function () {
      nowText.textContent = next;
      nowText.classList.remove("is-out");
    }, 280);
  }

  function startRotation(lang) {
    if (timer) { window.clearInterval(timer); timer = null; }
    phrases = readPhrases(lang);
    phraseIndex = 0;
    showPhrase(0, false);
    if (reduce || phrases.length < 2) return;
    timer = window.setInterval(function () {
      if (document.hidden) return;
      phraseIndex += 1;
      showPhrase(phraseIndex, true);
    }, 4500);
  }

  function apply(lang) {
    var isAr = lang === "ar";
    root.lang = lang;
    root.dir = isAr ? "rtl" : "ltr";

    document.querySelectorAll("[data-en]").forEach(function (el) {
      if (el === nowLine) return;
      var text = el.getAttribute(isAr ? "data-ar" : "data-en");
      if (text !== null) el.textContent = text;
    });

    document.title = titles[lang];
    if (metaDesc) metaDesc.setAttribute("content", descs[lang]);

    toggle.textContent = isAr ? "EN" : "عربي";
    toggle.setAttribute("aria-label", isAr ? "Switch language to English" : "Switch language to Arabic");
    toggle.setAttribute("lang", isAr ? "en" : "ar");
    startRotation(lang);
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var start = saved === "ar" ? "ar" : "en";

  if (toggle) {
    toggle.addEventListener("click", function () {
      apply(root.lang === "ar" ? "en" : "ar");
    });
  }

  // Scroll reveal
  if (!reduce && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(".sec-head, .project, .job, .skill-row, .contact > .wrap > *");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });

    root.classList.add("reveal-ready");
    targets.forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = Math.min(i % 5, 4) * 55 + "ms";
      observer.observe(el);
    });
  }

  // Reading progress
  var bar = document.getElementById("progress-bar");
  if (bar) {
    var ticking = false;
    var paint = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      bar.style.width = Math.max(0, Math.min(100, pct)) + "%";
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(paint); }
    }, { passive: true });
    window.addEventListener("resize", paint);
    paint();
  }

  apply(start);
})();

// Pointer spotlight, glyph tilt and hero parallax.
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  var spot = document.getElementById("spotlight");
  if (spot && fine && !reduce) {
    var sx = 0, sy = 0, queued = false;
    var move = function (e) {
      sx = e.clientX; sy = e.clientY;
      spot.style.opacity = "1";
      if (!queued) {
        queued = true;
        window.requestAnimationFrame(function () {
          spot.style.transform = "translate3d(" + sx + "px," + sy + "px,0)";
          queued = false;
        });
      }
    };
    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseleave", function () { spot.style.opacity = "0"; });
  }

  if (fine && !reduce) {
    document.querySelectorAll(".glyph").forEach(function (tile) {
      var raf = false, tx = 0, ty = 0;
      var paint = function () {
        tile.style.transform = "perspective(420px) rotateX(" + ty + "deg) rotateY(" + tx + "deg) scale(1.04)";
        raf = false;
      };
      tile.addEventListener("mousemove", function (e) {
        var r = tile.getBoundingClientRect();
        tx = ((e.clientX - r.left) / r.width - 0.5) * 14;
        ty = ((e.clientY - r.top) / r.height - 0.5) * -14;
        if (!raf) { raf = true; window.requestAnimationFrame(paint); }
      });
      tile.addEventListener("mouseleave", function () {
        tile.style.transform = "";
      });
    });
  }

  if (!reduce) {
    var ticking = false;
    var setVar = function () {
      document.documentElement.style.setProperty("--sy", String(window.scrollY));
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(setVar); }
    }, { passive: true });
    setVar();
  }
})();
