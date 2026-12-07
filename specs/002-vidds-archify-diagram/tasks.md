# Tasks 002 — VIDDS Archify Diagram

T1–T19 record the completed original implementation. T23 onward implement the clarified option A; the navigation-delay investigation was removed at the maintainer’s request. After every implementation task, run `pnpm test` and then `pnpm build` before marking it complete; report runtime mismatches. Task estimates cover the focused work, with validation required in addition.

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

- [x] T13 — Update the approved VIDDS Architecture Stage specification, implementation plan, and regeneration guidance for native iframe-bounded Presentation Stage and consolidated trade-offs.
  Estimate: 20 minutes.
  RFs: RF-1, RF-11, RF-15, RF-16, RF-17.
  Done when: The specification, plan, tasks, and regeneration guide describe Archify's native `present=1` state, preserve the iframe boundary, and state that the standalone trade-offs callout is removed.

- [x] T14 — Add failing regression checks for native Archify Presentation Stage and the absence of the redundant trade-offs callout.
  Depends on: T13.
  Estimate: 15 minutes.
  RFs: RF-1, RF-2, RF-15, RF-16, RF-17.
  Done when: The automated checks fail against the current renderer and narrative because they do not yet request `present=1` or consolidate the trade-offs content.

- [x] T15 — Render the VIDDS Architecture Stage in native Presentation Stage and consolidate trade-offs into the bilingual technical-decisions narrative.
  Depends on: T14.
  Estimate: 25 minutes.
  RFs: RF-1, RF-2, RF-3, RF-8, RF-13, RF-15, RF-16, RF-17.
  Done when: Both localized local-artifact URLs request `present=1` with the synchronized theme, the iframe remains bounded to the Architecture Stage, and neither locale contains a standalone trade-offs callout.

- [x] T16 — Run the project test suite after the Presentation Stage update.
  Depends on: T15.
  Estimate: 10 minutes.
  RFs: RF-1, RF-2, RF-3, RF-8, RF-13, RF-15, RF-16, RF-17.
  Done when: `pnpm test` exits successfully.

- [x] T17 — Run the production build after the Presentation Stage update.
  Depends on: T16.
  Estimate: 10 minutes.
  RFs: RF-1, RF-2, RF-3, RF-8, RF-13, RF-15, RF-16, RF-17.
  Done when: `pnpm build` exits successfully after the test suite.

- [x] T18 — Visually review native Presentation Stage on the English and Spanish case-study routes.
  Depends on: T17.
  Estimate: 20 minutes.
  RFs: RF-3, RF-4, RF-8, RF-13, RF-15, RF-16, RF-17.
  Done when: Desktop and narrow layouts show Archify Presentation Stage inside the case study, without its supporting cards, internal vertical scroll, a duplicate portfolio card, or horizontal page overflow.

- [x] T19 — Commit the Presentation Stage refinement without pushing or deploying.
  Depends on: T18.
  Estimate: 10 minutes.
  RFs: RF-1, RF-2, RF-3, RF-4, RF-8, RF-11, RF-13, RF-15, RF-16, RF-17.
  Done when: The refinement is committed with an English Conventional Commit message and no remote action has been taken.

- [x] T23 — Apply the common VIDDS detail container and left alignment.
  Estimate: 25 minutes.
  RFs: RF-8, RF-18, RF-27, RF-28.
  Done when: Header, metadata, resources, contents, narrative, and media share a responsive outer container up to 56rem; narrative descriptions use the available width, headings retain their previous maximum, headings and paragraphs are left-aligned, and unrelated pages retain their layout.

- [x] T24 — Consolidate and reorder the bilingual editorial content.
  Depends on: T23.
  Estimate: 25 minutes.
  RFs: RF-1, RF-2, RF-5, RF-6, RF-17, RF-19, RF-20, RF-21.
  Done when: EN/ES have matching block IDs/order, each explanation directly precedes its relevant visual, all existing images and both videos remain, and the agreed thesis motivation, operation, formula/tools, prototype construction/components, decisions/trade-offs, vehicle validation, and result/learning remain without duplicate explanations or a percentage-cut requirement.

- [x] T25 — Create and document representative local video posters.
  Estimate: 20 minutes.
  RFs: RF-12, RF-22.
  Done when: Each MP4 has a reviewed, non-black WebP poster with matching orientation and documented extraction timestamp/command; no confidential material is introduced.

- [x] T26 — Render typed poster metadata and stable video frames.
  Depends on: T24, T25.
  Estimate: 20 minutes.
  RFs: RF-2, RF-4, RF-22, RF-28.
  Done when: Both localized video blocks use validated local poster metadata, reserve appropriate aspect ratios, show posters before playback, retain native controls and metadata-only preloading, and preserve compatibility with unrelated content.

- [x] T27 — Lock the localized Archify artifacts in Presentation Stage.
  Estimate: 25 minutes.
  RFs: RF-11, RF-14, RF-15, RF-16, RF-29.
  Done when: Both artifacts remain in iframe-bounded Presentation Stage through toolbar/F/Escape actions, reveal no supporting cards or duplicate titles, retain other exploration controls, and have a reproducible documented generation adaptation.

