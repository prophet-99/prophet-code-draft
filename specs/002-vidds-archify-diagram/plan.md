# Plan 002 — VIDDS Archify Diagram

## Objective and constraints

Deliver a verified bilingual VIDDS architecture narrative and a locally served interactive Archify diagram inside the existing case study. Preserve the current Astro, TypeScript, Tailwind, routing, case-study block model, runtime versions, and interface design. Use Archify only as a non-persistent local trial; do not install it globally, connect GitHub, create a GitHub App, create or store tokens, alter permissions, publish externally, or add a third-party embed. Event Relay and the home page remain out of scope.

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
