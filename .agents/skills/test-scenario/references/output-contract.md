# Test scenario output contract

Prepare one authoritative record set, then represent it in both formats. Preserve supplied requirement and acceptance-criterion IDs; use stable scenario, data, and gap IDs across revisions.

## Scenarios

Fields: Scenario ID (`SCN-001`), title, category (positive/negative/boundary/edge/rule), requirement IDs, criterion IDs, source references, actor, preconditions, action, expected result, data IDs, status (`Designed` or `Blocked`), and related gap IDs. Use multiple category labels if needed. Missing acceptance criteria or oracle details must stay explicit; never create fictitious approved criterion IDs.

## Coverage

For each in-scope requirement and criterion: requirement ID, criterion ID (or `Not supplied`), behavior/rule being covered, scenario IDs, coverage status (`Covered`, `Partial`, `Blocked`, or `Uncovered`), rationale, and related gap IDs. Include rows with no mapped scenario. Document applicable negative paths, boundary rules, and edge cases; a scenario count does not demonstrate complete coverage.

## Test Data

Fields: Data ID (`DATA-001`), scenario IDs, field/entity, valid or invalid class, source-supported constraints/boundaries, illustrative values when justified, provenance, setup/reset needs, availability (`Confirmed`, `Synthetic example`, or `Required — unavailable`), and related gap IDs. Use secret variable names only. A negative test cannot claim an unsupplied rejection behavior.

## Gaps

Fields: Gap ID (`GAP-001`), type (missing rule/oracle/data, ambiguity, dependency, coverage gap, duplicate, or assumption), requirement IDs, scenario IDs (possibly empty), evidence, impact, question, status, and resolution/evidence. State `None identified` outside the register when empty. Retain retired duplicate scenario IDs and their replacement IDs in the duplicate finding.

## Files and verification

Markdown: title and draft status, input/approval provenance and scope, scenarios grouped by ID, coverage table, data requirements, gaps/duplicate decisions/questions, actual validation and limitations.

Excel: `Scenarios`, `Coverage`, `Test Data`, and `Gaps` sheets. Put input/approval provenance and scope above the primary register. Include all fields, readable wrapped text, useful header freezing, and filters where supported. Do not add charts or synthetic register rows. Keep identifiers/data as literal text; do not evaluate source strings as formulas.

Check all IDs and cross-references, including empty coverage and blocked scenarios. Both formats must agree on record sets and content. Reopen the workbook to verify actual sheet names, counts, mappings, statuses, representative long/special-character text, and literal formula-like values. Review all worksheets visually where tools permit and disclose any unperformed check. Source documents establish facts; the report does not establish approval or data readiness by itself.
