# Plan 003 — Event Relay Case Study

## Status and scope

The original plan was approved for task generation. This revised plan incorporates the six clarification topics and the authorized About Me portrait compatibility scope; it awaits renewed user approval before implementation. This document does not record completed implementation or validation.

### Storytelling amendment — AWS evolution

The user approved a second, narrowly scoped revision after the original delivery. Event Relay is not a learning replica: it is a small public implementation that demonstrates the transactional-outbox and worker mechanisms the author implemented at larger scale for a visa application serving a European government entity. Keep the entity and topology anonymous.

The public repository remains the PostgreSQL/SQS/LocalStack implementation already evidenced in its interactive diagram. Add a clearly separate professional-evolution narrative and generated conceptual visual that explains the later move toward AWS Lambda, DynamoDB, and DynamoDB Streams. The AWS visual must visibly identify Lambda and DynamoDB with recognizable service symbols, cite AWS Prescriptive Guidance for the CDC/outbox relationship, and state that it is contextual rather than implemented here. Replace the now-irrelevant Alembic/PostgreSQL migrations image; do not add AWS services to the interactive implementation diagram.

Implementation files: `src/content/projects/event-relay.ts` (bilingual copy and media metadata), `public/projects/event-relay-project/aws-serverless-evolution.webp` (new generated asset), `tests/event-relay-case-study.test.mjs` (content and asset contract), `docs/architecture/README.md` (AWS source, image provenance, and evidence revision), and this specification's traceability documents. Remove the superseded migrations asset after its consumer reference is replaced. Run the required Node 18.20.8 test/build gates and inspect both localized routes.

Deliver an English/Spanish Event Relay case study centered on the transactional outbox, using the final VIDDS article and Architecture Stage experience. Add one project-catalog entry, three generated narrative illustrations, a fourth generated cover, and localized interactive/local fallback diagrams. Do not modify the backend or provision services.

## Repository findings

- `src/data/projects.ts` defines the closed project ID union, catalog, published state, resources, and localized case-study paths. Event Relay is not registered yet.
- `src/content/projects/index.ts` maps project IDs to localized typed content. `src/content/projects/types.ts` already supports text, lists, images, galleries, diagrams, and localized media metadata; use those blocks.
- `src/i18n/translations.ts` provides localized listing titles and descriptions.
- `src/pages/projects/[slug].astro` and `src/pages/es/proyectos/[slug].astro` derive static paths from the catalog. No separate Event Relay route component is needed.
- `src/components/ProjectCaseStudyPage.astro` enables its existing wide mode only for VIDDS. Extend that eligibility to Event Relay while leaving the other case studies' layout intact.
- `src/components/CaseStudyBlocks.astro` owns the shared sandboxed stage, theme reload, readiness deadline, visibility messaging, and static fallback. Its bridge currently uses the names `vidds-ready` and `vidds-visibility`; those names are implementation details, not a reason to duplicate the viewer.
- `docs/architecture/README.md` documents the Archify workflow and local presentation/motion adaptations. Reuse its validated approach with Event Relay source evidence and independent assets.
- Existing tests include project catalog, model, route links, assets, content parity, VIDDS layout, and diagram checks. Some assert a VIDDS-only layout expression; update those assertions to protect the intended behavior of both eligible projects rather than retain the obsolete exclusivity assertion.

## Modules and responsibilities

### 1. Public evidence and claim inventory — RF-2–17, RF-30–32

Record Event Relay evidence in `docs/architecture/README.md`, anchored to public revision `0ac4bf755af858991a19f356f163dbd64b3c3101`. Read source and relevant tests at that revision before finalizing copy. Record source links, responsible functions, approved public claims, and limitations; do not copy private project files or environment values.

Trace at least:

- Notification creation and shared commit in `NotificationService.create`.
- Outbox selection, conditional claim, separate claim commit, publication, and completion commit in `OutboxPublishingService.publish_next_pending_event`.
- Publisher-loop responsibility in `outbox_publisher_worker.py`.
- Dispatch, delete/retain decisions, and worker lifecycle in `notification_delivery_worker.py`.
- Notification claim and state updates in `NotificationCreatedHandler.handle`.
- Actual SQS adapter receive/send/delete configuration and failure behavior.
- Simulated Email/SMS/Push strategies, relevant enums, tests, and documented state flow.

Distinguish a declared state from a reachable transition and a test present in the repository from a test executed during this work. The state-flow document mentions retry/failure outcomes that the reviewed handler does not establish; describe only verified transitions as implemented. State-based duplicate guards do not establish end-to-end exactly-once delivery. A crash or publication error after a committed claim can leave work in an intermediate state; inspect before explaining recovery. Reconcile all prose with the source rather than improving backend behavior to match the story.

