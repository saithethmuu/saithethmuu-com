/* Always open the gallery page at the top. */
try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
window.scrollTo(0, 0);
window.addEventListener('load', function () { window.scrollTo(0, 0); });
window.addEventListener('pageshow', function () { window.scrollTo(0, 0); });
