# Plan 002 — VIDDS Archify Diagram

## Objective and constraints

Deliver a verified bilingual VIDDS architecture narrative and a locally served interactive Archify diagram inside the existing case study. The approved option A extends this work to a wider editorial layout, concise text paired with relevant visuals, video posters and default diagram animation. Preserve Astro, TypeScript, Tailwind, routing, runtime and dependency versions, and unrelated page layouts. Use Archify only as a non-persistent local trial; do not connect GitHub, create credentials, change permissions, or publish externally. Event Relay remains out of scope.

## Modules and RF coverage

### 1. Evidence review and Archify preflight

Review the existing VIDDS narrative and public project evidence before diagram generation. Run only the documented non-persistent Archify trial and verify that it can produce a local static export without a GitHub connection, credential, external publication, or permission change. If any of those conditions is required, stop before integration and report the precise authorization needed.

- RF coverage: RF-5, RF-6, RF-10, RF-12.
- Responsibility: establish the factual component set and safe operating boundary for the diagram; reject raw dependency-graph output and unsupported claims.

### 2. Archify source and local interactive artifacts

Create localized, source-controlled Archify inputs that represent the verified VIDDS flow: camera and embedded device processing, incident reporting, persistence, physical alerting, and the monitoring interface. Generate a reviewed self-contained HTML artifact for each locale and serve it under the existing Drowsiness public-asset namespace. Retain the reviewed SVG as a local no-script fallback.

- RF coverage: RF-3, RF-5, RF-6, RF-7, RF-9, RF-12.
- Responsibility: provide a single curated, explorable architecture view rather than a dependency graph, with no external runtime dependency.

### 3. Typed Architecture Stage renderer, theme synchronization, and presentation state

Extend the existing `diagram` case-study block with optional, paired local interactive-source and accessible-title metadata. Render that local HTML in a lazy, sandboxed Architecture Stage only when both fields are present, preserving the existing SVG image as the no-script fallback and as the behavior for all other diagram blocks. The stage removes portfolio-card title and caption chrome so the Archify artifact owns its title and controls. A small client script observes the portfolio theme class and reloads the local artifact with Archify’s documented `theme` URL parameter and its native `present=1` URL state. This makes Presentation Stage fill the iframe only; it is not browser fullscreen.

- RF coverage: RF-3, RF-4, RF-8, RF-9, RF-13, RF-14, RF-15, RF-16.
- Responsibility: preserve lazy loading, responsive containment, localized accessible metadata, and fallback behavior while allowing the Archify artifact to own its visual surface and hide its supporting cards.

### 4. Bilingual VIDDS narrative restructuring

Restructure only the VIDDS content into matching English and Spanish sections for problem, architecture, technical decisions with their trade-offs, and result or learning. Insert the diagram in the architecture portion and retain existing factual detail, including the thesis context, EAR limitation, hardware, alert, GPS reporting, Spring Boot backend, MongoDB persistence, and Angular monitoring dashboard. Fold the former standalone trade-offs callout into the technical-decisions narrative so there is no redundant card below the diagram. Keep English and Spanish block identifiers and order identical.

- RF coverage: RF-1, RF-2, RF-4, RF-5, RF-6, RF-7, RF-12, RF-17.
- Responsibility: give technical visitors an intentional engineering narrative without adding unsupported technology claims or changing unrelated case studies.

### 5. Regeneration documentation and verification

Document the non-persistent Archify command, the evidence boundary, the localized HTML delivery step, the SVG fallback, and the manual visual checks required before replacing public assets. Extend the existing tests to assert the local interactive assets, fallback, localized diagram content, bilingual block parity, home-page exclusion, sandboxing, and the absence of third-party URLs or private material.

- RF coverage: RF-2, RF-4, RF-7, RF-9, RF-10, RF-11, RF-12.
- Responsibility: make the deliverable reproducible and protect its public-safety, privacy, and localization constraints.

## Data model

