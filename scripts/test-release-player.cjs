/* Deterministic media races that are hard to reproduce with fully cached MP3s.
   Run with: node --test scripts/test-release-player.cjs */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const source = readFileSync(require('node:path').join(__dirname, '../assets/js/release-player.js'), 'utf8');

function deferred() {
    let resolve, reject;
    const promise = new Promise((yes, no) => { resolve = yes; reject = no; });
    return { promise, resolve, reject };
}

class Element {
    constructor() {
        this.listeners = {};
        this.attributes = {};
        this.dataset = {};
        this.style = { setProperty() {} };
        const classes = new Set();
        this.classList = {
            add(name) { classes.add(name); },
            contains(name) { return classes.has(name); },
            toggle(name, force = !classes.has(name)) {
                if (force) classes.add(name);
                else classes.delete(name);
                return force;
            }
        };
        this.textContent = '';
    }
    addEventListener(type, callback) { (this.listeners[type] ||= []).push(callback); }
    emit(type, value) { for (const fn of this.listeners[type] || []) fn(value); }
    setAttribute(name, value) { this.attributes[name] = value; }
    querySelector() { return this.child; }
}

async function flush() { for (let i = 0; i < 20; i++) await Promise.resolve(); }

async function player({ lazy = false, library = 'available', holdLoads = false, trackSource = 'buttons', playback } = {}) {
    const selectors = ['.release-audio', '.release-play', '.release-waveform', '.release-wave-engine', '.release-wave-shape', '.release-wave-played', '.release-now-title', '.release-status', '.release-time'];
    const elements = Object.fromEntries(selectors.map(key => [key, new Element()]));
    const audio = elements['.release-audio'];
    const toggle = elements['.release-play'];
    toggle.child = new Element();
    const requests = [], loads = [], downloads = [], warnings = [];
    const tracks = (trackSource === 'buttons' ? [0, 1] : []).map(index => {
        const el = new Element();
        el.dataset = { title: `Track ${index}`, src: `/track-${index}.mp3`, duration: '300', waveform: '/wave.png' };
        return el;
    });
    const root = new Element();
    const shell = elements['.release-player-shell'] = new Element();
    const singleTrack = { title: 'Stereo-Type', src: '/stereo-type.mp3', duration: '210.009887', waveform: '/stereo-type.png' };
    if (trackSource === 'shell') Object.assign(shell.dataset, singleTrack);
    if (trackSource === 'root') Object.assign(root.dataset, singleTrack);
    if (lazy) root.dataset.load = 'lazy';
    if (playback) root.dataset.playback = playback;
    elements['.release-wave-engine'].getBoundingClientRect = () => ({ left: 0, width: 100 });
    root.querySelector = key => elements[key] || null;
    root.querySelectorAll = () => tracks;
    const ws = new Element();
    ws.on = ws.addEventListener;
    Object.assign(audio, { paused: true, ended: false, seeking: false, error: null, currentTime: 0, readyState: 4, networkState: 1 });
    audio.play = () => {
        const request = deferred();
        requests.push(request);
        audio.paused = false;
        ws.emit('play');
        return request.promise;
    };
    audio.pause = () => {
        if (audio.paused) return;
        audio.paused = true;
        queueMicrotask(() => ws.emit('pause'));
    };
    audio.load = () => { audio.reloads = (audio.reloads || 0) + 1; audio.error = null; audio.currentTime = 0; };
    ws.pause = audio.pause;
    ws.loadBlob = blob => {
        const load = deferred();
        loads.push(load);
        audio.src = blob.src;
        audio.error = null;
        audio.currentTime = 0;
        if (!holdLoads) load.resolve();
        return load.promise;
    };
    ws.isPlaying = () => !audio.paused && !audio.ended;
    ws.getDuration = () => tracks.length ? 300 : (loads.length ? Number(singleTrack.duration) : 0);
    ws.getCurrentTime = () => audio.currentTime;
    ws.setTime = seconds => {
        audio.currentTime = seconds;
        audio.ended = seconds === ws.getDuration();
        ws.emit('timeupdate', seconds);
    };
    const window = { location: { search: '' } };
    if (library !== 'missing') window.WaveSurfer = library === 'available' ? { create: () => ws } : {};
    runInNewContext(source, {
        document: { querySelector: () => root, documentElement: { dataset: { chrome: 'off' } } },
        window,
        URLSearchParams,
        AbortController,
        fetch: async (src, options) => {
            downloads.push({ src, signal: options.signal });
            return { ok: true, blob: async () => ({ src }) };
        },
        MutationObserver: class { observe() {} },
        console: { warn: (...args) => warnings.push(args), debug() {} }
    });
    await flush();
    return { root, shell, audio, toggle, ws, requests, loads, downloads, warnings, tracks,
        waveform: elements['.release-waveform'],
        title: () => elements['.release-now-title'].textContent,
        time: () => elements['.release-time'].textContent,
        click: () => toggle.emit('click'),
        status: () => elements['.release-status'].textContent,
        pressed: () => toggle.attributes['aria-pressed'] };
}

