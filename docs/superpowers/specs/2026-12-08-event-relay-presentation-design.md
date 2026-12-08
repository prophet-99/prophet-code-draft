# Event Relay Presentation Amendment

## Intent

Make the Event Relay project card communicate the implemented backend architecture at a glance, remove the unrelated code-analysis affordance from the local Archify viewers, and surface the verified backend stack in project badges.

## Goals

- Replace the Event Relay showcase with a white, blue-gray, user-centered notification cover: a person receives a push notification while a database and queue remain quiet supporting elements.
- Remove the `Code analysis` entry point and dialog from both localized local HTML artifacts while preserving theme, zoom, pan, motion, presentation, and fallback behavior.
- Add badges for the source-verified technologies selected for the portfolio: Python, FastAPI, PostgreSQL, Amazon SQS, LocalStack, and Docker.

## Constraints

- Do not depict labels, arrows, logos, diagram boxes, Lambda, DynamoDB, DynamoDB Streams, client details, metrics, dashboards, or a claim that the pictured notification reached a real recipient.
- Keep the original project runtime and dependency versions unchanged.
- Preserve bilingual parity and the existing project-card badge presentation.
- Keep the architecture diagram's source-backed topology unchanged.

## Approaches considered

1. A user-centered notification cover — selected. It lets a visitor immediately understand the outcome for a person while the database and queue provide quiet architectural context.
2. A bright technical architecture cover — rejected because it would make the system core more prominent than the person receiving the notification.
3. An AWS-serverless cover — rejected because it could blur the boundary between the public implementation and later professional context.

## Acceptance evidence

- Focused tests prove the new stack badges, the replacement local showcase asset, and absence of the code-analysis UI from both localized artifacts.
- `pnpm test` and then `pnpm build` run with Node.js 18.20.8 and pnpm 10.33.0.
- Browser emulation confirms the project card and both localized case-study diagrams remain usable.
