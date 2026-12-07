# Spec 002 — VIDDS Archify Diagram

## Context and objective

The VIDDS case study already presents a thesis prototype for driver-drowsiness detection, but it does not yet offer a concise architecture view for technical recruiters and engineers. This iteration will add a source-grounded, bilingual architecture narrative and a locally served interactive Archify-generated diagram so visitors can explore the system flow without adding dependency maps or visual clutter to the home page. The diagram will be presented as its own Architecture Stage, rather than as a nested portfolio card, and will enter Archify's native Presentation Stage inside that local frame so the diagram receives the available space without showing Archify's supporting cards. A local static image will remain available when the interactive view cannot run. Archify will be evaluated and used only through a non-persistent local trial; no GitHub connection, external publication, token, or GitHub App authorization is part of this scope.

## Users / actors

- Public portfolio visitors evaluating Full Stack Developer and AI Engineer experience.
- Technical recruiters and engineers reviewing the VIDDS case study.
- Portfolio maintainer updating the documented VIDDS architecture and its exported diagram.

## User stories

- H1: As a technical portfolio visitor, I want to see a concise, source-grounded VIDDS architecture diagram so that I can understand the system flow without interpreting raw repository dependencies.
- H2: As a portfolio maintainer, I want the diagram to be locally served and reproducible from Archify so that the public case study remains private, stable, and maintainable.

## Functional requirements (EARS acceptance criteria)

- RF-1: WHEN a visitor opens the English VIDDS case study, THE SYSTEM SHALL present the problem, architecture, technical decisions with their trade-offs, and result or learning as narrative sections.
- RF-2: WHEN a visitor opens the Spanish VIDDS case study, THE SYSTEM SHALL present content equivalent to the English VIDDS case study with matching section identifiers and order.
- RF-3: THE SYSTEM SHALL present a locally served interactive architecture diagram in the VIDDS case study.
- RF-4: THE SYSTEM SHALL provide localized descriptive alternative text and a localized static SVG fallback for the VIDDS architecture diagram.
- RF-5: THE SYSTEM SHALL show only VIDDS components and flows supported by existing portfolio content or verified public project evidence.
- RF-6: THE SYSTEM SHALL represent the documented VIDDS flow from camera and device processing through incident reporting, persistence, alerting, and the monitoring interface.
- RF-7: THE SYSTEM SHALL not display a raw dependency graph or add the VIDDS architecture diagram to the home page.
- RF-8: WHERE a visitor uses a narrow viewport, THE SYSTEM SHALL preserve the diagram’s legibility without horizontal page overflow.
- RF-9: THE SYSTEM SHALL serve the interactive diagram and its static fallback as local assets without requiring a third-party embed at page-view time.
- RF-10: IF the Archify evaluation requires a GitHub App, repository connection, token, changed GitHub permissions, or external publication, THEN THE SYSTEM SHALL not perform that integration and SHALL report the exact authorization required before proceeding.
- RF-11: THE SYSTEM SHALL retain a documented regeneration path for the localized interactive VIDDS diagram using Archify’s non-persistent local trial.
- RF-12: THE SYSTEM SHALL not expose confidential client information, infrastructure details, secrets, private URLs, or credentials in the case study or diagram.
- RF-13: WHEN a visitor changes the portfolio color theme, THE SYSTEM SHALL load the locally served interactive diagram in the matching color theme.
- RF-14: WHERE the interactive diagram is available, THE SYSTEM SHALL present it as an Architecture Stage without an additional portfolio-card title, caption, or nested visual chrome.
- RF-15: WHEN a visitor opens an interactive VIDDS diagram, THE SYSTEM SHALL request the local Archify artifact in its native Presentation Stage.
- RF-16: WHERE the local Archify artifact is in Presentation Stage, THE SYSTEM SHALL not show Archify's supporting cards below the diagram.
- RF-17: THE SYSTEM SHALL not render a separate VIDDS trade-offs callout after the architecture diagram.
- RF-18: WHERE a visitor views VIDDS on a desktop viewport, THE SYSTEM SHALL provide a wider article layout with distinct readable-text and full-width media areas.
- RF-19: THE SYSTEM SHALL remove duplicate explanations while retaining the thesis motivation, system operation, detection formula, tools, prototype construction and components, technical decisions and trade-offs, real-vehicle validation, result, and learning.
- RF-20: THE SYSTEM SHALL place the VIDDS detection, hardware, monitoring, and field-validation visuals immediately after their corresponding explanation.
- RF-21: THE SYSTEM SHALL retain all images currently displayed in the VIDDS case study.
- RF-22: WHEN a VIDDS video has not started playback, THE SYSTEM SHALL display a representative local poster image.
- RF-23: WHEN a visitor activates the VIDDS case-study link once, THE SYSTEM SHALL navigate to the localized case study without requiring another activation.
- RF-24: WHEN a newly opened interactive VIDDS diagram becomes visible, THE SYSTEM SHALL start its flow animation without visitor activation unless reduced motion is requested.
- RF-25: WHEN a visitor pauses the diagram animation, THE SYSTEM SHALL keep it paused until the diagram is reloaded or the visitor resumes it.
- RF-26: WHILE the visitor requests reduced motion, THE SYSTEM SHALL keep automatic diagram motion paused.
- RF-27: THE SYSTEM SHALL align VIDDS headings and paragraphs to the left.
- RF-28: THE SYSTEM SHALL apply a shared outer width and consistent alignment to the VIDDS header, technologies, resources, contents, narrative, images, videos, and diagram.
- RF-29: WHILE the interactive diagram is displayed, THE SYSTEM SHALL keep it in Presentation Stage without a visitor action that exits to the supporting cards.
- RF-30: WHEN a visitor re-enters or reloads the VIDDS case study, THE SYSTEM SHALL restore the diagram's default presentation and animation settings.
- RF-31: THE SYSTEM SHALL not persist visitor diagram preferences between case-study visits or reloads.
- RF-32: WHERE JavaScript is disabled, THE SYSTEM SHALL display the local SVG diagram fallback.
- RF-33: IF the interactive diagram fails to load or initialize, THEN THE SYSTEM SHALL display the local SVG diagram fallback.
- RF-34: THE SYSTEM SHALL display the approved conceptual driver-safety illustration between the problem and objective in both locales with localized alternative text and a conceptual caption.
- RF-35: THE SYSTEM SHALL present the EAR equation once in the mathematical formula block at the full available VIDDS content width.

