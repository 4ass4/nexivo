---
name: nexivo-landing
description: >-
  Build and update the NEXIVO AI studio landing (KA/EN/RU, icon hub, Messenger
  CTA, tech minimalism). Use when working on the website, i18n, hero, niches,
  drawers, contact, or Phase 1–3 frontend tasks for NEXIVO.
---

# NEXIVO Landing

## Before coding

1. Read `PLAN.md` (decisions + phase checklist).
2. Follow roles in `AGENTS.md`.
3. Keep scope to the active phase unless the user expands it.

## Stack (Phase 1)

- Vite + React + plain CSS (CSS variables).
- i18n: single dictionary module, languages `ka` | `en` | `ru`, order KA→EN→RU.
- Persist language in `localStorage` key `nexivo-lang`.
- Default language: `ka`. Optional detect: `ka` → `en` → `ru` → fallback `ka`.

## Visual system

```css
--bg: #F7F8FA;
--ink: #0E1116;
--muted: #5C6570;
--accent: #1F6FEB;
--surface: #FFFFFF;
--shadow: 0 8px 24px rgba(14, 17, 22, 0.08);
```

- Fonts: Space Grotesk (display) + IBM Plex Sans (body). Load via Google Fonts.
- Soft grid/noise atmosphere OK; no purple gradients, no neon glow.
- Hero: brand → one headline → one support line → CTA group → icon hub. No stats/cards in hero.

## Icon hub

- 5 priority niche icons with soft shadow; hover/focus lift.
- Click → side drawer: pain → 1–3 solutions → CTA.
- Mobile: tap opens same drawer; no long-press requirement.
- Optional faint connector lines on active icon.

## Composition (v1.1)

Single viewport: header + hero copy + orbital hub. No “who we are” or lower marketing sections.
Details only via icon hover (tooltip) and click (panel from icon origin).
Orbit clockwise; icons self-rotate; center AI/NEXIVO core pulses (scale + shadow).
Pause orbit on hub hover. Respect `prefers-reduced-motion`.
Legal: one compact line under CTA (LLC + ID), not a full footer block.

## Copy anchors

- Descriptor: `AI-განვითარება · საქართველო` / `AI Development · Georgia` / `AI-разработка · Грузия`
- Tagline draft: Simple. Precise. Built to work. (localize)

## Placeholders

- Messenger / domain / email until real values exist — never invent live social URLs.
- Update `PLAN.md` checkboxes when a phase item ships.

## Done criteria (Phase 1)

- [ ] Three languages switch without reload bugs
- [ ] Hub + drawer work on desktop and mobile
- [ ] Messenger CTA visible in header and hero
- [ ] Legal footer present
- [ ] No gambling content
