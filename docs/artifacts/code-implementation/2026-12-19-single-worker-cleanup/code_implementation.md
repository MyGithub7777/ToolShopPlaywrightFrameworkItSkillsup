# Single worker and unused smoke removal

Scope: user's requests to use one worker and remove the unused login smoke scenario. This is a standalone implementation change, not a new business lifecycle run.

- Added `workers: 1` in `playwright.config.ts`. Existing browser, timeouts, reporters and environment settings preserved.
- Removed `features/login.feature`, after verifying it had no user edits. It contained the single unused @smoke scenario. Existing page/step definitions and fixture retained; they are outside the requested feature removal.
- Regenerated tests using the existing `npm.cmd run bddgen` tooling; no generated file edited manually.

Validation: `npm.cmd run typecheck` exited 0. Playwright `--list --reporter=json` resolved configuration reports workers=1. Regeneration and final discovery exited 0, confirming 12 Toolshop scenarios in one feature file. git diff --check also exited 0. No browser execution is needed for this configuration/discovery change and no fresh runtime success is claimed. Existing `test:smoke` script remains unchanged and has no selected scenarios after smoke removal; use `npm test` for the current suite.

Previous REQ_002 execution reports remain historical evidence for their recorded baseline. Current configuration and feature inventory differ; those reports are not represented as a new execution of this change.