- Add optional paired `interactiveSrc` and `interactiveTitle` fields to diagram media; validation rejects a diagram with only one of the pair. Existing diagrams retain the static-image path.
- Add one diagram block to each locale in `drowsinessCaseStudy`, with the same block ID and position; each locale supplies its own alternative text, interactive title, HTML path, and adjacent narrative copy. The interactive artifact, not the portfolio block, supplies the visible diagram title and controls.
- Add source-controlled localized Archify diagram definitions, two reviewed local HTML artifacts, and a reviewed SVG fallback. None becomes an external runtime dependency or a data source fetched from the network.
- No database, API, route, dependency, runtime, GitHub, or configuration change is required.
- Add a local `poster` path to typed video metadata and validate its presence for both VIDDS videos. Keep localized accessible names and captions; posters can be shared across locales. Preserve compatibility with unrelated case studies.
- Add an explicit VIDDS layout variant to the existing case-study page and renderer props. Avoid changing the global SectionContainer defaults or inferring layout from block IDs.

## Decisions and rejected alternatives

### Use locally served interactive Archify HTML with an SVG fallback

- Chosen: serve Archify’s self-contained HTML from the portfolio’s local public path in a lazy, sandboxed iframe, with the existing local SVG as the no-script fallback.
- Rationale: it fulfils the requested dynamic experience while keeping the entire artifact local, stable, private, and independent of Archify at page-view time.
- Rejected alternative: use a hosted Archify viewer or another external embed. That would introduce a third-party runtime dependency and weaken performance, privacy, availability, and presentation stability.

### Extend the existing case-study model and renderer narrowly

- Chosen: add optional interactive metadata to the typed diagram media and a small conditional branch in the existing renderer.
- Rationale: it preserves the established content model, localized fallback text, caption, and responsive card while making the dynamic behavior explicit and validated.
- Rejected alternative: introduce a separate diagram component or content type. That duplicates existing domain behavior and exceeds the scope.

### Present Archify as an Architecture Stage and synchronize its theme locally

- Chosen: remove the outer diagram-card chrome for interactive diagrams and pass the portfolio’s current light or dark theme plus Archify's native `present=1` state to the local artifact URL.
- Rationale: Presentation Stage hides Archify's supporting cards while retaining the interactive diagram, title, and native controls inside the bounded iframe. It follows the portfolio theme without external communication, browser-fullscreen permissions, or a relaxed sandbox.
- Rejected alternative: use the browser fullscreen API or simulate fullscreen with parent-owned CSS. Either would leave the case-study context or duplicate Archify's state management, making the local artifact less self-contained.

### Ground the diagram in documented evidence

- Chosen: derive every node and edge from the current case-study content and, only when needed, verified public VIDDS repositories.
- Rationale: the diagram must communicate the implemented system without exposing confidential information or inventing components.
- Rejected alternative: run Architecture Diagnosis and publish its dependency graph. It is explicitly not the recruiter-oriented architecture narrative requested and can reveal irrelevant internal structure.

### Keep Archify ephemeral and disconnected from GitHub

- Chosen: use the documented single-use Codex command only for the local generation session.
- Rationale: it avoids permanent skill installation and preserves the approval boundary for any GitHub authorization or publication.
- Rejected alternative: global installation or GitHub/PR integration. Neither is necessary to create a static VIDDS asset and both expand repository or account permissions.

## Testing strategy

1. Extend the VIDDS architecture tests to assert that the localized HTML artifacts and SVG fallback exist, both locales retain matching IDs, and the data uses only local asset paths.
2. Extend the model test to assert that interactive diagram metadata is paired and rejects an incomplete pair.
3. Extend the renderer test to assert a lazy sandboxed local iframe, Architecture Stage presentation without duplicate portfolio chrome, a no-script image fallback, theme-parameter and native-presentation synchronization, and retained static rendering for ordinary diagram blocks.
4. Manually inspect both localized case-study routes at narrow and desktop viewports: native Presentation Stage is bounded to the iframe, Archify supporting cards are absent, the interactive diagram is legible without internal scroll or horizontal page overflow, one visible diagram title remains, static fallback markup is present, light/dark presentation is synchronized, and there is no external network dependency.
5. Manually inspect generated HTML, SVG, and sources for confidential values, private URLs, credentials, client infrastructure, raw dependency output, or unsupported components before committing them.
6. Run `pnpm test`, then `pnpm build`; the build must type-check content, execute content validation, and generate both localized static routes.

## Acceptance traceability

