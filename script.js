// Language toggle: swaps every [data-en]/[data-ar] node and flips document direction.
(function () {
  var KEY = "im-lang";
  var root = document.documentElement;
  var toggle = document.getElementById("lang-toggle");
  var metaDesc = document.querySelector('meta[name="description"]');
  var titles = {
    en: "Islam Madyan — Flutter & Android Developer",
    ar: "إسلام مدين — مطوّر Flutter وAndroid"
  };
  var descs = {
    en: "Islam Madyan is a Flutter and Android developer in Cairo. Offline-first apps, handheld inventory tools, LAN sync, label printing and Supabase backends.",
    ar: "إسلام مدين، مطوّر Flutter وAndroid في القاهرة. تطبيقات تعمل بدون إنترنت، أدوات جرد على أجهزة يدوية، مزامنة على الشبكة المحلية، طباعة ملصقات، وباك إند على Supabase."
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
