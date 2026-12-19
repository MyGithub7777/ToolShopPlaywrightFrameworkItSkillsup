const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = process.cwd();
const runId = '2026-12-18-user-login-01';
const outputDir = path.join(root, 'docs/artifacts/requirement-analysis', runId);
const stateDir = path.join(root, 'docs/artifacts/orchestration', runId);
const sourcePath = 'docs/reference/requirement_list.md';
const source = fs.readFileSync(path.join(root, sourcePath), 'utf8');
const sourceHash = crypto.createHash('sha256').update(source).digest('hex');
const sourceLines = source.split(/\r?\n/);
if (!sourceLines[3].includes('REQ_002') || !sourceLines[39].includes('REQ_037')) {
  throw new Error('Source locators changed; inspect source before regenerating.');
}
fs.mkdirSync(outputDir, { recursive: true });
fs.mkdirSync(stateDir, { recursive: true });
const status = 'Draft - clarification required';
const scope = 'User Login (source REQ_002) only. Other 44 feature entries excluded by the requested scope; REQ_037 Admin Login is referenced only to clarify the actor boundary.';
const requirements = [{
  'Requirement ID': 'REQ-001',
  'Source requirement ID': 'REQ_002',
  'Title': 'User Login',
  'Statement': 'Provide User Login, mapped by the source to login.feature. Detailed behavior is not supplied.',
  'Actor / Preconditions': 'Actor named User; role, registration/account state, and authentication preconditions are not supplied.',
  'Expected outcome': 'Not supplied',
  'Business rules and validations': 'Not supplied; SRC-001 line 4 lists only the feature name and proposed feature filename.',
  'Acceptance criterion IDs': 'Not supplied',
  'Source references and evidence': 'SRC-001 line 4: REQ_002 / User Login / login.feature.',
  'Status': 'Clarification required',
  'Finding IDs': 'FND-001; FND-002; FND-003'
}];
const findings = [{
  'Finding ID': 'FND-001', 'Type': 'Ambiguous', 'Requirement IDs': 'REQ-001',
  'Description': 'The source distinguishes User Login from Admin Login, while the earlier application setup supplied an admin account. The intended login role is unresolved.',
  'Impact / Rationale': 'Analyst assessment: using an admin account could validate the separate admin requirement rather than the requested regular-user behavior.',
  'Source references and evidence': 'SRC-001 line 4 lists REQ_002 User Login; line 40 lists REQ_037 Admin Login as a separate feature. Earlier conversation supplies admin credentials as execution context, not business approval.',
  'Clarification question': 'Should this run cover regular-user login (REQ_002), admin login (REQ_037), or both? For regular-user scope, provide the required account locally through an agreed environment mechanism.',
  'Status': 'Open', 'Resolution / Evidence': 'Awaiting clarification'
}, {
  'Finding ID': 'FND-002', 'Type': 'Missing', 'Requirement IDs': 'REQ-001',
  'Description': 'No successful-login acceptance criteria or observable success outcome are supplied.',
  'Impact / Rationale': 'Analyst assessment: a feature label cannot establish valid input conditions, expected destination, or an authenticated identity/marker to assert.',
  'Source references and evidence': 'SRC-001 line 4 contains only REQ_002, User Login, and login.feature; no acceptance-criteria section appears in the 49-line inventory.',
  'Clarification question': 'For the selected role, what inputs/preconditions define valid login, and what destination or visible authenticated identity/marker must confirm success?',
  'Status': 'Open', 'Resolution / Evidence': 'Awaiting clarification'
}, {
  'Finding ID': 'FND-003', 'Type': 'Incomplete', 'Requirement IDs': 'REQ-001',
  'Description': 'The login inventory entry does not state whether invalid credentials, blank fields, email validation, or other failure behavior belongs to this scope, or what outcomes those cases require.',
  'Impact / Rationale': 'Analyst assessment: negative and boundary scenarios cannot be derived with reliable oracles without the approved rules. These examples are questions, not added requirements.',
  'Source references and evidence': 'SRC-001 line 4 supplies no field rules, limits, error conditions, or messages. The remaining inventory entries provide feature names rather than login rules.',
  'Clarification question': 'Is this first run valid-login only, or should it also cover login validation/failures? For included failure cases, specify the triggering input/condition and expected behavior or message.',
  'Status': 'Open', 'Resolution / Evidence': 'Awaiting clarification'
}];
const sources = [{
  'Source ID': 'SRC-001', 'Title': 'Proposed automation requirement inventory',
  'Location': sourcePath, 'Version': 'Not supplied',
  'Coverage': 'Read all 49 nonempty lines: stack/context at line 1, repeated column headers at lines 2/19, 45 feature entries at lines 3-18/20-48, total at line 49. Analyze REQ_002 at line 4; inspect REQ_037 at line 40 for role ambiguity. Other 44 requirements excluded from implementation by User Login scope. No inaccessible sections.'
}];
const headers = {
  'Requirements': Object.keys(requirements[0]),
  'Acceptance Criteria': ['Criterion ID','Requirement ID','Criterion','Origin','Assessment','Source references and evidence','Finding IDs'],
  'Findings': Object.keys(findings[0]),
  'Sources': Object.keys(sources[0])
};
const records = { 'Requirements': requirements, 'Acceptance Criteria': [], 'Findings': findings, 'Sources': sources };
const meta = { runId, status, scope, sourcePath, sourceHash, sourceLineCount: 49, approval: 'Not approved', visualValidation: 'Not performed: artifact renderer and native Excel are unavailable.' };
fs.writeFileSync(path.join(outputDir, 'analysis_records.json'), JSON.stringify({meta, headers, records}, null, 2));
fs.writeFileSync(path.join(outputDir, 'source_snapshot.md'), source);

