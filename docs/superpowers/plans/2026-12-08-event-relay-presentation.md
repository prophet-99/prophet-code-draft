# Event Relay Presentation Amendment Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Event Relay cover, expose its verified stack as badges, and remove the irrelevant code-analysis interface from the local diagram viewers.

**Architecture:** The project metadata remains the source of badge definitions and the project-card asset path. The localized Archify HTML artifacts stay local and retain their existing diagram runtime; only the unused code-analysis UI is removed. The generated cover centers the person receiving a notification, with the public infrastructure as quiet supporting context.

**Tech Stack:** Astro 4, strict TypeScript, Tailwind CSS, local static HTML/SVG, OpenAI ImageGen, WebP.

**Spec:** `docs/superpowers/specs/2026-12-08-event-relay-presentation-design.md`

## Global Constraints

- Required runtime: Node.js `18.20.5` and pnpm `10.33.0`.
- Do not change dependencies, Node.js, Astro, pnpm, or runtime tooling.
- Keep English and Spanish content and local diagram behavior in parity.
- Keep AWS Lambda, DynamoDB, and DynamoDB Streams out of the implementation showcase and diagram.
- Run `pnpm test` and then `pnpm build` after each implementation task.

## Review Focus

- The cover must identify the local implementation rather than the later AWS context.
- Every badge must have source evidence and must not imply an unverified runtime component.
- Removing the dialog must not remove the diagram's usable controls or readiness bridge.
- Both localized artifacts must lose the same code-analysis UI.
- The generated asset must remain local and reserve its intrinsic dimensions.

### Task 1: Add presentation regression contracts

**Files:**
- Modify: `tests/event-relay-case-study.test.mjs`

**Interfaces:**
- Consumes: Event Relay local asset paths, `src/data/projects.ts`, and both localized architecture HTML artifacts.
- Produces: Assertions for the cover, stack badges, and absence of code-analysis UI.

- [x] Write focused failing assertions for the white-blue-gray local cover metadata, all verified badge names, and no `code-analysis` identifier in either localized artifact.
- [x] Run `pnpm test` and confirm the new assertions fail because the feature is absent.

### Task 2: Register the verified stack and remove the unrelated viewer UI

**Files:**
- Modify: `src/data/projects.ts`
- Modify: `public/projects/event-relay-project/event-relay-architecture.en.html`
- Modify: `public/projects/event-relay-project/event-relay-architecture.es.html`

**Interfaces:**
- Consumes: Task 1 contracts and the pinned Event Relay stack inventory.
- Produces: Complete project badges and viewer HTML without code-analysis controls, styles, scripts, or dialog markup.

- [x] Add reusable project technology definitions where needed and assign the selected Event Relay badges in source order.
- [x] Remove the code-analysis entry point and implementation from both localized artifacts without changing diagram nodes, readiness messages, or navigation controls.
- [x] Run `pnpm test` then `pnpm build`; confirm the focused contracts and suite pass.

### Task 3: Generate and integrate the user-centered showcase

**Files:**
- Modify: `public/projects/event-relay-project/showcase.webp`
- Modify: `docs/architecture/README.md`

**Interfaces:**
- Consumes: Task 1 cover contract and the approved visual brief.
- Produces: A local WebP cover with documented provenance.

- [x] Generate a 16:9 white and blue-gray user-centered notification scene with a person receiving a push notification and a database and queue as quiet supporting elements; use no labels, arrows, logos, or diagram boxes.
- [x] Convert the generated image to optimized WebP at the existing stable cover path and record its purpose and provenance.
- [x] Run `pnpm test` then `pnpm build`; inspect the localized project card and case-study diagram controls in browser emulation.
