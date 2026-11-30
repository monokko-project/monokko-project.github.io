// Language handling for the welcome page (Japanese at /, English at /en/).
// First visit: browsers that do not list Japanese are sent to the English page.
// After that, the visitor's own choice (the switch in the header) is remembered.
(function () {
    var KEY = "monokko-lang";
    var isEnglishPage = /\/en\/(index\.html)?$/.test(location.pathname);
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) { /* storage unavailable */ }

    if (!saved && !isEnglishPage) {
        var langs = navigator.languages || [navigator.language || "ja"];
        var wantsJapanese = langs.some(function (l) { return /^ja\b/i.test(l); });
        if (!wantsJapanese) { location.replace("en/"); return; }
    }

    document.addEventListener("click", function (ev) {
        var link = ev.target.closest && ev.target.closest("a[data-lang]");
        if (!link) { return; }
        try { localStorage.setItem(KEY, link.getAttribute("data-lang")); } catch (e) { /* ignore */ }
    });
})();
