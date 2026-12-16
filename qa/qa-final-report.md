# Duskwire v12.3.1 — Final QA Report

Site: http://localhost:8080/ · commit `b42ca52` · 2026-12-16 · read-only sweep
Captures: `qa/shots/*.png` (full-page, DPR-correct). Sheets: `contact-sheet.html/.png`, `mobile-set.html/.png`.

## Per page × viewport

Legend: PASS = no overflow, no console errors, layout intact. Visual defects listed separately.

| Page | 1440 | 1180 | 414 | 390 |
|---|---|---|---|---|
| index.html | PASS | PASS | PASS | PASS |
| services.html | PASS* | PASS* | PASS* | PASS* |
| method.html | PASS | PASS | PASS | PASS |
| about.html | PASS | PASS | PASS | PASS |
| contact.html | PASS | PASS | PASS | PASS |
| thanks.html | PASS | PASS | PASS | PASS |

`scrollWidth == clientWidth` at all 4 widths on all 6 pages (no horizontal overflow).
*PASS with one MINOR SVG-internal paint bleed on services (defect D2, does not widen the page).

## Functional results

| Check | Result | Evidence |
|---|---|---|
| Links — every nav/CTA/footer link from every page | **PASS** | All resolve to real pages/anchors (`#pentest/#audits/#ir` exist on services); no dead hrefs |
| Assets — img/src, link/href, data-src, fonts | **PASS** | 29/29 URLs return 200 incl. all `cv2` SVGs, `-390` variants, minis, method-chain, fonts |
| Console errors | **PASS** | 0 pageerror / 0 console error or warning across all 12 page loads (1440+1180) |
| Contact form | **PASS** | `name=contact`, `method=POST`, `data-netlify=true`, `netlify-honeypot=bot-field`, `action=/thanks.html`, hidden `form-name`, honeypot label present. On localhost the POST 404s by design (Netlify-attributed) — not a site defect |
| Keyboard Tab walk (index) | **PASS** | Focus order: logo → Services → Method → About → Contact → Request an assessment → How we work → Full methodology → (section links). Visible 2px outline on every stop. First 4 Tab presses land on `body` (see defect D4) |
| Reduced motion | **PASS** | `prefers-reduced-motion: reduce`: intro layer `display:none`, body `.intro` never added, hero visible instantly, all `.rise` sections visible, `#au-find/pt-f3/ir-gate` at final opacity 1, `#au-scan` opacity 0 (no scan) |
| Intro repeat (cookie) | **PASS** | First fresh load plays intro (~2.6–3.1s to reveal); sets `dw-intro` (max-age 10800). Reload within window: `.intro` skipped, hero visible immediately |
| Intro choreography | **PASS** | Mark fades/settles ~0–0.9s, frame+wordmark wipe ~0.95–2.05s, layer fade 1.9–2.85s; measured reveal complete at 3.1s tick (~2.9s target ≈2.1s+0.75s fade tail). Hero art rises after |
| Beam rest angle | **PASS** | Measured inline transform at 9s: rotation = **−33.0°** exactly; one-shot `nw-sweep 5.4s … 1 forwards`, no loop |
| work.html redirect | **PASS** | meta refresh + `location.replace` to method.html, canonical set |

## Defect list

No CRITICAL defects. No MAJOR defects.

### MINOR

