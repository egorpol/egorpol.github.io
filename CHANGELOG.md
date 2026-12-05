# Changelog

Site versions follow [Semantic Versioning](https://semver.org/).
The format is based on [Keep a Changelog](https://keepachangelog.com/).

## [Unreleased]

### Added

- Opt-in MP3 download and CC BY-NC-SA 4.0 licence metadata for *Stereo-Type*; *Stereo-Type II* is marked All rights reserved and remains stream-only
- Dedicated Stereo-Type II (2011) page with the full 2-channel tape piece and original German programme note
- Dedicated Stereo-Type (2010) page with a reusable single-track audio player and the original German programme note
- Release pages fall back to the browser’s own audio player when JavaScript is off or the waveform library fails to load
- Note “Reading the logs of a phone that wouldn’t boot”, on a failed iOS update and its repair
- Note “The Public Domain Sheet Music Finder, three years later”, on rebuilding the 2023 tool as eu-pd-composers
- Note “What the checks missed: notes on claude-orchestrator”, on handing coding work to several agents, how that compares with other agent setups, what a control-session test showed, five cases where their work passed a check and was still wrong, and the provider terms and harness limits behind a port to Google Antigravity
- Table styles for notes
- German CV (PDF), generated from the same data as the English one, with a download button on the CV page
- eu-pd-composers on the Projects page and as a dataset under Publications
- Article “Time to Align!” (TISMIR, 2026) under Publications
- Links to talk and chapter materials on the CV and Publications pages
- CV data check, run on every push and weekly, that flags a talk still marked “accepted” after its date, “presented” before it, or a homepage without exactly four highlights

### Changed

- Clarified the MIT source-code scope, creative-work rights, and third-party licence terms in `LICENSE` and `README.md`
- Unreferenced files (old cover exports, unused IBM Plex Serif fonts, archive.org sidecars) and the default theme’s stylesheet are no longer published (about 8.3 MB)
- Release players download a track only after Play, a track choice, or a seek, not on page open (15–16 MB)
- Notes intro and description reworded: occasional notes, now including debugging
- The July 2023 note links the project’s repository under its new name, eu-pd-composers
- The Public Domain Sheet Music Finder note links the new claude-orchestrator note
- The unused jekyll-paginate gem is no longer listed in the Gemfile
- Release players use WaveSurfer 8.0.5, and the fixed player height is gone: one CSP hash now covers every size
- *Understanding and Emulating Time* (beat_it, Routledge *Innovation in Music: Sound and Place*, pp. 155–169, DOI 10.4324/9781003614630-13) moved from in press to published on the CV, Publications, homepage highlights, and PDFs
- SEO, structured data, and performance: shortened homepage `<title>` to 59 chars, anchored name and German institution name in homepage content, added `author.url` / `author.uri` and dropped bogus `Organization` publisher from JSON-LD, upgraded CV schema to `ProfilePage`, added `BreadcrumbList` and `MusicAlbum` JSON-LD plus `og:image` dimensions/alt (including Rubber Duck Massacre cover), added `<lastmod>` dates to `sitemap.xml` and Search Console / Bing verification placeholders in `_config.yml`, preloaded `IBMPlexSans-SemiBold.woff2`, deferred `site-notice.js` via pre-paint `theme-init.js` state, re-encoded `avatar.webp` from an accidental 2-frame animation to a static 20.8 KB WebP, and optimized `paarwise.webp` (1.35 MB → 355 KB) and `manifold*.webp`

### Fixed

- Release players: Up and Down keys seek like Left and Right, and the Play button keeps one name and reports playback as pressed
- Pixel view: the release players’ Play button has a 44 px hit area and meets 3:1 contrast in the dark theme
- Space before the Discogs profile names in the mastering section
- Release players: WaveSurfer’s stylesheet is allowed by the CSP at every width, so clicks seek to the right place
- Release players: when a track ends, the next one starts instead of the one after it
- Focus ring visible on the contact panel (plain view, light theme) and in the image viewer
- Notes list stacks on phones like the Works list
- CV: InMusic26 talk dated 12–14 June 2026 and its co-speaker named; MEC 2025 abstract DOI points to the abstract itself; GfM 2024 venue given as Cologne
- View and theme toggles keep stable accessible names; the state is in `aria-pressed`
- `og:site_name` emitted once
- CV and PDFs: clarify DFG CAMAT grant role (proposal contribution; formal applicant and PI Prof. Dr. Martin Pfleiderer), align *Black Is the Colour* to pre-mastering across CV and mastering credits, add *Lexikon des Orchesters* editors in English, and align British spelling (`visualisation`)
- Security and build hygiene: pin GitHub Actions to commit SHAs, tighten CSP (`base-uri 'none'`, `form-action 'none'`), drop self-referential `rel="me"`, add light/dark `theme-color`, validate stored `theme` in both `theme-init.js` and `theme.js`, and exclude `HANDOFF.md` from local Jekyll builds
- Appearance and accessibility: fix mobile left-edge overflow on the first-visit Pixel hint, prevent mobile Pixel-view header overlap and active track-number wrapping, align Pixel-view Silkscreen sizes to the 8 px grid and use IBM Plex Mono for readable metadata, highlight Works in the nav on `/works/*` subpages, make post images keyboard-openable (`Enter`/`Space`) in the lightbox, and fix *The Rubber Duck Massacre EP* cover dimensions and percent-encoded audio URLs
- Notes and release copy: fix author attribution (Alexander Van de Kleut), architecture description, and Python snippet bugs in the July 2024 VAE note; tighten temporal/technical wording in the July 2023, October 2026 iPhone, and eu-pd-composers notes; fix dangling modifier, italics, and cross-link between the two Two Unknown Guys release pages

## [0.0.2] - 2026-10-09

CV facts brought up to date, production work alongside research, and fixes for the feed, CSP, and typography.

### Added

- Sraunus – *Variado* (Ornithopter Records, OR 009) in the mastering discography; releases without a Discogs credit are marked as such
- Institution for each course on Teaching, the CV page, and the PDF
- Production stage in the CV trajectory and a Production and mastering competency (Ableton Live, Logic Pro, Adobe Audition, Ambisonics with IRCAM Spat)
- Cumulative Habilitation (in progress) under Education
- Homepage section “Studio and stage” on production, mastering, and live electronics, after the current appointment

### Changed

- *Understanding and Emulating Time* (beat_it) moved from published to in press; in-press entries now show their links
- Homepage highlights rewritten; the cancelled GfM 2026 workshop removed from talks
- Course titles aligned with the originals (*Fundamentals of Electroacoustic Music I and II*; “style imitation” for *Stilkopie*) and teaching summary set to more than twelve years
- CV page and PDF reordered: education and teaching, then artistic and technical practice, then funding, publications, and talks; Practice is in the jump menu and no longer muted
- Leipzig role separates student-production support from studio coordination; Systems and interactive-systems entries name Max for Live, Pure Data, sensors, and controllers
- Mastering copy names the Ornithopter founding team; Works notes the interdisciplinary Fabian Russ productions
- Balanced positioning: “computational musicologist, producer, and research software developer” in the profile, homepage tagline, and site description; header reads “Research · production · code”; new Works intro
- Homepage story stage “Between worlds” rewritten around production and tool-building
- Homepage “Current appointment” condensed from four paragraphs to three

### Fixed

- RSS feed at `/notes/feed.xml` is generated on GitHub Pages (`jekyll-feed` listed under `plugins`) and linked from every page head
- `og:locale` emitted once, as `en_GB`
- Consistent typography: titles of published works in italics, track and talk titles and unpublished chapters in quotes, software and services in roman; full stops outside closing quotes (“Poliakov”.)
- *Denkmäler deutscher Tonkunst* spelled as published; DdT I/11 given by its title, *Dietrich Buxtehudes Instrumentalwerke*
- Homepage names the DFG project as on the CV: *Development of a Comprehensive Cloud-Based Toolbox for Music Score Analysis*
- Raw material for future Works pages (about 1.1 GB of recordings, videos, patches, and scores under `assets/audio/`) is ignored by Git and the build, and listed in `assets/audio/README.md`

### Removed

- `'unsafe-inline'` from the script Content Security Policy; the site has no inline scripts
- Unused `CATEGORIES.md`, a tracked Jupyter checkpoint of an old config, the starter comments in `_config.yml`, and the hard-coded `dateModified` on the CV page

## [0.0.1] - 2026-09-23

First numbered release: pixel chrome overlay, release pages, CV/PDF updates, and related content from `phase-2-chrome`.

### Added

- Pixel “chrome” overlay (plain / pixel view): Silkscreen UI, Source Serif for editorial headings, IBM Plex Mono for long reading in pixel mode
- Release pages with in-page audio players for *Swirl Planet EP* and *The Rubber Duck Massacre EP*, including unreleased Swirl Planet tracks recovered from backup
- Mastering credits on Works and the downloadable CV (Ornithopter Records and related releases)
- Dismissible site notice for launch messaging
- Patcher-style chrome treatment on the CV trajectory and Projects page
- Publication links: Routledge DOI for *Analyse!* (2024), Laaber *Lexikon des Orchesters*, Qucosa dissertation URN, Academia.edu volume for the 2019 Russian Rimsky-Korsakov chapter
- Cyrillic-capable CV PDF generator (`latexmk` or Tectonic); regenerated `assets/cv/Egor_Polyakov_CV.pdf`

### Changed

- CV and homepage copy for CAMAT / DFG role wording, project blurbs, and current-work narrative
- ICCCM26 poster status updated from accepted to presented
- Homepage mastering section removed; full discography remains on Works and in the CV
- Pixel-view type sizes on the homepage and word-patch UI

### Earlier history (pre-0.0.1)

Compact notes from the previous dated log. Full detail lived in older commits on `main`.

- **2026-08-17** — Publications / Teaching / Works pages from `_data/cv.yml`; self-hosted IBM Plex; design-token Sass; Notes at `/notes/`; WebP blog images and lighter favicon
- **2025-08-15** — SEO tags, image viewer, theme toggle, accessibility, blog/category cleanup, and the first README / CATEGORIES / changelog docs
