# Spec 003 — Event Relay Case Study

## Context and objective

Create a bilingual portfolio case study presenting Event Relay as a smaller-scale public implementation that demonstrates mechanisms the author implemented at larger scale for a visa application serving a European government entity. The transactional outbox is the central narrative: explain the consistency problem, the implemented solution, its operational limits, and the engineering judgment behind the trade-offs. The entity and platform remain anonymous. Its later AWS evolution is professional context, not functionality attributed to this repository. Reuse the final VIDDS case-study experience for a concise, evidence-backed narrative and an interactive Archify diagram. The public evidence baseline is [Event Relay revision 0ac4bf755af858991a19f356f163dbd64b3c3101](https://github.com/prophet-99/event-relay-backend/tree/0ac4bf755af858991a19f356f163dbd64b3c3101), inspected for this draft; implementation planning must trace claims to source and reconcile documentation with executable behavior.

The clarified scope also includes correcting the existing About Me portrait-size discrepancy between Safari and Chrome, preserving the current Chrome appearance. Reuse the Archify procedure documented by specification 002 in [the consolidated architecture guide](../../docs/architecture/README.md).

## Users / actors

- Technical recruiters evaluating the author's backend engineering judgment.
- Engineers reviewing consistency, asynchronous processing, failure boundaries, and delivery semantics.
- English- and Spanish-speaking portfolio visitors.
- The maintainer updating the case study against the public project.

## User stories

- H1: As a recruiter, I want to understand the author's contribution and motivation without needing internal client information.
- H2: As an engineer, I want to understand why the transactional outbox was chosen and which guarantees the implementation actually provides.
- H3: As a visitor, I want a concise narrative supported by an interactive diagram rather than repeated text or a dependency graph.
- H4: As the maintainer, I want source-traceable claims and reproducible local diagram artifacts.

## Functional requirements (EARS acceptance criteria)

- RF-1: WHEN a visitor opens the Event Relay case study, THE SYSTEM SHALL present problem, architecture, technical decisions, trade-offs, and results or learning in that order.
- RF-2: THE SYSTEM SHALL identify Event Relay as a smaller-scale public implementation that demonstrates mechanisms the author implemented professionally at larger scale.
- RF-3: THE SYSTEM SHALL describe the professional origin only as a visa application for a European government entity, without naming the entity, client, or platform.
- RF-4: THE SYSTEM SHALL explain the inconsistent outcomes possible when saving notification work and publishing it are independent operations.
- RF-5: THE SYSTEM SHALL explain the implemented shared transaction that records notification work and its publication intent together.
- RF-6: THE SYSTEM SHALL distinguish the responsibilities of the request handler, outbox publisher, and delivery consumer.
- RF-7: THE SYSTEM SHALL present the source-verified operational flow in a locally served interactive Archify diagram.
- RF-8: THE SYSTEM SHALL identify the currently implemented delivery-channel behavior as simulated.
- RF-9: THE SYSTEM SHALL explain the implemented state transitions independently for publication and notification processing.
- RF-10: THE SYSTEM SHALL describe the conditions under which consumed messages are acknowledged or retained according to the verified implementation.
- RF-11: THE SYSTEM SHALL explain the limits of duplicate handling without claiming exactly-once external delivery.
- RF-12: THE SYSTEM SHALL identify crash windows and the absence of verified automatic recovery for work left in intermediate states.
- RF-13: THE SYSTEM SHALL distinguish implemented retry behavior from declared states or intended behavior without an executable recovery path.
- RF-14: THE SYSTEM SHALL explain the operational costs of asynchronous processing, including delayed completion and worker supervision.
- RF-15: THE SYSTEM SHALL identify the professional system's subsequent evolution toward AWS Lambda, DynamoDB, and DynamoDB Streams as context outside this repository's implemented capabilities.
- RF-16: THE SYSTEM SHALL keep Lambda, DynamoDB, and DynamoDB Streams out of the implementation diagram while presenting their conceptual evolution separately and accurately.
- RF-17: THE SYSTEM SHALL distinguish measured outcomes from qualitative learning without inventing production traffic, latency, throughput, or reliability metrics.
- RF-18: WHEN a visitor selects the Event Relay case-study link once, THE SYSTEM SHALL open the case study in the active locale.
- RF-19: WHEN a visitor opens either supported locale, THE SYSTEM SHALL provide equivalent narrative content with matching block identifiers and order.
- RF-20: THE SYSTEM SHALL provide localized project metadata and accessible media descriptions.
- RF-21: THE SYSTEM SHALL present the interactive diagram within the case-study content area in presentation mode without redundant supporting cards.
- RF-22: WHEN a newly opened diagram becomes visible, THE SYSTEM SHALL start its flow animation unless reduced motion is requested.
- RF-23: WHEN a visitor pauses diagram animation, THE SYSTEM SHALL retain that pause until the artifact reloads or the visitor resumes it.
- RF-24: WHILE reduced motion is requested, THE SYSTEM SHALL keep automatic diagram animation paused.
- RF-25: WHEN the diagram reloads or the visitor re-enters the case study, THE SYSTEM SHALL restore the default presentation and motion settings subject to reduced motion.
- RF-26: WHEN the visitor changes the portfolio theme, THE SYSTEM SHALL display the diagram in the matching theme.
- RF-27: IF scripting is disabled or the interactive artifact cannot become ready, THEN THE SYSTEM SHALL display a localized static diagram fallback.
- RF-28: WHILE an interactive artifact has not signaled readiness, THE SYSTEM SHALL keep its localized fallback visible even after the eight-second readiness deadline.
- RF-29: THE SYSTEM SHALL provide documented regeneration instructions using Archify's non-persistent trial.
- RF-30: IF Archify use requires new account permissions, credentials, repository authorization, or external publication, THEN THE SYSTEM SHALL stop that integration pending explicit user authorization.
- RF-31: THE SYSTEM SHALL exclude client identifiers, private infrastructure details, private URLs, credentials, and personal data from published content.
- RF-32: THE SYSTEM SHALL retain source-revision evidence for technical claims in the case-study maintenance documentation.
- RF-33: THE SYSTEM SHALL place each explanatory visual beside or immediately after the narrative it supports.
- RF-34: THE SYSTEM SHALL keep the case-study headings and descriptions left-aligned within a consistent content width.
- RF-35: THE SYSTEM SHALL include at least three distinct generated conceptual illustrations within the case-study narrative in addition to the interactive architecture diagram and its fallback, including a conceptual AWS evolution visual with recognizable Lambda, DynamoDB, and DynamoDB Streams symbols.
- RF-36: THE SYSTEM SHALL display a fourth distinct generated image as the Event Relay cover in the localized project listing.
- RF-37: THE SYSTEM SHALL identify generated conceptual illustrations as illustrations rather than screenshots of implemented software.
- RF-38: THE SYSTEM SHALL provide localized alternative text and conceptual captions for the three narrative illustrations.
- RF-39: WHEN a visitor views the About Me portrait at matching emulated desktop and mobile viewports, THE SYSTEM SHALL display the portrait with the intended dimensions and proportions of the existing Chrome presentation.

## Non-functional requirements

- Preserve the final VIDDS visual language and shared maximum 56rem detail width, including narrative, header, resources, and media. This authorizes applying that experience to Event Relay, not redesigning unrelated pages.
- Keep technical descriptions concise and avoid repeating diagram explanations in separate cards. Use mechanisms, evidence, and limitations to demonstrate engineering judgment rather than asserting a seniority label.
- Keep English and Spanish routes, metadata, structure, diagram labels, and alternative text equivalent.
- Deliver the four generated images as optimized local WebP assets with reserved dimensions and responsive rendering. Keep essential explanations in accessible page text rather than embedding them only in raster images.
- Prioritize image quality and use the measured sizes of existing project WebP images as the optimization reference rather than imposing a fixed 250 KB limit. Record that comparison and the final sizes; no fixed HTML size budget was approved.
- Verify the Event Relay experience through the integrated browser's emulation environment at desktop and mobile viewports, recording its engine/version and the emulated conditions. This is emulated browser coverage, not a claim of validation on physical devices or named native browsers.
- The About Me correction is limited to portrait sizing and proportions in both locales and themes; preserve the current Chrome appearance, portrait asset, text, and surrounding design. Compare matching emulated viewport dimensions rather than expecting identical rendering across different screen sizes.
- Give the narrative visuals distinct explanatory purposes: compare independent writes without an outbox against the shared transaction and asynchronous publisher with an outbox; explain how the publisher port and SQS adapter separate responsibilities; show the strategy selection for simulated email, SMS, and push; and explain the later professional AWS evolution with a conceptual, recognizable Lambda, DynamoDB, and DynamoDB Streams visual. The AWS evolution visual must not imply that these services run in this repository. Use source-backed labels and flows, not decorative abstraction; do not imply real channel delivery.
- Use a coherent visual style for the narrative illustrations and listing cover. Avoid fabricated dashboards, delivery confirmations, production metrics, identifiable documents, and client branding. The cover represents the backend concept rather than an application screen.
- Serve interactive artifacts and localized SVG fallbacks locally without runtime requests to an external diagram host. Defer interactive loading until needed; the narrative must remain usable without scripting.
- Keep presentation bounded to the article, with usable zoom, pan, inspection, and pause controls. Presentation-exit actions must not reveal redundant supporting cards.
- Use an eight-second readiness deadline near the viewport, restarted for every artifact reload, including theme changes.
- The deadline marks a load as delayed; it must not remove the fallback. A valid late readiness signal replaces the SVG with the interactive diagram.
- Default motion is live unless the device/browser requests reduced motion. Respect changes to that preference during the visit without erasing a manual pause; when reduced motion ceases, the existing manual-pause choice remains authoritative until reload or re-entry.
- Verify responsive layout at 390px, 768px, 1280px, and 1440px with no horizontal page overflow. Reserve media space to prevent diagram-related layout shifts.
- Provide keyboard-accessible controls and localized accessible descriptions; autoplay must respect reduced-motion preferences.
- Preserve static routing, existing dependency versions, Node 18.20.8, and pnpm 10.33.0.
- Run `pnpm test` and then `pnpm build` after each implementation task. Keep disposable browser outputs out of Git.

## Edge cases

- Repository documentation describes behavior that the pinned source does not implement: source behavior takes precedence and the discrepancy must be recorded before drafting the public claim.
- A publication succeeds but its completion cannot be recorded, or a worker stops after claiming work: explain the failure boundary without promising automatic recovery.
- Duplicate messages, an already-processing notification, and an already-completed notification may produce different acknowledgment behavior.
- Channel strategies simulate delivery: completing their execution must not be presented as confirmed delivery to a real recipient.
- The backend has no verified dashboard: the project-listing cover must remain conceptual rather than imply an implemented user interface.
- The artifact is missing, never initializes, initializes late, or reloads after a theme change: keep fallback and readiness behavior consistent with VIDDS.
- Reuse the documented non-persistent Archify procedure from specification 002; tool unavailability does not authorize replacing Archify, publishing externally, or treating a required asset as complete.
- Browser engines can size the existing portrait differently at the same viewport; reproduce the reported behavior where possible in the emulation environment, apply only an evidence-backed correction, and verify the responsive layout at mobile width.
- Reload, history restoration, locale changes, and scrolling must not preserve stale preferences or override a manual pause within the same artifact instance.
- The professional system's later AWS evolution must not be confused with the public implementation or described with confidential topology details.

## Out of scope

- Changes to the Event Relay backend, including implementing recovery, retries, real delivery providers, or serverless migration.
- Connecting the portfolio to a live notification service or provisioning cloud resources.
- Presenting Lambda, DynamoDB, or DynamoDB Streams as implemented public-repository components. Their mention and conceptual visual are limited to the author-approved professional context.
- Naming the original platform, client, public authority, or internal infrastructure.
- Unverified production metrics, exactly-once claims, or blanket claims of loss-free delivery.
- New home-page diagrams, raw dependency graphs, or a redesign of existing case studies. The only additional existing-home-page correction is the explicitly authorized About Me portrait sizing fix.
- Global or permanent Archify installation, external diagram hosting, GitHub App installation, tokens, or permission changes.
- Dependency upgrades, runtime changes, unrelated refactors, push, or deployment.

## Completion criteria

- RF-1 through RF-39 have a requirement-by-requirement evidence matrix distinguishing automated tests, source inspection, and manual browser checks.
- At least four distinct generated WebP images are delivered: three placed alongside the relevant case-study content and one used as the project-listing cover, with equivalent accessible descriptions in both locales.
- The public narrative and diagram match the pinned source, including simulated channels and known recovery limitations.
- The English and Spanish case studies are reachable from their localized project entries and preserve VIDDS presentation consistency.
- Browser verification covers both locales, themes, specified viewport widths, default motion, manual pause, reduced motion, fallback failures, and reload/history behavior.
- Compatibility evidence identifies the integrated browser engine/version, viewports, locale, theme, motion state, and portrait comparison. It is explicitly reported as emulated coverage rather than native-browser or physical-device evidence.
- Maintenance documentation records source references, diagram regeneration, and limitations without committing disposable browser outputs.
- `pnpm test` followed by `pnpm build` succeeds under the required runtime; warnings or verification limits are reported explicitly.
- Delivery uses a separate Conventional Commit for Event Relay; no push or deployment occurs without explicit authorization.

## Open questions

- The six clarification topics have been incorporated: reference-based WebP optimization, emulated-browser compatibility and About Me portrait sizing, persistent fallback after timeout, approval status, reduced-motion defaults, and reuse of the documented VIDDS Archify procedure.
- The user approved implementation and authorized integrated-browser emulation in place of physical-device and named-native-browser checks.