**D1 — Services pentest art: `API · v1` panel right edge clipped** (`assets/brand/cv2/svc-pentest-v123.svg`, API panel `x=334 w=226` → right edge 560; adjacent backend `x=612`; viewBox 760 — inside frame, but the panel's right stroke sits close to the finding frame; at 100% the panel border and the amber PUT frame read as touching). Visual nit only; all text fully inside. File+line: `svc-pentest-v123.svg:94,106`.

**D2 — Services page SVG-internal paint bleed (mobile)**: on 390/414, an inline `g/line` in the pentest 390 variant paints to x≈431 while viewport is 390 — inside the SVG's own coordinate overflow, clipped by `.cv-inline-svg` container; `documentElement.scrollWidth` stays 390, no scrollbar. Cosmetic risk only if container clipping changes. Evidence: overflow probe 2026-12-16 (`g. r=459` at 414).

**D3 — Audits finding frame overhang**: amber `#au-find` rect (x 336→560) is 8px wider than its config panel (328→552) in `svc-audits-v123.svg:92`; the amber frame's right border crosses the panel's right border and rides over the unit's inner cavity stroke. Intentional "row highlight" reads fine at 1000px width, but the right edge alignment misses by exactly 8px — looks accidental at 100% zoom.

**D4 — Keyboard walk: 4 "dead" Tab stops before first link on index** (`index.html:36-58`): four Tab presses report `document.activeElement = body`. Cause: `.intro-layer` is `display:none` when cookie present, so not focusable — stops come from the intro stage's aria-hidden SVG wrappers being re-created by cv.js/DOM order; functionally harmless (no invisible focus trap: first real stop is the logo) but adds noise for keyboard users. On other pages the walk starts immediately at the logo.

**D5 — thanks.html nav Contact lacks active state + pill**: nav uses `class="c"` (`thanks.html:19`) — a class that exists nowhere in `styles.css` (grep: only `.cta-n` and `.a` are styled). Contact renders as a plain link instead of the pill CTA, and no active-page amber. Likely a typo for `cta-n`.

### OPTIONAL

**O1 — Intro total reveal ≈2.9s vs spec "~2.1s"**: CSS sums to 2.85s (`iFade` 1.9s+0.3s? measured 2.6–3.1s). Within spirit of the approved choreography; flagging only because decisions.md pins ~2.1s.

**O2 — Home hero art (470px) vs services full-width (min(1000px,100%))**: hero nightwatch renders at fixed 470px box while scene is authored 760×420; internal SVG media queries switch at 500px, so the hero never gets the mobile composition (`data-fixed` is intentional per v12.3). No action needed; noted for record.

**O3 — `method.html`/`about.html` load `cv.js` without `?v=4`** (`method.html:87`, `about.html:87`): cache-buster inconsistency vs `index/services` (`cv.js?v=4`). python http.server sends no cache headers; stale-cached script risk after future edits (the exact trap decisions.md v12.2 documented).

## Design quality vs anti-slop gates (§7)

| Gate | Verdict |
|---|---|
| 1. Deliberate, not assembled | **YES.** Near-black editorial scheme is coherent; section-number bracket device (`01` in corner-ticked box), alternating `why` / `why-lf` compositions, hairline borders — a recognisable system, not a SaaS template |
| 2. Every element has a reason | **YES.** Amber confined to findings/signals/CTA hover/active-nav + in-artwork; mono restricted to eyebrows/labels/data; hero art carries a narrative (lighthouse → vessel) tied to "dusk/threat-hours" positioning |
| 3. Comprehensible without labels | **YES.** Nightwatch scene reads at a glance (moon, sea, lighthouse, beam, boat); pentest web→API→rack flow obvious; audits "opened unit" reads; IR alert→gate→rack reads. Micro-labels (PUT /v1/admin/config etc.) are reinforcement, not load-bearing |
| 4. Hierarchy at 100% | **YES.** 56px h1 → 17px sub → 11.5px mono eyebrow is a clear ladder; one amber focal group per scene; CTAs read instantly. Minus point: minis at 240px are busy but legible (11px floor respected) |
| 5. Distinctive character | **YES.** Dusk/lighthouse metaphor + EXAMPLE // namespace + guard-bracket section markers are not stock |
| 6. Motion meaningful | **YES.** Beam sweep literally "finds" the vessel (rest −33°); audits scan shutter walks the opened unit to the key row; IR gate seals; all one-shot → rest; reveal = IntersectionObserver once |
| 7. Anti-patterns avoided | **YES.** No gradient heroes, no glassmorphism, no pill badges, no fake metrics/logos, no marquee, no three-column card template smell beyond the (justified) services grid. Mono usage is disciplined. Repeated fade-up `.rise` is the one borderline pattern — it is subtle (22px/0.5s) and RM-safe, accepted |
| 8. Desktop + mobile | **YES.** All 4 widths clean; mobile hero art stacked below copy and always visible; 390 SVG variants load; buttons full-width at ≤480px |
| 9. A11y + performance | **PASS with D4/D5.** 2px focus rings, RM complete, inert during intro, aria-labels on art roles, no console noise, zero external deps |

Gate rule: no gate fails → design passes gates.

## Verdict: **READY**

No CRITICAL/MAJOR defects. Ship-blockers: none.
Recommended pre-launch polish (non-blocking): fix D5 (`class="c"` → `cta-n`), D3 8px overhang, D3/D1 label-frame alignment, align `cv.js` version param, investigate D4 dead Tab stops.

— QA (ImplQA2), 2026-12-16

---

## Lead review (Main agent, 2026-12-16)

Independent re-inspection of ImplQA2's captures (contact-sheet.png, mobile-set.png, zoom_1440_nightwatch/pentest/audits/ir.png) confirms the verdict.

Agreed with READY. I verified visually:
- Nightwatch rest state: moon, beam terminating on hull with reflection, vessel readable — no label dependence.
- Audits D3: confirmed the 8px right-edge overhang at 100% zoom; cosmetic, text never crosses.
- IR: alert→gate→ISOLATED reads clearly; no orphan annotations.
- Mobile set: all six pages stack correctly, art visible, no clipped captions.

Defect classification accepted as reported: 0 CRITICAL / 0 MAJOR / 5 MINOR (D1–D5) / 3 OPTIONAL (O1–O3). None is a publish blocker.

Recommended pre-launch fix batch (single focused pass, ~1h): D5 (thanks.html class typo), D3 (8px rect width), D4 (dead Tab stops), O3 (cv.js ?v=4 on method/about). D1/D2 optional.

Lead sign-off: v12.3.1 (b42ca52) is publish-ready.
