# MboaChop Web — Unit 3 project

The project students build in RIA 305 Unit 3 (*DOM, Events and Accessibility*).
It continues the Unit 2 project (the typed model: catalogue, orders, basket and
totals in whole FCFA) and adds the customer page `basket.html`: a vanilla-DOM
basket widget drawn from Unit 2's basket model, operated with mouse, keyboard
and screen reader, and checked by tests (Testing Library queries by role and
name, user-event keyboard runs, a small rule checker, contrast computed in code).

```sh
npm ci             # once: installs what package-lock.json pins (no new package)
npm test           # every checkpoint; npm test -- unit3/step07 runs one step
npm run typecheck  # tsc --noEmit: Vitest does not type-check, tsc does
npm run dev        # http://localhost:5173/basket.html (and Unit 1's menu at /)
npm run build      # type-check, then production build of both pages in dist/
```

| Path | What it holds |
|---|---|
| `basket.html` | the customer page: landmarks, headings, labels, a toolbar, a status region and two `<template>`s |
| `public/basket.css` | its stylesheet; colours as tokens (`--ink`, `--muted`, ...) checked for contrast |
| `src/customer.ts` | the page's entry: loads `/data/products.json` (Zod-checked) and mounts the widget |
| `src/widget/` | `dom.ts` (`$`, `cloneTemplate`), `catalogue.ts`, `basket-view.ts` (lines updated in place), `change.ts` (the `basketchange` event), `basket-widget.ts` (delegated listeners), `messages.ts` (live region), `toolbar.ts` (roving tabindex), `focus.ts` (focus after removal) |
| `src/lab/propagation.ts` | Step 5's experiment: one click traced through capture, target and bubble |
| `src/a11y/` | `audit.ts` (six automated rules, built on Testing Library's role queries), `contrast.ts` (WCAG contrast ratio) |
| `src/checkpoints/unit3/` | one test file per Unit 3 step, and the helpers `page.ts` (load and mount the page in jsdom) and `walk.ts` (keyboard walk-through) |
| `steps/` | `manifest.json` (which step adds which file; `00` is what Unit 2 left), `00/` (Unit 2's versions of the four files Unit 3 changes) and `01/`, `02/`, `06/`–`09/` (intermediate versions of files a later step changes) |
| `exercises/exNN/` | lecturer copy: the solution of each "Try it" exercise and its acceptance test, as files to copy over the project |
| `pitfalls/` | the wrong versions quoted in the pitfall boxes and the debugging corner |

Copied from Unit 2 (final state): everything except its `steps/`, `exercises/`
and `pitfalls/`, unchanged. Changed: `package.json` and the lock file (version
0.3.0 only: no new package), `vite.config.ts` (a second page in the build),
this README.