## Non-functional requirements

- The implementation may widen and simplify the VIDDS article using the existing visual language; static routing, other page layouts, runtime versions, and dependency versions must remain unchanged.
- The entire VIDDS detail must share a maximum 56rem outer container. Narrative descriptions may use the full container width, while headings retain their previous maximum width; both remain left-aligned. Responsive gutters must prevent horizontal overflow at 390px, 768px, 1280px, and 1440px viewports.
- Editorial reduction must remove repeated explanations rather than meet an arbitrary percentage. References to the same component are allowed when they add a distinct decision, limitation, or result. All retained technical claims must remain evidence-backed.
- Videos must not require downloading their complete files to show a preview; playback remains visitor-controlled.
- The English and Spanish routes, copy, metadata, case-study block identifiers and order, and alternative text must remain in parity.
- The interactive diagram must be generated as local HTML and loaded lazily; a local SVG fallback must remain available when scripting is unavailable.
- The authorized layout refinement covers the entire VIDDS case-study detail, including its header, technologies, resources, contents, narrative, and all media, using the existing visual language.
- The Architecture Stage must use Archify's native presentation URL state inside the iframe; it must not invoke browser fullscreen or expand beyond the case-study content area.
- The public page must not make a runtime request to Archify or another external diagram host.
- Every implementation task must run `pnpm test` followed by `pnpm build`.

## Edge cases

- Archify may not be usable without an authorization, credential, GitHub connection, or external publication not yet approved by the maintainer.
- The interactive diagram may be unavailable because scripting is disabled or the local HTML fails to load.
- Existing content or verified public evidence may be insufficient to substantiate a proposed component or flow.
- The current case-study content may require copy restructuring to make the required narrative sections distinct while preserving factual claims.
- Presentation-exit controls and keyboard shortcuts must not reveal Archify supporting cards; zooming, panning, inspection, and animation pause/resume remain available.
- Scroll-out and scroll-in must not override a manual animation pause. Reload and re-entry, including browser-history restoration, must restore defaults. A theme-triggered artifact reload starts with defaults; no cross-reload pause preservation is required.
- Each artifact reload, including a theme change, restarts the near-viewport readiness deadline while keeping the localized SVG visible until the viewer is ready.
- Motion preferences may prevent autoplay; visitor pause and reduced-motion behavior must remain functional with the existing iframe sandbox.
- Cold navigation, repeated activation, browser back/forward, theme changes, and locale changes must not leave the case study blank or unresponsive.

## Out of scope

- Event Relay content, diagrams, research, or implementation.
- GitHub App creation, GitHub repository authorization, token creation or storage, permission changes, and GitHub pull-request integration.
- Global or permanent Archify installation.
- External diagram embeds, hosted diagram viewers, or runtime third-party diagram dependencies.
- Home-page architecture graphics, raw dependency graphs, browser-fullscreen behavior, interface redesigns outside VIDDS, dependency upgrades, or runtime changes.
- Claims about VIDDS components or behavior not supported by existing portfolio content or verified public project evidence.

## Completion criteria

- The bilingual VIDDS case study satisfies RF-1 through RF-35.
- A locally served, responsive, accessible interactive Archify diagram and static fallback represent only verified VIDDS architecture and flow information.
- The regeneration instructions identify the non-persistent Archify trial and the source information used to update the diagram.
- `pnpm test` and then `pnpm build` complete successfully for the implementation changes.
- The implementation is delivered in its own case-study commit and is not pushed or deployed without explicit authorization.

## Open questions

- None.
