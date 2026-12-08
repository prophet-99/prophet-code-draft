# Archify Architecture Documentation

This is the single repository reference for using Archify to maintain the local architecture artifacts for VIDDS and Event Relay. Read it before authoring, regenerating, or replacing an artifact.

## Official references

- [Archify start and installation](https://archify.si/start)
- [Archify repository](https://github.com/tt-a1i/archify)
- [Installed skill](../../.agents/skills/archify/SKILL.md)
- [Archify authoring cookbook](https://github.com/tt-a1i/archify/blob/main/docs/authoring-cookbook.md)

The official documentation and installed skill were checked on 2026-12-07. The installed skill is the operational authority: read its `SKILL.md` and the relevant referenced instructions before generating an artifact. Do not assume a future skill version produces the same markup, commands, or viewer behavior.

## Installation and boundaries

Archify is installed project-locally for Codex at `.agents/skills/archify`; no global installation is used. The installation selects only the core `archify` skill, not `archify-pr`.

```bash
npx -y skills@latest add tt-a1i/archify --skill archify --agent codex --copy --yes
node .agents/skills/archify/bin/archify.mjs doctor
```

The renderer requires Node.js 18 or later. The portfolio is pinned to Node.js 18.20.8 and pnpm 10.33.0; Archify validation was run with those versions. Do not change either runtime or the project's dependencies to use Archify without explicit approval. The skill can execute local commands, download external resources in some workflows, and contains minified third-party code. Never change global agent configuration or enable persistent explainer behavior unless explicitly asked.

Do not connect a GitHub App, create tokens, change account or repository permissions, publish externally, deploy, or use private source material without explicit authorization. A public repository may be inspected as evidence, but generated artifacts must remain local unless publication is separately approved. Do not put credentials, private URLs, client information, or other confidential data in candidates or delivered files.

## Mandatory agent workflow

1. Read the installed skill and the active specification. For a code-backed diagram, inspect the source itself, pin the revision, and distinguish verified behavior from plans and assumptions.
2. Choose the native diagram type that answers the reader's question. Architecture is for components and boundaries; workflow for ordered work; sequence for call lifecycles; dataflow for pipelines; lifecycle for states; ERD, class, tree, timeline, and waterfall for their corresponding structures. Do not mechanically render Mermaid; use it only as topology input for a fresh typed candidate.
3. Create a separate `.archify/<type>-<slug>-<timestamp>/` directory for a new artifact. Keep the candidate and its HTML together. For bilingual portfolio work, preserve equivalent component IDs, relationships, descriptions, block order, metadata, and fallback text while localizing reader-visible labels.
4. Follow the installed skill's schema, example, and repository-evidence instructions. For an architecture diagram, prefer `layout.mode: "auto"`; use only source-supported components, relationships, providers, and claims.
5. Deliver through the installed skill's current `finalize` workflow. The current generic form is:

   ```bash
   node .agents/skills/archify/bin/archify.mjs finalize architecture <candidate.json> <output.html> --repo-root <repository-root> --quality showcase --json
   ```

   A nonzero result, unavailable browser check, or missing receipt is not a pass. Preserve the reported evidence and repair the failed gate under the installed skill's instructions.
6. Inspect the standalone HTML in the available integrated browser or browser-emulation environment. Automated checks validate the authored model and artifact; they do not prove runtime behavior or visual quality. Record the engine and emulated conditions, then check responsibilities, boundaries, labels, interactions, accessibility, source evidence, desktop and narrow layouts, and both locales.
7. Export and inspect a local static fallback. Confirm every SVG has `xmlns="http://www.w3.org/2000/svg"`. Serve only local HTML and fallback assets; do not introduce an external Archify viewer at runtime.
8. Reapply only documented, version-reviewed local adaptations. Then run `pnpm test` followed by `pnpm build` with the required portfolio runtime. Keep temporary browser output, receipts, and screenshots out of Git unless explicitly needed as maintained evidence.

## Shared portfolio integration

The portfolio loads an Archify HTML artifact in a lazy iframe sandboxed with `allow-scripts`, appends `theme=light|dark` and `present=1`, and exposes a local SVG fallback. `present=1` enters Archify Presentation Stage inside the bounded iframe; it is not browser fullscreen. Keep English and Spanish routes, copy, diagram metadata, alternative text, and block order synchronized.

Before replacing an artifact, verify that the static fallback remains visible without JavaScript and until the local viewer sends its valid readiness message. Inspect generated HTML, SVG, links, metadata, and network behavior for unintended external requests or private information.

## VIDDS

### Evidence boundary

The VIDDS architecture was verified against these public revisions:

- `drowsiness-app-vidds` at `a40e04c0b335c15942df7b05e10e46bc6890847c`: camera capture, MediaPipe/EAR evaluation, local alarm, and incident POST.
- `drowsiness-app-backend` at `e30e3c6846e550c46a76deb94b1930e860c03dec`: incident endpoint, MongoDB configuration, and STOMP topic notification.
- `drowsiness-app-frontend` at `1eee168769e0a431607c7839bebc9d6406bac019`: SockJS/STOMP subscription and monitoring refresh.

The diagram is a curated camera-capture-to-incident-monitoring architecture, not a dependency graph. Do not add unsupported providers, deployment infrastructure, client data, private URLs, credentials, or components. GPS is simulated, so describe incident coordinates without asserting a production GPS provider.

### Regeneration

1. Update `.archify/architecture-vidds-20261204-120000/candidate.json` and `candidate.es.json` within the evidence boundary. Keep IDs and connections equivalent while localizing labels.
2. Deliver the localized local artifacts:

   ```bash
   node .agents/skills/archify/bin/archify.mjs deliver architecture .archify/architecture-vidds-20261204-120000/candidate.json public/projects/drowsiness-project/vidds-architecture.en.html --quality showcase --json
   node .agents/skills/archify/bin/archify.mjs deliver architecture .archify/architecture-vidds-20261204-120000/candidate.es.json public/projects/drowsiness-project/vidds-architecture.es.html --quality showcase --json
   ```

3. Synchronize `vidds-architecture.svg` and `vidds-architecture.es.svg`. For Spanish, preserve its translated title, labels, and viewBox; apply the English fallback style and an SVG namespace to the extracted main trace SVG.
4. Reapply and review these local artifact adaptations after every regeneration:
   - In `Archify.presentation`, after `next = Boolean(next);`, add `if (!next && active()) return true;`; after `render(active());`, hide the presentation button with `btn.hidden = true;` and `btn.style.display = 'none';`.
   - In `Archify.motionGovernor`, remove persisted `archify-motion` storage, set `readerPaused = false`, and reset with `pageshow` after a bfcache restoration while preserving reduced-motion and visibility controls.
   - Keep the `vidds-visibility` parent-only boolean listener and its `suspend('stage-offscreen')` release behavior, preserving manual pauses.
   - Keep the `vidds-ready` signal. The parent accepts it only from the matching iframe and retains the SVG fallback until a valid signal, including after the eight-second near-viewport timeout.
5. Check both localized routes at desktop and narrow widths: local warning, incident API, MongoDB, STOMP notification, dashboard read path, light/dark theme, local fallback, and Presentation Stage without supporting cards or internal vertical scroll.

Field-test and dashboard posters are local WebPs. The dashboard source frame is 0 seconds; the field-test target is 5 seconds (the observed AVFoundation frame was 4.9716667 seconds). The dashboard crop and white masks protect incident locations, avatars, names, and controls. Re-review masks and confidential information whenever source video or extraction time changes.

## Event Relay

### Evidence boundary

The public source baseline is [`0ac4bf755af858991a19f356f163dbd64b3c3101`](https://github.com/prophet-99/event-relay-backend/tree/0ac4bf755af858991a19f356f163dbd64b3c3101). The observations below come from inspected source and tests, not from executing the backend in this repository.

- `NotificationService.create` flushes a pending notification, adds a pending outbox event, and commits both in one session; database errors roll the session back. The later queue publication is outside that database transaction.
- `OutboxPublishingService.publish_next_pending_event` claims the oldest pending event by committing `PUBLISHING`, invokes the publisher, then separately commits `PUBLISHED`. A crash or publication error after a claim can strand work; a send followed by final-commit failure is another uncertainty window.
- `outbox_publisher_worker.py` creates its own session and invokes the publisher repeatedly, separating publication from HTTP handling.
- The SQS consumer receives at most one message with a one-second wait, validates its envelope, and deletes with the receipt handle. `run_listener_once` deletes successful, already-sent, and not-found messages; it retains delivery-error and already-sending messages. Do not present this as a complete retry policy.
- The notification handler conditionally claims `PENDING` as `SENDING`, increments attempts, commits before the channel strategy, and records `SENT` after it returns. Claims reduce concurrent work but do not establish exactly-once delivery or automatic recovery for work stranded in `PUBLISHING` or `SENDING`.
- Email, SMS, and push strategies print simulated sends. `SENT` is not proof of delivery to a recipient. State-flow documentation mentions retries and failures that the inspected paths do not implement.

### Artifact requirements

Use source-supported localized candidates and local HTML/SVG fallbacks under `public/projects/event-relay-project/`. The diagram must visibly show the API and PostgreSQL transaction containing notification and outbox records, a separate publisher that claims work and sends it to SQS, a separate consumer that dispatches notification processing, state updates, and the terminal simulated-channel boundary.

Do not draw direct API-to-SQS publishing, an outbox as an independent broker, guaranteed retries or exactly-once delivery, or unimplemented SNS, EventBridge, Lambda, DynamoDB Streams, real providers, or professional-system components. LocalStack may be described as local SQS emulation, not a production hop.

For both locales, keep the local presentation lock, default-live motion with reduced-motion support, offscreen suspension, manual-pause preservation, bfcache reset, readiness signal, and static-fallback behavior equivalent to VIDDS. Reuse the existing stage bridge message names for compatibility unless an approved specification changes them. Record the actual candidates, commands, source revision, exports, and any local changes only after verification.

The five conceptual visuals are `consistency-problem.webp`, `sqs-adapter.webp`, `notification-strategy.webp`, `aws-serverless-evolution.webp`, and `showcase.webp`. The Spanish route uses the matching `.es.webp` artwork for the two annotated diagrams. Both editions share the same icons, coordinates, and dimensions. Captions and alternative text follow the page locale and identify the conceptual relationship without inventing a dashboard, a real delivery provider, client identity, or delivery guarantee. `showcase.webp` is 1672 × 941 pixels and 75,788 bytes; it keeps its person, phone, and supporting infrastructure inside the central safe area for the listing card crop. Review the listing cover crop at mobile size whenever the asset changes.

### Professional context, AWS CDC, and image provenance — 2026-12-07

Event Relay is a focused public implementation of transactional-outbox and worker mechanisms the author implemented at larger scale for an anonymous visa application serving a European government entity. The public repository remains the source-pinned PostgreSQL/SQS/LocalStack implementation described above; Lambda, DynamoDB, and DynamoDB Streams are not implemented in this public repository and remain absent from the local interactive implementation diagram.

[AWS Prescriptive Guidance for the transactional outbox pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) documents a CDC alternative in which DynamoDB item changes are captured by DynamoDB Streams and a Lambda associated with the stream processes new records. That reference explains the later professional evolution conceptually; it does not establish an undisclosed production topology or alter the relational outbox implementation evidenced by this repository.

| Asset | Purpose | Provenance |
| --- | --- | --- |
| `consistency-problem.webp` | Show a failed publication after a separate save, then compare it with the shared PostgreSQL commit or rollback. | Original pictograms and numbered arrows rendered to 1280 × 1076 WebP by `scripts/render-event-relay-illustrations.mjs`. |
| `sqs-adapter.webp` | Trace `publish(event)` through the configured adapter and its `SendMessage` call to Amazon SQS. | Original pictograms and numbered arrows rendered to 1280 × 980 WebP by the same script. |
| `notification-strategy.webp` | Explain simulated email, SMS, and push strategy selection. | Legacy conceptual asset. Legacy asset provenance was not recorded; retain its source-grounded caption and do not claim a generator, model, or prompt that the repository cannot evidence. |
| `aws-serverless-evolution.webp` | Show the later professional AWS evolution: DynamoDB → DynamoDB Streams → Lambda. | Generated with OpenAI ImageGen through the Codex built-in image tool on 2026-12-07, then converted locally to WebP with `cwebp` 1.6.0 at quality 88. Brief: dark navy editorial illustration, recognizable DynamoDB, DynamoDB Streams, and AWS Lambda service symbols, directional flow, no client names, no dashboard, and an explicit “not implemented in this public repository” boundary. |
| `showcase.webp` | User-centered listing cover for the public implementation. | Generated with OpenAI ImageGen through the Codex built-in image tool on 2026-12-08, then converted locally to WebP with `cwebp` 1.6.0 at quality 88. Brief: white background and blue-gray user-centered notification scene, with a database, queue, and person receiving a push notification on a phone. It uses no text, labels, logos, or technical arrows; it is a cover image, not an implementation diagram, and contains no AWS serverless services, dashboards, client identity, or real delivery claim. |

The two annotated illustrations follow the numbered-arrow and component-icon conventions in the [AWS transactional outbox reference diagrams](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html#using-an-outbox-table-with-a-relational-database). Regenerate them with `node scripts/render-event-relay-illustrations.mjs` and independently installed Playwright/Chromium and `cwebp`. Pass `en` or `es` to regenerate only one language. Set `PLAYWRIGHT_MODULE` to an external Playwright module path or `CHROMIUM_EXECUTABLE` to a specific browser binary when needed. The portfolio build consumes the checked-in WebP assets.

### Storytelling amendment validation — 2026-12-07

The amended case study now identifies Event Relay as a public implementation derived from the author's professional work, while maintaining the anonymized visa-application context. The new AWS visual is adjacent to the later-evolution narrative and labels its Lambda/DynamoDB/DynamoDB Streams flow as contextual rather than repository code. Both localized content blocks preserve the same IDs and order; the local interactive diagram remains the PostgreSQL/SQS/worker implementation and excludes AWS evolution components.

Under Node.js 18.20.8 and pnpm 10.33.0, the updated `pnpm test` passed all 55 tests. The production build completed and generated `/projects/event-relay/` and `/es/proyectos/event-relay/`. It retained the existing sandbox Vite WebSocket `EPERM` diagnostic, three pre-existing `server.js` hints, and CSS minification warning; none prevented the static build.

### Presentation amendment validation — 2026-12-08

The Event Relay project card now uses the user-centered notification cover, while the project badges emphasize only Python, FastAPI, PostgreSQL, Amazon SQS, LocalStack (AWS), and Docker. FastAPI and Docker use local SVG marks sourced from the installed Archify pinned brand catalogue (Simple Icons 16.28.0); no runtime icon request is made. Both localized interactive viewers remove the visible `Code analysis` entry point and dialog while retaining their local presentation, zoom, pan, theme, motion, and fallback behavior.

Under Node.js 18.20.8 and pnpm 10.33.0, `pnpm test` passed all 57 tests and `pnpm build` completed. Browser emulation inspected both localized Event Relay routes at `127.0.0.1:4321`: the cover loaded at 1672 × 941 intrinsic pixels, the six selected badges were present, and neither localized iframe exposed the removed Code analysis controls.

### Regeneration and privacy check — 2026-12-07

Reproduce the base localized HTML from the retained candidates against the matching public evidence checkout, not the portfolio checkout:

```bash
node .agents/skills/archify/bin/archify.mjs deliver architecture .archify/architecture-event-relay-20261207-000000/candidate.json /private/tmp/event-relay-architecture.en.reproduced.html --repo-root /private/tmp/event-relay-evidence --quality showcase --json
node .agents/skills/archify/bin/archify.mjs check /private/tmp/event-relay-architecture.en.reproduced.html --json --require-provenance
node .agents/skills/archify/bin/archify.mjs deliver architecture .archify/architecture-event-relay-20261207-000000/candidate.es.json /private/tmp/event-relay-architecture.es.reproduced.html --repo-root /private/tmp/event-relay-evidence --quality showcase --json
node .agents/skills/archify/bin/archify.mjs check /private/tmp/event-relay-architecture.es.reproduced.html --json --require-provenance
```

The matching checkout must be at `0ac4bf755af858991a19f356f163dbd64b3c3101` with origin `https://github.com/prophet-99/event-relay-backend.git`; Archify correctly rejects the portfolio checkout because its origin is different. Both repeated delivery and strict checks passed all nine structural checks, with verified provenance and the same source revision. Reapply the documented local presentation, motion, visibility, and ready-signal adaptations before replacing the public artifacts; also regenerate the two local SVG fallbacks from the retained candidates.

The public HTML and candidate scan found no credentials, private paths, client data, or external runtime scripts/iframes. The artifact contains public source-evidence links and bundled-font/license attribution URLs, which are not runtime dependencies. Archify's own Chrome `browser-check` could not complete in this sandbox because its DevTools read pipe ended while Chrome remained running; its validate, deliver, and strict check gates passed, and the portfolio routes were instead checked through the integrated browser emulation above. Do not represent that fallback as a successful Archify browser-check.

### Automated contract check — 2026-12-07

Under Node.js 18.20.8 and pnpm 10.33.0, the final `pnpm test` passed all 52 tests. The focused Event Relay test verifies both localized HTML artifacts and the shared Architecture Stage contract: local `allow-scripts` sandboxing, local SVG fallback, source-checked `vidds-ready`/`vidds-visibility` bridge, eight-second readiness handling, offscreen suspension, default non-persisted reader pause, and the absence of an external iframe/script host or unsupported SNS, EventBridge, Lambda, or DynamoDB Streams nodes.

The build reported the sandbox-blocked Vite WebSocket listener on `0.0.0.0:24678`, three pre-existing `server.js` TypeScript hints, and an existing CSS-minification warning; Astro still completed with zero errors. This is static/automated evidence only, not browser-behavior proof; the browser-emulation tasks remain required.

### Browser-emulation navigation check — 2026-12-07

In the integrated Playwright emulation environment (Chrome 158.0.0.0, 1200 × 919 CSS pixels, light theme, default motion), the production preview opened at both `/projects/event-relay/` and `/es/proyectos/event-relay/`. The localized project listings exposed one `View case study` / `Ver caso de estudio` activation each, and each opened the corresponding localized route directly without an intermediate or blank page. Both routes exposed the same six ordered narrative blocks, three conceptual narrative illustrations, localized architecture diagram, cover, repository link, and unavailable preview state. The inspected cover crop remained a conceptual backend flow, not an application screenshot; `LocalStack (AWS)` appears with Python and PostgreSQL as the local AWS/SQS emulator tag.

The browser reported a sandboxed-iframe autofocus warning from the generated Archify artifact on each fresh navigation. Its `allow-scripts` sandbox intentionally gives the iframe a distinct origin; the warning did not prevent route navigation, accessible diagram content, or page controls. It remains recorded for the later interaction checks rather than being treated as a native-browser result.

### Browser-emulation stage check — 2026-12-07

At the visible stage anchor, the English light-theme artifact exposed `Live`, manual pause/resume, and zoom controls; a zoom action changed the exposed value from 100% to 125%. A manual pause remained `Still` after leaving the stage anchor and returning. Changing the portfolio theme to dark reloaded the local viewer as dark and restored the fresh live default. In Spanish dark mode, the localized controls exposed the same live state. Two screenshots 13 seconds apart had different content hashes while animation was live; an in-stage pointer drag was accepted, and visual inspection showed the bounded stage without redundant support cards or internal vertical scroll.

Reduced-motion emulation disabled automatic motion on fresh English and Spanish loads (`Motion paused by reduced-motion preference` / `Animación pausada por la preferencia de movimiento reducido`). Removing that preference restored live motion on a fresh load. A manually paused Spanish viewer remained `Reanudar animación` after reduced motion was enabled and then removed, preserving the reader's choice. This is Chrome emulation evidence only; the focused automated checks continue to cover the source-level bridge and presentation lock.

### Browser-emulation readiness and failure check — 2026-12-07

In Chrome emulation against the production preview, both localized routes retained their localized SVG fallback while a routed HTML artifact was missing or never emitted the ready message. The English route still displayed the fallback after the eight-second deadline; a later valid `vidds-ready` signal from the matching iframe replaced it with the viewer. The Spanish route retained its Spanish SVG when its local HTML artifact returned `404`. After a successful viewer load, a theme-triggered reload was also observed to reset readiness before accepting the current iframe's next valid ready signal.

The static contract is deliberately JavaScript-independent: both built localized routes contain the SVG image before the iframe, and the fallback is only hidden by the `iframe[data-ready="true"] + .architecture-stage__fallback` rule. The focused test suite checks that initial visibility rule, source-window validation, the eight-second deadline, a late valid signal, and a near-viewport reload's new deadline. The integrated-browser interface available for this work cannot create a JavaScript-disabled context or intercept network requests; the disabled-JavaScript case is therefore evidenced by the emitted static markup and CSS contract, not presented as a direct browser observation. This remains emulated coverage, not native-browser or physical-device proof.

### Browser-emulation re-entry and history check — 2026-12-07

At the English production-preview route, a reader pause changed the artifact from `Live` to `Still`. A direct refresh restored `Live`. After navigating to the CIMA case study and using browser Back, the first accessibility snapshot still contained the prior `Still` text while the restoration completed; a subsequent direct frame inspection showed `Live`. No browser errors were emitted. This is consistent with a history restoration, but the integrated browser does not expose the `pageshow.persisted` value, so it is not asserted as proof of a real BFCache event.

The artifact's isolated automated check separately invokes its persisted `pageshow` handler and verifies that it calls `setPaused(false)`. The reader pause is not stored in local or session storage. The earlier scroll-out/scroll-in observation retained a manual pause as intended; reload and history re-entry restored the fresh default.

### Browser-emulation mobile and tablet check — 2026-12-07

Using the integrated Chrome emulation viewport override, the Event Relay route was inspected at 390 × 844 and 768 × 920 CSS pixels in English and Spanish, each in light and dark theme (eight route/theme/viewport combinations). Every measurement reported document scroll width below the viewport width: 375px at the 390px override and 753px at the 768px override. The 768px stage viewport measured 721px wide; it retained its iframe and reserved media space in both themes. At 390px, the English and Spanish listing cover each measured 343 × 224px from the intrinsic 1672 × 941 WebP and retained their localized alternative text. Spanish mobile exposed the localized zoom control and it changed from 100% to 125%.

This is responsive browser-emulation evidence only. It does not claim native mobile-device or browser-engine coverage.

### Browser-emulation desktop and VIDDS regression check — 2026-12-07

At 1280 × 900 and 1440 × 960 CSS pixels, Event Relay was inspected in English and Spanish, light and dark themes (eight desktop route/theme/viewport combinations). Its article and architecture-stage widths remained 896px (the shared 56rem bound), with left offsets of 184.5px at 1280px and 264.5px at 1440px. Document scroll widths were 1265px and 1425px respectively, so no horizontal page overflow was observed.

At 1440px, the existing English VIDDS case study retained its one local architecture stage, 896px article width, native MathML formula, one project-route link, and its two local video posters: `frontend-tracker-poster.webp` and `vidds-demo-poster.webp`. This is emulated browser coverage, not a claim about native desktop-browser compatibility.

### About Me portrait baseline — 2026-12-07

The original `/me.webp` is 800 × 1067px. In integrated Chrome emulation, `AboutMe.astro` rendered it as a square `269.05 × 269.05px` at 1280px desktop and 390px mobile in both English and Spanish, with no horizontal overflow. Computed styles reported `aspect-ratio: 1 / 1`, `object-fit: cover`, and `flex-shrink: 1`; at desktop the parent measured 896 × 388.5px. The reported small-portrait discrepancy could not be reproduced in the specified emulation, so no source correction was made. The `h-full`/intrinsic-size combination remains an investigation anchor rather than a confirmed defect.

On 2026-12-08, a separate Playwright check of the production build reproduced the issue in WebKit 27.2. At a 1280px viewport, the Spanish portrait initially measured 92 × 92 CSS px in WebKit and 256 × 256 CSS px in Chromium 151.0.7922.34. Within the desktop flex row, replacing the percentage height with automatic height or disabling flex shrink each restored the expected size in the probe. The component now uses automatic height and a non-shrinking square portrait. In the corrected build, both engines measured 256 × 256 CSS px without horizontal page overflow at 320, 390, 768, 1280, and 1440px in both locales and themes with reduced motion. All 57 tests passed and the production build completed under Node.js 18.20.8 and pnpm 10.33.0.

RF-39 is satisfied by the preserved Chrome presentation at the matching emulated viewports. A speculative class change would risk altering the intended appearance without evidence, so the minimal confirmed correction is no source change.

### Consolidated desktop emulation coverage — 2026-12-07

The integrated Chrome emulation environment covered 768px, 1280px, and 1440px desktop/tablet widths across both Event Relay locales and light/dark themes. It included direct localized navigation, local fallback/ready behavior, zoom and pan controls, live/reduced motion, manual pause, reload/history restoration, and the About Me portrait baseline. The diagrams remained local iframe/SVG pairs; no unresolved desktop failure was observed. These results remain emulated coverage only.

### Consolidated motion and fallback coverage — 2026-12-07

Both locales and both themes were exercised with default and reduced motion. Default motion progressed, reduced motion paused it, and a reader pause survived preference changes until a fresh load. Missing, never-ready, late-ready, and theme-reload paths retained the localized SVG until a matching ready signal. No required motion or fallback combination remains unverified within the available emulation surface; JavaScript-disabled behavior is covered by static SSR/CSS contract evidence as noted above.

### Consolidated mobile emulation coverage — 2026-12-07

At the 390px mobile override, both localized listings and case-study routes were checked in light and dark themes. Primary navigation, localized stage zoom, local SVG fallback presence, responsive conceptual cover crop, motion/fallback behavior, and the 269.05px square portrait all remained functional without horizontal overflow. These are direct integrated-browser emulation observations, not physical-phone validation.

## RF evidence matrix — 2026-12-07

| RF | Evidence | Result |
| --- | --- | --- |
| RF-1 | Localized content/parity tests; navigation inspection | Pass |
| RF-2 | Professional-implementation narrative test and bilingual editorial review | Pass |
| RF-3 | Anonymous European-government visa-application narrative test and editorial review | Pass |
| RF-4 | Public source claim inventory and narrative | Pass |
| RF-5 | `NotificationService.create` evidence and narrative | Pass |
| RF-6 | Source claim inventory, diagram, and content tests | Pass |
| RF-7 | Local HTML/SVG assets, Archify checks, stage inspection | Pass |
| RF-8 | Content/diagram tests and source inspection | Pass |
| RF-9 | Publisher/consumer source evidence and narrative | Pass |
| RF-10 | Consumer/handler source evidence and narrative | Pass |
| RF-11 | Exact-once limitation assertions | Pass |
| RF-12 | Intermediate-state limitation inventory | Pass |
| RF-13 | Verified-versus-declared behavior review | Pass |
| RF-14 | Trade-off narrative review | Pass |
| RF-15 | AWS professional-context narrative, official CDC reference, and provenance test | Pass |
| RF-16 | Local implementation-diagram exclusion and separate AWS visual contract tests | Pass |
| RF-17 | Editorial review for no fabricated metrics | Pass |
| RF-18 | One-activation localized navigation check | Pass |
| RF-19 | Block-ID/order parity tests and route inspection | Pass |
| RF-20 | Catalog/media/alt-text tests and route inspection | Pass |
| RF-21 | Stage presentation inspection | Pass |
| RF-22 | Live-motion emulation observation | Pass |
| RF-23 | Pause, scroll, and reload observations | Pass |
| RF-24 | Reduced-motion emulation observation | Pass |
| RF-25 | Refresh/back observation; isolated persisted `pageshow` test | Pass with BFCache observation limit |
| RF-26 | Theme-reload stage observation | Pass |
| RF-27 | Localized fallback browser cases; SSR/CSS contract for disabled JS | Pass with JS-disabled emulation limit |
| RF-28 | Eight-second and late-ready checks | Pass |
| RF-29 | Retained candidates and documented local regeneration | Pass |
| RF-30 | Local-only workflow and authorization boundary review | Pass |
| RF-31 | Public artifact/candidate privacy scan | Pass |
| RF-32 | Pinned revision and source-link inventory | Pass |
| RF-33 | Media placement tests and route inspection | Pass |
| RF-34 | 56rem desktop measurements and layout tests | Pass |
| RF-35 | Distinct WebP asset tests and visual inspection, including recognizable AWS evolution asset | Pass |
| RF-36 | Listing-cover tests and mobile crop inspection | Pass |
| RF-37 | Conceptual captions, generated-image provenance, and editorial review | Pass |
| RF-38 | Localized captions/alt-text tests | Pass |
| RF-39 | Matching viewport portrait measurements | Pass |

Known limitations: Chrome emulation is not physical-device or native-browser proof; the browser surface cannot disable JavaScript or expose `pageshow.persisted`; Archify's internal Chrome browser-check failed due the sandbox DevTools pipe, while its validate, delivery, and strict structural checks passed.
