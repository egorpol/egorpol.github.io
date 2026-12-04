---
layout: page
title: Swirl Planet EP
description: "The Two Unknown Guys EP, four previously unreleased tracks recovered from an old backup, and the story of Ornithopter Records."
permalink: /works/swirl-planet/
last_modified_at: 2026-12-04
audio_player: true
image: /assets/images/releases/two-unknown-guys-swirl-planet-original.jpg
image_width: 600
image_height: 600
image_alt: "Cover artwork for Swirl Planet EP by Two Unknown Guys"
breadcrumb:
  - title: Works
    url: /works/
  - title: Swirl Planet EP
scripts:
  - /assets/lib/wavesurfer-8.0.5.min.js
  - /assets/js/release-player.js?v=20261104-1
structured_data:
  '@context': 'https://schema.org'
  '@type': 'MusicAlbum'
  name: 'Swirl Planet EP'
  albumReleaseType: 'https://schema.org/EPRelease'
  datePublished: '2009'
  numTracks: 4
  url: 'https://egorpol.github.io/works/swirl-planet/'
  image: 'https://egorpol.github.io/assets/images/releases/two-unknown-guys-swirl-planet-original.jpg'
  sameAs: 'https://www.discogs.com/release/1634631'
  byArtist:
    '@type': 'MusicGroup'
    name: 'Two Unknown Guys'
    member:
      '@type': 'Person'
      '@id': 'https://egorpol.github.io/#person'
      name: 'Egor Polyakov'
  track:
    - '@type': 'MusicRecording'
      name: 'Swirl Planet'
      duration: 'PT6M23S'
    - '@type': 'MusicRecording'
      name: 'Sand Movement'
      duration: 'PT7M3S'
    - '@type': 'MusicRecording'
      name: 'Sand Movement (Christoph Schindling Remix)'
      duration: 'PT8M3S'
    - '@type': 'MusicRecording'
      name: 'Sand Movement (Adverb Remix)'
      duration: 'PT8M50S'
---