| Implementation part | Covered RFs |
| --- | --- |
| Evidence review and ephemeral Archify preflight | RF-5, RF-6, RF-10, RF-12 |
| Source-controlled diagram and local interactive HTML / SVG fallback | RF-3, RF-5, RF-6, RF-7, RF-9, RF-12 |
| Extended typed diagram model and Architecture Stage renderer | RF-3, RF-4, RF-8, RF-9, RF-13, RF-14, RF-15, RF-16 |
| Bilingual VIDDS narrative and diagram placement | RF-1, RF-2, RF-4, RF-5, RF-6, RF-7, RF-12, RF-17 |
| Regeneration documentation and static verification | RF-2, RF-4, RF-7, RF-9, RF-10, RF-11, RF-12 |

## Option A refinement — clarified implementation

The approved conceptual illustration is served as a local optimized image between the problem and objective in both locales, using the existing image block with localized alternative text and a caption identifying it as conceptual (RF-2, RF-4, RF-34). It does not claim to depict the actual prototype.

Present the EAR equation only in the accessible MathML formula block, retaining the explanatory prose without its duplicate plain-text equation. Make the VIDDS formula container span the available content width, retaining the existing layout for other case studies (RF-2, RF-19, RF-35).

This section incorporates the maintainer's clarification answers and supersedes earlier layout-preservation language for the entire VIDDS detail. Completed tasks T1–T19 remain historical; T23 onward execute this refinement. The navigation-delay investigation was removed at the maintainer’s request.

### 6. Article width and editorial rhythm

- RF coverage: RF-1, RF-2, RF-18, RF-19, RF-20, RF-21, RF-27, RF-28.
- Anchors: `src/components/ProjectCaseStudyPage.astro`, `src/components/CaseStudyBlocks.astro`, `src/content/projects/drowsiness.ts`.
- Use one VIDDS-specific outer container for header, technologies, resources, contents, narrative, and media: maximum 56rem, with 16px mobile and 24–32px desktop gutters. Narrative descriptions use the available width while headings retain a 50rem maximum; both align to the shared left edge. Media and Architecture Stage may use the full container width. Preserve intrinsic aspect ratios and contain portrait video without stretching it. Do not change global SectionContainer defaults or unrelated pages.
- Preserve a vertical text-then-media sequence. Do not introduce permanent side-by-side columns. Adjust section spacing so the explanation and its visual form one group rather than two unrelated sections divided by large gaps.
- Consolidate context and objective into one concise problem section. Follow with architecture and the interactive diagram; detection explanation with FaceMesh and the EAR formula; hardware explanation with components and assembled-device images; monitoring explanation with its dashboard video; field validation with its portrait video; then concise decisions, quality evidence, and outcome.
- Retain every existing case-study image: showcase.webp, mediapipe-face-mesh.gif, vidds-components.webp, and vidds.webp, plus the architecture SVG fallback. Do not remove similar-looking images. Preserve both videos. Reposition each visual beside its relevant explanation in the vertical sequence. Move resources and technology metadata into a compact area; shorten the contents list to conceptual sections.
- Remove duplicate explanations without a percentage target. Preserve why the thesis was undertaken, the end-to-end operation, EAR formula and tools, robotic prototype construction and components, technical decisions and trade-offs, real-vehicle validation with its video, and result/learning. Keep the formula visible, prototype limitations explicit, and EN/ES IDs and order identical. Component references that add a new decision or result are not redundant.
- Decision: wider media plus bounded reading width improves space use without long scanning lines. Rejected: fixed text/media columns and a site-wide container change, because the selected option is a focused vertical editorial treatment.

### 7. Video preview assets

- RF coverage: RF-2, RF-4, RF-12, RF-22.
- Anchors: video metadata in `src/content/projects/types.ts`, VIDDS content, video branch of `CaseStudyBlocks.astro`, and `public/projects/drowsiness-project/`.
- Extract a clear representative frame from each existing local MP4 using available local media tooling; review it for black frames, legibility, and sensitive information. Save optimized WebP posters with matching orientation and explicit dimensions/aspect ratio.
- Render the native video `poster`, retain controls and metadata-only preloading, and reserve its dimensions before loading. Keep captions localized. Document source timestamp and extraction command for regeneration.
- Decision: local posters provide an immediate preview at low transfer cost. Rejected: full-video preloading or video autoplay, which adds network cost or changes playback expectations.

### 9. Default live diagram animation

