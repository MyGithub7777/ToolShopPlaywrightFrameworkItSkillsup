const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const base = 'docs/artifacts/requirement-analysis/2026-12-18-user-login-01';
const out = base + '/revision-02';
const old = JSON.parse(fs.readFileSync(base+'/analysis_records.json','utf8'));
const paragraphs = [
'Metadata: Story ID US_003; Requirement ID REQ_002; Feature User Login; Application https://practicesoftwaretesting.com/; Priority High; Module Authentication.',
'User story: As a registered customer, I want to log in to the application using my email address and password so that I can access my account and perform authenticated activities.',
'Preconditions: application accessible; registered customer account; user on Sign In page.',
'Functional requirement: access login page by clicking Sign in.',
'Functional requirement: login page contains Email Address, Password and Login controls.',
'Functional requirement: Email Address and Password are mandatory fields.',
'Functional requirement: password masked by default.',
'Functional requirement: system validates provided credentials.',
'Functional requirement: successful login redirects to My Account.',
'Functional requirement: login page provides navigation to registration and forgot password pages.',
'AC_01: Login with valid credentials -> User is redirected to the My Account page.',
'AC_02: Login with an incorrect password -> An appropriate authentication error is displayed.',
'AC_03: Login with an unregistered email -> Login is unsuccessful and an error is displayed.',
'AC_04: Login with an empty email -> Email required validation is displayed.',
'AC_05: Login with an empty password -> Password required validation is displayed.',
'AC_06: Login with both fields empty -> Validation messages are displayed for both fields.',
'AC_07: Login with an invalid email format -> Email format validation is displayed.',
'AC_08: Enter a password -> Password characters are masked.',
"AC_09: Successful login -> The authenticated user's name is displayed in the navigation menu.",
'AC_10: Click the registration link -> User is redirected to the registration page.',
'AC_11: Click the forgot password link -> User is redirected to the forgot password page.',
'Test data: Login URL https://practicesoftwaretesting.com/auth/login; Valid Email [REDACTED credential]; Valid Password [REDACTED credential]; Invalid Email invalid-email; Unregistered Email unregistered@example.com; Invalid Password [REDACTED password input]; Customer Name Jane Doe. Supplied authentication data must use the ignored local environment/data mechanism; no local configuration change or account verification has been performed.',
'Source claim: valid customer credentials are available in official application documentation. The supplied text says GitHub but gives no documentation URL. This claim has not been independently verified and is not a second evidence source.',
'Out of scope: user registration functionality; forgot password functionality; user logout; admin login; API and performance testing.',
'Definition of Done: all acceptance criteria validated; positive and negative test scenarios automated; all automated scenarios execute successfully; test execution results available in automation report.'
];
fs.mkdirSync(out,{recursive:true});
const evidence = '# US_003 supplied user story — credential-redacted evidence\n\nVersion not supplied. Captured from the user message in this session. Numbered paragraphs preserve supplied business meaning; credentials/password inputs are intentionally omitted. No application inspection or documentation verification performed.\n\n'+paragraphs.map((p,i)=>`P${String(i+1).padStart(2,'0')}. ${p}`).join('\n\n')+'\n';
fs.writeFileSync(out+'/story_evidence.md',evidence);
const ref = n => `SRC-002 P${String(n).padStart(2,'0')}: ${paragraphs[n-1]}`;
const pre = 'Registered customer account; application accessible; customer on Sign In page (SRC-002 P03). Entry navigation begins before this page precondition (P04).';
const specs = [
['Successful customer login','Validate supplied email/password credentials and redirect a successfully authenticated registered customer to My Account.','My Account page after valid login.','AC-001', [2,3,8,9,11]],
['Sign in navigation','Clicking Sign in opens the login page.','Login page reached.','Not supplied',[4]],
['Login controls','Provide Email Address, Password and Login controls on the login page.','All three stated controls are present.','Not supplied',[5]],
['Mandatory email','Require Email Address and display required validation when it is empty.','Email required validation displayed.','AC-004; AC-006',[6,14,16]],
['Mandatory password','Require Password and display required validation when it is empty.','Password required validation displayed.','AC-005',[6,15,16]],
['Password masking','Mask password characters by default, including when a password is entered.','Entered password characters are masked.','AC-008',[7,18]],
['Incorrect password','Validate an incorrect password and display an authentication error.','Authentication error displayed.','AC-002',[8,12]],
['Unregistered email','Reject login with an unregistered email and display an error.','Login unsuccessful and error displayed.','AC-003',[8,13]],
['Email format validation','Display email format validation for an invalid email format.','Email format validation displayed.','AC-007',[17,22]],
['Authenticated customer name','Display the authenticated user name in the navigation menu following successful login.','Authenticated customer name visible in navigation menu; supplied customer name Jane Doe.','AC-009',[19,22]],
['Registration navigation','Registration link navigates from login to the registration page.','Registration page reached.','AC-010',[10,20,24]],
['Forgot password navigation','Forgot password link navigates from login to the forgot password page.','Forgot password page reached.','AC-011',[10,21,24]]
];
const requirements = specs.map((s,i)=>Object.fromEntries(old.headers.Requirements.map((h,j)=>[h,[`REQ-${String(i+1).padStart(3,'0')}`,'REQ_002 / US_003',s[0],s[1],pre,s[2],`Source-stated rule: ${s[1]} Evidence: ${s[4].map(n=>'SRC-002 P'+String(n).padStart(2,'0')).join('; ')}. Priority High (P01). Exact error text, exhaustive email grammar, length limits and timing thresholds are not specified.`,s[3],s[4].map(ref).join('\n'),'Analyzed',i===1||i===2?'FND-004':i===6||i===7||i===8?'FND-005':'None identified'][j]])));
const parents=[1,7,8,4,5,4,9,6,10,11,12];
const criteria=parents.map((p,i)=>({'Criterion ID':`AC-${String(i+1).padStart(3,'0')}`,'Requirement ID':`REQ-${String(p).padStart(3,'0')}`,'Criterion':paragraphs[i+10],'Origin':'Supplied','Assessment':'Clear','Source references and evidence':ref(i+11),'Finding IDs':i===5?'FND-006':([1,2,6].includes(i)?'FND-005':'None identified')}));
const findings=old.records.Findings.map((f,i)=>({...f,Status:'Resolved','Resolution / Evidence':[
'SRC-002 P02-P03 and P24: registered customer only; admin login excluded.',
'SRC-002 P11 and P19: My Account redirect and navigation name confirm success; P22 names Jane Doe.',
'SRC-002 P12-P18: incorrect password, unregistered email, empty fields, invalid email format and password masking are explicitly covered.'
][i]}));
function finding(id,type,reqs,description,impact,evidence){findings.push({'Finding ID':id,Type:type,'Requirement IDs':reqs,Description:description,'Impact / Rationale':impact,'Source references and evidence':evidence,'Clarification question':'No question required',Status:'Resolved','Resolution / Evidence':'Recorded as analysis information; no new business rule adopted. Baseline remains awaiting user review.'});}
finding('FND-004','Missing','REQ-002; REQ-003','Sign in access and login control presence are functional requirements without separately numbered acceptance criteria.','They remain in coverage and require scenarios from functional requirements after approval; absence of an AC number does not exclude them.',ref(4)+'\n'+ref(5));
finding('FND-005','Incomplete','REQ-007; REQ-008; REQ-009','Exact error wording and exhaustive email syntax are not supplied. The provided criteria define semantic error categories and one malformed email example.','Tests may check the supplied semantic error outcomes without inventing exact messages or additional email boundary rules. No decision blocks the stated examples.',ref(12)+'\n'+ref(13)+'\n'+ref(17));
finding('FND-006','Dependency','REQ-004; REQ-005','AC-006 has primary parent REQ-004 and also verifies mandatory password REQ-005.','Both validations must be covered together without duplicating the supplied acceptance criterion.',ref(16));
finding('FND-007','Risk','REQ-001; REQ-008; REQ-010','Analyst assessment: supplied account, name and unregistered-email state have not been verified against the application. Documentation is mentioned without a link.','Execution readiness must verify account/name and negative-data state before running. No account creation, external changes or documentation claim validation is authorized by analysis.',ref(22)+'\n'+ref(23));
const sources=[old.records.Sources[0],{'Source ID':'SRC-002',Title:'US_003 User Login story supplied in chat',Location:out+'/story_evidence.md',Version:'Not supplied; credential-redacted evidence captured in this revision',Coverage:'All supplied sections: metadata P01; story P02; preconditions P03; functional requirements P04-P10; all eleven criteria P11-P21; data P22; documentation claim P23; exclusions P24; Definition of Done P25. Credential values excluded by repository policy. Application links identify context and destinations, not additional business documents.'}];
const records={'Requirements':requirements,'Acceptance Criteria':criteria,'Findings':findings,'Sources':sources};
const status='Draft - awaiting review';
const scope='REQ_002 / US_003 customer login, High priority, Authentication. Includes login entry, controls, required fields, credential/format errors, masking, My Account redirect, navigation identity, and registration/recovery link destinations. Registration/recovery functionality, logout, admin login, API and performance testing excluded. Other 44 inventory requirements excluded.';
const meta={runId:'2026-12-18-user-login-01',revision:'02',status,scope,approval:'Not approved',sourceHash:crypto.createHash('sha256').update(fs.readFileSync('docs/reference/requirement_list.md')).digest('hex'),storyEvidenceHash:crypto.createHash('sha256').update(evidence).digest('hex')};
fs.writeFileSync(out+'/analysis_records.json',JSON.stringify({meta,headers:old.headers,records},null,2));
let md=`# User Login requirement analysis — revision 02\n\nStatus: ${status}. Business approval: not supplied.\n\n## Scope\n\n${scope}\n\nThe supplied story resolves FND-001 through FND-003. REQ-001 is retained and refined to successful customer login; REQ-002 through REQ-012 split the additional source-stated behavior into atomic records. Native business IDs remain REQ_002 / US_003; analysis REQ IDs are distinct. Source AC_01 through AC_11 map in order to AC-001 through AC-011. No proposed acceptance criteria or assumptions are adopted.\n\n`;
for(const [name,rows] of Object.entries(records)){md+=`## ${name}\n\n`; for(const r of rows){md+=`### ${Object.values(r)[0]}\n\n`;for(const [k,v] of Object.entries(r))md+=`- **${k}:** ${String(v).replace(/\n/g,'<br>')}\n`;md+='\n';}}
md+='## Rules, data and completion\n\nEmail and password mandatory; default masking; credential validation; email format validation; My Account and navigation name as success oracles. Rules are cited per requirement. Exact message strings, exhaustive email grammar, length boundaries and timing thresholds remain unspecified and are not added to scope. Registration and recovery link navigation are in scope despite the destination functionality being excluded. Sign in entry occurs before the on-login-page precondition. AC-006 verifies both REQ-004 and REQ-005.\n\nSource data includes a malformed email, an unregistered email and customer name Jane Doe. Credential/password inputs are redacted from all shared artifacts. No .env change has been made. Account authenticity, expected name and unregistered-email state must be verified privately before execution. No GitHub documentation URL was supplied; its public-credentials claim remains unverified. No application or external documentation was consulted as a business source.\n\nDefinition of Done from SRC-002 P25 is a completion target, not an observed outcome. All eleven ACs and functional requirements need downstream coverage. No scenarios, automation changes, browser inspection or executions occurred; executed tests 0.\n\n## Validation and review\n\n12 atomic requirements, 11 supplied acceptance criteria, 7 findings (3 historical resolved questions and 4 informational findings), 2 sources. Shared records generate both formats. Verification results are in validation.json after export. Native Excel opening and visual rendering are unavailable and unverified. Review this revision and approve its scope before scenario design. No unresolved business question prevents review of the supplied cases.\n';
fs.writeFileSync(out+'/requirement_analysis.md',md);
// Reuse the established local Open XML package writer only, without its baseline/state writers.
const original=fs.readFileSync(base+'/build-analysis.cjs','utf8');
const begin=original.indexOf('const xml =');
const end=original.indexOf('const baselinePaths =');
const outputDir=path.resolve(out);
const headers=old.headers;
eval(original.slice(begin,end));
console.log('Prepared revision 02: 12 requirements, 11 criteria, 7 findings, 2 sources.');
