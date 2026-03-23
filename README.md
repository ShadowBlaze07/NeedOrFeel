# NeedOrFeel

> Log before you buy. Learn from regret.

A personal finance tool that intervenes *before* impulse purchases, detects your spending patterns, and helps you understand the link between your mood, timing, and purchase regret.

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

## Seed demo data

Open the browser console and run:

```js
import('/src/utils/seedData.js').then(m => m.seedDemoData())
```

Then refresh the page. You'll have 17 realistic purchases spanning 30 days, including regret ratings, so the Insights dashboard and Heatmap have data to display immediately.

## Project structure

```
src/
  components/
    log/          ← 4-step wizard: details → mood → warning → confirm
    followup/     ← 7-day regret rating cards
    insights/     ← dashboard, heatmap, scatter plot
    shared/       ← StatCard, ProgressBar, CategoryBadge
  hooks/          ← usePurchaseLog, usePatternDetector, useRegretStats, etc.
  context/        ← PurchaseContext (global state provider)
  utils/          ← storage, dateHelpers, patternRules, seedData
```

## How it works

1. **Log a purchase** — 3-step wizard captures item details + 4 quick mood questions
2. **Pattern detection** — runs 4 rules against your history and shows a regret-rate warning
3. **You decide** — Bought / Skipped / Still deciding
4. **7-day follow-up** — app surfaces bought items after 7 days for regret rating
5. **Insights** — heatmap, scatter plot, and stat cards reveal your patterns

## Tech highlights

- `useReducer` for all state mutations (no useState scattered around)
- `useMemo` for expensive pattern detection and stat derivation
- Custom `usePatternDetector` hook with 4 independent pattern rules
- `Notification API` for 7-day follow-up reminders
- Zero backend — all data in `localStorage`, all computation client-side
- SVG scatter plot hand-rolled without a charting library
- CSS grid heatmap without a charting library

## Stretch goals (after diploma)

- Export to CSV via Blob API
- Monthly spending calendar view
- Category budget limits with warning on exceed
- Shareable "impulse buy profile" card (Canvas API)
