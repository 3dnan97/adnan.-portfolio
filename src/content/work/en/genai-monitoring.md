---
title: "Build or adopt? A hybrid monitoring architecture for a GenAI platform"
summary: "How I designed a monitoring and feedback architecture for a company-wide GenAI platform — and why I replaced half of my own system with Langfuse."
role: "Bachelor thesis — technical design and full implementation (architecture decisions agreed with my team lead)"
timeframe: "Jan – Aug 2026 · FEV Europe GmbH"
stack: ["Python", "Flask", "FastAPI", "JavaScript", "Web Components", "Bootstrap 5", "Langfuse", "REST APIs"]
confidential: true
order: 1
---

<!--
  DRAFT — written from the work sample (Arbeitsprobe).
  TODO(content): before publishing, confirm with FEV that this level of detail is OK.
  Add anonymized screenshots in src/assets/projects/genai-monitoring/ and reference them with
  `cover:` / `gallery:` in the frontmatter. Do NOT use screenshots that show real tool names,
  user counts, trace IDs or cost figures.
-->

## Context

Different departments at FEV use AI-powered tools inside the company-wide GenAI Hub — for requirements analysis, text and code generation, and more. As usage grew, the team needed to see how those tools were actually used, what they cost, and whether people were happy with the results.

## The problem

The existing monitoring had three gaps:

- **No cost transparency.** Token usage and AI cost of individual tool executions were hard to trace.
- **Inaccurate usage data.** Active time was *estimated* from server requests, so idle browser tabs and long breaks distorted the numbers.
- **Feedback without context.** User ratings weren't connected to the AI execution they were about, which made it hard to analyse bad results.

The goal: capture active usage, AI executions, cost and user feedback in a structured way — and bring them together for day-to-day operations.

## Approach

I designed a hybrid architecture that combines my own components with a specialised open-source tool.

**Client side — tracking and feedback.**
Reusable JavaScript Web Components collect user feedback (thumbs, stars, yes/no) and drop into the existing Bootstrap 5 interface. A browser-based tracker measures *active* time with inactivity detection, tab visibility and regular heartbeats, and reliably delivers its data when a page is closed.

**Backend — a reusable Python SDK.**
An analytics SDK unifies how tools report to monitoring, with integrations for Flask and FastAPI. Relay endpoints receive, enrich and forward events around one unified event model.

**AI observability — Langfuse.**
Reusable context managers wrap tool executions and individual model calls, capturing prompts, outputs, token usage and cost. User feedback is linked to the exact trace or observation through IDs.

**Reporting.**
The existing admin dashboard now shows active time, tool usage, Langfuse-based cost aggregates and feedback in one place; the Langfuse UI covers deeper analysis of single AI runs.

![Feedback section of the monitoring dashboard: score summary, star ratings per tool and thumbs feedback per AI output, each linked to its Langfuse trace](../../../assets/projects/genai-monitoring/feedback.png)

*Feedback view of the dashboard: every rating is tied to the exact AI execution it refers to. Tool names, IDs and comments anonymized.*

## The decision that shaped it

I started with a fully custom analytics SDK and a separate analytics service, meant to carry usage data, AI telemetry and feedback through one architecture.

While implementing it, it became clear that Langfuse already provided much of what AI observability needs — tracing, token and cost tracking, feedback scores. So I changed course:

- Browser-based usage tracking and the feedback components **stayed custom** — nothing off the shelf fit them.
- AI-specific tracing and feedback attribution moved to **Langfuse**.
- The existing dashboard was extended with selected Langfuse metrics.

Not every feature has to be built in-house. Combining your own components with a specialised open-source tool can give a more maintainable and less complex architecture.

## Result

- **Better usage transparency:** measured active time and per-tool usage instead of estimates.
- **Traceable AI executions:** insight into traces, prompts, model calls, token usage and cost.
- **Feedback with context:** ratings can be tied to concrete AI executions and analysed precisely.
- **Reusability:** the feedback components and tracking mechanisms can be integrated into further applications.

## My contribution

I was responsible for the technical design and the complete implementation: the frontend components and browser tracking, the Python backend integrations and API endpoints, the Langfuse integration and the dashboard extension. Architecture decisions and the change of direction were made together with my team lead; the hands-on development was mine.
