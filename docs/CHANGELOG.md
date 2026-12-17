## v12.3.5 - 2026-12-17 - Intro frame shine pass
- Replaced the intro frame's 64px translate sweep with a masked perimeter shine (shine-border technique, dependency-free): 1px ring via mask-composite, travelling white core with halo, one pass 1.62-2.07s right-to-left, settles to the static frame. Chosen: single white ink, one pass (user decision). RM path disables the pseudo entirely.
- styles.css bumped ?v=7 sitewide. Verified: pseudo renders (debug red ring), WAAPI timeline shows iShine running at 1.87s while intro active, repeat-visit + RM paths clean, wrap release intact.

# Changelog — Duskwire

Chronological work record. Decisions live in [decisions.md](decisions.md); this file is *what was done*.

## 2026-12-16 — v11 reassessment

**USER APPROVAL (in-place edit):** direction approved w/ adjustments — amber `#EEBC6D` from logo asset (logo+findings+restrained CTA/active-nav only, neutral 2px focus rings, P0 doc reflects expansion), pentest probes origin/termination refinement required, no invented info anywhere, intro ~2.1s exact choreography, v10 checkpoint preserved. Contact sheet shown at display size; v11 implementation authorized. (proposal phase, no site code)

**User brief:** full reassessment from their feedback + Claude critiques. Three areas: visual identity (dimensional illustrations), usability (specific layout/contrast/intro fixes), business credibility (remove placeholder-meta, honest trust content). Workstreams A (visual prototypes) + B (content/UX). **No site code modified — approval pending.**

**Audits (verified, not assumed):**
- `--gold` = `#f5f4f0` (identical to ink — monochrome pass made accent invisible). Token error.
- Hero art overlaps headline at 1440 (art x=660 < h1.right=1040). Labels detached.
- Intro blank-screen measured: nav visible ≈2.82s, hero ≈3.0s after load.
- Secondary button border `#1c1c1c` ≈ invisible on black. Focus states browser-default.
- `.cv-label` 10px / `#8a8a86` on black — low contrast at small sizes.
- `svc-*.svg` + `hero-network.svg` (v10 flat diagrams) unused-by-design after v11: retire on approval.
- Numbering systems competing: `/01` section + gold card `.num`.

**Workstream A (prototypes, `assets/brand/prototypes/`):**
- 4 dimensional illustrations built from scratch (SVG): home breach-path, pentest exploded stack, audits layered cutaway, IR timeline. Depth via iso faces/slabs, mid-gray strokes, visible hierarchy. EXAMPLE/FINDING namespace preserved.
- Anime.js reference studied (site unreachable — used Awwwards showcase page; line-draw/stagger principles extracted, no library adopted).
- **Independent blind critic pass** (separate agent, not told subject): correctly identified security domain on all 4 (home 8/8/8, pentest 6/7/7, audits 7/9/8, IR 7/7/7). Fixes applied: removed decorative floor hatch, unified amber encoding to corner-tick frames (5 encodings → 1), deduped FILTER label, balanced IN SCOPE, fixed label collisions/clipping (3 rounds).
- All prototypes render at 390px; mobile-variant rule: hero art always visible (stacks below headline).