### 2. Bilingual editorial content — RF-1–17, RF-19–20, RF-31–34, RF-37–38

Add `src/content/projects/event-relay.ts` using `defineCaseStudyContent`. Keep identical block IDs and order in both locales. Proposed editorial order:

1. **Problem:** anonymous professional origin, author's collaboration with architects, scope of the public replica, and the independent-write failure problem. Follow with the first conceptual illustration.
2. **Architecture:** shared transaction and asynchronous handoff. Follow the short shared-transaction explanation with the second illustration, then place the exact interactive implementation flow in the Architecture Stage.
3. **Technical decisions:** API/publisher/consumer boundaries, conditional claims, separation of publication and delivery state, and simulated channel strategies. Place the third illustration immediately after the responsibility explanation.
4. **Trade-offs:** eventual completion, polling/supervision cost, acknowledgment behavior, duplicate limitations, and intermediate-state recovery gaps. Avoid repeating the complete architecture description.
5. **Result and learning:** what this replica demonstrates and what remains limited. A short explicitly separated paragraph may mention the original professional system's later move toward serverless components; it must not imply that Event Relay implements those components.

Keep the public source link available through project resources. Exclude client/platform names and internal topology. Do not assert load, performance, production reliability, or external recipient delivery without evidence.

### 3. Catalog, localization, and routes — RF-18–20, RF-34, RF-36

Register `event-relay` in `ProjectId`, `PROJECTS`, and `CASE_STUDY_PROJECT_IDS`, and add its content map entry. Add English/Spanish listing copy, SEO descriptions, repository label, and conceptual cover alternative text through existing localization patterns. Use `/projects/event-relay/` and `/es/proyectos/event-relay/` from existing path helpers. Mark the case study published only as part of the complete validated implementation.

The backend has no public interactive demo: use the existing unavailable-preview representation rather than invent a dashboard or live URL. Reuse appropriate existing technology icons; introduce only small source-backed icon assets if necessary for accurate tags, without a new icon package or mislabeling FastAPI with another framework's logo. Append the project without reordering or replacing existing entries.

Extend the existing wide-layout predicate to VIDDS and Event Relay in the page component. Use the same predicate throughout the header, technologies, resources, contents, blocks, and footer. Preserve 56rem outer width, full-width descriptions, existing narrower headings, left alignment, and responsive gutters.

### 4. Generated illustrations and cover — RF-20, RF-31, RF-33–38

Replace the previously generated abstract assets with source-grounded explanatory visuals in one coherent visual style. Use localized text rendered as accessible HTML where feasible and precise code-native diagrams for technical relationships; deliver requested local WebP image assets and a distinct cover. Inspect each visual before integration. Do not add a production conversion dependency. Revised deliverables:

| Asset | Purpose and placement |
| --- | --- |
| Outbox comparison | Contrast independent writes with the shared notification/outbox transaction followed by a publisher; show the failure boundary without promising exactly-once processing. |
| Adapter | Show the publisher service using its port and SQS adapter to send to SQS, grounded in the public code. |
| Strategy | Show strategy selection branching to simulated email, SMS, and push; no real delivery providers. |
| Migrations | Explain versioned Alembic migrations applied to PostgreSQL without inventing production details. |
| `showcase.webp` | Conceptual backend/notification visual for the project listing, distinct from all three narrative images. |

Use the Archify diagram for the overall architecture. Supporting visuals must teach the adjacent decision with source-grounded information and localized accessible descriptions; text may be rendered in HTML or precise vector markup rather than baked into AI-generated imagery. Avoid fabricated dashboards, real recipient data, client branding, performance indicators, or implications of confirmed external delivery. Label the cover as conceptual in its localized accessible description and narrative images through visible conceptual captions.

Preserve intrinsic dimensions/aspect ratios through the existing media rendering path. Inspect listing crops and mobile readability, and record final file sizes in the maintenance document. Optimize visibly excessive files without changing project dependencies. No video is required by this scope.

The current eight project WebP files range from 20.9 to 257.0 KiB, averaging 101.5 KiB with a 48.9 KiB median. Use these measured sizes as context rather than a hard ceiling, comparing cover images with existing covers and detailed illustrations with detailed images. Preserve visual quality at the rendered size; explain materially larger outputs rather than compressing to an arbitrary 250 KB limit. No 1 MB HTML cap was approved.

### 5. Archify artifacts and stage integration — RF-7–16, RF-19–32