test('pause immediately cancels a pending play, without waiting for its promise', async () => {
    const p = await player();
    p.click();
    p.click();
    assert.equal(p.audio.paused, true);
    assert.equal(p.pressed(), 'false');
    p.requests[0].reject(Object.assign(new Error('interrupted by pause'), { name: 'AbortError' }));
    await flush();
    assert.equal(p.status(), 'READY');
    assert.equal(p.warnings.length, 0);
});

test('a stale failure after play/pause/play cannot turn off the new request', async () => {
    const p = await player();
    p.click(); p.click(); p.click();
    p.requests[0].reject(new Error('old playback failed'));
    p.requests[1].resolve();
    await flush();
    assert.equal(p.pressed(), 'true');
    assert.equal(p.audio.paused, false);
    assert.equal(p.status(), 'PLAYING');
    assert.equal(p.warnings.length, 0);
});

test('a previous track cannot fail the currently selected track', async () => {
    const p = await player();
    p.click();
    p.tracks[1].emit('click');
    await flush();
    p.requests[0].reject(new Error('old source failed'));
    p.requests[1].resolve();
    await flush();
    assert.equal(p.audio.src, '/track-1.mp3');
    assert.equal(p.status(), 'PLAYING');
    assert.equal(p.warnings.length, 0);
});

test('an interrupted seek retries once, and repeated cancellation never shows LOAD ERROR', async () => {
    const p = await player();
    p.click();
    p.audio.paused = true;
    p.requests[0].reject(Object.assign(new Error('seek interrupted play'), { name: 'AbortError' }));
    await flush();
    assert.equal(p.requests.length, 2);
    p.audio.paused = true;
    p.requests[1].reject(Object.assign(new Error('cancelled again'), { name: 'AbortError' }));
    await flush();
    assert.equal(p.requests.length, 2);
    assert.equal(p.status(), 'READY');
    assert.equal(p.pressed(), 'false');
});

test('a real media failure is logged and the next play retries the source at the same position', async () => {
    const p = await player();
    p.click();
    p.requests[0].resolve();
    await flush();
    p.audio.currentTime = 123;
    p.audio.error = { code: 2, message: 'network connection lost' };
    p.audio.emit('error');
    await flush();
    assert.equal(p.status(), 'LOAD ERROR');
    assert.equal(p.audio.paused, true);
    assert.equal(p.warnings.length, 1);
    p.click();
    await flush();
    assert.equal(p.loads.length, 2);
    p.audio.emit('loadedmetadata');
    p.requests[1].resolve();
    await flush();
    assert.equal(p.audio.currentTime, 123);
    assert.equal(p.status(), 'PLAYING');
});

test('autoplay denial requests another click without reloading a valid file', async () => {
    const p = await player();
    p.click();
    p.audio.paused = true;
    p.requests[0].reject(Object.assign(new Error('user gesture required'), { name: 'NotAllowedError' }));
    await flush();
    assert.equal(p.status(), 'PRESS PLAY');
    p.click();
    p.requests[1].resolve();
    await flush();
    assert.equal(p.loads.length, 1);
    assert.equal(p.status(), 'PLAYING');
});

