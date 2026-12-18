# Requirement analysis output contract

## Shared records

Use the same records in Markdown and Excel. Workbook lists may use line breaks; do not truncate evidence to fit a cell. A separate evidence file may hold long excerpts, referenced by location. Cite short excerpts only as needed and faithfully paraphrase longer copyrighted sources.

### Sources

| Field | Meaning |
|---|---|
| Source ID | Stable `SRC-001` identifier |
| Title | Supplied document title or descriptive title for supplied text |
| Location | User-designated path/link, or preserved text evidence file |
| Version | Source version/date if supplied; otherwise `Not supplied` |
| Coverage | Analyzed sections, explicit exclusions, and unavailable sections |

Other records cite the source ID, a page/section/paragraph/line locator, and supporting evidence. A filename alone is insufficient when a precise locator is available. Never invent source versions, section numbers, or links.

### Requirements

| Field | Meaning |
|---|---|
| Requirement ID | Stable unique `REQ-001` identifier |
| Source requirement ID | Original business identifier, or `Not supplied` |
| Title | Short description of the behavior |
| Statement | Atomic requirement faithful to source |
| Actor / Preconditions | Source-stated actor and conditions, or `Not supplied` |
| Expected outcome | Source-stated outcome, or `Not supplied` |
| Business rules and validations | Source-stated rules, formats, thresholds, and their evidence; `Not supplied` when absent |
| Acceptance criterion IDs | Existing AC IDs; `Not supplied` when none exist |
| Source references and evidence | Resolvable citations with supporting text |
| Status | `Analyzed` or `Clarification required`; not approval |
| Finding IDs | Related findings, or `None identified` |

### Acceptance criteria

| Field | Meaning |
|---|---|
| Criterion ID | Stable unique `AC-001` identifier |
| Requirement ID | One existing parent requirement ID; split explicitly shared criteria into linked records if needed |
| Criterion | Supplied criterion or explicitly labeled proposal |
| Origin | `Supplied` or `Proposed — unapproved` |
| Assessment | `Clear`, `Ambiguous`, `Contradictory`, or `Not testable` |
| Source references and evidence | Citation for supplied criteria; source context and rationale for proposals |
| Finding IDs | Related questions/gaps, or `None identified` |

A requirement without supplied criteria receives a finding. Do not create fake supplied criteria with `Clear` status. Proposed criteria are optional and must remain visibly unapproved.

### Findings

| Field | Meaning |
|---|---|
| Finding ID | Stable unique `FND-001` identifier |
| Type | `Missing`, `Incomplete`, `Ambiguous`, `Conflict`, `Assumption`, `Dependency`, or `Risk` |
| Requirement IDs | Related existing requirements, or `Document-level` |
| Description | Specific issue or source-stated dependency; distinguish analyst inference |
| Impact / Rationale | Why it matters and supporting reasoning |
| Source references and evidence | Context exposing the finding; for absence, the section reviewed |
| Clarification question | Focused question, or `No question required` for informational findings |
| Status | `Open` or `Resolved` |
| Resolution / Evidence | Confirmed answer and provenance, `Awaiting clarification` for open questions, or `Not applicable` for informational findings |

Keep assumptions unapproved until explicit confirmation. Resolve findings only from documented user clarification or designated source evidence. Preserve the original question and ID when recording answers.

## Markdown layout

1. Title and delivery status (`Draft — clarification required` or `Draft — awaiting review`). Label samples as validation samples.
2. Scope: supplied business objective, in-scope areas, exclusions, and limitations. Mark information not supplied.
3. Sources table.
4. Requirements grouped by stable ID with all requirement fields. Use subsections instead of an excessively wide table.
5. Acceptance criteria table or per-criterion sections.
6. Findings, including assumptions, dependencies, risks, and clarification questions. Empty categories may state `None identified in the supplied sources`; do not invent findings to populate them.
7. Validation summary: actual checks, source/record counts, output paths, limitations, and remaining review actions. Do not claim approval or start the next phase.

## Workbook layout

- `Requirements`: scope and overall draft status above the requirement register; all requirement fields as columns.
- `Acceptance Criteria`: criterion register with all criterion fields.
- `Findings`: findings, clarifications, resolutions, assumptions, dependencies, and risks using the fields above.
- `Sources`: source inventory and coverage limitations.

Keep all four sheets even for empty record types. Show headers and an explicit missing-input or empty-register note outside the data register. Do not add synthetic records to make a table nonempty. Counts of zero remain zero.

Use restrained headers, legible fonts, sufficient column widths, and wrapped long text. Freeze headers/identifying columns and enable filters for populated registers where supported. Keep full records together during sorting. Avoid merged table cells and decorative charts. No formulas are required. Source values resembling formulas must remain literal strings.

## Cross-format and completion checks

- Validate source citations and all ID relationships. Requirement and criterion finding IDs must exist; finding requirement IDs must exist.
- Verify identical requirement, criterion, finding, and source ID sets and counts between files. Compare complete substantive record content when tools support it; at minimum compare all IDs/statuses/source references and representative content, including long text and special characters. State the actual scope of comparison.
- Missing criteria must remain visible in requirement fields and findings. Successful export cannot resolve a question or grant approval.
- Verify Excel reopening and literal text preservation, including source text beginning with formula characters. Review every worksheet visually when a renderer is available; disclose unverified layout or native-engine behavior.
- On revision, retain IDs and user clarifications as evidence and review changed records before delivering an updated draft.
