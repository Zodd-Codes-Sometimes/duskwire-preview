# 21st.dev workflow for Duskwire

## How the lead agent uses it today (no account, no MCP)
- Every page has a markdown twin: append `.md` to a component URL
  (e.g. https://21st.dev/@sajad/components/facts-hero.md) or send Accept: text/markdown.
- Category listings: https://21st.dev/community/components/s/<tag>.md
  (hero, testimonials, pricing, footer, features, ...).
- Logged-out component pages embed full component code in a <pre> block
  (verified on Facts Hero) — the lead can read the code directly.
- Authenticated endpoints (r/<author>/<slug>) need an API key (403 logged out).

## What requires the 21st MCP / API key
- find/show/create/check/more tools inside the session (mount via
  `o2ctl mcp mount 21st --url https://21st.dev/api/mcp --header 'x-api-key: ...'`)
- shadcn one-command installs: npx shadcn@latest add "https://21st.dev/r/<a>/<c>?api_key=..."
- 21st AI generation (create) — paid credits
- check (Design Bug Bot) — 5 free reviews per account

## Licences
Most community components are MIT (check the License field on each page twin);
author-published templates are bought per template.

## For Duskwire specifically
- Site is dependency-free HTML/CSS/SVG. 21st components are React/Tailwind TSX.
- Best use: inspiration / structure reference (read the .md twins, adapt the
  layout ideas by hand into our own stack) — not copy-paste.
- If a future build goes React (dashboard, client portal, product UI), mount
  the MCP then: find for search, show to pick variants, check for design audits.