test('seek completion preserves playing and paused intent', async () => {
    const p = await player();
    p.audio.emit('seeked');
    assert.equal(p.requests.length, 0);
    p.click();
    p.requests[0].resolve();
    await flush();
    p.audio.seeking = true;
    p.audio.pause();
    await flush();
    assert.equal(p.pressed(), 'true');
    p.audio.seeking = false;
    p.audio.emit('seeked');
    p.requests[1].resolve();
    await flush();
    assert.equal(p.status(), 'PLAYING');
    p.click();
    await flush();
    p.audio.emit('seeked');
    assert.equal(p.requests.length, 2);
    assert.equal(p.status(), 'READY');
});

test('browser or OS pause is respected instead of forcing playback back on', async () => {
    const p = await player();
    p.click();
    p.requests[0].resolve();
    await flush();
    p.audio.pause();
    await flush();
    assert.equal(p.pressed(), 'false');
    assert.equal(p.status(), 'READY');
    assert.equal(p.requests.length, 1);
});

test('a load superseded by a newer one rejects without showing LOAD ERROR', async () => {
    const p = await player({ holdLoads: true });
    p.tracks[1].emit('click');
    await flush();
    assert.equal(p.loads.length, 2);
    p.loads[0].reject(Object.assign(new Error('superseded'), { name: 'AbortError' }));
    await flush();
    assert.equal(p.status(), 'LOADING');
    p.loads[1].resolve();
    await flush();
    p.requests[0].resolve();
    await flush();
    assert.equal(p.status(), 'PLAYING');
    assert.equal(p.warnings.length, 0);
});

test('switching tracks cancels the obsolete download before loading the selected file', async () => {
    const p = await player();
    p.tracks[0].emit('click');
    p.tracks[1].emit('click');
    await flush();
    assert.equal(p.downloads[1].signal.aborted, true);
    assert.equal(p.loads.length, 2);
    assert.equal(p.audio.src, '/track-1.mp3');
    p.requests[0].resolve();
    await flush();
    assert.equal(p.status(), 'PLAYING');
});

test('an eager player downloads the first track on open', async () => {
    const p = await player();
    assert.equal(p.downloads.length, 1);
    assert.equal(p.status(), 'READY');
});

test('a lazy player downloads nothing until Play, then plays the shown track', async () => {
    const p = await player({ lazy: true });
    assert.equal(p.downloads.length, 0);
    assert.equal(p.status(), 'READY');
    p.click();
    assert.equal(p.status(), 'LOADING');
    await flush();
    assert.equal(p.downloads.length, 1);
    assert.equal(p.audio.src, '/track-0.mp3');
    p.requests[0].resolve();
    await flush();
    assert.equal(p.status(), 'PLAYING');
});

test('a key seek on a lazy player downloads the track and keeps the position, paused', async () => {
    const p = await player({ lazy: true });
    p.waveform.emit('keydown', { key: 'ArrowRight', preventDefault() {} });
    await flush();
    assert.equal(p.downloads.length, 1);
    p.audio.emit('loadedmetadata');
    await flush();
    assert.equal(p.audio.currentTime, 5);
    assert.equal(p.requests.length, 0);
    assert.equal(p.status(), 'READY');
});

test('a waveform click on a lazy player is kept from WaveSurfer and seeks after the download', async () => {
    const p = await player({ lazy: true });
    let stopped = 0;
    const event = { clientX: 50, stopPropagation() { stopped++; } };
    p.waveform.emit('pointerdown', event);
    assert.equal(p.downloads.length, 0);
    p.waveform.emit('click', event);
    await flush();
    assert.equal(stopped, 2);
    assert.equal(p.downloads.length, 1);
    p.audio.emit('loadedmetadata');
    assert.equal(p.audio.currentTime, 150);
    p.waveform.emit('click', event);
    assert.equal(stopped, 2);
    assert.equal(p.downloads.length, 1);
});

