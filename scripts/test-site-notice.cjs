/* No browser dependencies: exercise notice persistence and storage fallback. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../assets/js/site-notice.js'), 'utf8');
const key = 'site-notice-dismissed';

function setup({ saved, blocked = false, version = 'archive-growing-v1', ready = 'loading' } = {}) {
    const values = new Map(saved ? [[key, saved]] : []);
    function element(hidden = false) {
        return {
            hidden,
            listeners: {},
            addEventListener(type, fn) { this.listeners[type] = fn; },
            focus() { this.focused = true; }
        };
    }
    const dismiss = element(true);
    const restore = element(true);
    const heading = element();
    const notice = Object.assign(element(), {
        dataset: { version },
        querySelector: () => dismiss
    });
    const documentElement = { dataset: saved === version ? { siteNotice: 'dismissed' } : {} };
    const document = {
        readyState: ready,
        documentElement,
        querySelector: selector => selector === '[data-site-notice]' ? notice : restore,
        getElementById: () => heading,
        addEventListener(type, fn) { if (type === 'DOMContentLoaded') this.ready = fn; }
    };
    const localStorage = {
        getItem(name) { if (blocked) throw Error('Storage blocked'); return values.get(name); },
        setItem(name, value) { if (blocked) throw Error('Storage blocked'); values.set(name, value); },
        removeItem(name) { if (blocked) throw Error('Storage blocked'); values.delete(name); }
    };
    vm.runInNewContext(source, { document, localStorage });
    if (document.ready) document.ready();
    return { notice, dismiss, restore, heading, values, documentElement };
}

let state = setup();
assert.equal(state.notice.hidden, false);
assert.equal(state.documentElement.dataset.siteNotice, undefined);
assert.equal(state.dismiss.hidden, false);
assert.equal(state.restore.hidden, true);
state.dismiss.listeners.click();
assert.equal(state.notice.hidden, true);
assert.equal(state.documentElement.dataset.siteNotice, 'dismissed');
assert.equal(state.restore.hidden, false);
assert.equal(state.heading.focused, true);
assert.equal(state.values.get(key), 'archive-growing-v1');

state = setup({ saved: state.values.get(key) });
assert.equal(state.notice.hidden, true, 'Dismissal persists on the next visit');
assert.equal(state.documentElement.dataset.siteNotice, 'dismissed');
state.restore.listeners.click();
assert.equal(state.notice.hidden, false);
assert.equal(state.documentElement.dataset.siteNotice, undefined, 'Restore clears pre-paint hide attribute');
assert.equal(state.restore.hidden, true);
assert.equal(state.dismiss.focused, true);
assert.equal(state.values.has(key), false);

const bumped = setup({ saved: 'archive-growing-v1', version: 'archive-growing-v2' });
assert.equal(bumped.notice.hidden, false);
assert.equal(bumped.documentElement.dataset.siteNotice, undefined);
assert.equal(setup({ saved: 'archive-growing-v1', ready: 'complete' }).notice.hidden, true);
state = setup({ blocked: true });
state.dismiss.listeners.click();
assert.equal(state.notice.hidden, true);
assert.equal(state.documentElement.dataset.siteNotice, 'dismissed');
state.restore.listeners.click();
assert.equal(state.notice.hidden, false);
assert.equal(state.documentElement.dataset.siteNotice, undefined);

const initSource = fs.readFileSync(path.join(__dirname, '../assets/js/theme-init.js'), 'utf8');
function runInit({ saved, noticeVersion = 'archive-growing-v1', blocked = false } = {}) {
    const documentElement = { dataset: noticeVersion ? { noticeVersion } : {} };
    const document = { documentElement };
    const window = { matchMedia: () => ({ matches: false }) };
    const localStorage = {
        getItem(name) {
            if (blocked) throw Error('Storage blocked');
            return name === key ? saved : null;
        }
    };
    vm.runInNewContext(initSource, { document, window, localStorage });
    return documentElement.dataset;
}
assert.equal(runInit({ saved: 'archive-growing-v1' }).siteNotice, 'dismissed');
assert.equal(runInit({ saved: 'archive-growing-v1', noticeVersion: 'archive-growing-v2' }).siteNotice, undefined);
assert.equal(runInit({ saved: null }).siteNotice, undefined);
assert.equal(runInit({ saved: 'archive-growing-v1', blocked: true }).siteNotice, undefined);

vm.runInNewContext(source, { document: { querySelector: () => null } });
console.log('Site notice: dismissal, restoration, versioning, storage fallback, and focus checks passed.');
