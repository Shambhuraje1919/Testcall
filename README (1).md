# Bolega India — Demo Pages (design preview)

A clickable prototype of the proposed SEO landing-page structure for **bolegaindia.ai**, built from the research in `Bolega_India_SEO_Strategy_vs_Bolna.md`.

## How to preview

Open `index.html` in any browser. Start at `demos.html` to see the full page directory.

- No build step, no dependencies, no server required.
- Shared styles: `assets/styles.css`
- Small enhancements (mobile menu, FAQ accordion, scroll reveal, pricing toggle): `assets/script.js`

## Pages included (18)

**Homepage & core**
- `index.html` — rebuilt homepage with keyword-led H1
- `ai-voice-agent.html` — category pillar
- `ai-receptionist.html` — high-intent product page
- `outbound-ai-voice-calling.html`
- `business-persona.html` — Bolega's differentiator
- `multilingual-ai-voice-calling.html`
- `pricing.html`

**Industries**
- `industries/education.html`
- `industries/real-estate.html`
- `industries/event-venues.html`
- `industries/professional-services.html`

**Use cases**
- `use-cases/lead-qualification.html`
- `use-cases/enquiry-handling.html`
- `use-cases/course-counselling.html`
- `use-cases/property-enquiries.html`

**Comparison**
- `compare/bolega-vs-bolna.html`
- `compare/ai-receptionist-vs-ivr.html`

**Directory**
- `demos.html`

## Important accuracy notes

These pages deliberately use **only capabilities verified from the live website**:

- Business persona (offering, details, language, tone, questions)
- CSV/Excel contact upload; campaigns started manually; hourly pacing
- Phone line required for real calls
- Lead record with requirement + qualification context, plus transcript
- 11 Indian languages
- 7-day trial and minute-based pricing views

The pages deliberately **avoid claiming**:

- CRM integrations, API, webhooks, SDK, developer docs
- Human call transfer, call analytics dashboard, WhatsApp/SMS follow-up
- 24/7 or after-hours answering guarantees
- Automatic mid-call language switching
- ISO/DPDP certification, uptime SLAs, customer results or testimonials
- Future-date campaign scheduling (explicitly not available yet)
- Exact plan prices (the demo uses volume bands from the live trial form instead)

Conversation audio and examples are labelled **recorded / scripted / illustrative**. Nothing has been copied from Bolna AI.

## Before publishing to production

1. Confirm each page's claims against the verified capability list above.
2. Replace demo `href` values with production URLs (the canonical tags already use the intended production URLs).
3. Move the files to the matching routes in your SPA/build system and ensure each route prerenders unique title, description, canonical and structured data.
4. Add real proof (customer stories, metrics, certifications) only when it genuinely exists.
5. Add the remaining strategy pages in the phased order from Part 9 of the strategy document.
6. Validate keyword volumes in Google Keyword Planner / Ahrefs / Semrush before finalising title tags.

## Assets from the live site

Images and the sample audio are referenced from `https://bolegaindia.ai/...` so the preview uses your real brand assets. Replace with local copies if you want the prototype to work offline.