- [x] T28 — Enable default animation with temporary visitor pause.
  Depends on: T27.
  Estimate: 25 minutes.
  RFs: RF-13, RF-24, RF-25, RF-26, RF-30, RF-31.
  Done when: Both artifacts initialize Live without persistence, begin visible motion without a click, honor reduced motion and manual pause, and restore defaults on reload, re-entry/history restoration, and theme-triggered artifact reload.

- [x] T29 — Coordinate diagram visibility without overriding pause.
  Depends on: T28.
  Estimate: 20 minutes.
  RFs: RF-9, RF-24, RF-25, RF-26, RF-31.
  Done when: Validated parent/frame messaging suspends offscreen motion and resumes only eligible motion on return; manual pause survives scrolling, the sandbox remains unchanged, and navigation cleans up observers/listeners.

- [x] T30 — Add explicit diagram readiness and runtime SVG fallback.
  Depends on: T27, T29.
  Estimate: 25 minutes.
  RFs: RF-4, RF-9, RF-32, RF-33.
  Done when: The local SVG remains visible until validated viewer readiness, appears with JavaScript disabled and on HTML/initialization failure, and is replaced without duplicate visible diagrams on valid readiness, including late readiness. Timeout starts near viewport request and follows the documented 8-second budget.

- [x] T31 — Add focused behavior regressions and regeneration guidance.
  Depends on: T26, T30.
  Estimate: 25 minutes.
  RFs: RF-2, RF-11, RF-21, RF-22, RF-23, RF-24, RF-25, RF-26, RF-29, RF-30, RF-31, RF-32, RF-33.
  Done when: Existing tooling checks locale/media preservation, posters, one-click navigation, presentation lock, animation defaults/pause/reduced motion, preference non-persistence, and fallback failure scenarios; regeneration guidance records all local artifact adaptations without new dependencies.
  Evidence: Automated checks cover locale/media parity and the readiness deadline. Chromium checks in both locales cover motion, reduced motion, scrolling, reload, browser back, missing or uninitialized HTML, disabled JavaScript, and late readiness. Browser back was verified without asserting that BFCache was used.

- [x] T32 — Run final project tests.
  Depends on: T31.
  Estimate: 10 minutes.
  RFs: RF-1 through RF-33.
  Done when: `pnpm test` passes and actual runtime versions and any mismatch are recorded.

- [x] T33 — Run the production build after tests.
  Depends on: T32.
  Estimate: 10 minutes.
  RFs: RF-1 through RF-33.
  Done when: `pnpm build` passes after `pnpm test`, including type/content validation and localized static route generation.

- [x] T34 — Visually verify the entire VIDDS detail in both locales and themes.
  Depends on: T33.
  Estimate: 25 minutes.
  RFs: RF-1, RF-2, RF-8, RF-13, RF-14, RF-18 through RF-33.
  Done when: Production preview at 390px, 768px, 1280px, and 1440px demonstrates shared widths, left alignment, all retained visuals, readable flow, posters, locked presentation, live motion and temporary pause, reset on re-entry, and SVG fallback with scripting disabled or an unavailable/uninitialized iframe.
  Evidence: Production preview was inspected in both locales and themes. At 390, 768, 1280 and 1440 pixels the page had no horizontal overflow and the stage was bounded to the shared container. Browser checks exercised the motion and fallback scenarios above; both case-study links navigated after one activation.

- [x] T35 — Deliver the verified refinement in a scoped commit.
  Depends on: T34.
  Estimate: 10 minutes.
  RFs: RF-1 through RF-33.
  Done when: An English Conventional Commit contains only scoped changes; the handoff lists modified files, decisions, diagram update instructions, validation results, limitations, and a working local review URL/port. No push or deployment occurs.

- [x] T36 — Add the approved conceptual safety illustration after the problem section.
  Estimate: 20 minutes.
  RFs: RF-2, RF-4, RF-34.
  Done when: Both locales display the locally optimized WebP between the problem and objective with localized descriptive alternative text and a caption identifying it as conceptual; tests and build pass.

- [x] T37 — Present the EAR equation once at the full VIDDS content width.
  Estimate: 20 minutes.
  RFs: RF-2, RF-19, RF-35.
  Done when: Both locales retain the explanation without a duplicate plain-text equation, the MathML formula container fills the VIDDS width, and tests and build pass.

- [x] T38 — Localize the static Spanish architecture fallback.
  RFs: RF-2, RF-4, RF-32, RF-33.
  Done when: The Spanish case study uses a Spanish SVG derived from the localized Archify artifact, both SVGs display their connectors correctly, and the regeneration guidance describes both fallbacks.

- [x] T39 — Restart the readiness deadline on artifact reload.
  RFs: RF-13, RF-33.
  Done when: Reloading the viewer clears any previous readiness timer and starts a fresh eight-second deadline when near the viewport, while offscreen loads wait until they approach the viewport.
