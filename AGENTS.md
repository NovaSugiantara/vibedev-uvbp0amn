# AGENTS.md — Laundry Load Planner

## Overview

### Laundry Load Planner

You're staring at a mountain of laundry and have no idea where to start. Build a single-page **Laundry Load Planner** that helps users sort and plan their laundry runs.

The app lets users add clothing items by typing a name and selecting a wash category (whites, lights, darks, delicates, heavy-duty). Items are displayed in grouped lists by category. Each category card shows the item count and a simple indicator (e.g. colored dot or badge) that signals whether the load is ready to run — define "ready" as 3 or more items in that group.

Users can remove individual items from any group, and a single **Clear Done** button removes all groups that are marked ready. A running total of all items and total loads ready is shown at the top of the page.

No backend, no auth — everything lives in-memory (or localStorage if the developer chooses). The entire experience is a single HTML page or equivalent single-route app.

## Scope

Single-page Nuxt + Tailwind app. No backend, no auth, no routes beyond `/`.
State in-memory + localStorage only. Do not add features not listed below.

## Required features (do not skip, do not add extra)

- [ ] Add item: name input + category select (whites, lights, darks, delicates, heavy-duty)
- [ ] Items grouped by category in cards
- [ ] Each card shows item count
- [ ] Each card shows a ready indicator when count >= 3
- [ ] Remove individual item from any group
- [ ] "Clear Done" button clears ALL ready groups at once
- [ ] Header shows: total items across all categories, total loads ready
- [ ] State persists via localStorage
- [ ] Fully responsive, single page, no auth/backend

## Scoring rubric (this is what gets judged — read before every commit)

### Problem Solving & Design (avg weight 1/3) score : 0-100

- Problem fit (35): does every feature map cleanly to the brief, no scope creep, no missing piece
- Design quality (40): coherent visual identity, deliberate color/type choices per category, not a generic template
- Usability & flow (25): fast to add items, clear empty states, obvious ready feedback

### Completeness (avg weight 1/3) score : 0-100

- Required features (45): all checklist items above fully wired, not just visually present
- Functional correctness (30): ready threshold exactly at 3, Clear Done clears ALL ready groups, totals always accurate
- Robustness (25): empty name guarded, empty category after deletion handled, localStorage read/write doesn't crash on empty state

### Technical Craft (avg weight 1/3) score : 0-100

- Technical soundness (40): clean Vue/Nuxt composition, sensible state management (composable or reactive store), no dead code
- Code quality (25): readable component structure, consistent naming, Tailwind classes organized (no giant unreadable class strings without reason)
- Security (15): no XSS via unescaped input rendering, sanitize/trust Vue's default escaping, no eval/innerHTML
- Craft (20): attention to detail — transitions, accessibility (labels, focus states), consistent spacing scale

## Commit discipline

- Every commit ≤ 25KB. Oversized commits are not scored.
- Commit early and often — one logical change per commit.
- Keep pushing improvements until deadline; do not stop at "it works."

## Before every commit, ask:

1. Does this match a rubric line item above?
2. Did I test this manually in the dev server?
3. Is this commit under 25KB?

## how the final score works

One AI judge scores all three categories from your public repository. Each category lands on a 0–100 scale, and your final score is the average of the three. Ranking, on a tie, breaks by the strongest single category, then the earliest verified commit - never by chance.

Scoring reads your code, not a screenshot. A deployed live URL is optional and never required to earn points.

## tiebreaks

Final score is the average of the three category scores. If two builds tie on final score, we break it - in order, never by chance:

1.  Strongest category - the higher of your three category scores wins.
2.  Earliest verified commit - if still tied, whoever locked in their scored commit first wins. We use the time our system first saw the commit (not the commit's own timestamp), so it can't be gamed.
    Every placement is decided by your work against the published rubric.
