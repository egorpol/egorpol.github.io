(function () {
    'use strict';

    var notice = document.querySelector('[data-site-notice]');
    if (!notice) return;

    var root = document.documentElement;
    var key = 'site-notice-dismissed';
    var version = notice.dataset.version;
    var dismiss = notice.querySelector('.site-notice-dismiss');
    var restore;

    function syncRootState(hidden) {
        if (!root || !root.dataset) return;
        if (hidden) {
            root.dataset.siteNotice = 'dismissed';
        } else {
            delete root.dataset.siteNotice;
        }
    }

    // theme-init.js hides a dismissed notice before first paint; sync the
    // DOM hidden state and interactive controls once this deferred script runs.
    try {
        notice.hidden = localStorage.getItem(key) === version;
    } catch (_error) {
        // Reading the site never depends on storage being available.
    }
    syncRootState(notice.hidden);
    dismiss.hidden = false;

    dismiss.addEventListener('click', function () {
        notice.hidden = true;
        syncRootState(true);
        if (restore) restore.hidden = false;
        try {
            localStorage.setItem(key, version);
        } catch (_error) {
            // Dismissal still works for this visit.
        }
        var heading = document.getElementById('hero-title');
        if (heading) heading.focus({ preventScroll: true });
    });

    function bindRestore() {
        restore = document.querySelector('[data-site-notice-restore]');
        if (!restore) return;
        restore.hidden = !notice.hidden;
        restore.addEventListener('click', function () {
            try {
                localStorage.removeItem(key);
            } catch (_error) {
                // Restoring the note does not require storage either.
            }
            notice.hidden = false;
            syncRootState(false);
            restore.hidden = true;
            dismiss.focus();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bindRestore, { once: true });
    } else {
        bindRestore();
    }
}());
