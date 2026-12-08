# Tasks 003 — Event Relay Case Study

## Execution rules

The original specification and plan were approved for task generation. This clarified revision, including the About Me compatibility correction, awaits renewed user approval before implementation. All tasks below remain pending. Follow dependency order; checkbox completion requires observed evidence, not planned behavior. Estimates are under 30 minutes per task, including routine validation; if a task exceeds that size, split its remaining work into explicit follow-up tasks without marking unfinished work complete.

After every implementation task, run `pnpm test` and then `pnpm build` under Node 18.20.8 and pnpm 10.33.0 before marking it complete. Record results and warnings in the maintenance document. Documentation-only tasks are exempt from those commands. The final explicit validation tasks repeat the same ordered gates after all changes. Do not modify the backend, dependencies, or runtime versions. Do not push or deploy. Keep disposable Playwright/CLI output and screenshots out of Git.

## Evidence and editorial preparation

- [x] T1 — Record transaction and publication evidence (25 min; dependencies: none; RF-4–6, RF-9, RF-12–14, RF-32).
  Inspect notification creation, publisher service, publisher loop, and relevant public tests at the pinned revision. Record revision links and a claim inventory in `docs/architecture/README.md`.
  Done when: The document identifies the responsible functions, shared transaction boundary, separate claim/publication commits, and possible stranded publication state with source links.

- [x] T2 — Record consumption and delivery evidence (25 min; dependencies: T1; RF-6, RF-8–13, RF-16–17, RF-31–32).
  Inspect SQS adapters, consumer loop, handler, channel strategies, enums, and relevant tests. Reconcile source with the state-flow documentation.
  Done when: The document maps actual acknowledgment/retention branches, simulated channels, duplicate guards, reachable transitions, and unverified retry/recovery paths without claiming those tests were executed.

- [x] T3 — Draft the bilingual narrative and source review (25 min; dependencies: T2; RF-1–17, RF-19–20, RF-31–34, RF-37–38).
  Draft English/Spanish copy in the maintenance document before registering product content. Use the approved five-part structure and anonymous professional context; assign matching future block IDs and illustration positions.
  Done when: Both drafts preserve semantic parity, explain the outbox centrally, distinguish professional evolution from replica behavior, and associate technical claims with the inventory.

- [x] T4 — Revise explanatory visual briefs (15 min; dependencies: T3; RF-20, RF-31, RF-33–38).
  Document distinct text-free visual briefs, aspect ratios, a coherent style, conceptual captions, and localized alternative text. Record existing project WebP size references (20.9–257.0 KiB range, 101.5 KiB mean) and optimize for comparable quality without a fixed 250 KB cap. Include a cover crop suitable for the existing project card.
  Done when: The briefs specify an outbox comparison, SQS adapter, simulated channel strategies, PostgreSQL migrations, and a distinct listing cover, with no fabricated dashboard, client identity, or real delivery claim.

## Image assets

- [x] T5 — Replace the abstract consistency-problem visual (20 min; dependencies: T4; RF-31, RF-33, RF-35, RF-37–38).
  Use the image-generation skill/tool, visually inspect the result, and export an optimized `consistency-problem.webp` to the project media directory without adding production dependencies.
  Done when: A valid local WebP depicts independent-operation inconsistency, matches its brief, and has recorded dimensions, size, and captions ready for integration.

- [x] T6 — Replace the abstract transactional-outbox visual (20 min; dependencies: T5; RF-31, RF-33, RF-35, RF-37–38).
  Replace the abstract asset with the source-grounded SQS adapter visual; inspect its source mapping and localized captions.
  Done when: A distinct valid WebP explains the publisher port and SQS adapter, with dimensions, size, and localized descriptions recorded.

- [x] T7 — Replace the abstract worker-responsibilities visual (20 min; dependencies: T6; RF-31, RF-33, RF-35, RF-37–38).
  Replace the abstract asset with the simulated email, SMS, and push strategy visual without implying implemented external delivery providers.
  Done when: A third distinct valid WebP illustrates the simulated channel strategy selection, with dimensions, size, and localized descriptions recorded.

- [x] T8 — Generate and inspect the project cover (20 min; dependencies: T7; RF-20, RF-31, RF-36–37).
  Generate, inspect, and optimize `showcase.webp`; preview its intended card crop using the established visual style.
  Done when: A fourth distinct local WebP works as a conceptual backend cover, contains no fictitious application screen, and has recorded dimensions, size, and translated accessible description.

## Archify artifacts

