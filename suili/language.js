// Respect explicit language links, then the language selected on the main site.
(() => {
    const url = new URL(location.href);
    const choice = url.searchParams.get("lang");
    let preferred = navigator.language;
    try { preferred = localStorage.getItem("selectedLanguage") || preferred; } catch {}
    const zh = document.documentElement.lang === "zh-Hans";
    const wanted = choice ? /^zh/i.test(choice) : zh || /^zh/i.test(preferred);
    if (wanted !== zh) {
        const path = url.pathname.replace(/index\.html$/, "");
        url.pathname = wanted ? path.replace(/\/?$/, "/zh/") : path.replace(/\/zh\/?$/, "/");
        location.replace(url.href);
    }
})();