Start from the existing procedure in `docs/architecture/README.md` and specification 002. Reuse its candidate delivery, SVG export, and local adaptation steps with Event Relay inputs and assets; consult current official instructions if required to resolve tool-version differences. Do not invent commands, candidate formats, or installation locations. No global installation, GitHub connection, new token, or external publication is authorized. A tool problem must not silently change the approved tool or turn missing assets into completed deliverables.

Generate equivalent English/Spanish architecture candidates and local HTML artifacts, plus localized standalone SVG fallbacks. Proposed public assets are `event-relay-architecture.en.html`, `event-relay-architecture.es.html`, `event-relay-architecture.svg`, and `event-relay-architecture.es.svg` under the project media directory. Keep the candidate inputs in a documented repository-accessible location so regeneration does not depend on discarded temporary files. Sanitize generated metadata and paths before committing.

The diagram must show:

- API handling and PostgreSQL persistence, with notification and outbox records visibly inside the same transaction boundary.
- A separate outbox publisher reading/claiming pending work and publishing to SQS.
- A separate consumer dispatching notification processing and updating notification state.
- A terminal simulated-channel step labeled accordingly, without real external delivery providers.

Do not represent the outbox as an independent broker or draw direct API-to-SQS publication. Database state updates and queue acknowledgment are separate actions. Exclude SNS, EventBridge, Lambda, and DynamoDB Streams from this implementation diagram. LocalStack may be noted as local SQS emulation in the narrative, not an additional production hop.

Reuse the current shared stage and its accepted message-source checks. For this scope retain the existing bridge message names in the new artifacts; document them as compatibility messages rather than rename or refactor working VIDDS integrations. Apply equivalent presentation lock, default live motion, offscreen suspension, manual-pause preservation, reduced-motion handling, history reset, and ready signaling to each new artifact. Keep localized fallbacks visible until readiness, including on theme reload, and restart the near-viewport eight-second deadline per load. Do not enable browser fullscreen or persist preferences.

Document exact generation/export steps after verifying them, source revisions, candidate paths, any local artifact adaptations, and how to repeat those adaptations after regeneration. Verify the resulting artifacts rather than assuming an Archify export preserves custom behavior.

The eight-second timeout never hides the SVG; only a valid ready signal reveals the viewer, including after the timeout. A live reduced-motion preference change pauses animation immediately; removing that preference does not clear a reader's manual pause. A fresh visit still uses live defaults when reduced motion is absent.

### 6. About Me portrait compatibility — RF-39

Inspect `src/components/AboutMe.astro` and `/me.webp`, which currently combine a flex row, width utilities, `h-full`, intrinsic dimensions, and a square aspect ratio. Reproduce the reported small portrait where possible with integrated-browser emulation and compare computed and rendered sizes at matching viewports. Record engine/version, viewport, flex sizing, and image bounds before diagnosing a cause; the class combination is an investigation anchor, not a confirmed diagnosis.

Apply the smallest source change necessary to preserve Chrome's current intended size and proportions in the emulated layouts. Keep the existing portrait file, crop intent, rotation, colors, text, and ordering. No new layout system or unrelated About Me redesign is authorized. Verify both locales/themes on desktop and the existing stacked mobile layout. Store comparison evidence in the maintenance document and keep disposable screenshots out of Git.

## Data-model changes

No new case-study block types, backend data models, or persistent visitor state are required. The only domain expansion is the `event-relay` project ID and its associated catalog, localization, and typed content entries. Existing image/diagram metadata must carry the new assets and translated accessible text. Do not duplicate domain data in route components or introduce a database, service, or client framework.

## Decisions and rejected alternatives

| Decision | Rationale | Rejected alternative |
| --- | --- | --- |
| Source-pinned narrative with explicit limitations | Shows engineering judgment through mechanisms and boundaries (RF-4–17, RF-32). | Repeat intended documentation as if every behavior were implemented. |
| Reuse typed blocks and static routes | Preserves current routing and localization (RF-18–20, RF-34). | Create a separate page framework or bespoke Event Relay renderer. |
| Extend existing wide-layout eligibility | Applies the approved VIDDS experience with a small change (RF-34). | Redesign all articles or globally alter container widths. |
| Four distinct conceptual WebP images | Supports scanning without pretending a dashboard exists (RF-33–38). | Reuse one image four times or generate fake application screenshots. |
| Archify local HTML and localized SVG | Provides interaction with a resilient local fallback (RF-7, RF-21–29). | External embed, static-only architecture, or English-only fallback. |
| Retain existing stage bridge for compatibility | Avoids an unrelated shared-protocol refactor while protecting VIDDS (RF-21–28). | Duplicate the stage or rename all working viewer messages. |
| Separate professional context from replica capabilities | Preserves truthfulness and anonymity (RF-2–3, RF-15–17, RF-31). | Include the original serverless architecture in the implementation diagram. |
| Targeted portrait sizing correction | Resolves the reported portrait-size discrepancy while protecting the working Chrome appearance (RF-39). | Replace the portrait, redesign About Me, or mislabel emulated coverage as native-browser evidence. |