- [x] T9 — Verify the official Archify trial and retain diagram inputs (25 min; dependencies: T2; RF-7–16, RF-29–32).
  Start with specification 002 and `docs/architecture/README.md`, reusing the documented local installation and export procedure; consult official instructions to resolve version differences if needed. Build equivalent localized candidates from the claim inventory using only verified formats; retain sanitized inputs at documented repository paths.
  Done when: Both candidates contain the shared transaction, separate publisher and consumer, SQS transport, state updates, and simulated channel boundary; no later professional-system components or new authorization are introduced.

- [x] T10 — Export localized HTML and SVG diagrams (25 min; dependencies: T9; RF-7–9, RF-16, RF-19–20, RF-27, RF-29, RF-31–32).
  Use Archify's verified local workflow to generate both HTML artifacts and standalone localized SVG fallbacks under `public/projects/event-relay-project/`.
  Done when: Four locally renderable diagram assets have equivalent flows and translated labels, valid SVG namespaces, and no credentials, private paths, or external diagram runtime dependencies; generation output is recorded accurately.

- [x] T11 — Apply bounded presentation and motion integration (25 min; dependencies: T10; RF-21–26, RF-28–29).
  Apply documented local adaptations for presentation lock, live defaults, reduced motion, manual pause, history reset, visibility, and readiness. Reuse the current shared viewer message contract with source validation.
  Done when: Both artifacts expose the expected ready/visibility bridge, exclude supporting cards and persisted preferences, and preserve native interactive controls; adaptation steps are documented.

## Portfolio integration

- [x] T12 — Register the complete bilingual Event Relay case study (25 min; dependencies: T3, T8, T11; RF-1–20, RF-31–33, RF-35–38).
  Add `event-relay.ts` content, its typed map entry, project ID/catalog entry, published static-route registration, and localized listing/SEO/resource copy as one type-consistent change. Connect all local media and keep the preview unavailable.
  Done when: Both generated routes contain matching block IDs/order, the five narrative sections, the three illustrations, localized diagram/fallback references, and a listing card using the fourth image and public repository link; existing projects remain intact.

- [x] T13 — Apply the approved article width consistently (20 min; dependencies: T12; RF-33–34).
  Extend existing wide-layout eligibility to Event Relay while preserving VIDDS and the standard CIMA/JMP layout. Update the obsolete VIDDS-only layout expectation in the same change.
  Done when: Header, tags, resources, contents, narrative, and media use the shared 56rem outer bound and left alignment without narrowing descriptions or changing unrelated layouts.

- [x] T14 — Add focused catalog, parity, and asset checks (25 min; dependencies: T13; RF-1, RF-18–20, RF-27, RF-33–38).
  Extend existing Node tests for Event Relay registration, path generation, localized block order, four distinct WebP assets, dimensions, and required captions/alternative text. Keep assertions focused on observable contracts.
  Done when: Automated checks cover missing localization/media and registration regressions, and the complete suite passes before the required build gate.

- [x] T15 — Add focused diagram contract checks (25 min; dependencies: T14; RF-7–16, RF-21–29, RF-31–32).
  Check localized diagram assets, implemented component boundaries, presentation/motion integration, sandbox contract, and fallback/readiness wiring using existing test tooling.
  Done when: Tests reject absent localized fallbacks, external diagram hosts, unsupported provider nodes, and missing viewer contracts without presenting source assertions as behavioral browser proof.

## Browser validation and regeneration

Perform browser checks against the production preview through the integrated browser's emulation environment. Record engine/version, route, locale, theme, viewport, motion state, action, and observation. Validate desktop widths 768/1280/1440 and mobile width 390. Report this as emulated coverage, not proof of native-browser or physical-device compatibility. Disposable browser scripts/output remain untracked. If a check fails, fix the in-scope issue, run the mandated test/build gate, and repeat affected checks before closing that task.

- [x] T16 — Verify navigation and content parity (20 min; dependencies: T15; RF-1–20, RF-33, RF-35–38).
  Open the listing in each locale, navigate with one activation, switch locale, and inspect section order, image placement, captions, cover crop, and technical copy.
  Done when: Both routes are reachable in one activation with equivalent content and correctly placed media, and no blank/intermediate page or false live-demo link is observed.

- [x] T17 — Verify stage presentation, themes, and motion (25 min; dependencies: T16; RF-7, RF-21–26, RF-28).
  Exercise both locales and themes: inspect bounded presentation and absence of redundant cards/internal vertical scroll, try zoom/pan, observe animation over time, pause across scroll-out/in, resume, and test reduced motion both at entry and when the system preference changes while open; preserve manual pause when that preference is removed.
  Done when: Observed behavior matches each contract, theme reload starts with the documented defaults, and reduced motion prevents automatic animation.

