---
title: "Making an internal data explorer feel instant"
summary: "A full-stack finder tool for large internal datasets — multi-filters, table and map views — taken from a 5–9 second initial load to ~1.5 s, with page changes under 0.2 s."
role: "Full-Stack Developer (Intern) — frontend and Flask backend"
timeframe: "Apr – Aug 2025 · FEV Europe GmbH"
stack: ["JavaScript", "Bootstrap", "Flask", "Python", "Azure Cosmos DB"]
confidential: true
order: 2
metrics:
  - label: "Initial page load"
    before: "5–9 s"
    after: "~1.5 s"
  - label: "Pagination latency"
    before: "~1.5 s"
    after: "<0.2 s"
---

<!--
  DRAFT — based on the internship report.
  TODO(content): add anonymized screenshots in src/assets/projects/data-explorer/ and
  reference them with `cover:` / `gallery:` in the frontmatter above.
  Optional: team size, who used it, what you'd do differently.
-->

## Context

My first task as an intern was simple to state: let people filter and search a database from the browser. It grew into a full finder tool — multi-filters, a table, a map view and data download — that I built end to end, frontend and backend.

## The problem

Early on I had to decide where filtering should happen: fetch everything and filter in the browser, or query the backend for exactly what matches. I chose the backend — it's faster and moves less data.

But when I tested with realistic volumes, a query matching tens of thousands of records (27,000 in my tests) came back in one piece. It took **5–9 seconds** before the user saw anything, and the page then had to deal with all of it.

## Approach

**1. A filter that can grow.**
The first version only allowed a single filter and couldn't be extended, so I rebuilt it: add, remove and combine multiple filters, with active filters shown under the input, the new field focused automatically and Enter to confirm.

**2. Paginate on the server.**
The backend now returns one page at a time using `LIMIT` / `OFFSET`, with a separate `COUNT(*)` query for the total. Initial load dropped to **~1.5 s**.

**3. Make paging feel instant.**
I tried a progress bar first, but it only makes sense for very large loads — so I used **skeleton loaders** that mimic the table while data arrives. In the background, the previous and next page are **prefetched and up to ten pages are cached**, so most page changes come straight from memory: **under 0.2 s**. A page-jump input rounds it off.

**4. Export without freezing.**
Because the browser only holds one page, "download" needed its own server route that exports *all* filtered and sorted records. It processes them in **chunks** — tested with up to ~140,000 records — and the UI shows a clear "download is starting" message and loader.

**5. Be honest about limits.**
Sorting worked on flat Cosmos DB data but not on nested results from JOINs. Subqueries and sorting in Python weren't efficient enough. A pre-aggregated flat container would solve it but adds cost — so I documented the trade-off for the team to decide instead of forcing a workaround.

## Result

- Initial load: **5–9 s → ~1.5 s**
- Pagination: **~1.5 s → <0.2 s**
- Large exports that don't block the interface

## What I took from it

<!-- TODO(content): 2–3 sentences in your own words. -->
Perceived performance is a product feature. The biggest wins came from deciding *what not to load yet* — and from measuring with realistic data before optimizing.
