# GeoServe Design System — Instructions for Claude

> These instructions apply to every Claude session working in this repository.
> Follow them exactly. If a request conflicts with a rule below, flag the conflict instead of silently picking one side.

---

## What this repo is

A **Stencil**-based, framework-agnostic component library. Every component is implemented **once**, in Stencil, and compiles to a native Web Component. React and Angular consume it through thin, auto-generated wrapper packages — never through hand-written duplicates.

```
Stencil source (src/components/gs-button/)
        │
        ▼
  Web Component (<gs-button>)
        │
   ┌────┴────┐
   ▼         ▼
@geoservedmcc/          @geoservedmcc/
design-system-react     design-system-angular
   ▼                 ▼
<GSButton />      <gs-button (gsClick)="...">
```

**Published packages (all three, versioned and released together), on GitHub Packages:**

- `@geoservedmcc/design-system` — the Stencil core: Web Components, design tokens, TypeScript types.
- `@geoservedmcc/design-system-react` — generated React wrapper (`GSButton`, `GSCheckbox`, `GSInput`, ...). `peerDependencies` target React `>=18.0.0` — confirmed consumers (FleetIQ, geoone-web, geo-next) are all on React 19.x; no confirmed consumer below 18.
- `@geoservedmcc/design-system-angular` — generated Angular wrapper, built **twice**, same as the Angular 15/19 split in the earlier POC:
  - **"≤18" build** via `@stencil/angular-output-target@0.10.2`, `peerDependencies: ">=14.0.0 <16.0.0"` — covers Angular 14 (Perform) and Angular 15 (Formshub, GeoStem).
  - **"19+" build** via `@stencil/angular-output-target@^1.4.0`, `peerDependencies: ">=19.0.0"` — covers Angular 21 (confirmed consumer). This range is intentionally open-ended, matching the output-target maintainers' own documented compatibility claim ("v19.x and above," no stated upper cap) — not something we've independently verified yet. Validate all three versions (14, 15, 21) against real fixtures in `integration/angular` before trusting this.

npm scope is `@geoservedmcc`, matching the GitHub org exactly (`Geoservedmcc`) — required by GitHub Packages. Storybook is hosted on GitHub Pages, deployed from the same release workflow.

Framework versions are not yet confirmed for SHINC, Connect, or VO — treat their eventual requirements as an additive range widening, not a rework, when they come in.

---

## Non-negotiable rules

1. **Stencil is the single source of truth.** Never hand-write a separate React or Angular implementation of a component. If a wrapper's generated output looks wrong, fix the Stencil source or the output-target config — never edit generated files directly.
2. **Naming is mandatory, not a suggestion:**
   - Web Component tags: `gs-` prefix (`gs-button`, `gs-date-picker`).
   - CSS Custom Properties: `--gs-` prefix (`--gs-color-primary`, `--gs-spacing-md`).
   - Public TypeScript names: `GS` prefix (`GSButtonVariant`, `GSTheme`). Generated framework-facing component names also use it (`GSButton`, `GSCheckbox`). Don't prefix internal/private implementation details.
