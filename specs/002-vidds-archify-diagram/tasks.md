# Tasks 002 — VIDDS Archify Diagram

- [x] T1 — Verify the public VIDDS evidence boundary and run the non-persistent Archify preflight without GitHub, credentials, publication, or permission changes.
  Estimate: 20 minutes.
  RFs: RF-5, RF-6, RF-10, RF-12.
  Done when: The supported VIDDS components and flows are recorded for the diagram, and any authorization requirement has either been absent or reported without proceeding.

- [x] T2 — Create localized, source-controlled Archify architecture definitions and deliver reviewed local interactive HTML artifacts with a static SVG fallback.
  Depends on: T1.
  Estimate: 25 minutes.
  RFs: RF-3, RF-5, RF-6, RF-7, RF-9, RF-12.
  Done when: The localized diagram sources, local HTML artifacts, and SVG fallback are retained for regeneration under the Drowsiness public assets, and manual review confirms no raw dependency graph or confidential material.

- [x] T3 — Add matching bilingual VIDDS narrative blocks and render the localized interactive architecture diagram with its static fallback.
  Depends on: T2.
  Estimate: 25 minutes.
  RFs: RF-1, RF-2, RF-3, RF-4, RF-5, RF-6, RF-7, RF-8, RF-9, RF-12.
  Done when: Both locales have identical block IDs and order, use localized diagram text and interactive titles, retain only verified claims, and render a lazy sandboxed local iframe with a static fallback.

- [x] T4 — Document the non-persistent Archify regeneration workflow and extend checks for the local interactive assets, fallback, bilingual content, home-page exclusion, and privacy boundary.
  Depends on: T3.
  Estimate: 25 minutes.
  RFs: RF-2, RF-4, RF-7, RF-9, RF-10, RF-11, RF-12.
  Done when: The documentation explains local interactive-HTML regeneration without global installation or GitHub integration, and tests assert local assets, sandboxed rendering, fallback, and required narrative constraints.

- [x] T5 — Run the project test suite.
  Depends on: T4.
  Estimate: 10 minutes.
  RFs: RF-1, RF-2, RF-3, RF-4, RF-5, RF-6, RF-7, RF-8, RF-9, RF-10, RF-11, RF-12.
  Done when: `pnpm test` exits successfully.

- [x] T6 — Run the production build.
  Depends on: T5.
  Estimate: 10 minutes.
  RFs: RF-1, RF-2, RF-3, RF-4, RF-5, RF-6, RF-7, RF-8, RF-9, RF-10, RF-11, RF-12.
  Done when: `pnpm build` exits successfully after the test suite.

- [x] T7 — Perform a visual review of both localized case-study routes with the application running.
  Depends on: T6.
  Estimate: 20 minutes.
  RFs: RF-1, RF-2, RF-3, RF-4, RF-7, RF-8, RF-9, RF-12.
  Done when: Narrow and desktop viewports show a legible local interactive diagram without page overflow, with localized captions, a static fallback, and no third-party embed; the running preview URL and port are retained for user review.

- [x] T8 — Replace the nested interactive-diagram card with an Architecture Stage and synchronize the local Archify theme with the portfolio theme.
  Depends on: T7.
  Estimate: 25 minutes.
  RFs: RF-3, RF-4, RF-8, RF-9, RF-13, RF-14.
  Done when: The interactive diagram has no duplicate portfolio title, caption, or card chrome; its local URL receives the active portfolio theme; and its SVG fallback remains available.

- [x] T9 — Run the project test suite after the Architecture Stage change.
  Depends on: T8.
  Estimate: 10 minutes.
  RFs: RF-3, RF-4, RF-8, RF-9, RF-13, RF-14.
  Done when: `pnpm test` exits successfully.

- [x] T10 — Run the production build after the Architecture Stage change.
  Depends on: T9.
  Estimate: 10 minutes.
  RFs: RF-3, RF-4, RF-8, RF-9, RF-13, RF-14.
  Done when: `pnpm build` exits successfully after the test suite.

- [x] T11 — Visually review the Architecture Stage in both locales and both portfolio themes.
  Depends on: T10.
  Estimate: 20 minutes.
  RFs: RF-3, RF-4, RF-8, RF-9, RF-13, RF-14.
  Done when: Desktop and narrow viewports show one diagram title, no nested portfolio card, and matching light and dark diagram themes.

- [x] T12 — Commit the completed VIDDS case-study implementation without pushing or deploying.
  Depends on: T11.
  Estimate: 10 minutes.
  RFs: RF-1, RF-2, RF-3, RF-4, RF-5, RF-6, RF-7, RF-8, RF-9, RF-10, RF-11, RF-12, RF-13, RF-14.
  Done when: The implementation is committed with an English Conventional Commit message and no remote action has been taken.
