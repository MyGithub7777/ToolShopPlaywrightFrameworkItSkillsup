$ErrorActionPreference='Stop'
$dir=Join-Path (Get-Location) 'docs/artifacts/test-scenario/2026-12-18-user-login-01'
$target=Join-Path $dir 'test_scenarios.xlsx'
if(Test-Path $target){throw 'Preserve existing output'}
Add-Type -AssemblyName System.IO.Compression.FileSystem
Add-Type -AssemblyName System.IO.Compression
$pkg=Join-Path $dir '.xlsx-package'
$zip=[IO.Compression.ZipFile]::Open($target,[IO.Compression.ZipArchiveMode]::Create)
try{foreach($f in Get-ChildItem $pkg -Recurse -File -Force){$name=$f.FullName.Substring($pkg.Length+1).Replace('\','/');$null=[IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip,$f.FullName,$name)}}finally{$zip.Dispose()}
$expected=Get-Content (Join-Path $dir 'expected_workbook.json') -Raw | ConvertFrom-Json
$data=Get-Content (Join-Path $dir 'records.json') -Raw | ConvertFrom-Json
$md=Get-Content (Join-Path $dir 'test_scenarios.md') -Raw
$zip=[IO.Compression.ZipFile]::OpenRead($target)
$count=0
function ReadXml($name){$e=$zip.GetEntry($name);if(!$e){throw "Missing $name"};$reader=[IO.StreamReader]::new($e.Open());try{return [xml]$reader.ReadToEnd()}finally{$reader.Dispose()}}
try{
 foreach($e in $zip.Entries){if($e.FullName -match '\.(xml|rels)$'){$null=ReadXml $e.FullName}}
 $w=ReadXml 'xl/workbook.xml'
 if((@($w.workbook.sheets.sheet | ForEach-Object{$_.name}) -join '|') -cne 'Scenarios|Coverage|Test Data|Gaps'){throw 'Sheet mismatch'}
 $i=0
 foreach($prop in $expected.PSObject.Properties){$i++;$sheet=ReadXml "xl/worksheets/sheet$i.xml";$cells=@{};foreach($row in $sheet.worksheet.sheetData.row){foreach($c in @($row.c)){if($null -ne $c){if($c.t -ne 'inlineStr'){throw 'Nonliteral source cell'};$cells[$c.r]=[string]$c.is.t.InnerText}}};$n=0;foreach($row in $prop.Value){$n++;$j=0;foreach($v in $row){$address=([string][char](65+$j))+$n;if(!$cells.ContainsKey($address) -or $cells[$address] -cne [string]$v){throw "Mismatch $($prop.Name)!$address"};$count++;$j++}};if($sheet.SelectNodes("//*[local-name()='f']").Count){throw 'Unexpected formula'};if($sheet.worksheet.sheetViews.sheetView.pane.state -ne 'frozen' -or !$sheet.worksheet.autoFilter){throw 'Missing freeze/filter'}}
}finally{$zip.Dispose()}
foreach($register in $data.records.PSObject.Properties){foreach($r in $register.Value){foreach($f in $r.PSObject.Properties){if(!$md.Contains([string]$f.Value)){throw "Missing Markdown value $($f.Name)"}}}}
$reqIds=@('REQ-001','REQ-002','REQ-003','REQ-004','REQ-005','REQ-006','REQ-007','REQ-008','REQ-009','REQ-010','REQ-011','REQ-012')
$scnIds=@($data.records.Scenarios | ForEach-Object{$_.'Scenario ID'})
if(@($scnIds | Select-Object -Unique).Count -ne 12){throw 'Scenario ID mismatch'}
foreach($s in $data.records.Scenarios){foreach($r in ($s.'Requirement IDs' -split '; ')){if($r -notin $reqIds){throw 'Bad requirement reference'}}}
if(@($data.records.Coverage | Where-Object{$_.'Coverage status' -ne 'Covered'}).Count){throw 'Uncovered input'}
@{timestamp=(Get-Date -Format 'yyyy-MM-dd HH:mm:ss zzz');status='Saved workbook and Markdown comparisons passed';cellsCompared=$count;counts=@{scenarios=12;coverage=@($data.records.Coverage).Count;data=6;gaps=2};sheets=@('Scenarios','Coverage','Test Data','Gaps');nativeExcel='Not performed';rendering='Unavailable';execution='Not performed'} | ConvertTo-Json -Depth 5 | Set-Content (Join-Path $dir 'validation.json') -Encoding UTF8
Get-ChildItem $dir -File | Where-Object{$_.Name -ne 'artifact_manifest.json'} | ForEach-Object{[pscustomobject]@{name=$_.Name;sha256=(Get-FileHash $_.FullName).Hash.ToLowerInvariant()}} | ConvertTo-Json | Set-Content (Join-Path $dir 'artifact_manifest.json') -Encoding UTF8
Write-Output "Verified scenario workbook: 4 sheets, $count cells; 12 scenarios; all approved inputs covered."