- RF coverage: RF-11, RF-15, RF-16, RF-24, RF-25, RF-26, RF-29, RF-30, RF-31.
- Verified source: both local HTML artifacts contain trace animation and `Archify.motionGovernor`; the English artifact initializes `readerPaused = readStored() !== 'live'`. The sandbox lacks same-origin access, so stored preferences cannot be relied on. No animation query parameter has been verified.
- Initialize the bundled governor with `readerPaused = false` and remove its motion-preference storage reads and writes in each local artifact, as a documented post-generation adaptation. Do not invent a URL option, loosen the sandbox, or simulate toolbar clicks from the parent.
- Keep `present=1` and theme synchronization. Start motion when the stage enters the viewport and suspend it offscreen using a narrowly scoped IntersectionObserver and validated parent-to-frame messages; validate `event.source` against the parent/frame window because the sandbox has an opaque origin. Use the governor's suspension mechanism so visibility changes do not override the visitor's pause choice. Do not repeatedly force Live on scroll.
- Respect the governor's reduced-motion behavior and retain its native pause control. Verify that motion visibly advances when first scrolling to the stage, that pause survives leaving/re-entering the viewport, and that theme reloads produce a clean presentation state.
- Disable Presentation Stage exit at the artifact state-handler level, including toolbar, F, and Escape paths; hiding a button alone is insufficient. Preserve other exploration controls. Make this a documented local post-generation adaptation rather than assuming an unverified Archify configuration option.
- Do not write reader preferences to localStorage, sessionStorage, cookies, or another persistence layer. Pause applies to the current loaded artifact only. Reload, leaving/re-entering, and browser-history restoration reset presentation and motion defaults. A theme-triggered artifact reload also resets defaults. Verify history restoration explicitly rather than assuming a fresh document.
- Document the adaptation in `docs/architecture/vidds-archify.md` so regeneration retains the behavior. Rejected: localStorage-based defaults, forced motion under reduced-motion, or permissive iframe access.

### 10. Reliable static fallback

- RF coverage: RF-4, RF-9, RF-32, RF-33.
- Keep the localized SVG visible until the local artifact sends a validated ready signal after its viewer initializes. Validate frame identity via `event.source`; do not relax `sandbox="allow-scripts"` for readiness detection. An iframe load event alone is not proof of successful viewer initialization.
- Show the SVG immediately with JavaScript disabled through the existing no-script path. With scripting active, retain/reveal it on a blocked request, HTTP failure, initialization error, or readiness timeout. Start the timeout only when the lazy stage is requested near the viewport; use a documented 8-second budget as an implementation choice, not a measured performance claim. Keep the SVG available during waiting and avoid an empty frame.
- On valid late readiness, replace the SVG with the interactive diagram without duplicated visible diagrams. Disconnect observers/listeners on navigation; localize accessible names and error/status text if present. Test a missing HTML asset and a loaded artifact that never sends ready.
- Provide English and Spanish static SVGs generated from the respective localized Archify artifacts. For every artifact reload, clear the preceding timer and restart the eight-second deadline when the frame is near the viewport; defer it while offscreen.
- Decision: an explicit readiness handshake covers runtime initialization failures that no-script markup and iframe load handlers miss. Rejected: a blank iframe after a successful HTTP response or treating load as success.

### Refinement validation and delivery

- Inspect EN/ES at 390px, 768px, 1280px, and 1440px; verify shared outer width across the whole detail, left-aligned text/headings, readable prose width, immediate text/media pairing, preservation of every existing image, concise prose, posters before playback, and absence of overflow in both themes.
- Verify presentation cannot be exited with toolbar or keyboard; animation starts automatically, manual pause survives scrolling, reduced motion is respected, and reload/re-entry/history restore defaults without persistence. Verify SVG fallback with JavaScript disabled, missing/blocked HTML, and failed initialization.
- Add only meaningful regression coverage for poster metadata, locale parity, navigation behavior, and motion/pause/reduced-motion lifecycle. Avoid tests that merely mirror CSS class strings.
- After each implementation task run `pnpm test` and then `pnpm build`, as required by AGENTS.md. Report the actual Node/pnpm versions and any mismatch; keep pinned versions unchanged.
- Perform final visual checks against the production preview, including initial navigation and diagram motion. Leave a working local review URL and port, report modified files and remaining limitations, and commit only the scoped changes with a Conventional Commit. Do not push or deploy.
