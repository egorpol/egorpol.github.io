---
layout: page
title: Works
description: "Compositions, electronic music releases, mastering, and live-electronics realisations by Egor Polyakov."
permalink: /works/
last_modified_at: 2026-12-04
breadcrumb:
  - title: Works
---
{% assign cv = site.data.cv %}

<header class="page-intro">
  <p class="eyebrow">Artistic practice</p>
  <h1>Works</h1>
  <p class="lead">Studio and stage work between new music, electronic club music, and band productions: my own compositions and releases, mastering for independent labels, and live electronics and mastering for other artists’ productions.</p>
</header>

<section class="entry-group" aria-labelledby="compositions-title">
  <h2 id="compositions-title">Compositions</h2>
  <ul class="works-list">
    {% for work in cv.artistic_works %}
    <li>
      <span class="reference-year">{{ work.year }}</span>
      <div>
        <p class="work-title">{% if work.url %}<a href="{{ work.url | relative_url }}">{{ work.title }}</a>{% else %}{{ work.title }}{% endif %}</p>
        <p class="work-detail">{{ work.detail }}</p>
        {% if work.audio %}
        <audio class="work-audio" controls preload="none" src="{{ work.audio | relative_url }}"></audio>
        {% if work.audio_note %}<p class="reference-meta">{{ work.audio_note }}</p>{% endif %}
        {% endif %}
      </div>
    </li>
    {% endfor %}
  </ul>
</section>

<section class="entry-group" aria-labelledby="realisation-title">
  <h2 id="realisation-title">Realisation for other artists</h2>
  <p class="section-intro">Live electronics, spatial-audio system design, restoration, and stem mastering for concert and installation productions. Several of the productions with Fabian Russ came out of interdisciplinary teams with dance, theatre, and video; in each, I was responsible for the live electronics and mastering.</p>
  <ul class="works-list">
    {% for item in cv.artistic_support %}
    <li>
      <span class="reference-year">{{ item.year }}</span>
      <div>
        <p class="work-title">{{ item.title }}</p>
        <p class="work-detail">{{ item.artists }}</p>
        <p class="work-roles">{{ item.role | capitalize }} — {{ item.venue }}</p>
      </div>
    </li>
    {% endfor %}
  </ul>
</section>

<section class="entry-group" aria-labelledby="releases-title">
  <h2 id="releases-title">Releases</h2>
  <ul class="works-list">
    {% for rel in cv.releases %}
    <li>
      <span class="reference-year">{{ rel.year }}</span>
      <div>
        <p class="work-title">{% if rel.url %}<a href="{{ rel.url | relative_url }}">{{ rel.title }}</a>{% else %}{{ rel.title }}{% endif %}</p>
        <p class="work-detail">{{ rel.artist }} · {{ rel.label }}</p>
      </div>
    </li>
    {% endfor %}
  </ul>
</section>

<section class="entry-group mastering-section" id="mastering" aria-labelledby="mastering-title">
  <h2 id="mastering-title">Mastering</h2>
  {% include mastering.html %}
</section>
