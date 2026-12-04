---
layout: page
title: Curriculum Vitae
description: "CV of Egor Polyakov — computational musicology, production and mastering, research software, teaching, composition, and artistic-technical realisation."
permalink: /cv/
last_modified_at: 2026-12-04
scripts:
  - /assets/js/cv-navigation.js
breadcrumb:
  - title: CV
structured_data:
  '@context': 'https://schema.org'
  '@type': 'ProfilePage'
  name: 'Curriculum Vitae — Egor Polyakov'
  description: 'Professional curriculum vitae of Egor Polyakov, computational musicologist, producer, and postdoctoral researcher.'
  url: 'https://egorpol.github.io/cv/'
  dateModified: '2026-12-04'
  inLanguage: 'en'
  mainEntity:
    '@type': 'Person'
    '@id': 'https://egorpol.github.io/#person'
    name: 'Egor Polyakov'
    alternateName: 'Egor Poliakov'
    honorificPrefix: 'Dr.'
    jobTitle: 'Postdoctoral Researcher in Computational Musicology'
    image: 'https://egorpol.github.io/assets/images/avatar.jpg'
    url: 'https://egorpol.github.io/'
    identifier: 'https://orcid.org/0000-0003-0913-0429'
    worksFor:
      '@type': 'CollegeOrUniversity'
      name: 'University of Music FRANZ LISZT Weimar'
      alternateName:
        - 'Hochschule für Musik FRANZ LISZT Weimar'
        - 'HfM Weimar'
      url: 'https://www.hfm-weimar.de/'
    sameAs:
      - 'https://orcid.org/0000-0003-0913-0429'
      - 'https://github.com/egorpol'
      - 'https://www.linkedin.com/in/egor-polyakov-6a2114315/'
---
{% assign cv = site.data.cv %}