const escapeMd = v => String(v).replace(/\|/g, '\\|').replace(/\r?\n/g, '<br>');
let md = `# User Login - requirement analysis\n\n**Status:** ${status}. Business approval: not approved.\n\n## Scope and baseline\n\n${scope}\n\nThe designated source is an inventory, not a detailed login specification. Read all 49 source lines; extract one requirement without inventing its behavior. The application URL/account setup from the conversation is execution context only; secrets are excluded from reports. Existing tests and observed application behavior have not been adopted as business requirements. Source priority, field rules, dependencies, and success/failure oracles are not supplied.\n\nRun ID: ${runId}. Source SHA-256: \`${sourceHash}\`. Source version: not supplied. A source snapshot is retained beside this report.\n\n## Sources\n\n`;
function table(name) {
  return '| ' + headers[name].join(' | ') + ' |\n| ' + headers[name].map(()=> '---').join(' | ') + ' |\n' + records[name].map(r => '| ' + headers[name].map(h=>escapeMd(r[h])).join(' | ') + ' |').join('\n') + '\n';
}
md += table('Sources') + '\n## Requirements\n\n';
for (const record of requirements) {
  md += `### ${record['Requirement ID']} - ${record.Title}\n\n`;
  for (const h of headers.Requirements) md += `- **${h}:** ${record[h]}\n`;
  md += '\n';
}
md += '## Acceptance criteria\n\nNo acceptance criteria are supplied. Count: 0. No proposed criteria have been created or marked approved. FND-002 records the missing success criteria; FND-003 records the unspecified validation/failure scope.\n\n## Findings and clarification questions\n\n';
for (const record of findings) {
  md += `### ${record['Finding ID']}\n\n`;
  for (const h of headers.Findings) md += `- **${h}:** ${record[h]}\n`;
  md += '\n';
}
md += '## Business rules, assumptions, dependencies, and risks\n\nNo source-stated login rules, input boundaries, or dependencies are supplied. No assumptions or acceptance criteria have been adopted. Analyst-assessed risks are explained in each finding; they are not observed application defects. No actual duplicate or contradictory login statements were identified; the repeated table header is not a duplicate requirement. Admin Login is a distinct inventory entry, not a confirmed conflict.\n\n## Validation and completion\n\nCounts: 1 source; 1 analyzed requirement; 0 supplied or proposed acceptance criteria; 3 open findings. Source citations point to the actual inventory lines. Requirement/finding IDs are unique and references resolve. No source section was inaccessible. The other 44 entries are outside the requested User Login implementation scope.\n\nWorkbook export and saved-file verification are recorded in `validation.json` after execution. The report builder uses the same records for both outputs. Workbook tabs are Requirements, Acceptance Criteria, Findings, and Sources; the empty criterion register remains empty. Layout/native Excel verification is unavailable and is not claimed.\n\nReview this analysis and answer FND-001 through FND-003 before approving a business baseline. Stop here: no scenarios, feature edits, implementation, review, browser inspection, or execution has started.\n';
fs.writeFileSync(path.join(outputDir, 'requirement_analysis.md'), md);