- [x] T18 — Verify diagram failure and readiness cases (25 min; dependencies: T17; RF-26–28).
  Test disabled JavaScript, missing HTML, never-ready artifact, delayed readiness after timeout, and a failed reload following a successful load and theme change in both locales.
  Done when: The correct localized SVG remains visible before and after the eight-second deadline until readiness, each near-viewport reload starts its own deadline, and a valid late ready signal reveals the viewer.

- [x] T19 — Verify re-entry and history behavior (20 min; dependencies: T18; RF-23–25, RF-28).
  Test refresh, leaving/re-entering, and browser back/forward after manual pause. Observe whether a real BFCache restoration occurs; separately exercise persisted `pageshow` handling if needed.
  Done when: Defaults restore on reload/re-entry, scroll alone retains manual pause, no diagram preferences are persisted, and evidence distinguishes real BFCache observations from isolated event tests.

- [x] T20 — Verify mobile/tablet layouts (25 min; dependencies: T19; RF-19–20, RF-21, RF-33–38).
  Inspect 390px and 768px widths in both locales and both themes; measure overflow and inspect diagrams, image dimensions, listing crops, alignment, keyboard controls, and layout stability.
  Done when: All eight combinations have recorded checks with no page overflow, misplaced media, unreadable fallback, or missing reserved media space.

- [x] T21 — Verify desktop layouts and regressions (25 min; dependencies: T20; RF-19–20, RF-21, RF-33–38).
  Inspect 1280px and 1440px widths in both locales and both themes, then check VIDDS's stage/layout, video posters, formula, and existing project links.
  Done when: All eight Event Relay combinations preserve the 56rem bound and left alignment, and the documented regression checks pass without changing other case studies' design.

- [x] T22 — Reproduce diagram generation and inspect network/privacy (25 min; dependencies: T21; RF-7–17, RF-29–32, RF-37).
  Repeat export from retained inputs using the documented non-persistent workflow and reapply recorded adaptations. Inspect runtime requests, generated metadata, and public content for unsupported claims or sensitive information.
  Done when: Documented steps reproduce equivalent localized diagrams and final adaptations, no external diagram-host requests or confidential data are observed, and any tool/browser-check limitations are reported accurately.

## About Me correction and browser emulation coverage

- [x] T23 — Reproduce the portrait discrepancy (25 min; dependencies: T22; RF-39).
  Compare `src/components/AboutMe.astro` and `/me.webp` at matching emulated desktop/mobile-sized viewports. Record baseline bounds, proportions, flex sizing, engine/version, and both localized routes without changing source.
  Done when: Evidence identifies the portrait-size discrepancy and the sizing cause, or clearly records why it cannot be reproduced without claiming a correction is verified.

- [x] T24 — Correct portrait sizing with a minimal change (25 min; dependencies: T23; RF-39).
  Apply the smallest confirmed sizing correction to About Me; preserve the portrait asset, existing Chrome appearance, copy, colors, rotation, and ordering. Add only a meaningful regression check supported by the diagnosed cause, then run the mandated test/build gate.
  Done when: Matching-viewport emulation comparisons show the intended size and proportions in both locales/themes without a regression or unrelated design change.

- [x] T25 — Complete desktop browser-emulation coverage (25 min; dependencies: T24; RF-1–39 compatibility gate).
  Record the integrated-browser engine/version and complete desktop layout/locale/theme combinations at 768/1280/1440, navigation, controls, motion, readiness/fallback, and About Me regression checks.
  Done when: Desktop emulation coverage is complete with explicit observed results and preserved portrait appearance; results are not mislabeled as native-browser evidence.

- [x] T26 — Complete motion and fallback emulation coverage (25 min; dependencies: T25; RF-1–39 compatibility gate).
  Repeat the relevant checks with reduced motion and fallback timing, including both locales/themes, stage interaction, navigation, and portrait layout.
  Done when: The recorded emulation matrix has no unverified required combination or unresolved functional failure.

- [x] T27 — Complete mobile browser-emulation coverage (25 min; dependencies: T26; RF-1–39 compatibility gate).
  Verify both locales/themes and primary navigation, stage controls/motion, fallback, and portrait layout at the 390px mobile viewport. Record the engine/version and emulated conditions.
  Done when: Mobile emulation has direct evidence of functional behavior and correct portrait sizing; evidence is clearly labeled as emulated.

## Final validation and delivery

- [x] T28 — Complete the RF evidence matrix (25 min; dependencies: T27; RF-1–39).
  Add one evidence row per requirement to the maintenance document, separating source inspection, automated checks, browser observations, and limitations. Verify final image sizes against existing-asset references, regeneration steps, the public/professional distinction, and emulated-browser/portrait compatibility evidence.
  Done when: All 39 RFs have concrete evidence references and an honest result, with no unresolved failure hidden behind a completed checkbox.