<div class="cv-page">
  <header class="cv-intro">
    <p class="eyebrow">Academic curriculum vitae</p>
    <h1>Egor Polyakov</h1>
    <p class="cv-role">{{ cv.job_title }} · {{ cv.affiliation }}</p>
    <p class="lead">{{ cv.profile }}</p>
    <div class="cv-actions">
      <a class="button button-primary" href="{{ cv.pdf.path | relative_url }}" download="{{ cv.pdf.filename }}">Download PDF</a>
      <a class="button button-secondary" href="{{ cv.pdf_de.path | relative_url }}" download="{{ cv.pdf_de.filename }}" hreflang="de" lang="de">Lebenslauf (PDF, Deutsch)</a>
      <a class="button button-secondary" href="mailto:{{ cv.contact.email }}">Email</a>
      <details class="cv-jump">
        <summary class="button button-secondary">Jump to section <span class="cv-jump-arrow" aria-hidden="true">↓</span></summary>
        <nav class="cv-jump-links" aria-label="CV sections">
          <a href="#experience">Experience</a>
          <a href="#career-context">Context</a>
          <a href="#education">Education</a>
          <a href="#teaching">Teaching</a>
          <a href="#practice">Practice</a>
          <a href="#funding">Funding</a>
          <a href="#publications">Publications</a>
          <a href="#talks">Talks</a>
        </nav>
      </details>
    </div>
  </header>

  <section class="trajectory-section" aria-labelledby="trajectory-title">
    <div class="trajectory-copy" data-patch="head">
      <p class="section-label">Practice-to-research trajectory</p>
      <h2 id="trajectory-title">A map of my professional development</h2>
      {% include patch-nubs.html %}
    </div>
    <ol class="trajectory-grid trajectory-connected">
      {% for item in cv.trajectory %}
      <li>
        {% include patch-cord.html %}
        <span class="trajectory-index">0{{ forloop.index }}</span>
        <strong>{{ item.stage }}</strong>
        <p>{{ item.text }}</p>
        {% include patch-nubs.html %}
      </li>
      {% endfor %}
    </ol>
  </section>

  <section class="cv-section" aria-labelledby="competencies-title">
    <h2 id="competencies-title">Integrated Competencies</h2>
    <dl class="competency-grid">
      {% for item in cv.competencies %}
      <div>
        <dt>{{ item.label }}</dt>
        <dd>{{ item.text }}</dd>
      </div>
      {% endfor %}
    </dl>
  </section>

  <section class="cv-section" id="experience" aria-labelledby="experience-title">
    <h2 id="experience-title">Professional Experience</h2>
    {% for job in cv.experience %}
    <article class="cv-entry">
      <div class="cv-entry-date">{{ job.dates }}</div>
      <div class="cv-entry-body">
        <h3>{{ job.role }}</h3>
        <p class="cv-organisation">{{ job.org }} · {{ job.location }}</p>
        <ul>
          {% for bullet in job.bullets %}
          <li>{{ bullet | markdownify | remove: '<p>' | remove: '</p>' }}</li>
          {% endfor %}
        </ul>
      </div>
    </article>
    {% endfor %}
  </section>

  <section class="cv-section" id="career-context" aria-labelledby="career-context-title">
    <h2 id="career-context-title">Career Context</h2>
    <article class="cv-entry cv-entry-compact">
      <div class="cv-entry-date">{{ cv.career_context.dates }}</div>
      <div class="cv-entry-body">
        <p>{{ cv.career_context.text }}</p>
      </div>
    </article>
  </section>

  <section class="cv-section" id="education" aria-labelledby="education-title">
    <h2 id="education-title">Education</h2>
    {% for ed in cv.education %}
    <article class="cv-entry cv-entry-compact">
      <div class="cv-entry-date">{{ ed.dates }}</div>
      <div class="cv-entry-body">
        <h3>{{ ed.degree }}</h3>
        <p class="cv-organisation">{{ ed.org }}</p>
        {% if ed.detail %}<p>{{ ed.detail }}</p>{% endif %}
      </div>
    </article>
    {% endfor %}
  </section>

  <section class="cv-section" id="teaching" aria-labelledby="teaching-title">
    <h2 id="teaching-title">Teaching</h2>
    <p>{{ cv.teaching.summary }}</p>
    <h3 class="cv-subheading">Selected courses</h3>
    <ul class="dated-list">
      {% for item in cv.teaching.items %}
      <li><span>{{ item.term }}</span><div><strong>{{ item.title }}</strong><br>{% if item.institution %}{{ item.institution }} · {% endif %}{{ item.detail }}</div></li>
      {% endfor %}
    </ul>
  </section>

  <section class="cv-section" id="practice" aria-labelledby="practice-title">
    <h2 id="practice-title">Artistic and Technical Practice</h2>
    <h3 class="cv-subheading">Selected support and production</h3>
    <ul class="dated-list">
      {% for item in cv.artistic_support %}
      <li><span>{{ item.year }}</span><div><strong>{{ item.title }}</strong> ({{ item.artists }})<br>{{ item.role | capitalize }} · {{ item.venue }}</div></li>
      {% endfor %}
    </ul>

    <h3 class="cv-subheading">Mastering</h3>
    <p>{{ cv.mastering.summary | markdownify | remove: '<p>' | remove: '</p>' }} <a href="{{ cv.mastering.url | relative_url }}">Full mastering discography and credits</a>.</p>

    <h3 class="cv-subheading">Selected artistic works</h3>
    <ul class="dated-list">
      {% for work in cv.artistic_works %}
      <li><span>{{ work.year }}</span><div><strong>{{ work.title }}</strong> · {{ work.detail }}</div></li>
      {% endfor %}
    </ul>

    <h3 class="cv-subheading">Electronic music releases</h3>
    <ul class="dated-list">
      {% for rel in cv.releases %}
      <li><span>{{ rel.year }}</span><div><strong>{{ rel.artist }} — {{ rel.title }}</strong><br>{{ rel.label }}</div></li>
      {% endfor %}
    </ul>
  </section>

  <section class="cv-section" id="funding" aria-labelledby="funding-title">
    <h2 id="funding-title">Externally Funded Projects</h2>
    {% for grant in cv.funding %}
    <article class="cv-entry cv-entry-compact">
      <div class="cv-entry-date">{{ grant.dates }}</div>
      <div class="cv-entry-body">
        <h3>{{ grant.title }}</h3>
        <p>{{ grant.text }}</p>
      </div>
    </article>
    {% endfor %}
  </section>

  <section class="cv-section" id="publications" aria-labelledby="publications-title">
    <h2 id="publications-title">Publications</h2>
    <ol class="publication-list">
      {% for pub in cv.publications.published %}
      <li>{{ pub.citation | markdownify | remove: '<p>' | remove: '</p>' }}{% if pub.doi %} <a href="{{ pub.doi }}" target="_blank" rel="noopener noreferrer">DOI <span aria-hidden="true">↗</span></a>{% elsif pub.url %} <a href="{{ pub.url }}" target="_blank" rel="noopener noreferrer">Link <span aria-hidden="true">↗</span></a>{% endif %}</li>
      {% endfor %}
    </ol>

    {% if cv.publications.in_press.size > 0 %}
    <h3 class="cv-subheading">In Press / Accepted</h3>
    <ul class="publication-list">
      {% for pub in cv.publications.in_press %}
      <li>{{ pub.citation | markdownify | remove: '<p>' | remove: '</p>' }}{% if pub.doi %} <a href="{{ pub.doi }}" target="_blank" rel="noopener noreferrer">DOI <span aria-hidden="true">↗</span></a>{% elsif pub.url %} <a href="{{ pub.url }}" target="_blank" rel="noopener noreferrer">Link <span aria-hidden="true">↗</span></a>{% endif %}</li>
      {% endfor %}
    </ul>
    {% endif %}

    {% if cv.publications.under_review.size > 0 %}
    <h3 class="cv-subheading">Under Review</h3>
    <ul class="publication-list">
      {% for pub in cv.publications.under_review %}
      <li>{{ pub.citation | markdownify | remove: '<p>' | remove: '</p>' }}{% if pub.materials %} <a href="{{ pub.materials }}" target="_blank" rel="noopener noreferrer">Materials <span aria-hidden="true">↗</span></a>{% endif %}</li>
      {% endfor %}
    </ul>
    {% endif %}
  </section>

  <section class="cv-section" id="talks" aria-labelledby="talks-title">
    <h2 id="talks-title">Selected Talks and Conferences</h2>
    <ul class="dated-list talks-list">
      {% for talk in cv.talks %}
      <li>
        <span>{{ talk.year }}{% if talk.status %}<small>{{ talk.status }}</small>{% endif %}</span>
        <div><strong>{{ talk.kind }}:</strong> “{{ talk.title }}”<br>{{ talk.venue }}{% if talk.note %} · {{ talk.note }}{% endif %}{% if talk.materials %} <a href="{{ talk.materials }}" target="_blank" rel="noopener noreferrer">Materials <span aria-hidden="true">↗</span></a>{% endif %}</div>
      </li>
      {% endfor %}
    </ul>
  </section>

  <section class="cv-section cv-footer-grid" aria-label="Additional information">
    <div>
      <h2>Memberships</h2>
      <ul>
        {% for m in cv.memberships %}
        <li><a href="{{ m.url }}" target="_blank" rel="noopener noreferrer">{{ m.name }}</a> · since {{ m.since }}</li>
        {% endfor %}
      </ul>
    </div>
    <div>
      <h2>Languages</h2>
      <ul>
        {% for lang in cv.languages %}
        <li>{{ lang.language }} · {{ lang.level }}</li>
        {% endfor %}
      </ul>
    </div>
  </section>

  <aside class="cv-note">
    <p>{{ cv.note }}</p>
  </aside>
</div>