const xml = v => String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
const col = n => { let s=''; for (n++;n;n=Math.floor((n-1)/26)) s=String.fromCharCode(65+(n-1)%26)+s; return s; };
const pkg = path.join(outputDir, '.xlsx-package');
fs.mkdirSync(path.join(pkg,'_rels'),{recursive:true});
fs.mkdirSync(path.join(pkg,'xl','_rels'),{recursive:true});
fs.mkdirSync(path.join(pkg,'xl','worksheets'),{recursive:true});
const declaration = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const sheetNames = Object.keys(records);
const write = (p,s) => fs.writeFileSync(path.join(pkg,p), declaration+s);
const matrices = {};
sheetNames.forEach((name,index)=>{
  const matrix = [[],[`${name} - User Login`],['Status',status],['Scope',scope],[],headers[name],...records[name].map(r=>headers[name].map(h=>r[h]))];
  if (!records[name].length) matrix.push(['No acceptance criteria supplied. This register has zero records.']);
  matrices[name] = matrix;
  const endCol=col(headers[name].length-1), lastRow=matrix.length;
  const rows = matrix.map((values,i)=> `<row r="${i+1}" ht="${i===3?140:i===5?48:i>5?180:30}" customHeight="1">${values.map((v,j)=>`<c r="${col(j)}${i+1}" s="${i===5?1:i===1?2:0}" t="inlineStr"><is><t xml:space="preserve">${xml(v)}</t></is></c>`).join('')}</row>`).join('');
  write(`xl/worksheets/sheet${index+1}.xml`,`<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><dimension ref="A1:${endCol}${lastRow}"/><sheetViews><sheetView workbookViewId="0" showGridLines="0"><pane xSplit="1" ySplit="6" topLeftCell="B7" activePane="bottomRight" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="30"/><cols><col min="1" max="1" width="22" customWidth="1"/><col min="2" max="${headers[name].length}" width="48" customWidth="1"/></cols><sheetData>${rows}</sheetData>${records[name].length?`<autoFilter ref="A6:${endCol}${6+records[name].length}"/>`:''}</worksheet>`);
});
write('[Content_Types].xml',`<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheetNames.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`);
write('_rels/.rels','<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>');
write('xl/workbook.xml',`<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView/></bookViews><sheets>${sheetNames.map((name,i)=>`<sheet name="${xml(name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`);
write('xl/_rels/workbook.xml.rels',`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheetNames.map((_,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId5" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`);
write('xl/styles.xml','<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="3"><font><sz val="10"/><color rgb="FF202020"/><name val="Arial"/></font><font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Arial"/></font><font><b/><sz val="14"/><name val="Arial"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF29435C"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="49" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1" applyNumberFormat="1"><alignment vertical="top" wrapText="1"/></xf><xf numFmtId="49" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf><xf numFmtId="49" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="center"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>');
fs.writeFileSync(path.join(outputDir,'expected_workbook.json'),JSON.stringify(matrices,null,2));
const baselinePaths = ['AGENTS.md','docs/framework-guidelines.md','docs/requirement-to-execution-workflow.md','src/pages/LoginPage.ts','src/steps/loginSteps.ts','src/config/fixtures.ts','features/login.feature','package.json','package-lock.json','playwright.config.ts','tsconfig.json'];
const baseline = Object.fromEntries(baselinePaths.map(p=>[p,crypto.createHash('sha256').update(fs.readFileSync(path.join(root,p))).digest('hex')]));
fs.writeFileSync(path.join(stateDir,'baseline_hashes.json'),JSON.stringify(baseline,null,2));
fs.writeFileSync(path.join(stateDir,'workflow_state.md'),`# User Login workflow state\n\nRun ID: ${runId}. Requested mode: stepwise. Current stage: requirement-analysis; next stage: test-scenario only after clarification and explicit approval.\n\n## Identity and scope\n\n${scope}\n\nSource: ${sourcePath}; SHA-256: ${sourceHash}; source version not supplied. Source-native ID REQ_002 maps to analysis ID REQ-001. Requested application is the previously supplied Practice Software Testing site; account values remain local in .env and are not included. Code baseline: e755563c09add7e4b45012ff19b70b171cf41547; exact starting file hashes are in baseline_hashes.json.\n\n## Stage ledger\n\n| Stage | State | Delivery / validation / approval | Input / output |\n|---|---|---|---|\n| requirement-analysis | Blocked | Draft delivered; saved-file checks recorded in validation.json; business approval not supplied. Blocked for progression, not source access. | ${sourcePath} -> docs/artifacts/requirement-analysis/${runId}/requirement_analysis.md and requirement_analysis.xlsx |\n| test-scenario | Not started | Awaiting clarification and approved baseline; stepwise continuation required. | No scenario artifacts |\n| framework-impact-analysis | Not started | No scenario inputs yet | No outputs |\n| bdd-generation | Not started | No scenario/impact inputs yet | No outputs |\n| code-implementation | Not started | No feature/impact inputs yet | No outputs |\n| code-review | Not started | No implementation changes yet | No outputs |\n| run-and-fix | Not started | No reviewed automation for this requirement yet | No outputs |\n\n## Decisions, questions, and approval\n\nUser designated the reference inventory and User Login, then requested stepwise execution. FND-001: intended role/scope; FND-002: successful-login oracle; FND-003: failure/validation scope. All are open; no business approval is inferred. Detailed questions are in requirement_analysis.md. Previous Roadmap 3 execution deferral is superseded for this requested run, subject to its input/approval gates.\n\n## Coverage\n\nSRC-001 line 4 -> REQ_002 -> REQ-001. Acceptance criteria: 0 supplied. Scenarios/features/code/review/test mappings: not started. Other 44 entries excluded from requested implementation scope, with Admin Login referenced only for clarification.\n\n## Repair ledger\n\nNo business artifact correction/rerun cycle consumed. Preferred spreadsheet runtime unavailable; used installed Node/.NET Open XML packaging fallback without dependency installation. No native Excel or renderer validation is available.\n\n## Execution evidence\n\nNo application inspection, BDD generation, scenario execution, or runtime reports for this run. Historical reports are not used as current execution evidence. Export/reopening and record comparison results are retained with the analysis. Recheck source/output hashes before resume; changed upstream content makes affected outputs stale.\n`);
console.log('Prepared analysis: 1 requirement, 0 acceptance criteria, 3 findings, 1 source; no business approval or downstream work.');