for (const lazy of [false, true]) {
    for (const { key, start, target } of [
        { key: 'ArrowUp', start: 120, target: 125 },
        { key: 'ArrowDown', start: 120, target: 115 },
        { key: 'ArrowUp', start: 298, target: 300 },
        { key: 'ArrowDown', start: 2, target: 0 }
    ]) {
        test(`${key} seeks from ${start} to ${target} on ${lazy ? 'a lazy' : 'an eager'} player`, async () => {
            const p = await player({ lazy });
            assert.equal(p.downloads.length, lazy ? 0 : 1);
            p.audio.currentTime = start;
            let prevented = 0;
            p.waveform.emit('keydown', { key, preventDefault() { prevented++; } });
            assert.equal(prevented, 1);
            assert.equal(p.waveform.attributes['aria-valuenow'], String(target));
            await flush();
            assert.equal(p.downloads.length, 1);
            if (lazy) p.audio.emit('loadedmetadata');
            assert.equal(p.audio.currentTime, target);
            assert.equal(p.audio.paused, true);
            assert.equal(p.requests.length, 0);
            assert.equal(p.status(), 'READY');
        });
    }
}

test('Play keeps its name while pressed and names the selected track', async () => {
    const p = await player();
    assert.equal(p.toggle.attributes['aria-label'], 'Play Track 0');
    assert.equal(p.pressed(), 'false');
    p.click();
    assert.equal(p.toggle.attributes['aria-label'], 'Play Track 0');
    assert.equal(p.pressed(), 'true');
    assert.equal(p.toggle.child.textContent, 'Ⅱ');
    p.requests[0].resolve();
    await flush();
    assert.equal(p.toggle.attributes['aria-label'], 'Play Track 0');
    p.tracks[1].emit('click');
    await flush();
    assert.equal(p.toggle.attributes['aria-label'], 'Play Track 1');
    assert.equal(p.pressed(), 'true');
});

for (const library of ['missing', 'missing-create']) {
    for (const lazy of [false, true]) {
        test(`${lazy ? 'a lazy' : 'an eager'} player falls back without downloading when WaveSurfer is ${library}`, async () => {
            const p = await player({ lazy, library });
            assert.equal(p.root.classList.contains('is-fallback'), true);
            assert.equal(p.downloads.length, 0);
            assert.equal(p.loads.length, 0);
            assert.equal(p.requests.length, 0);
            assert.equal(p.warnings.length, 0);
            assert.equal(Object.keys(p.toggle.listeners).length, 0);
            assert.equal(Object.keys(p.waveform.listeners).length, 0);
        });
    }
}

test('a lazy single track shows its unnumbered title and ignores clicks outside its controls', async () => {
    const p = await player({ lazy: true, trackSource: 'shell', playback: 'once' });
    assert.equal(p.title(), 'Stereo-Type');
    assert.equal(p.time(), '00:00 / 03:30');
    assert.equal(p.waveform.attributes['aria-valuetext'], '00:00 of 03:30');
    assert.equal(p.toggle.attributes['aria-label'], 'Play Stereo-Type');
    assert.equal(p.status(), 'READY');
    assert.equal(p.downloads.length, 0);
    for (const element of [p.shell, p.root]) {
        assert.equal(element.attributes['aria-current'], undefined);
        element.emit('click');
    }
    await flush();
    assert.equal(p.downloads.length, 0);
    assert.equal(p.requests.length, 0);
});

for (const playback of ['once', undefined]) {
    test(`a lazy single track finishes and replays without another download (${playback || 'default'} playback)`, async () => {
        const p = await player({ lazy: true, trackSource: 'shell', playback });
        assert.equal(p.downloads.length, 0);
        p.click();
        assert.equal(p.status(), 'LOADING');
        await flush();
        assert.deepEqual(p.downloads.map(download => download.src), ['/stereo-type.mp3']);
        p.requests[0].resolve();
        await flush();
        assert.equal(p.status(), 'PLAYING');
        assert.equal(p.pressed(), 'true');

        p.ws.setTime(p.ws.getDuration());
        p.ws.emit('finish');
        await flush();
        assert.equal(p.audio.paused, true);
        assert.equal(p.status(), 'READY');
        assert.equal(p.pressed(), 'false');
        assert.equal(p.root.classList.contains('is-playing'), false);
        assert.equal(p.time(), '03:30 / 03:30');
        assert.equal(p.downloads.length, 1);
        assert.equal(p.loads.length, 1);

        p.click();
        assert.equal(p.audio.currentTime, 0);
        p.requests[1].resolve();
        await flush();
        assert.equal(p.time(), '00:00 / 03:30');
        assert.equal(p.status(), 'PLAYING');
        assert.equal(p.pressed(), 'true');
        assert.equal(p.downloads.length, 1);
        assert.equal(p.loads.length, 1);
    });
}