3. **Components must consume design tokens, never hardcoded values.** No raw hex colors, no raw pixel spacing in component styles — always `var(--gs-...)`.
4. **Every component change ships with tests.** No exceptions, no "add tests later."
5. **Never commit generated build output** (`dist/`, `www/`, `loader/`, Storybook's `storybook-static/`) or credentials of any kind.
6. **Don't introduce new tooling casually.** Before adding a dependency beyond what's already in `package.json`, check `docs/architecture.md` — if it's not already a documented decision, flag it and explain why it's needed rather than adding it silently.
7. **Read `README.md` at the start of any session in this repo, before doing anything else — don't wait to be asked.** Unlike this file, it isn't auto-loaded. It has the concrete, step-by-step component-creation and testing workflow (narrated in order, with real commands) that complements this file's condensed rules — especially important when helping someone (e.g. a designer) who isn't already familiar with the repo.

---

## Repository structure

```
src/
├── components/gs-<name>/       — one folder per component (see "Creating a component" below)
├── tokens/
│   ├── primitive/              — raw values (blue-500, spacing-4) — never referenced directly by components
│   ├── semantic/                — purpose-driven (color-primary, color-surface) — reference primitives only
│   └── components/              — component-specific tokens, only where genuinely justified
├── global/global.css           — minimal reset, applied via stencil.config globalStyle
.storybook/                     — Storybook config
stories/foundations/            — Colors/Typography/Spacing/etc. documentation pages
integration/react/              — minimal fixture validating the React wrapper actually works
integration/angular/            — same, for Angular
docs/                           — architecture.md, creating-components.md, design-tokens.md, etc.
.changeset/                     — pending version-bump declarations (see "Shipping a change")
```

---

## Local development

```bash
npm install
npm run dev          # Stencil build, watch mode
npm run storybook    # Storybook dev server (runs a Stencil watch build alongside it) — Phase 5, not yet available
npm run build        # Stencil build (core). Wrapper packages build separately once Phase 6 exists.
npm test             # everything: unit + spec + browser tiers, via the stencil-test CLI
npm run test.unit    # pure-logic tests only (no DOM)
npm run test.spec    # component rendering tests, Stencil mock DOM
npm run test.e2e     # real-browser tests, via Playwright
npm run lint
npm run typecheck
npm run format
```

All of the above are verified working as of Phase 2 (except `storybook`, which is genuinely not implemented yet — don't invent output for it).

Never claim a build, test, or lint pass without actually running it. If a command isn't in `package.json` yet, that's a signal the foundation phase isn't complete — say so rather than inventing a plausible-looking command.

---

## Creating a new component

Use `gs-button` as the reference implementation for every step below.

1. **Scaffold**: `src/components/gs-<name>/` containing:
   - `gs-<name>.tsx` — the component
   - `gs-<name>.css` — styles, tokens only
   - `gs-<name>.spec.tsx` — rendering/assertion tests (Stencil mock DOM, no real browser)
   - `gs-<name>.test.tsx` — real-browser tests (Playwright — click/keyboard/focus behavior)
   - `gs-<name>.stories.ts` — Storybook stories
   - `readme.md` — leave this to Stencil's `docs-readme` output target; don't hand-write it

2. **Define the contract before writing markup**: what are the `@Prop()`s (with real TypeScript union types, e.g. `GSButtonVariant`), what `@Event()`s does it emit, what slots does it expose. Keep props/events minimal — don't add a prop "for flexibility" without a concrete use case.

3. **Use `shadow: true`**, and expose key internal elements via `part="..."` so consuming apps can style edge cases via `::part()` without breaking encapsulation. Establish this on every component — retrofitting it later is expensive.

4. **Style with tokens only.** If an existing semantic token fits, use it. If not, check whether a new _semantic_ token belongs in `tokens/semantic/` before reaching for a component-specific token in `tokens/components/` — component tokens are for genuine one-offs, not the default.

5. **Accessibility is not optional**: correct semantic HTML/ARIA, full keyboard operability, visible focus states, respect `disabled`/`aria-disabled`, check color contrast against the token values actually in use.

6. **Write the tests**, using `@stencil/vitest`'s real API — `render`, `h`, `describe`, `it`, `expect` imported from `@stencil/vitest` (**not** the old Jest-based `newSpecPage`/`newE2EPage` — those are deprecated and don't apply here):

   ```tsx
   import { render, h, describe, it, expect } from '@stencil/vitest';

   describe('gs-button', () => {
     it('emits gsClick when clicked', async () => {
       const { root, waitForChanges } = await render(<gs-button variant="primary">Save</gs-button>);
       root.shadowRoot?.querySelector('button')?.click();
       await waitForChanges();
       // assert on the emitted event / resulting state
     });
   });
   ```
   - `.spec.tsx` (Stencil mock DOM): prop defaults, prop changes, conditional rendering, disabled/loading states — fast, no real browser.
   - `.test.tsx` (real Playwright browser, via the `browser` Vitest project): real click/keyboard behavior, focus management, and a basic automated accessibility check.
   - Pure logic with no component involved (a utility function) goes in a `.unit.ts` file instead — see `src/utils/utils.unit.ts` for a working example.
   - Run everything: `npm test`. Run one tier at a time: `npm run test.unit` / `npm run test.spec` / `npm run test.e2e`.
   - While actively writing a component, leave `npm run test.watch` running in a terminal alongside `npm run storybook` — instant pass/fail on every save, instead of re-running the command manually each time.

7. **Write Storybook stories**: at minimum `Playground` (full Controls for every prop), `Variants`, `Sizes`, `States` (disabled/loading/error as applicable). Follow the existing `gs-button.stories.ts` structure.

8. **Do not touch the generated wrapper output** (`design-system-react`/`design-system-angular` proxy files) — they regenerate automatically from `npm run build` via the Stencil output targets. If a wrapper looks wrong, the fix belongs in the Stencil source or `stencil.config.ts`.

9. **Local review**: `npm run storybook` and actually look at the component in every state before opening a PR.

10. **Add a changeset** (see below) and open the PR.

---

## Design tokens

- Tier order is a strict dependency direction: **primitive → semantic → component**. A semantic token may reference a primitive; it must never reference another semantic token's raw value directly without going through the primitive. A component token may reference semantic tokens. Never skip a tier or go backwards.
- All tokens are CSS Custom Properties, declared on `:root`, exported publicly as `@geoservedmcc/design-system/tokens.css` — consuming applications import this directly and use `--gs-*` variables in their own CSS.
- Don't add a new primitive token for a one-off value — check whether an existing primitive already covers it.
- Full rationale: `docs/design-tokens.md`.

---

## Shipping a change (versioning & release)

This repo uses **Changesets**, not manual version bumps.

1. After making a change, run `npx changeset` — it asks which package(s) changed and whether it's a `patch`/`minor`/`major`, and writes a small markdown file describing the change.
2. Commit that file with your PR. **A PR without a changeset will be blocked in CI** unless the change is docs/tooling-only.
3. Merging to `master` triggers an automated "Version Packages" PR (via `changesets/action`). Merging _that_ PR is what actually bumps versions, updates changelogs, and publishes.
4. All three packages (`design-system`, `design-system-react`, `design-system-angular`) version and release **together**, in lockstep — even if only one package's code changed. Don't try to publish them independently.

Full detail: `docs/versioning-and-releases.md`, `docs/publishing.md`.

---

## Framework consumption (for reference — this is what consumers see)

```tsx
// React
import { GSButton } from '@geoservedmcc/design-system-react';
<GSButton variant="primary" onClick={handleSave}>
  Save
</GSButton>;
```

```html
<!-- Angular -->
<gs-button variant="primary" (gsClick)="handleSave()">Save</gs-button>
```

If you're asked to help debug a consuming app rather than the design system itself, start with `docs/creating-components.md`'s framework-consumption section before assuming the problem is in the design system.

---

## When something in this file looks stale

This file should match `docs/architecture.md`, which is the permanent record of the Phase 1 architecture decisions. If you notice a mismatch — a script that doesn't exist, a package name that changed — fix this file in the same PR rather than leaving it to drift.