<article class="release-page" data-release-player data-load="lazy">
  <header class="release-hero">
    <figure class="release-cover" data-release-cover data-pixel-cover="{{ '/assets/images/releases/two-unknown-guys-swirl-planet-zx.png' | relative_url }}" data-pixel-cover-dark="{{ '/assets/images/releases/two-unknown-guys-swirl-planet-zx-dark.png' | relative_url }}">
      <img src="{{ '/assets/images/releases/two-unknown-guys-swirl-planet-original.jpg' | relative_url }}" alt="A weathered, eye-like planet floating against a dark field of stars" loading="eager" fetchpriority="high" decoding="async" width="600" height="600" data-no-viewer>
      <figcaption>In Pixel view, move across the cover to uncover the original artwork.</figcaption>
    </figure>
    <div class="release-heading">
      <p class="eyebrow">Two Unknown Guys · 2009</p>
      <h1>Swirl Planet EP</h1>
      <dl class="release-facts">
        <div><dt>Project</dt><dd>Two Unknown Guys</dd></div>
        <div><dt>Release</dt><dd><a href="https://www.discogs.com/release/1634631" target="_blank" rel="noopener noreferrer">Ornithopter Records · OR 005</a></dd></div>
        <div><dt>Format</dt><dd>MP3 · 320 kbps · stereo · 44.1 kHz</dd></div>
        <div><dt>Audio</dt><dd>55:35 · eight tracks</dd></div>
      </dl>
    </div>
  </header>

  <section class="content-section release-opening-story" aria-labelledby="summer-title">
    <p class="section-label">Story</p>
    <h2 id="summer-title">From Wiesbaden to Leipzig</h2>
    <div class="release-story-copy">
      <p>After I met Ilya and Christoph Schindling during the <a href="https://web.archive.org/web/20040602220522/http://techhouse.ee/eng/" target="_blank" rel="noopener noreferrer">techhouse.ee</a> days, we began seeing each other regularly in person, in Leipzig and around Frankfurt. The online conversations turned into friendships, visits, and a lot of music.</p>
      <p>One summer, Ilya and I visited Chris in Wiesbaden. We spent the time making music together and having fun, without much of a plan beyond that. Ilya and I produced our tracks for the original EP afterwards in Leipzig. I still have a pile of unreleased tracks and loops from that period.</p>
      <p>One detail I always remember about “Swirl Planet”: the sound that keeps appearing throughout the track is a sample of Darth Vader’s breathing. Yes, really.</p>
      <p>The player below also includes four previously unreleased tracks that I was lucky to find on an old backup. Ilya and I produced “All Night Long”, “Cold Frog”, and “Love Diffuser” in August 2008; “Medium Surf” is a track the three of us made together during our visit to Chris.</p>
    </div>
  </section>

  <section class="content-section release-listen" aria-label="Swirl Planet EP audio player">
    <div class="release-player-shell">
      <audio class="release-audio" preload="auto"></audio>
      <div class="release-player-meta">
        <span class="release-now-title">01 · Swirl Planet</span>
        <span>MP3 · 320 kbps · 44.1 kHz</span>
      </div>
      <div class="release-waveform" role="slider" tabindex="0" aria-label="Seek through Swirl Planet" aria-valuemin="0" aria-valuemax="383" aria-valuenow="0">
        <span class="release-wave-shape" aria-hidden="true"></span>
        <span class="release-wave-played" aria-hidden="true"></span>
        <span class="release-wave-playhead" aria-hidden="true"></span>
        <span class="release-wave-engine" aria-hidden="true"></span>
      </div>
      <div class="release-transport">
        <div class="release-patch" aria-label="Playback signal path">
          <button class="release-play" type="button" aria-label="Play Swirl Planet" aria-pressed="false"><span aria-hidden="true">▶</span></button>
          <span class="release-cord" aria-hidden="true"></span>
          <span class="release-object">sfplay~<i aria-hidden="true"></i></span>
          <span class="release-cord release-signal-cord" aria-hidden="true"></span>
          <span class="release-object">dac~</span>
          <span class="release-status" aria-live="polite">READY</span>
        </div>
        <time class="release-time">00:00 / 06:23</time>
      </div>
    </div>

    <div class="release-fallback">
      <p><strong>Swirl Planet</strong></p>
      <audio controls preload="none" src="{{ '/assets/audio/swirl-planet/01-swirl-planet.mp3' | relative_url }}" aria-label="Swirl Planet"></audio>
      <p><strong>Sand Movement</strong></p>
      <audio controls preload="none" src="{{ '/assets/audio/swirl-planet/02-sand-movement.mp3' | relative_url }}" aria-label="Sand Movement"></audio>
      <p><strong>Sand Movement (Christoph Schindling Remix)</strong></p>
      <audio controls preload="none" src="{{ '/assets/audio/swirl-planet/03-sand-movement-christoph-schindling-remix.mp3' | relative_url }}" aria-label="Sand Movement (Christoph Schindling Remix)"></audio>
      <p><strong>Sand Movement (Adverb Remix)</strong></p>
      <audio controls preload="none" src="{{ '/assets/audio/swirl-planet/04-sand-movement-adverb-remix.mp3' | relative_url }}" aria-label="Sand Movement (Adverb Remix)"></audio>
      <p><strong>All Night Long</strong></p>
      <audio controls preload="none" src="{{ '/assets/audio/swirl-planet/05-all-night-long.mp3' | relative_url }}" aria-label="All Night Long"></audio>
      <p><strong>Cold Frog</strong></p>
      <audio controls preload="none" src="{{ '/assets/audio/swirl-planet/06-cold-frog.mp3' | relative_url }}" aria-label="Cold Frog"></audio>
      <p><strong>Love Diffuser</strong></p>
      <audio controls preload="none" src="{{ '/assets/audio/swirl-planet/07-love-diffuser.mp3' | relative_url }}" aria-label="Love Diffuser"></audio>
      <p><strong>Medium Surf (with Christoph Schindling)</strong></p>
      <audio controls preload="none" src="{{ '/assets/audio/swirl-planet/08-medium-surf.mp3' | relative_url }}" aria-label="Medium Surf (with Christoph Schindling)"></audio>
    </div>

    <ol class="release-tracks" aria-label="Track list">
      <li>
        <button type="button" data-track data-title="Swirl Planet" data-duration="383.139025" data-src="{{ '/assets/audio/swirl-planet/01-swirl-planet.mp3' | relative_url }}" data-waveform="{{ '/assets/images/releases/swirl-planet-waveforms/01-swirl-planet.png' | relative_url }}" aria-current="true"><span>01</span><strong>Swirl Planet</strong><time>06:23</time></button>
      </li>
      <li>
        <button type="button" data-track data-title="Sand Movement" data-duration="423.578413" data-src="{{ '/assets/audio/swirl-planet/02-sand-movement.mp3' | relative_url }}" data-waveform="{{ '/assets/images/releases/swirl-planet-waveforms/02-sand-movement.png' | relative_url }}"><span>02</span><strong>Sand Movement</strong><time>07:03</time></button>
      </li>
      <li>
        <button type="button" data-track data-title="Sand Movement (Christoph Schindling Remix)" data-duration="483.971678" data-src="{{ '/assets/audio/swirl-planet/03-sand-movement-christoph-schindling-remix.mp3' | relative_url }}" data-waveform="{{ '/assets/images/releases/swirl-planet-waveforms/03-sand-movement-christoph-schindling-remix.png' | relative_url }}"><span>03</span><strong>Sand Movement <small>Christoph Schindling Remix</small></strong><time>08:03</time></button>
      </li>
      <li>
        <button type="button" data-track data-title="Sand Movement (Adverb Remix)" data-duration="530.469637" data-src="{{ '/assets/audio/swirl-planet/04-sand-movement-adverb-remix.mp3' | relative_url }}" data-waveform="{{ '/assets/images/releases/swirl-planet-waveforms/04-sand-movement-adverb-remix.png' | relative_url }}"><span>04</span><strong>Sand Movement <small>Adverb Remix</small></strong><time>08:50</time></button>
      </li>
      <li>
        <button type="button" data-track data-title="All Night Long" data-duration="376.836644" data-src="{{ '/assets/audio/swirl-planet/05-all-night-long.mp3' | relative_url }}" data-waveform="{{ '/assets/images/releases/swirl-planet-waveforms/05-all-night-long.png' | relative_url }}"><span>05</span><strong>All Night Long <small>August 2008 · previously unreleased</small></strong><time>06:16</time></button>
      </li>
      <li>
        <button type="button" data-track data-title="Cold Frog" data-duration="377.092063" data-src="{{ '/assets/audio/swirl-planet/06-cold-frog.mp3' | relative_url }}" data-waveform="{{ '/assets/images/releases/swirl-planet-waveforms/06-cold-frog.png' | relative_url }}"><span>06</span><strong>Cold Frog <small>August 2008 · previously unreleased</small></strong><time>06:17</time></button>
      </li>
      <li>
        <button type="button" data-track data-title="Love Diffuser" data-duration="403.748571" data-src="{{ '/assets/audio/swirl-planet/07-love-diffuser.mp3' | relative_url }}" data-waveform="{{ '/assets/images/releases/swirl-planet-waveforms/07-love-diffuser.png' | relative_url }}"><span>07</span><strong>Love Diffuser <small>August 2008 · previously unreleased</small></strong><time>06:43</time></button>
      </li>
      <li>
        <button type="button" data-track data-title="Medium Surf (with Christoph Schindling)" data-duration="356.658503" data-src="{{ '/assets/audio/swirl-planet/08-medium-surf.mp3' | relative_url }}" data-waveform="{{ '/assets/images/releases/swirl-planet-waveforms/08-medium-surf.png' | relative_url }}"><span>08</span><strong>Medium Surf <small>With Christoph Schindling · previously unreleased</small></strong><time>05:56</time></button>
      </li>
    </ol>
  </section>

  <section class="content-section release-context" aria-labelledby="label-story-title">
    <p class="section-label">Ornithopter Records</p>
    <h2 id="label-story-title">Three friends, a label, and a studio</h2>
    <div class="release-story-copy">
      <p>Chris had the idea of starting a techdub-oriented label with digital distribution. He knew people who could help him with the financial side, and we worked out a division of labour: Chris would handle organisation, promotion, and distribution; Ilya would make the artwork; I would do the mastering.</p>
      <p>Ilya was studying physics when we met, but he was also a gifted painter and spent a lot of time making digital illustrations, game art, and web design. I like to think I helped encourage him to move to Germany and study painting. He did, at the Academy of Fine Arts Leipzig (HGB). These days his own business takes up most of his time, and sadly he makes less art and music than he used to. You can check out some of his art <a href="https://www.instagram.com/ilyazonov/" target="_blank" rel="noopener noreferrer">on Instagram</a>.</p>
      <p>I was studying electroacoustic music in Leipzig and had almost unlimited access to the studio. There were analogue EQs, compressors, and channel strips to experiment with, and I spent a lot of time learning by listening. Trying to master tracks myself felt like a natural next step. Friends—and my professor—liked the results, and gradually more people started asking me to work on their music.</p>
      <p>For about two years, Ilya and I did our part largely for free and for fun. From my side, the difficult part came when distribution revenues and payments became unclear. Artists were asking when they would be paid, and for a long stretch we also lost contact with Chris. The label gradually became inactive. I do not know everything that was happening on his side, but eventually we moved on: Ilya towards painting, and me towards my doctorate.</p>
      <p>What remains for me is also the good part: the friendships, the studio experiments, and those summer days spent making music together. <em>Swirl Planet</em> is a little piece of that time.</p>
      <p><a href="{{ '/works/#mastering' | relative_url }}">Mastering credits from Ornithopter and beyond</a> · <a href="{{ '/works/rubber-duck-massacre/' | relative_url }}"><em>The Rubber Duck Massacre EP</em> and the beginnings of Two Unknown Guys</a></p>
    </div>
  </section>
</article>
