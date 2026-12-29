// Language toggle: swaps every [data-en]/[data-ar] node and flips document direction.
(function () {
  var KEY = "im-lang";
  var root = document.documentElement;
  var toggle = document.getElementById("lang-toggle");
  var metaDesc = document.querySelector('meta[name="description"]');
  var titles = {
    en: "Islam Madyn — Flutter Developer & Instructor",
    ar: "إسلام مدين — مطوّر Flutter ومدرّب برمجة"
  };
  var descs = {
    en: "Islam Madyn is a Flutter developer and programming instructor in Cairo. Cross-platform apps with Clean Architecture, Bloc and Firebase, and teaching programming at Academy Plus.",
    ar: "إسلام مدين، مطوّر Flutter ومدرّب برمجة في القاهرة. تطبيقات متعددة المنصات بـ Clean Architecture وBloc وFirebase، وتدريس البرمجة في Academy Plus."
  };

  function apply(lang) {
    var isAr = lang === "ar";
    root.lang = lang;
    root.dir = isAr ? "rtl" : "ltr";

    document.querySelectorAll("[data-en]").forEach(function (el) {
      var text = el.getAttribute(isAr ? "data-ar" : "data-en");
      if (text !== null) el.textContent = text;
    });

    document.title = titles[lang];
    if (metaDesc) metaDesc.setAttribute("content", descs[lang]);

    toggle.textContent = isAr ? "EN" : "عربي";
    toggle.setAttribute(
      "aria-label",
      isAr ? "Switch language to English" : "Switch language to Arabic"
    );
    toggle.setAttribute("lang", isAr ? "en" : "ar");
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var start = saved === "ar" ? "ar" : "en";

  toggle.addEventListener("click", function () {
    apply(root.lang === "ar" ? "en" : "ar");
  });

  apply(start);
})();
