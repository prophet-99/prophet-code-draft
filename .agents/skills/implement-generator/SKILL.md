---
name: implement-generator
description: Implement the unchecked tasks in an approved specification in order, using TDD and stopping only for an unresolved blocker or a decision the specification does not make.
---

# Implementation Generator

Use this skill when the user asks to implement the unchecked tasks in an approved specification, or to run final validation after every task is complete.

## Target and prerequisites

1. Require a specification folder name matching `NNN-name`.
2. Resolve the target only as:

   ```text
   specs/<specification-folder-name>/spec.md
   specs/<specification-folder-name>/plan.md
   specs/<specification-folder-name>/tasks.md
   ```

3. Verify that `AGENTS.md`, `docs/constitution.md`, and all three target files exist. If a required path is missing, report that exact path and stop.
4. Read `AGENTS.md`, `docs/constitution.md`, `spec.md`, `plan.md`, and `tasks.md` before changing product files.
5. For an implementation request, identify the unchecked tasks in their listed order. Each task must include its RF coverage and `Done when:` condition. If a pending task is malformed, report its identifier and the missing field, then stop before implementing it.

## Implementation

Use this exact instruction for the implementation:

> Implement the unchecked tasks in their listed order. Use TDD for each task, validate each one, and mark it complete only after its validation passes. Continue automatically to the next task. Stop only when an unresolved blocker, an unresolvable error, or a material decision absent from the specification requires the user's interpretation. Do not invent that decision.

For each unchecked task, in listed order:

1. Identify the behavior from that task and write or update a task-scoped automated test before making the product change. Use the existing test tooling; do not add dependencies solely to introduce a test framework.
2. Run `pnpm test` before making product changes and confirm that the new test fails for the expected missing behavior. If the suite fails for an unrelated reason, diagnose and resolve it only when the resolution is in scope and does not require an unstated product decision. Otherwise, leave the task unchecked, report the evidence, and stop.
3. Implement only that task and its stated RF coverage. Do not begin a later task until the current task is fully validated and checked.
4. Run `pnpm test` and then `pnpm build` after the implementation, in that order.
5. If either post-implementation command fails, investigate and apply only an in-scope, specification-supported fix. Re-run the required validation. If the failure remains unresolved or its repair requires an out-of-scope decision, show the result, leave the task unchecked, and stop.
6. Only after both commands pass, change that task’s checkbox from unchecked to checked in `tasks.md`.
7. Continue immediately with the next unchecked task. When no unchecked tasks remain, report the completed tasks and validation results. Run final validation only when the user requested it.

## Stop conditions

Stop and ask a focused question only when one of these conditions applies:

- The specification, plan, task, constitution, and established codebase behavior do not resolve a material product decision. State the decision, the relevant evidence checked, and why choosing either outcome would exceed the specification. Do not implement either option or mark the task complete.
- A required test or build failure remains after reasonable, in-scope diagnosis and repair. State the command, diagnostic, attempted in-scope resolution, and the smallest decision or authorization needed to proceed.
- A required file, task field, or prerequisite is missing. State the exact path, task identifier, or field.

Do not stop merely because a task has completed, another task follows, a check requires rerunning, or a routine in-scope implementation choice is needed. Never infer user-visible behavior, broaden the specification, or mark an unvalidated task complete to continue.

## Final validation

Run final validation only when the user requests it and every task checkbox in the target `tasks.md` is checked. If any task remains unchecked, list its identifier and stop.

Before validating, read `AGENTS.md`, `docs/constitution.md`, `spec.md`, `plan.md`, and `tasks.md`, then collect the test and verification evidence recorded by the completed tasks.

Use this exact instruction for final validation:

> Traverse the specification RF (Functional Requirement) by RF: identify which test covers each one and its result. Final verdict: is the specification satisfied?

1. Run `pnpm test` and then `pnpm build` in that order.
2. Report every RF in specification order using a table with the RF identifier, its test or verification evidence, and its result.
3. State `Specification satisfied: Yes` only when every RF has passing evidence and both validation commands pass. Otherwise state `Specification satisfied: No` and identify the unmet RFs or failed validation.
4. Do not change product files or task checkboxes during final validation.

## Boundaries

- Do not change dependencies, runtime versions, or interface design unless the named task and active specification explicitly authorize the change.
- Keep changes limited to the current task, its required validation, and its completion checkbox; then proceed to the next listed unchecked task.
- Write code, comments, task updates, and status messages in English.