## Validation strategy and RF traceability

Use the existing Node test runner and dependencies. Automated content/source assertions support verification; they do not prove semantic accuracy or browser behavior on their own.

| RFs | Required evidence |
| --- | --- |
| RF-1–17, RF-31–32 | Claim-by-claim comparison with pinned public functions/tests; editorial review in both locales; verify no provider, retry, exactly-once, or performance claims exceed source evidence. |
| RF-18–20, RF-36 | Catalog/content tests, localized listing metadata and cover checks, generated static route checks, one-click browser navigation from both listings and locale switching. |
| RF-7, RF-21–28 | Asset tests plus real-browser stage checks in both locales and themes: bounded presentation, working zoom/pan, animation moving over time, pause across scroll, resume, reduced motion, reload/re-entry defaults, theme synchronization, matching message source, and no preference persistence. |
| RF-27–28 | Browser checks with JavaScript disabled, missing HTML, never-ready artifact, delayed readiness after timeout, and theme-triggered reload failure. Observe fallback until readiness and a restarted eight-second timer for each observed load. |
| RF-25 | Reload and real back/forward checks; inspect whether history restoration used BFCache. If it did not, record that limit and separately test persisted `pageshow` handling without calling it a real BFCache result. |
| RF-29–30 | Repeat generation/export from retained inputs; inspect public artifacts for local-only runtime behavior, credential absence, and required adaptations. Record the actual trial/tool version when available, commands, and any unavailable checks. |
| RF-33–38 | Check four distinct WebP assets and valid dimensions, placement, captions, localized alt text, listing crops, responsive display, and conceptual nature. Inspect each image visually. |
| RF-34 and non-functional constraints | Measure viewport widths at 390/768/1280/1440, shared 56rem desktop bound, left alignment, no page overflow, and reserved media dimensions; visually inspect both locales and themes at each size. |
| RF-39 | Before/after comparison of the About Me portrait at matching emulated desktop and mobile viewports; verify preserved intended size and proportions in both locales/themes. |

Run compatibility checks through the integrated browser's emulation environment and record the engine/version, viewport, locale, theme, motion, route, action, and observation. Repeat navigation, diagram interaction, theme, reduced-motion, and fallback checks across the specified viewport matrix. Desktop layout checks cover 768/1280/1440; mobile coverage uses 390. Report this accurately as emulated coverage rather than native-browser or physical-device proof.

Add focused Event Relay tests for registration, content parity, required media, and source-backed diagram structure. Update existing tests affected by the new catalog and wide-layout eligibility. Run the entire existing suite to protect VIDDS, CIMA, JMP, home links, resources, video posters, and formula rendering.

After every implementation task, run `pnpm test` and then `pnpm build` under Node 18.20.8 and pnpm 10.33.0. Report warnings and runtime mismatches honestly; an exit-zero build does not erase warnings. Run final browser verification against the production preview, including network checks for absence of external diagram-host requests. Keep screenshots, logs, CLI outputs, browser profiles, and disposable automation files ignored and untracked; document concise results instead.

Maintain an RF-1–39 evidence table in the maintenance document with the test or manual check, observed result, and any unresolved limitation. Do not close a requirement based only on a checkbox. At final delivery report files changed, decisions, diagram meaning, image inventory, regeneration steps, portrait compatibility results, validation, and remaining limitations. Leave a local preview running and report its actual reachable URL/port.

## Implementation sequence for task generation

1. Establish pinned evidence and claims, including adapter and test review.
2. Prepare bilingual narrative and the four-image generation brief.
3. Generate, inspect, optimize, and retain four distinct WebP assets.
4. Generate and verify localized Archify artifacts, fallbacks, and retained inputs.
5. Register catalog/content/translations and extend only the required layout eligibility.
6. Add focused automated checks and update affected existing expectations.
7. Reproduce and correct About Me portrait sizing, then complete the integrated-browser emulation matrix and fix findings within this spec's scope.
8. Reconcile all RF evidence, run final test/build gates, review the Git diff, and create the separate Event Relay Conventional Commit without push or deployment.

Split these stages into dependency-ordered tasks estimated below 30 minutes after approval; generation and visual-validation stages may require several tasks. Each implementation task retains the mandated test/build gate.