for (const { key, start, target } of [
    { key: 'ArrowUp', start: 0, target: 5 },
    { key: 'ArrowDown', start: 10, target: 5 },
    { key: 'ArrowRight', start: 0, target: 5 },
    { key: 'ArrowLeft', start: 10, target: 5 },
    { key: 'Home', start: 10, target: 0 },
    { key: 'End', start: 0, target: 210.009887 }
]) {
    test(`${key} downloads a lazy single track and seeks while paused`, async () => {
        const p = await player({ lazy: true, trackSource: 'shell', playback: 'once' });
        assert.equal(p.downloads.length, 0);
        p.audio.currentTime = start;
        let prevented = false;
        p.waveform.emit('keydown', { key, preventDefault() { prevented = true; } });
        assert.equal(prevented, true);
        assert.equal(p.waveform.attributes['aria-valuenow'], String(Math.round(target)));
        await flush();
        p.audio.emit('loadedmetadata');
        assert.equal(p.audio.currentTime, target);
        assert.equal(p.downloads.length, 1);
        assert.equal(p.requests.length, 0);
        assert.equal(p.audio.paused, true);
        assert.equal(p.status(), 'READY');
    });
}

test('a waveform click downloads a lazy single track and seeks while paused', async () => {
    const p = await player({ lazy: true, trackSource: 'shell', playback: 'once' });
    let stopped = 0;
    const event = { clientX: 50, stopPropagation() { stopped++; } };
    p.waveform.emit('pointerdown', event);
    assert.equal(p.downloads.length, 0);
    p.waveform.emit('click', event);
    await flush();
    p.audio.emit('loadedmetadata');
    assert.equal(stopped, 2);
    assert.equal(p.audio.currentTime, 210.009887 / 2);
    p.waveform.emit('click', event);
    assert.equal(stopped, 2);
    assert.equal(p.downloads.length, 1);
    assert.equal(p.requests.length, 0);
    assert.equal(p.audio.paused, true);
    assert.equal(p.status(), 'READY');
});

for (const library of ['missing', 'missing-create']) {
    test(`a single track falls back without downloading when WaveSurfer is ${library}`, async () => {
        const p = await player({ lazy: true, trackSource: 'shell', library });
        assert.equal(p.root.classList.contains('is-fallback'), true);
        assert.equal(p.downloads.length, 0);
        assert.equal(p.requests.length, 0);
        assert.equal(p.warnings.length, 0);
        assert.deepEqual(p.toggle.listeners, {});
        assert.deepEqual(p.waveform.listeners, {});
    });
}

test('a single track can read metadata from the root when the shell has no source', async () => {
    const p = await player({ trackSource: 'root' });
    assert.equal(p.title(), 'Stereo-Type');
    assert.deepEqual(p.downloads.map(download => download.src), ['/stereo-type.mp3']);
    assert.equal(p.status(), 'READY');
    assert.deepEqual(p.root.listeners, {});
    assert.equal(p.root.attributes['aria-current'], undefined);
});

test('a player without track buttons or a source does nothing', async () => {
    const p = await player({ trackSource: 'none' });
    assert.equal(p.downloads.length, 0);
    assert.deepEqual(p.ws.listeners, {});
    assert.deepEqual(p.toggle.listeners, {});
});

for (const playback of ['once', undefined]) {
    test(`a multitrack player advances and honours ${playback || 'default'} playback on the last track`, async () => {
        const p = await player({ playback });
        assert.equal(p.title(), '01 · Track 0');
        p.ws.emit('finish');
        await flush();
        assert.equal(p.title(), '02 · Track 1');
        assert.deepEqual(p.tracks.map(track => track.attributes['aria-current']), ['false', 'true']);
        p.requests[0].resolve();
        await flush();

        p.ws.emit('finish');
        await flush();
        const stops = playback === 'once';
        assert.equal(p.title(), stops ? '02 · Track 1' : '01 · Track 0');
        assert.equal(p.pressed(), stops ? 'false' : 'true');
        assert.equal(p.downloads.length, stops ? 2 : 3);
    });
}
