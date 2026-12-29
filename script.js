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

// App mockups: tiny looping simulations, one per project.
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var mocks = Array.prototype.slice.call(document.querySelectorAll(".mock[data-scene]"));
  if (!mocks.length) return;

  var DUR = 6000;
  var fmt = function (n) { return n.toLocaleString("en-US"); };

  var SCENES = {
    warehouse: function (el, t) {
      var qty = el.querySelectorAll(".qty");
      var a = t > 1500, b = t > 3000;
      qty[0].textContent = a ? "132" : "128";
      qty[0].classList.toggle("up", a);
      qty[1].textContent = b ? "68" : "64";
      qty[1].classList.toggle("up", b);
      el.querySelector(".count").textContent = fmt(1248 + (a ? 1 : 0) + (b ? 1 : 0));
    },
    pos: function (el, t) {
      var items = el.querySelectorAll(".item");
      var prices = [35, 10, 15, 20, 45];
      var total = 0;
      items.forEach(function (item, i) {
        var on = t > 600 * (i + 1);
        item.classList.toggle("on", on);
        if (on) total += prices[i];
      });
      el.querySelector(".sum").textContent = fmt(total);
      el.querySelector(".btn-line").classList.toggle("pulse", t > 2500);
    },
    sales: function (el, t) {
      var visits = el.querySelectorAll(".visit");
      var done = 0;
      visits.forEach(function (v, i) {
        var isDone = t > 900 * (i + 1);
        v.classList.toggle("done", isDone);
        v.querySelector(".state").textContent = isDone ? "\u2713" : "\u00b7\u00b7\u00b7";
        if (isDone) done++;
      });
      el.querySelector(".done-n").textContent = String(done);
    },
    dashboard: function (el, t) {
      var p = Math.min(1, t / 2200);
      var eased = 1 - Math.pow(1 - p, 3);
      el.querySelector(".kpi-val").textContent = fmt(Math.round(48200 * eased));
      var bars = el.querySelectorAll(".bars i");
      var peaks = [0.55, 0.8, 0.42, 0.95, 0.68, 0.36];
      bars.forEach(function (bar, i) {
        var bp = Math.min(1, Math.max(0, (t - 220 * i) / 900));
        bar.style.height = (14 + 86 * peaks[i] * bp) + "%";
      });
    },
    shop: function (el, t) {
      var tiles = el.querySelectorAll(".tiles i");
      var n = 0;
      tiles.forEach(function (tile, i) {
        var loaded = t > 400 + 500 * i;
        tile.classList.toggle("loaded", loaded);
        if (loaded) n++;
      });
      el.querySelector(".cart-n").textContent = String(n);
    },
    chat: function (el, t) {
      var bubbles = el.querySelectorAll(".bubble");
      bubbles.forEach(function (b, i) {
        b.classList.toggle("on", t > 700 + 1200 * i);
      });
      var typing = el.querySelector(".typing");
      typing.classList.toggle("on", t < 700 || (t > 2900 && t < 3700));
    },
    notes: function (el, t) {
      var tasks = el.querySelectorAll(".task");
      var done = 0;
      tasks.forEach(function (task, i) {
        var isDone = t > 600 + 1000 * i;
        task.classList.toggle("done", isDone);
        if (isDone) done++;
      });
      el.querySelector(".progress span").style.width = (done / tasks.length) * 100 + "%";
    },
    weather: function (el, t) {
      var p = Math.min(1, t / 2000);
      el.querySelector(".temp").textContent = (18 + Math.round(6 * p)) + "\u00b0";
      var heads = el.querySelectorAll(".headline");
      heads.forEach(function (h, i) { h.classList.toggle("on", t > 700 + 650 * i); });
      var sun = el.querySelector(".sun");
      if (sun) sun.style.transform = "rotate(" + (t / 40) + "deg)";
    }
  };

  window.__mockState = function (t) {
    mocks.forEach(function (el) {
      var scene = SCENES[el.dataset.scene];
      if (scene) scene(el, t);
    });
  };

  var live = new Set();
  var raf = null;

  function tick(now) {
    live.forEach(function (el) {
      if (!el._start) el._start = now;
      var scene = SCENES[el.dataset.scene];
      if (scene) scene(el, (now - el._start) % DUR);
    });
    raf = live.size ? window.requestAnimationFrame(tick) : null;
  }

  function start() {
    if (!raf) raf = window.requestAnimationFrame(tick);
  }

  if (reduce) {
    mocks.forEach(function (el) {
      var scene = SCENES[el.dataset.scene];
      if (scene) scene(el, DUR - 1);
    });
    return;
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var el = entry.target;
        if (entry.isIntersecting) {
          el._start = performance.now();
          live.add(el);
          el.classList.add("is-live");
          start();
        } else {
          live.delete(el);
          el.classList.remove("is-live");
        }
      });
    }, { threshold: 0.2 });

    mocks.forEach(function (el) {
      io.observe(el);
      el.addEventListener("click", function () {
        el._start = performance.now();
        if (!live.has(el)) { live.add(el); start(); }
      });
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        live.clear();
      } else {
        mocks.forEach(function (el) {
          var r = el.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0) {
            el._start = performance.now();
            live.add(el);
          }
        });
        start();
      }
    });
  }
})();
