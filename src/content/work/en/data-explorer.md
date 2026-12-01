---
title: "Making an internal data explorer feel instant"
summary: "An end-to-end finder tool for large engineering datasets — maps, advanced filters and tables — taken from a 5–9 second initial load to ~1.5 s, with page changes under 0.2 s."
role: "Full-Stack Developer (Intern) — frontend + backend"
timeframe: "Apr – Aug 2025 · FEV Europe GmbH"
stack: ["JavaScript", "Bootstrap", "Flask", "Python", "Azure Cosmos DB", "WebSockets"]
confidential: true
order: 1
metrics:
  - label: "Initial page load"
    before: "5–9 s"
    after: "~1.5 s"
  - label: "Pagination latency"
    before: "~1.5 s"
    after: "<0.2 s"
---

<!--
  DRAFT — written only from facts already on the site.
  TODO(content): add the details only you know (team size, who used it,
  dataset size, a decision you had to argue for, what you'd do differently).
  Add anonymized screenshots to src/assets/projects/data-explorer/ and
  reference them with `cover:` / `gallery:` in the frontmatter above.
-->

## Context

Engineers needed a way to find and explore large internal datasets. The data existed, but browsing it was slow enough that people avoided it. I built the finder tool end-to-end — frontend and backend — with map visualizations, advanced filtering and table views.

## The problem

The first version loaded everything up front. **Initial load took 5–9 seconds**, and every page change in the results took **~1.5 seconds**. Some long-running checks also hit request timeouts, which left users with no feedback at all.

## Approach

**1. Move the heavy lifting to the server.**
I replaced the "load everything" approach with server-side pagination and optimized data handling, so the first request only returns what's on screen. That brought the initial load down to **~1.5 s**.

**2. Make navigation feel instant.**
On the client, I cache recently visited pages (up to 10) and prefetch the next pages in the background while the user is reading. Most page changes are now served from memory: **under 0.2 s**.

**3. Never leave the user waiting blind.**
Long-running checks moved into background Python threads. Progress is pushed to the browser over **WebSockets**, so instead of a timeout the user sees the work happening.

**4. Stream large results.**
For big filtered datasets the backend builds queries dynamically and returns **chunked / streamed responses**, so rendering can start before the full result is ready. Skeleton loaders keep the layout stable while data arrives.

## Result

- Initial load: **5–9 s → ~1.5 s**
- Pagination: **~1.5 s → <0.2 s**
- Timeouts on long checks replaced by live progress updates

## What I took from it

<!-- TODO(content): 2–3 sentences in your own words. -->
Perceived performance is a product feature. The biggest wins came from deciding *what not to load yet*, not from micro-optimizations.