**Workstream B (`docs/ux-restructure-v11.md`):**
- Nav: Work → Method (redirect), placeholders removed (CASE-PENDING, BIO-SLOT, AWAITING CONTENT all deleted from proposal).
- Method page: methodology + report structure + deliverables + honest case-study line.
- About: founder profile (real info only), certs-as-held, confidentiality stance.
- Contact right column: what-happens-next (3 steps), what-to-include, direct email (needs user's real address).
- Footer 3-column, closing CTA section, `--gold` restored for accent roles (P0 expansion — needs approval), button/focus/contrast fixes, single numbering system, intro shortened 3.0→2.1s preserving choreography, mobile corrections.

**Pending approval:** prototypes + UX proposal + amber-usage expansion + intro timing. Implementation = v11 commit only after user approves.

---

## 2026-12-15 (late)

**v6 — intro sizing refinement** (`70f1856`, tag `v6`)
- User feedback: intro lockup too big. Scaled 72% → **64%** (mark renders 133px wide at 1440; nav-logo mark is 36px — same ~3.7:1 ratio, smaller overall)
- Wordmark reveal height 67→60px, left padding 26px — balanced margins inside frame
- **Mobile bug fixed:** `.intro-lock` flex-shrink squeezed the lock box while the absolutely-positioned frame overflowed it (DUSKWIRE clipped at 390px). Fix: `flex:none` — scale, not shrink, does the fitting
- Verified: 1440 / 1180 / 390 stage-2 captures, letters end 66px inside frame right edge, nav handoff exact (36×22 @90,29)
- Screenshots: `assets\brand\anim\s64-*.png`

## 2026-12-15 (night)

**v7 — intro smaller again** (tag `v7`)
- User: "make the intro and the logo smaller… tech company, refined." Scale 64% → **48%** (single dial). Mark ~100px, full lockup ~322px on desktop = 42% viewport width, ~4:1 ratio to the 22px nav mark. Mobile: frame right edge 367px < 390 ✓ (scale does the fitting; no layout change needed).
- Screenshots: `assets\brand\anim\s48-*.png`

## 2026-12-15 (late night)

**v8 — intro 34%** (tag `v8`)
- User: "scale it down by at least 30 percent — logo, text and rectangle." Scale 48% → **34%**. Found + fixed a real bug first: the JS scale cap (2.94) was cancelling the shrink on desktop — lockup rendered at full size despite CSS saying .34. Cap now **1.0**, divisor back to 672 (scale only ever shrinks, never zooms).
- Desktop 1440: mark 71×28px, frame 158px, total lockup ~237px (16% viewport). Mobile 390: frame 81px, comfortably centered. Stage1 mark reads small-but-intentional on full dark; if user wants stage1 larger, bump only `.intro-lock .mk` transform.
- Screenshots: `assets\brand\anim\s34f-*.png`

## 2026-12-15 (late night, 2)

**v8.1 — frame wraps wordmark** (tag `v8.1`)
- User: "rectangle extends too far beyond the words." Root cause: frame width (464 unscaled) anchored to the lock's right edge (672), but wordmark content ends at 605 — 67-unit dead space on the right. At 34% scale the slack (23px) became obvious.
- Fix: frame width 464 → **422 unscaled** = equal **25px padding** left and right of DUSKWIRE (probe: leftPad 9px, rightPad 9px at 34% = 25px unscaled × .34 + border rounding). Frame total 143px vs wordmark 125px.
- Note: first re-probe showed stale values — browser cached styles.css; CDP cache-disable confirmed the fix.
- Screenshot: `assets\brand\anim\s34-frame-fix2.png`

## 2026-12-14 — documentation & inspiration workspace

- Created project root `C:\Duskwire\` (Windows, PowerShell):
  - `PROJECT_CONTEXT.md` — master handover doc
  - `docs/` — brand.md, logo-strategy.md, technical.md, decisions.md, changelog.md
  - `assets/brand/logo-inspiration/` — references, screenshots, logos, typography, fonts, moodboards, notes (all empty, awaiting user material)
- Recorded 7 preliminary font candidates (Manrope, Sora, Cairo, Assistant, Dosis, Epilogue, Cousine) in brand.md — none final.
- Consolidated name/brand/service/audience/decision context from the 2026-12-13 sessions into the new structure.
- Explicitly did **not**: generate any logo/image/SVG/mockup/moodboard; modify the website prototype.

## 2026-12-13 — name, copy, polish (website work, WSL side)

**Name selection**
- ~6 web-search collision rounds over candidate name pools; shortlisted Berserk-inspired options (Skarn, Vargr, Brandr, Duskwire); user chose **Duskwire**.
- Swapped SiteGuard → Duskwire sitewide (title, logo, footer, instruction file).

**Copy rewrite (real, from confirmed positioning)**
- New `index.html`: hero ("Find the breach before it finds you."), services section (Pentest / Audits / IR & Monitoring cards), trust bar (Built for: Startups/Scale-ups/Mid-market), "Why Duskwire" + metrics, assessment form, footer.
- SEO title/meta description added.

**Polish + verification**
- Split hero into hero + `#services` section (semantic fix); removed duplicate `id="services"`.
- Card hover, scroll-margin, mobile nav wrap styles added.
- Verified: desktop full-page screenshot; real 390px mobile viewport screenshot (nav stacks, single-column cards, form full-width). All todos closed.

**Earlier same day**
- Vanta + Wiz homepages studied as design baselines; trust bar + metrics row + eyebrow patterns absorbed into token CSS.
- Feature cards, demo form, trustbar, metrics added and screenshot-verified.

## 2026-12-13 — setup (WSL side, pre-documentation)

- Model-plan conversation settled: one builder (GLM-5.3-flash max), smol + advisor roles, "no plethora of models".
- `/tmp/cybersec-site/` scaffolded: index.html + styles.css, dark token-driven theme; CONVERSATION.md instruction file.
- Placeholder name cycle: PlaceSec → SiteGuard (both later replaced by Duskwire).

## 2026-12-14 — logo brainstorm round (afternoon)

- User dropped inspiration set: inspo.webp (Rinop hexagon brand board), inspo2.mp4 (HORUS brand board — eye-in-gear mark, construction grid, palette Eerie Black/Off White/Mellow Gold/Dark Bronze), Cereberal_WOLF, Isometric_Heart, K_Logo, muuv.
- Palette adopted for drafts from HORUS board: #1D1E1F / #FFFFFE / #EEBC6D / #695330.
- Round 1 drafted by main agent: D1 horizon mark, D2 D-slash, D3 sigil, D4 lockup, D5 waveform-D (SVG light+dark, contact-sheet.png).
- User asked for heavy brainstorm: 15 more concepts (B10–B24) drafted by subagent LogoBrainstorm (task agent, glm-5.3-flash): wire-sag-sun, telegraph-birds, pulse-wire, half-sun-D, hex-negative-D, sonar-rings, talon-slash, bracket-wire-gap, wireframe-poly, dusk-bands, broken-ring-hook, slab-D-counter, wordmark-lockup, wordmark-K-junction, packet-stream.
- All B-files XML-verified by subagent; rendered light+dark via headless Chromium; contact sheets B-contact-sheet.png / B-light-sheet.png / B-dark-sheet.png built with PIL (ffmpeg tile kept failing; PIL fallback worked) and copied into drafts/.
- Awaiting user picks ("take aspects from many" — expect remix stage).

## 2026-12-14 — Site build v1
- Prototype abandoned per user decision; fresh build at `C:\Duskwire\site\`
- Assets built: favicon.svg (16/24/32/48px tested), lockup-horizontal.svg + white variant (nav/footer)
- Fonts self-hosted (OFL, latin subset): Space Grotesk 400/500/700, Sora 400/600/700, Cousine 400/700 — no external requests
- Site verified desktop (1440) + mobile (390) in Chromium

## 2026-12-16 — Site v2 built per approved architecture
- Rebuilt `C:\Duskwire\site\` per approved 5-page architecture: index, services, work, about, contact + thanks redirect page.
- Locked scheme applied throughout: C3 palette (black #000, warm white, gold hairline), Space Grotesk + Cousine self-hosted fonts, E2 white lockup in nav/footer, favicon wired.
- v1 draft preserved at `archive/site-v1-draft/`; unused font files moved to `archive/fonts-unused/`.
- Netlify Forms wired on contact.html (data-netlify, honeypot, validation, /thanks.html redirect). Email notification = manual step in Netlify dashboard (documented in netlify.toml).
- netlify.toml: publish dir, security headers (X-Frame-Options, nosniff, referrer), clean-URL redirects.
- Verified: all 6 pages desktop 1180px; home + contact mobile 390px; fonts load from self-hosted files.
- Remaining before deploy: Netlify dashboard form email notification (needs user's email), domain DNS, real content slots (case studies, bios, metrics) stay honest-empty.

## Versioning policy (2026-12-14)
- `site/` is now a git repo (`git init`). Versions tracked there, not file copies.
- No need to preserve every version: commits = checkpoints, tags only for milestones (v1, v2...).
- Before each significant change: commit. After verification of a stable state: tag `vN`.
- Version history readable via `git log`; current tag visible via `git describe --tags`.

## 2026-12-16 — CV visual direction proposal
- Reviewed Orano NanoPix reference (screenshots in assets/brand/inspiration/orano-*.png)
- Wrote docs/visual-direction-cv.md: component vocabulary (cv-grid/frame/label/node/scanline/bracket), per-page plan, motion budget, palette options P0-P2
- NO site changes made — proposal only, awaiting approval
- Linked from PROJECT_CONTEXT.md


## 2026-12-15 — v9: CV-scan visual language shipped
- User approved: P0 palette (gold = findings), ALL components, green light
- cv-* component system live on all 5 pages + cv.js (IntersectionObserver, RM-aware)
- Hero wireframe of E2 dome geometry, 3 service diagrams, labeled empty-state frames, method chain, channel readout
- Mobile: hero art hidden <860px; diagrams compact heights
- Reduced-motion verified: scanline none, rise instant (computed-style check)
- Committed 42bb82a, tag v9, pushed to GitHub


## 2026-12-17 — CV direction v2 proposal (docs only)
- Orano re-read + Anime.js review (site fetch failed in Chromium; docs + source text used instead)
- v1 audit: diagrams failed meaning-test; vocabulary rebuilt (boundary/endpoints/flows/attack-path/finding/gap/guard)
- Hero storyboard drawn + rendered as proof (assets/brand/cv2/)
- Anime.js: assessed, not adopted (reasons in decisions.md); parked as named future option
- Site untouched. Approval gate: user must approve v2 before implementation (v10)

## 2026-12-17 — v2.1 refinement pass (docs only, site untouched)
- Refined hero storyboard re-rendered (assets/brand/cv2/storyboard-hero.svg + sb-hero2.png)
- Doc §8 added: all six refinement points applied with rationale
- IR capability audit against PROJECT_CONTEXT + services.html: coverage wording corrected (ENGAGED start, no implied 24/7)
- About methodology verified — no change needed
- Next: user final approval → v10 implementation

## 2026-12-17 — Label namespace correction (docs only)
- EXAMPLE // / FINDING // convention applied across all storyboard labels in visual-direction-cv.md
- Hero: EXAMPLE // TRUST BOUNDARY. Pentest: EXAMPLE // API GAP. Audits unchanged (already EXAMPLE). IR: EXAMPLE // RESPONSE SEQUENCE + ENGAGED→CONTAINED axis
- Label namespace promoted to standing rule (doc §1). cv-finding = component name only
- v2.1 ready for implementation; no site changes

## 2026-12-17 — v10: approved v2.1 visual direction implemented
- assets/brand/cv2/: hero-network.svg, svc-pentest.svg, svc-audits.svg, svc-ir.svg (semantic, labeled groups, seq-* classes)
- site/: index.html (hero art + example line + observer via cv.js), services.html (3 new diagram blocks + captions), styles.css (seq CSS + RM overrides + cv-cap/cv-exline), cv.js (seqgo observer replaces scanline trigger)
- Verification: 1440/1180/390 screenshots, RM pass, perf clean (0 long tasks), namespace labels confirmed in served HTML
- Proof shots: assets/brand/anim/v10-*.png

## 2026-12-15 — Public preview hosting
- Created public repo `Zodd-Codes-Sometimes/duskwire-preview` (snapshot of `site/` at v10)
- Enabled GitHub Pages: https://zodd-codes-sometimes.github.io/duskwire-preview/
- Purpose: shareable URL reachable by AI chatbots (trycloudflare link not fetchable by them)
- Main repo `duskwire-site` stays PRIVATE; preview repo is a one-way push, not the working remote
- Cloudflare quick tunnel (dw-tunnel) still running for human visitors

## 2026-12-15 — v11 implemented (approved scope)
- Artwork live: hero-network-v11.svg (home), svc-pentest-v11.svg, svc-audits-v11.svg, svc-ir-v11.svg (services). Pentest inspection node + 3 probes terminating in WEB/API/BACKEND boxes; EXAMPLE // API GAP label inside API box; audits canvas widened to 860 (labels no longer clipped), container height 470px; IR EXAMPLE // RESPONSE SEQUENCE confirmed
- Work → Method: work.html retired (redirect stub), method.html = methodology + deliverables; nav + footer links sitewide; home Work section → Method teaser
- About: placeholders (team slots, cert chips, CASE — PENDING) removed; genuine founder description only
- Contact: right column added (what happens next: engineer reply → written scope → agreed scope before work; what to include). Reply-time claim softened ("engineer answers — not a sales pipeline")
- Footer 3 columns (Site / Services / Enquiries) + flegal line; closing CTA section on home
- Amber #EEBC6D restored (--gold was #f5f4f0 = ink). Used: active nav, card nums removed from gold, findings/diagram accents. Decorative use avoided
- Focus: neutral 2px outline on all interactive elements (focus-visible); browser default replaced; button hover/active states; .b2 border #3a3a38
- Small text contrast: labels #9a9a96 (7.4:1), footer grays #6a6a66 → #8a8a86 (6.1:1), .b2 border visible
- Intro tightened to ~2.1s choreography (2.5s full reveal incl. fade; measured content interactive 2.8s). Reduced-motion: intro skipped entirely in JS (was: animationend path), inert removed in RM path (bug found: inert stuck when RM active)
- Mobile: hero art always visible (stacked 300px below headline at <860px), buttons full-width stack <480px, 44px nav targets, why-list indent fix
- Verification: 1440/1180/390 screenshots all pages (assets/brand/anim/v11-*.png); RM pass (intro=false, inert=false); keyboard focus 2px visible; contrast ratios ≥6:1 body/nav, 7.4:1 muted, 12:1 amber; perf trace: 0 long tasks >50ms, 165 frames intro, no dropped-frame cluster
- v10 checkpoint preserved (tag v10); this commit = v11

## 2026-12-15 — v11.1 correction pass
- Mobile: hero art unhidden <860px (was display:none) — stacked below headline, aspect-ratio sized; nav compact <=480 (wordmark hidden, 44px targets kept); 0 horizontal overflow verified at 360/375/390/1180/1440 all pages; service diagrams aspect-fit, no fixed-height crops
- Artwork: per-diagram sizing (no shared fixed heights); duplicate HTML overlay labels removed (pentest/audits/IR/hero/about — SVG labels are the single source); SVG label font 10/11 → 12/13; method-chain relabeled RECON → TESTING → REPORTING → REMEDIATION + RETEST
- Nav/controls: Contact CTA separate class (.cta-n pill, neutral border) vs active-page (.a amber); .b2 border #1c1c1c → #3a3a38; hover/active/focus consistent
- Intro: restored ~2.1s total (measured 2.16s incl fade; letters .78-1.305, sweep 1.65-2.1, fade 1.9-2.2); second-entrance animations on nav/hero copy REMOVED — content opacity 1 at intro end (measured 1.9-2.0s)
- Layout: Method "four steps" = RECON/TESTING/REPORTING/REMEDIATION+RETEST (probing+exploitation consolidated under Testing); case-study "Nothing here until then" messaging removed (home bullet + method /04 section); composition variation (.why-lf flipped variant on home Why, Method /02, About /02); simplified mini-diagrams in home service cards (mini-pentest/audits/ir.svg)
- Verify: 1440/1180/390/375/360 all pages 0 overflow; hero art visible+full at all sizes; diagrams uncropped; RM pass (no intro, no inert); keyboard focus 2px visible; intro perf trace 0 long tasks >50ms
- Proof shots: assets/brand/anim/v111-*.png

## 2026-12-15 — v11.2 correction pass
- Mobile overlap: `.why-lf ul` mobile rule added `grid-row: 2` (heading/list no longer share row 1). Verified on Home #why, Method #report, About #who at 390px
- Nav alignment: links/C pill/logo now share explicit 34px height + line-height, flex-center; C pill 30px height; mobile heights synced (34px links, 30px pill). Verified by nav screenshots
- Hero diagram: ONE external heading (EXAMPLE SCENARIO, amber, in-SVG); HTML overlay labels removed; internal labels = INTERNET / TRUST BOUNDARY / GATEWAY / SERVERS (+GAP marker); FILTER micro-text removed; attack path extended to terminate inside server stack
- Readability: SVG labels sized for render — hero 23/25 SVG units (≈13.5-14.7px at 470px render); service diagrams 15/16 (≈14-15px at 760px render); mobile media queries inside SVGs bump sizes when img < 500px wide (≈13px rendered at 390px); long banner/label strings get .sm class + shortened text; redundant labels removed (audits HAND-REVIEWED, IR EXAMPLE // CONTAINED, pentest 2 of 3 IN SCOPE)
- About/Method: REPORTING and REMEDIATION + RETEST labels split (end/start anchored around 810 leader); method.html has no chain diagram (no repetition); Full methodology link confirmed directly below list; swapped lists aligned to grid
- Home: attack path visibly terminates at server stack (verified in screenshot)
- Verify: overflow=0 on all 5 pages at 360/375/390/414/1180/1440; completed-state screenshots at 1440 + 390 (assets/brand/anim/v112-*.png); all SVGs XML-valid
- Cache note: img srcs versioned (?v=112i etc) to defeat Chromium's persistent <img> cache during dev

## 2026-12-16 — v12 exploration (proposal phase, no site code)

**Skill:** created `anti-vibecode-design` (global + `docs/agent-skills/anti-vibecode-design/SKILL.md`, md5-verified identical). Colour/typography/layout/surface/icon/motion anti-patterns + 9 mandatory quality gates + Duskwire overrides (dark identity, amber restraint, typography, intro, EXAMPLE//FINDING//, no new deps). Wired into dw-responsive, dw-visual, dw-content, dw-qa definitions and cross-referenced from duskwire-brand-design.

**Research:** scout agent studied anime.js awwwards showcase, Codrops Playground, Spline, 21st.dev. Verdict: dependency-free inline SVG + CSS/WAAPI + small JS; reject Three.js/Spline/Lottie for this brand. Key techniques: one governing idea per composition, state-driven signal motion (quiet → detected → contained → resolved), rest state exists (no idle animation loops), amber <10% area as semantic signal, designed reverse curves.

**Prototypes:** dw-visual authoring 3 hero + 2 service concepts in assets/brand/v12explore/ (in progress).

**Prototypes delivered:** 3 hero (Perimeter / Nightwatch / Dusk Console) + 2 service (Inspection Line / Holding the Line), each authored, rendered + self-verified at 560/760 + 390 by dw-visual (25m, self-critiqued against 9 gates). QA blind-assessed (guessed subjects before verdicts; renders in v12explore/qa/). Responsive measured integration feasibility. All three specialist reports in session log; docs updated. Awaiting user artwork approval — no implementation.

## 2026-12-16 — v12.1 rework round (prototype phase, no site code)

**User decision:** Hero B Nightwatch (lighthouse) chosen; rework approved, still no site implementation.

**dw-visual (36m):** hero-b-lighthouse-v2 (solid vessel, beam-lit hull, one-shot sweep, label-free), svc-pentest-v2 (mid-height line, 3 components, probe rests ON fault), svc-ir-v2 (solid threat plate + pressure arrows, HELD brace), svc-audits-v2 (NEW "The Cutaway" borehole concept). Contact sheet + renders regenerated.

**dw-responsive (11m):** verified one-shot sweeps, beam/clip alignment numeric clean, mobile 390 legibility, reduced-motion states. Caught: hero-a dasharray 658≠754, sigPulse infinite, pentest probe/fault mismatch.

**dw-qa blind (20m):** ranked lighthouse > cutaway > IR > pentest. Round-1 complaints verified fixed (vessel, PRESSURE, threat mass). Flagged: pentest plinth contrast + bracket semantics, audits derrick smallness.

**Lead visual pass:** IR 760 (threat plate + arrows + HELD read correctly), audits 760 (probe speck + faint seam confirmed as QA predicted — derrick/probe visibility needs one more polish pass if audits is picked).

**hero-a patch:** dasharray 754 + sigPulse one-shot, verified full-trace draw.

## v12.2 — Nightwatch hero + 3 service illustrations integrated (2026-12-16)
- site/assets/brand/cv2/: hero-nightwatch-v12.svg, svc-pentest-v12.svg, svc-audits-v12.svg, svc-ir-v12.svg (from assets/brand/v12explore/, polished + ID-deduped)
- index.html: hero .cv-wire img → .cv-inline placeholder (loader inlines SVG); services.html: 3 .cv-inline placeholders
- cv.js: inline loader added (fetch → DOMParser → inline, img fallback); served as cv.js?v=2
- styles.css: heroart aspect 760/420 @ 470px/38vw; cv-grid hidden in heroart; .cv-inline rules appended
- Verified: 1440/1180/390 desktop+mobile, overflow 0 everywhere, reduced-motion rest pose, keyboard focus ring visible, motion one-shot settles (nw-sweep end matrix, pt-walk, au-ride, ir-press)
- Untouched: method/about pages (v11 chain diagram), mini service cards, intro, nav, palette
## 2026-12-16 — session stop
- v12.2 shipped (commit 049e5de, both remotes + Pages preview). Nightwatch hero + 3 service diagrams live. Session paused for user review.


## v12.3 (2026-12-16)
- Home: hero art -> hero-nightwatch-v123 (beam waterline termination + reflection); removed redundant hero example paragraph; service cards -> unified mini crops (mini-*-v123) at 240px.
- Services: pentest/audits/IR diagrams -> svc-*-v123 (+ -390 mobile variants selected by loader at <=600px).
- cv.js: variant loader + data-fixed escape hatch; bumped to v4.
- styles.css: .card-art 170->240px; removed dead .cv-exline rule.
- Hygiene: synthetic credential (XxXxX-REDACTED…); no sk_live strings in published assets.
- Docs: PROJECT_CONTEXT current-phase updated; decisions.md v12.3 entry.

## v12.3.1 (2026-12-16) — visual polish pass
- P1 callouts: pentest API panel widened (x350->334 w226), amber finding frame w204; PUT path + auth: none fully inside. Audits finding frame w208->224 (desktop+mobile) — full key string incl. closing quote inside amber frame. Mobile pentest frame w86->94.
- P2 consistency: all 3 scene captions unified (15px, ls1, left x=40, baseline 400; mobile 11px x=20/32); pentest bg unified to shared #1D1E1F.
- P3 thumbnails: 3 dedicated 2:1 compositions replace squeezed crops (browser+finding / opened unit / console-gate-ISOLATED); static, aria-labelled, 22u text (11px displayed).
- P4/P5 layout: service diagrams now min(1000px,100%) = full content column; breathing room margin 34->44px; .b2 border #3a3a38->#4a4a46; why-list 40px UA padding removed (padding-left:0); row-gap 0 + link margin-top:18 -> methodology link sits 18px under its list; hero padding 88/56, art top 132 (dead gap reduced).

## v12.3.3 — beam formation phase (2026-12-17)
- User: beam appeared static pointing at nothing after the intro, then suddenly swept. Wanted the beam to form first.
- Choreography now two phases, one continuous motion (desktop + mobile variants, both hero SVGs v12 + v123):
  nw-form .9s @.55s — beam grows out of the lamp lens (scaleX .04->1, scaleY .45->1, opacity 0->rest), settling at the sweep start pose (-3deg)
  nw-sweep 4.2s @1.9s — single sweep to the vessel, rest at -33deg (unchanged endpoint)
  nw-litIn (vessel illumination) shifted 3.2s -> 3.6s to keep hull lighting on the beam's arrival.
- Gate from v12.3.2 unchanged (html.intro-done pause holds both phases; repeat visits skip intro and form immediately).
- Cache-bust: hero-nightwatch-v123.svg?b=4 (index data-src). v12 copy kept in sync for reference.
- Verified: sampled timeline (paused through intro, opacity ramp .012@3.4s -> .13@4.2s form, sweep to rest), repeat-visit (running immediately), RM (no animations, rest pose), screenshots desktop.

## v12.3.2 — intro/hero animation gate (2026-12-17)
- Bug: hero lighthouse beam sweep started during the intro lockup (~0.7s delay fired while intro still covered the page).
- Fix: hero inline-SVG animations now pause until intro completion. Page sets `html.intro-done` when the intro finishes (finish handler + skip path + repeat visits via cv.js); CSS `html:not(.intro-done) .cv-inline-svg *{animation-play-state:paused}` holds art animation. Same gate covers service scene SVGs on any page with the intro.
- Cache-busted: styles.css?v=5, cv.js?v=5 (all pages).
- Verified: fresh-load timeline (beam paused ≤2.1s, running after), repeat-visit (no intro, beam immediate), reduced motion (no anim, instant rest), keyboard (no trap, walk intact), overflow 0 across 6 pages × 4 widths.