- [x] T29 — Run the final test suite (10 min; dependencies: T28; RF-1–39 verification gate).
  Confirm the required runtime and execute `pnpm test` after the final changes.
  Done when: The complete suite passes with actual counts and runtime recorded; failures are resolved before moving to the build task.

- [x] T30 — Run the final production build (10 min; dependencies: T29; RF-1–39 verification gate).
  Execute `pnpm build` and inspect generated localized Event Relay routes and local asset references.
  Done when: The build succeeds after the passing test run, both routes are present, and warnings or environment limitations are explicitly recorded.

- [x] T31 — Review the final diff and create the Event Relay commit (20 min; dependencies: T30; RF-1–39 delivery gate).
  Check whitespace, file scope, unchanged dependencies/runtime, tracked artifact hygiene, and absence of confidential data. Commit only the specification and related Event Relay and About Me compatibility implementation/maintenance changes using Conventional Commits; exclude unrelated work.
  Done when: A separate local Event Relay commit exists with reviewed contents and no disposable browser outputs, and no push or deployment has occurred.

- [x] T32 — Deliver the verified preview and implementation report (10 min; dependencies: T31; RF-1–39 delivery gate).
  Start or confirm the local preview and open its actual reachable Event Relay route. Report changed files, decisions, diagram flow, four images, regeneration instructions, test/build results, and remaining limitations.
  Done when: The user receives a working preview URL/port and self-contained final evidence without claims stronger than the recorded checks.

## Approved storytelling amendment — professional implementation and AWS evolution

- [x] T33 — Revise the claim inventory and bilingual narrative (25 min; dependencies: T32; RF-1–3, RF-15–17, RF-31–32).
  Reframe Event Relay as a demonstrative public implementation of mechanisms the author implemented at larger scale for an anonymous European-government visa application. Keep the local implementation and later AWS evolution explicitly separate.
  Done when: Neither locale calls Event Relay a learning replica, both state the professional context accurately, and no client, entity, or private topology is disclosed.

- [x] T34 — Replace the migrations illustration with the AWS evolution asset (25 min; dependencies: T33; RF-15–16, RF-20, RF-33, RF-35, RF-37–38).
  Generate, inspect, and integrate a conceptual WebP visual containing recognizable Lambda, DynamoDB, and DynamoDB Streams symbols. Replace the migrations asset and use localized accessible descriptions/captions that label it as later professional context rather than repository implementation.
  Done when: The new local image is rendered beside the AWS-evolution narrative in both locales and the unused migrations asset is removed.

- [x] T35 — Record AWS source and image provenance (20 min; dependencies: T34; RF-15–16, RF-29–32, RF-37).
  Document the AWS Prescriptive Guidance transactional-outbox reference, the distinction between DynamoDB Streams CDC and this repository's relational outbox, and the generation provenance of all Event Relay conceptual images.
  Done when: A maintainer can identify the source boundary, reproduce the asset brief, and avoid representing the AWS evolution as code in this repository.

- [x] T36 — Add focused regression checks and validate delivery (25 min; dependencies: T35; RF-1–39 verification gate).
  Add or update assertions for the corrected professional-storytelling copy, AWS image metadata, local-only implementation diagram, and removed migration reference. Run `pnpm test` then `pnpm build` with Node 18.20.8/pnpm 10.33.0, and inspect both localized routes.
  Done when: Tests and production build pass, documentation reflects the revised evidence, and browser inspection confirms the visual/narrative separation.

## Approved presentation amendment — architecture-first project card

- [x] T37 — Add regression coverage for the technical showcase, complete stack badges, and removed Code analysis UI (20 min; dependencies: T36).
  Record source-verified Event Relay technologies and assert that both local diagram artifacts exclude the unrelated Code analysis interface without removing the presentation runtime.
  Done when: New assertions fail before implementation and describe the approved project-card and viewer behavior.

- [x] T38 — Implement the complete technology badges and remove Code analysis (25 min; dependencies: T37).
  Register Python, FastAPI, PostgreSQL, Amazon SQS, LocalStack, and Docker as Event Relay badges, with local FastAPI and Docker logos. Remove the Code analysis entry point, dialog, styles, and scripts from both localized local HTML artifacts while preserving viewer controls and readiness behavior.
  Done when: The project listing exposes the complete source-verified stack and neither diagram offers Code analysis.

- [x] T39 — Replace and document the user-centered notification showcase (25 min; dependencies: T38).
  Generate a white, blue-gray 16:9 WebP cover with a person receiving a push notification, a database and queue as quiet supporting elements, and no labels, arrows, logos, or diagram boxes; record provenance and inspect it in both localized project listings.
  Done when: The project card presents a readable editorial cover with no AWS-context confusion, tests/build pass, and browser emulation confirms the card and diagrams remain usable.
