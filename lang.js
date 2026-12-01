// Language handling for the welcome page (English at /, Japanese at /ja/).
// First visit: browsers that list Japanese are sent to the Japanese page.
// After that, the visitor's own choice (the switch in the header) is remembered.
(function () {
    var KEY = "monokko-lang";
    var isJapanesePage = /\/ja\/(index\.html)?$/.test(location.pathname);
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) { /* storage unavailable */ }

    if (!saved && !isJapanesePage) {
        var langs = navigator.languages || [navigator.language || "en"];
        var wantsJapanese = langs.some(function (l) { return /^ja\b/i.test(l); });
        if (wantsJapanese) { location.replace("ja/"); return; }
    }

    document.addEventListener("click", function (ev) {
        var link = ev.target.closest && ev.target.closest("a[data-lang]");
        if (!link) { return; }
        try { localStorage.setItem(KEY, link.getAttribute("data-lang")); } catch (e) { /* ignore */ }
    });
})();
