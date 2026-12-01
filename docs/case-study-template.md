# Case study template

Copy this file to `src/content/work/<locale>/<project-id>.md`. The file name must match a
project `id` in `src/data/portfolio.ts` (e.g. `solar-site`, `coffee-site`, `react-prototype`).
When the file exists for a locale, the homepage shows **"Read case study"** for that project automatically.

Screenshots: put them in `src/assets/projects/<project-id>/` and reference them relative to the
markdown file, e.g. `cover: ../../../assets/projects/solar-site/cover.png`.

Recruiters skim. Keep each section short, lead with numbers, and use **bold** on the result.

```md
---
title: "Outcome-focused title (what changed, not just the project name)"
summary: "One or two sentences: what it is, who it's for, the headline result."
role: "Your role — what you owned"
timeframe: "Month YYYY – Month YYYY · Client / Company"
stack: ["Astro", "TypeScript", "..."]
liveUrl: "https://..."          # optional
confidential: false             # true for internal/NDA work
order: 2                        # position in "next project" order
cover: ../../../assets/projects/<id>/cover.png        # optional, 16:10 works best
gallery:                                             # optional
  - src: ../../../assets/projects/<id>/detail-1.png
    alt: "Describe the screenshot"
    caption: "Optional caption"
metrics:                                             # optional, shown as big result cards
  - label: "Lighthouse performance"
    before: "—"
    after: "99/100"
---

## Context
Who was this for, and what did they need? (2–3 sentences)

## The problem
What was wrong / missing / slow? Use numbers if you have them.

## Approach
3–4 bold-led steps. For each: the decision you made and *why*.

## Result
Bullet list of measurable outcomes.

## What I took from it
2–3 sentences in your own voice.
```
