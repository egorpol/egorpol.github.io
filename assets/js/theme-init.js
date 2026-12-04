(function () {
    try {
        var savedTheme = localStorage.getItem('theme');
        var validSaved = savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : null;
        var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.dataset.theme = validSaved || (prefersDark ? 'dark' : 'light');
    } catch (_error) {
        document.documentElement.dataset.theme = 'light';
    }

    // Pixel view is on unless it has been switched off. Restored here,
    // before first paint, so the site never flashes the wrong state on load.
    try {
        document.documentElement.dataset.chrome =
            localStorage.getItem('chrome') === 'off' ? 'off' : 'on';
    } catch (_error) {
        document.documentElement.dataset.chrome = 'on';
    }

    // Hide a previously dismissed homepage notice before first paint so
    // site-notice.js can load deferred without flashing or blocking the hero.
    try {
        var noticeVersion = document.documentElement.dataset.noticeVersion;
        if (noticeVersion && localStorage.getItem('site-notice-dismissed') === noticeVersion) {
            document.documentElement.dataset.siteNotice = 'dismissed';
        }
    } catch (_error) {}
}());
