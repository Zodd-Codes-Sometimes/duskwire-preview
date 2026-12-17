# Decision log — Duskwire

Reverse-chronological. One entry per decision worth remembering. "Why" matters more than "what".

---

## 2026-12-15 — intro lockup size (v6)
- **Decision:** intro animation lockup scaled to 64% of the v5 size (user: "too big"). Hierarchy ratio to nav logo preserved (~3.7:1); all stage geometry scales uniformly via one factor.
- **Rejected:** shrinking via CSS media queries (breaks single-source geometry); shrinking via smaller viewBox (affects all mark uses). Scaling at presentation layer only — assets untouched.
- **Also fixed:** mobile flex-shrink clipping bug (frame escaped shrunken lock box). `flex:none` + scale does all fitting.
## 2026-12-15 (night) — intro size final (v7)
- **Decision:** intro lockup 48% of base geometry (user call: refined, tech-company proportion). One dial: `scale(calc(var(--intro-scale,1) * .48))` + JS divisor 322. Keep uniform scaling; never stretch/reposition individual stage elements.
## 2026-12-15 (late night) — intro 34% (v8)
- **Decision:** intro lockup 34% of base geometry (user: "at least 30% smaller"). **Bug fixed:** JS `min(2.94,…)` cap counteracted the CSS shrink — cap now 1.0 so scaling only shrinks. Uniform scale retained; assets untouched.
## 2026-12-14

- **Docs & inspiration workspace, not assets.** Created `PROJECT_CONTEXT.md`, `docs/*`, `assets/brand/logo-inspiration/*` at `C:\Duskwire\`. Explicit instruction: **no logos/images/SVGs/mockups/moodboards generated yet**; website untouched. Why: user wants an organized base before visual work starts.
- **Font candidates recorded as preliminary.** Manrope, Sora, Cairo, Assistant, Dosis, Epilogue (sparingly), Cousine. No pairing chosen, nothing final. Why: user explicitly said "preliminary".
- **Windows/PowerShell-only rule for `C:\Duskwire\`.** All Windows-side file ops via `powershell.exe -NoProfile` or `/mnt/c/` paths. Why: user requirement ("Do not use Linux, WSL or move the existing project" for this structure).
- **Website prototype stays at `/tmp/cybersec-site/` (WSL) for now.** Not copied into `C:\Duskwire\`. Why: instruction said do not move the existing project; copy target documented as `C:\Duskwire\site\` for when approved.

## 2026-12-13

- **Name: Duskwire (final).** User pick from Berserk-inspired shortlist after ~6 collision-check rounds. Rejected candidates + reasons in [brand.md](brand.md). Earlier placeholders PlaceSec → SiteGuard fully replaced.
- **Berserk inspiration = metaphor level only.** No character names/artwork. Why: trademark risk; literal fan-service hurts consulting credibility.
- **Services & audience confirmed.** Pentest + audits + IR/monitoring-as-a-service; startups & mid-market. Hero tagline "Find the breach before it finds you."; CTA pattern "Book an assessment" (not "demo" — services, not SaaS).
- **Stack: plain HTML + CSS, no framework.** Why: single landing page, fastest iteration, zero build step; token-driven CSS so themes swap without markup changes.
- **Design baseline: dark theme, Vanta/Wiz-derived patterns.** Studied Vanta + Wiz homepages when user had no references ready (later acknowledged to the user, who is still free to supply their own). Patterns taken: trust bar, metrics row, mono uppercase eyebrow, card grid. Reference quality > any specific tool.
- **One model, many sources (model plan).** Main builder GLM-5.3-flash (max thinking); deepseek-v4.1-flash (smol) for background; deepseek-v4-flash (slow/advisor) for review. No "plethora of models". Why: consistency across pages beats model diversity; variety belongs in design sources, not the builder.
- **Honest placeholders, no fake logos.** Trust bar says "Built for: Startups / Scale-ups / Mid-market" — no invented customer names. Why: fake social proof on a security site is a credibility risk.

## 2026-12-14 (afternoon)

- **Palette for logo drafts adopted from user's HORUS reference:** Eerie Black #1D1E1F, Off White #FFFFFE, Mellow Gold #EEBC6D, Dark Bronze #695330. Gold = single accent. Not final-final until user signs off, but locked for all draft rounds.
- **Brainstorm strategy: breadth first.** 15 subagent-drafted concepts + 5 main-agent concepts before any refinement. User explicitly wants to remix aspects from many drafts.
- **Rendering pipeline:** SVG → headless Chromium screenshots (light/dark) → PIL montage (ffmpeg tiling unreliable in this env; note for future sessions).

## 2026-12-14 (evening) — Design workflow formalized

- **duskwire-brand-design skill created** at `~/.omp/skills/duskwire-brand-design/SKILL.md` (auto-loads per session); portable copy synced to `docs/agent-skills/SKILL.md` (md5-identical: 1290ced4…). Why: user wants professional brand-studio workflow — concept exploration, custom vector geometry (no font-dependent marks), optical spacing, scalability/mono gates, iterative critique.
- **Model roles fixed:** GLM-5.3 Flash Max = primary SVG designer; DeepSeek V4.1 Flash = independent visual critic (reports defects only, never edits); GLM decides which feedback to adopt with reasons. Why: user instruction.
- **Approved brand direction (user pick): D1 + D4 + B19** — horizon/sinking-sun/wire-pulse DNA. Everything else (remaining D-series, B10–B24, R1–R5) = experimental, not decisions. Documented in PROJECT_CONTEXT.md section A. Why: prevents future sessions treating discarded drafts as brand decisions.
- **R1–R5 defect audit done** (documented in skill file): R1 font-dependent D + generic app-icon frame; R3 four competing layers; R5 uneven vertical rhythm/spike heights; R4 wire curve contradicts rigid baseline. No new logos generated per user instruction.

## 2026-12-14 (late) — Round 01 explorations

- **Round 01 generated: 6 concepts (E1–E6)** in `assets/brand/logo-inspiration/explorations/round-01/` — 3 derived from R3 (band geometry: E1 tidal-bands, E2 horizon-slab, E3 meridian-split), 3 from R4 (wordmark integration: E4 dropped-counter, E5 wired-K, E6 packet-stream). 3 DeepSeek critic rounds applied; all rendered, scale-gated, mono/light/dark parity variants produced. Full rationale in `explorations/round-01/notes/rationale.md`. ALL experimental until user selects.
- **User shortlist (this session): dark-E1-tidal-bands, dark-E2-horizon-slab, dark-E3-meridian-split** — the three dark-settings variants of the R3-derived band concepts. Note: these are the *dark variant files* (white geometry + gold on Eerie Black), i.e. the user is responding to the dark-setting renders, not necessarily choosing dark-only application. Selection is a shortlist, NOT a final brand decision — no decisions.md entry will treat it as final until the user explicitly names a winner.

## 2026-12-14 (final selection)

- **WINNER: E2 horizon-slab (dark setting)** — user's explicit pick: "dark-E2-horizon-slab, let's settle on it." One heavy Off White rule (560u wide, matches wordmark width, rx=22), Mellow Gold dome (r=68) painted BEHIND the rule (dome base clipped = true horizon), DUSKWIRE vector wordmark (Manrope 800 outlined paths) below. Source file: `explorations/round-01/variants/dark-E2-horizon-slab.svg`.
- **Colour scheme exploration deferred, not abandoned.** User decision: palette refinement can evolve as the site is built. Current palette remains the HORUS-derived set (Eerie Black/Off White/Mellow Gold/Dark Bronze); logo colors stay as-is until a deliberate re-look. This means: no palette change during site build unless flagged as a brand decision.
- E1/E3 + all E4–E6 + earlier D/B/R series = rejected-but-preserved for reference in explorations/round-01/.

## 2026-12-14 — Site stack + fonts
- **Space Grotesk = display font (H1/H2), Sora = body, Cousine = mono accents.** Self-hosted woff2. Site builds with real fonts from day one; brand wordmark remains vector glyphs (font-independent).
- **White lockup variant** for dark nav/footer; ink variant is the master for light backgrounds.
- **Form is UI-only** (action="#") — wiring to Formspree/backend deferred until user picks a provider.
- Metrics (<15 min, 24/7) remain targets, not facts — flagged in PROJECT_CONTEXT.

## 2026-12-16 — Site v1 built ahead of architecture discussion
- User flagged: site was built before architecture/scope was discussed. Root cause: user's "ignore the prototype entirely" was read as green light to build immediately.
- Resolution: rebuilt todo plan. Architecture + scope discussion now required BEFORE further site work. Site v1 files kept but status demoted to "unplanned draft" until plan is agreed.
- Lesson logged for future sessions: "ignore the prototype" ≠ "build the real one now" — confirm scope first.
- **PALETTE LOCKED: C3 (near-black editorial)** — pure black #000 bg, warm white #f5f4f0 text, gold hairline as the single accent, Cousine mono eyebrows. User pick sequence: liked C-family most over A/B; C0 "dull/meh" risk; C1+C3 finalists; user delegated final call to designer judgment. Why: most distinctive (Resend-style editorial), gold reserved for hairline+logo keeps accent discipline, hairline device echoes E2 logo's horizon rule = brand coherence.
- **TYPE LOCKED: Space Grotesk** for body+buttons+headings (400/500/700 woff2, self-hosted), **Cousine** for mono eyebrows/footers (400/700). Sora retained only as unused fallback. Rationale: letterform character (single-story a, angular k) reads deliberate at button size; aperture geometry echoes E2 wordmark; pairs with Cousine as engineered register. Defeated: Onest (safe retreat position if SG feels quirky later), Figtree (too warm for editorial brief), Lexend/Wix Madefor/Albert Sans/Assistant/Sora-400-body (utility tier, user rejected Sora body + button look).
- **Trial-by-mockup rule going forward:** palette/type decisions recorded only after rendered tiles exist on Windows (user: "design is visual"). All mockup files live in assets/brand/, never /tmp (Windows-only workspace rule).
- **Decisions docs note:** earlier same-day font entries ("Space Grotesk = display, Sora = body") are superseded by this lock — body font changed Sora→Space Grotesk after user rejected Sora body/button rendering.

## 2026-12-16 — GitHub repo live
- Repo: https://github.com/Zodd-Codes-Sometimes/duskwire-site (public, master branch)
- Pushed via gh CLI (user authenticated in WSL via device flow, 2026-12-16)
- `v1` tag pushed = site v2 (C3+SpaceGrotesk+E2, 5 pages, Netlify form wiring)
- Repo git identity: Zodd-Codes-Sometimes / users.noreply.github.com email
- Future site changes: commit + push from /mnt/c/Duskwire/site (git repo), tag stable states
- Visibility: PRIVATE (user's call, 2026-12-16 — was created public, flipped within minutes; user asked "why public, keep it private"). Note for Netlify: private repos work fine with Netlify's GitHub App; it just needs repo access granted during "Import from Git".

## 2026-12-16 — Site v2 build
- Built 5 pages + thanks per approved architecture. v1 draft archived (kept, not deleted — user's rule about preserving exploration trail).
- Form: Netlify Forms chosen earlier (user decision); wiring done now. Email notifications deliberately left as dashboard step — address is user's to supply.
- Fonts pruned from site assets: only SG+Cousine woff2 stay in site/assets/fonts; everything else archived to archive/fonts-unused (not deleted — site should ship lean).

## 2026-12-15 — Palette direction: strict monochrome site
User: "stick to the black and white aesthetic. you can wire in the logo if you want."
Decision: UI strictly B&W (--gold token now maps to ink #f5f4f0). E2 logo keeps its gold
sun dome — the single color element on every page (nav, footer, favicon).
Gold-in-headline accent spans remain in HTML but render white under the monochrome token.
Implemented in styles.css :root token swap; all 6 pages verified color-clean via computed-style scan.
Supersedes "gold hairline+accent" C3 accent usage. C3 base (black/ink/muted/borders) unchanged.

## 2026-12-16 — CV visual direction (PROPOSED, not locked)
- Direction: interface-that-is-looking grammar from Orano; Duskwire = finding frames on wireframes
- Guardrails: monochrome-first, max 1 animated element per viewport, no fake data, no neon
- Palette options P0 (current lock, recommended) / P1 cold instrument / P2 pure B&W — user to choose
- Type: no change proposed
- Status: proposal presented; implementation only after approval


## 2026-12-17 — CV visual direction v2 (PROPOSED, awaiting approval)
- User critique of v1 diagrams: "meaningless collections of rectangles, lines and nodes — technical-looking decoration." Second reference added: Anime.js (expressive purposeful motion, SVG line drawing, scroll storytelling)
- New hard rule set: 5-second caption test per visual; every line/shape/label has purpose; static graphic must read alone; no arbitrary geometry, no fake telemetry, no invented capabilities
- Hero revised to REAL infra scene: cloud/boundary/edge doors/racks/workstation + traffic flows + ONE attack path + finding frame at the gap + Duskwire engineer vantage node + E2 dome echo
- Services revised: pentest = attack-path hunt across real scope surfaces (WEB/API/NETWORK); audits = layered review of CODE/CONFIG/PROCESS with auditor sweep + 2 findings; IR = honest incident timeline (T+DETECT → TRIAGE → CONTAINMENT) with threat-hours framing (no 24/7 claims)
- Work: pending frames stay; real cases will get per-engagement abstracted architecture + finding class; About: method chain + one-line descriptions only; Contact: no diagrams
- Motion: once-per-view sequences only (no loops), ease-out-quint draws, finding snap with overshoot; reduced-motion = final states instantly
- Anime.js assessment: NOT ADOPTED for now (dependency-free stack already does once-per-view draws/staggers; second motion system risks inconsistency). Named option for future scroll-sync/morph needs — parked in decisions doc
- Storyboard proof rendered: assets/brand/cv2/storyboard-hero.svg (passes 5s caption test visually)
- Doc: docs/visual-direction-cv.md rewritten as v2 proposal. Implementation (v10) only after user approval

## 2026-12-15 07:21 — CV visual direction APPROVED
- User answers (form): palette = P0 (current lock; gold #EEBC6D = finding marker only, CV lines in existing grays), components = ALL as proposed, greenlight = YES
- Proposal source: docs/visual-direction-cv.md (Orano-inspired grammar, not copied)
- Implementation = v9: cv-* components + per-page diagrams + Chromium verification before commit
- Standing guardrails: monochrome-first, max 1 animated element per viewport, no fake data, no neon, prefers-reduced-motion renders final states instantly
- Logo, intro animation, nav, palette tokens, typography: unchanged


## 2026-12-17 — CV direction v2.1 refinement (APPROVED IN PRINCIPLE, implementation gate open)
- User approved v2 overall; six refinement points applied (details in visual-direction-cv.md §8):
  1. Hero = EXAMPLE SCENARIO label + clarifying copy line; not universal breach representation
  2. Pentest: 3 surfaces tested, ONE finding; other probes end in completion ticks
  3. Audits: markers labeled EXAMPLE // (label namespace: EXAMPLE=teaching, FINDING=real engagement result)
  4. IR: claims audit done — ENGAGED start marker (no T+0 detection implication), no 24/7 hints, THREAT-HOURS VANTAGE label; confirmed-only wording (threat hours, direct engineer, monthly summary)
  5. About: RECON→EXPLOIT→REPORT→REMEDIATE verified against approved copy — stands unchanged
  6. Motion: intro = only pre-content choreography; hero text/CTAs visible immediately at reveal; art animates independently; services stay once-per-view
- Label namespace is a standing rule for all future diagrams
- IR wording guard standing rule: any IR visual/copy must pass "would this imply 24/7?" before implementation

## 2026-12-17 — Label namespace correction (final pre-implementation gate)
- Convention locked: EXAMPLE // = illustrative/teaching; FINDING // = verified result from real Duskwire engagements only
- Applied: hero EXAMPLE // TRUST BOUNDARY; pentest EXAMPLE // API GAP (single illustrative finding); audits keep EXAMPLE // HARDCODED CREDS + EXPOSED PORT; IR timeline labeled EXAMPLE // RESPONSE SEQUENCE with ENGAGED→CONTAINED axis
- Work/case studies: FINDING // reserved exclusively for genuine approved engagement results
- cv-finding remains the component NAME; displayed labels + meaning governed by namespace
- v2.1 READY FOR IMPLEMENTATION — awaiting user final approval before v10 begins

## 2026-12-17 — v10 IMPLEMENTED (v2.1 visual direction live)
- New semantic diagrams: hero-network.svg (boundary/attack-path/finding), svc-pentest.svg (3 probes, 1 EXAMPLE gap, 2 completion ticks), svc-audits.svg (3 real layers + auditor sweep + 2 EXAMPLE markers), svc-ir.svg (ENGAGED→CONTAINED timeline + guard tick + dome)
- EXAMPLE/FINDING namespace applied sitewide: hero EXAMPLE // TRUST BOUNDARY, pentest EXAMPLE // API GAP, audits EXAMPLE // HARDCODED CREDS + EXPOSED PORT, IR timeline = EXAMPLE // RESPONSE SEQUENCE
- Hero clarifying line: "An example of what we look for — every engagement differs."
- cv-cap caption lines under each diagram (plain mono text)
- Motion: seqgo class via shared cv.js observer, once-per-view; stroke-draw + fades, ease-out-quint; no loops; 0 long tasks in perf trace
- Hero art placed right column (44vw), content shifted 30 units down inside svg so cloud clears headline; residual v9 hero-wire markup removed
- Reduced-motion: final states instantly (verified early-shot), h1 opacity 1 immediately
- Verified: 1440/1180/390 all pages; RM pass; perf 0 long tasks; labels legible at all widths
- Intro/logo/typography/palette/nav/footer/forms: untouched

## 2026-12-15 — v11 decisions locked
- Work page renamed Method (no fake case studies; methodology + deliverables instead). Work returns only with genuine approved engagement material
- No empty placeholders anywhere: team slots, cert chips, CASE — PENDING removed. Never publish empty profile slots
- Amber usage rule (P0 expansion): #EEBC6D for logo, findings/signals, restrained CTA + active-nav. NOT decorative spread. Focus rings stay neutral 2px
- Reply-time claims: "engineer answers" kept, no hard SLA promise (one-business-day claim removed from contact hero)
- Contact right column documents the actual enquiry flow (scope questions → written scope → agreed scope → work), no invented response times
- Illustrative label namespace carried into v11 SVGs unchanged (EXAMPLE // only, no FINDING // anywhere)

## 2026-12-15 — v11.1 decisions
- Contact CTA is persistent pill styling; active-page indicator is amber text (.a) — two separate systems, never combined
- Methodology canonical wording: RECON → TESTING → REPORTING → REMEDIATION & RETEST (probing and authorized exploitation live inside Testing)
- Case studies: no empty-state messaging at all; section returns only with real approved material
- Labels live inside SVG artwork only — no HTML overlay duplicates

## 2026-12-15 — v11.2 decisions
- Hero diagram hierarchy: one external figure heading (EXAMPLE SCENARIO); internal labels name components only (INTERNET / TRUST BOUNDARY / GATEWAY / SERVERS / GAP)
- SVG label sizing rule: primary labels target 13-15px at 100% zoom, computed from the img's rendered width; mobile handled by media queries INSIDE the SVG files (viewport = img box)
- Label dedupe: every concept labelled exactly once, inside the artwork; redundant annotations (HAND-REVIEWED, duplicate IN SCOPE, EXAMPLE // CONTAINED, FILTER) removed

## 2026-12-16 — v12 exploration decisions (proposal phase, no site code)
- Multi-agent team installed: dw-responsive (styles.css), dw-visual (active SVGs), dw-content (HTML), dw-qa (read-only). GLM-5.3-flash for all four. Dry run passed: peer messaging, wave barriers, read-only QA verified
- New skill `anti-vibecode-design` created (global ~/.omp/skills/ + portable copy docs/agent-skills/anti-vibecode-design/SKILL.md, identical). Referenced by all four agent definitions + duskwire-brand-design skill
- Motion research synthesis (anime.js showcase, Codrops, Spline, 21st.dev): crafted = one governing idea, motion encodes state, rest state exists, scarce accent; generated = effect-stacking. Technology verdict: inline SVG + CSS/WAAPI stays primary; Three.js/Spline/Lottie rejected (runtime cost, thermal, brand fit). No new dependency approved
- v12 artwork direction (pending user approval): away from flat labelled diagrams toward art-directed dimensional illustration — large recognisable subjects, layered construction, meaningful motion. Amber stays semantic (signal/finding), never decorative spread

## 2026-12-16 — v12 prototype assessment (pending user approval)
- Prototypes in assets/brand/v12explore/ (no site integration): hero-a-perimeter, hero-b-lighthouse, hero-c-duskconsole, svc-pentest-a, svc-ir-a
- QA blind ranking: 1. hero-c-duskconsole (only outright comprehension pass), 2. svc-pentest-a (starved composition — needs rebalance), 3. hero-a-perimeter (mobile crowding + undersized gold dot), 4. svc-ir-a (orphan PRESSURE leader + invisible threat mass), 5. hero-b-lighthouse (hull invisible at display sizes — fails comprehension gate)
- Cross-set defect pattern: low-opacity secondary elements (hull .22, tower .16, breach #26282C) trade away the payload they exist to show — fixed rule for next pass: payload elements ≥ minimum contrast
- Responsive verdict: all five drop into existing containers with zero CSS change. In-SVG ≤500px text bumps are load-bearing. Integration decision needed: <img> (zero delta, no Cousine inside, animations start at load) vs inline (webfonts + seqgo gating, HTML/CSS scope)
- Motion contract deviations needing lead sign-off if adopted: hero B infinite beam loop (breaks once-per-view rule); hero A dasharray bug (764 vs actual path 658)

## 2026-12-16 — v12 round 2 (user picked Nightwatch; rework approved)
- User decision: Hero B lighthouse is the direction. v2 rework done + blind-verified: solid vessel silhouette, beam illuminates hull (clipped amber overlay), banded tower readable, ONE sweep then rest (no loop), zero external labels
- QA round-2 ranking: 1. hero-b-lighthouse-v2 (vessel invisibility FIXED), 2. svc-audits-v2 (new cutaway concept), 3. svc-ir-v2 (orphan PRESSURE + invisible mass FIXED, code-verified), 4. svc-pentest-v2 (probe-at-fault narrative fixed after responsive catch; upper half still sparse)
- hero-a-perimeter (v1) patched: dasharray 754, sigPulse one-shot — one-shot motion rule now standard across all v2 artwork
- Embed rule: v2 files must be <img>/<object>, NEVER inline (duplicate #probe IDs, document-wide text selectors would cross-contaminate)
- Technical direction locked: inline SVG for site integration so site controls typography/scroll-triggered animation (user requirement) — agent definitions must note the ID-collision risk; dedupe pass required before site integration
- Cross-set fixed rule: payload elements never rely on near-invisible opacity

## 2026-12-16 — v12.2 polish + site integration (IMPLEMENTED)
- User approved: all 3 service diagrams onto site; hero = Nightwatch
- Polish round (dw-visual): clipper bow redrawn (raked stem, knuckle), mobile beam opacity .2 + 1.18 scale at ≤390px, pentest bracket → tripod reticle inspector + dotted flight arc, plinths #2B2E33, audits probe 30×22 with cable, derrick 56px stance + pulley, seam edge visible at rest, IR crest foot seated ON boundary at HELD point
- ID dedupe done: roots nw/pt/au/ir; all ids + keyframes prefixed; no bare text{} selectors (fixed rule from earlier invalid after dedupe — inline now safe)
- Integration: loader in cv.js inlines .cv-inline[data-src] divs via fetch (4 spots: hero + 3 services). SVG internal media queries + reduced-motion apply inline. <img> fallback on fetch failure. classList.add on XML-parsed svg silently no-ops in Chromium — MUST setAttribute('class') (fixed; cost ~1h debug)
- cv.js loaded with ?v=2 query: python http.server sends no cache headers, Chromium heuristically cached stale script after edits
- .cv-heroart .cv-grid hidden at all widths (grid showed through nightwatch scene); heroart 470px/38vw, aspect 760/420
- Motion contract kept: one sweep → rest at -33° on vessel; probe walk rests at fault; wire pay + probe ride + vein lit; mass press + HELD. Reduced-motion: rest pose instantly (verified computed transform/animation)


## v12.3 — visual refinement implementation (2026-12-16, APPROVED + IMPLEMENTED)

- Approved direction: Nightwatch hero kept (beam now waterline-clipped so it terminates on hull/sea, amber reflection smears under lit hull); three new service scenes replace v12 art: Inspection Lane (pentest), Open Config (audits), Containment (IR).
- Scenes: desktop 760x420 + dedicated 390-wide mobile compositions; loader (cv.js) picks `-390.svg` variant at <=600px viewport; hero pinned to desktop comp (data-fixed attr) — mobile hero handled by SVG-internal media queries.
- Embedding: `<img>`/loader-inline only. Do NOT inline full scenes as raw SVG markup (pentest has unscoped `text{}` selector; duplicate IDs across pairs). Mini cards have their own scoped ids (ptm-/aum-/irm-).
- Card minis = simplified crops of the approved scenes (same language), card-art width raised 170->240px so mini labels stay >=11px effective.
- Credential hygiene: audits finding is `API_KEY = "XxXxX-REDACTED…"` — never publish real-looking secrets; prototype used a sk_live-looking string, scrubbed before implementation.
- Hero copy: removed second hero paragraph (cv-exline). One supporting paragraph only.
- Captions: EXAMPLE // namespace on all illustrative scenes (EXAMPLE // NIGHTWATCH, EXAMPLE // OPEN ADMIN ROUTE, EXAMPLE // HARDCODED KEY, EXAMPLE // INCIDENT RESPONSE).
- Motion: all one-shot, end at rest, reduced-motion shows final state instantly; animations fire on load (not seqgo-gated).
- Known minor: pentest mobile callout shortened to EXAMPLE // OPEN ROUTE to avoid 390px clipping.

## D-2026-12-16 — v12.3 art direction (approved)
- Nightwatch = homepage hero brand image. Lighthouse is symbolic; hero copy carries the service explanation. EXAMPLE // NIGHTWATCH only; no second example paragraph.
- Services scenes replaced geological/power-line metaphors: Inspection Lane (web→API→backend dependency path), Open Config (opened system, three layers), Containment (ALERT→gate→ISOLATED). Desktop 760x420 + 390 mobile comps selected by cv.js at viewport.
- Illustration language unified: one flat-fill + line-weight family, single amber group per scene, site-wide. Home minis are simplified crops of the scenes at 480x240 (11px effective text floor).
- External SVG via <img>/<object> for service scenes (avoid duplicate IDs); cv.js inlines hero only (needs internal media queries + RM CSS). Fallback to <img> on fetch failure.
- Credential policy: no key-format strings; audits comp uses API_KEY = "XxXxX-REDACTED...".

## v12.3.1 — visual polish (2026-12-16)
Decision: refinement pass only, no concept changes. Approved Nightwatch + 3 service scenes untouched conceptually.
- Callout containment is a hard rule: amber finding frames must fully contain their strings (measured via headless text metrics, not eyeballed).
- Illustration system rules recorded: captions 15px/ls1/x40/y400 desktop, 11px/x20/y~400-500 mobile; shared bg #1D1E1F; amber only on finding/signal elements.
- Homepage thumbnails are dedicated 2:1 compositions (480x240, static, no scene captions) — never crops of the 760x420 scenes.
- Service diagrams render at min(1000px,100%) — full content column, not a fixed 760px island.
- Layout standards: why-lists have no UA default padding-left; methodology links sit 18px below their list via row-gap:0 + margin-top:18; secondary button border #4a4a46 (was #3a3a38).

## Animation gate convention
- `html.intro-done` marks intro completion; all inline-SVG art animations are gated behind it (`styles.css`). Any new art animation must respect this gate. Set in: page finish handler, skip path, cv.js repeat-visit branch.

### D-046 Intro frame shine (v12.3.5)
21st.dev shine-border mapped to pure CSS. White single-color, one pass, 0.45s, right-to-left, ends before layer fade (1.9s). Ring mask = mask-composite exclude; band = linear 90deg with halo stops. Rejected: 14s loop (anti-slop), 3-color demo palette (P0). RM: ::after content:none.
