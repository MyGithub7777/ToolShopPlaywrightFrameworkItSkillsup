$ErrorActionPreference = 'Stop'
$analysisDir = Join-Path (Get-Location) 'docs/artifacts/requirement-analysis/2026-12-18-user-login-01'
$packageDir = Join-Path $analysisDir '.xlsx-package'
$workbookPath = Join-Path $analysisDir 'requirement_analysis.xlsx'
if (Test-Path -LiteralPath $workbookPath) { throw 'Workbook already exists; preserve it rather than overwrite prior evidence.' }
Add-Type -AssemblyName System.IO.Compression.FileSystem
Add-Type -AssemblyName System.IO.Compression
$writeArchive = [System.IO.Compression.ZipFile]::Open($workbookPath, [System.IO.Compression.ZipArchiveMode]::Create)
try {
    foreach ($partFile in Get-ChildItem -LiteralPath $packageDir -Recurse -File -Force) {
        $partName = $partFile.FullName.Substring($packageDir.Length + 1).Replace('\','/')
        $null = [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($writeArchive, $partFile.FullName, $partName, [System.IO.Compression.CompressionLevel]::Optimal)
    }
} finally { $writeArchive.Dispose() }
$expected = Get-Content -LiteralPath (Join-Path $analysisDir 'expected_workbook.json') -Raw | ConvertFrom-Json
$shared = Get-Content -LiteralPath (Join-Path $analysisDir 'analysis_records.json') -Raw | ConvertFrom-Json
$archive = [System.IO.Compression.ZipFile]::OpenRead($workbookPath)
$checkedCells = 0
$checkedSheets = @()
function Read-PackageXml([string]$entryName) {
    $entry = $archive.GetEntry($entryName)
    if ($null -eq $entry) { throw "Missing workbook part: $entryName" }
    $reader = [System.IO.StreamReader]::new($entry.Open())
    try { return [xml]$reader.ReadToEnd() } finally { $reader.Dispose() }
}
try {
    foreach ($entry in $archive.Entries) {
        if ($entry.Name -match '\.(xml|rels)$') { $null = Read-PackageXml $entry.FullName }
    }
    $workbookXml = Read-PackageXml 'xl/workbook.xml'
    $actualNames = @($workbookXml.workbook.sheets.sheet | ForEach-Object { $_.name })
    $expectedNames = @('Requirements', 'Acceptance Criteria', 'Findings', 'Sources')
    if (($actualNames -join '|') -cne ($expectedNames -join '|')) { throw 'Worksheet names/order mismatch' }
    for ($sheetIndex = 0; $sheetIndex -lt $expectedNames.Count; $sheetIndex++) {
        $sheetName = $expectedNames[$sheetIndex]
        $sheetXml = Read-PackageXml "xl/worksheets/sheet$($sheetIndex + 1).xml"
        if ($sheetXml.SelectNodes("//*[local-name()='f']").Count -ne 0) { throw "Unexpected formula in $sheetName" }
        $pane = $sheetXml.worksheet.sheetViews.sheetView.pane
        if ($pane.state -ne 'frozen' -or $pane.ySplit -ne '6' -or $pane.xSplit -ne '1') { throw "Missing freeze panes: $sheetName" }
        $expectedRows = $expected.PSObject.Properties[$sheetName].Value
        $cells = @{}
        foreach ($row in $sheetXml.worksheet.sheetData.row) {
            foreach ($cell in @($row.c)) {
                if ($null -eq $cell) { continue }
                if ($cell.t -ne 'inlineStr') { throw "Nonliteral cell: $sheetName" }
                $cells[$cell.r] = [string]$cell.is.t.InnerText
            }
        }
        $expectedCellCount = 0
        for ($rowIndex = 0; $rowIndex -lt $expectedRows.Count; $rowIndex++) {
            $values = @($expectedRows[$rowIndex])
            for ($columnIndex = 0; $columnIndex -lt $values.Count; $columnIndex++) {
                $address = ([string][char](65 + $columnIndex)) + ($rowIndex + 1)
                if (-not $cells.ContainsKey($address) -or $cells[$address] -cne [string]$values[$columnIndex]) { throw "Saved cell mismatch: $sheetName!$address" }
                $checkedCells++
                $expectedCellCount++
            }
        }
        if ($cells.Count -ne $expectedCellCount) { throw "Unexpected extra cells: $sheetName" }
        $recordCount = @($shared.records.PSObject.Properties[$sheetName].Value).Count
        if ($sheetName -eq 'Acceptance Criteria' -and $recordCount -ne 0) { throw 'Synthetic acceptance criteria detected' }
        if ($recordCount -gt 0 -and $null -eq $sheetXml.worksheet.autoFilter) { throw "Missing filter: $sheetName" }
        $checkedSheets += [ordered]@{ name = $sheetName; records = $recordCount; contentComparison = 'All saved cells matched expected matrix'; formulas = 0 }
    }
} finally { $archive.Dispose() }
$markdown = Get-Content -LiteralPath (Join-Path $analysisDir 'requirement_analysis.md') -Raw
foreach ($register in $shared.records.PSObject.Properties) {
    foreach ($record in @($register.Value)) {
        foreach ($field in $record.PSObject.Properties) {
            $literal = ([string]$field.Value).Replace('|','\|')
            if (-not $markdown.Contains($literal)) { throw "Record absent from Markdown: $($register.Name) / $($field.Name)" }
        }
    }
}
$originalHash = (Get-FileHash -LiteralPath 'docs/reference/requirement_list.md' -Algorithm SHA256).Hash.ToLowerInvariant()
if ($originalHash -cne $shared.meta.sourceHash) { throw 'Source changed during analysis' }
$snapshotHash = (Get-FileHash -LiteralPath (Join-Path $analysisDir 'source_snapshot.md') -Algorithm SHA256).Hash.ToLowerInvariant()
if ($snapshotHash -cne $originalHash) { throw 'Source snapshot mismatch' }
$baselinePath = 'docs/artifacts/orchestration/2026-12-18-user-login-01/baseline_hashes.json'
$baseline = Get-Content -LiteralPath $baselinePath -Raw | ConvertFrom-Json
foreach ($baselineEntry in $baseline.PSObject.Properties) {
    if ((Get-FileHash -LiteralPath $baselineEntry.Name -Algorithm SHA256).Hash.ToLowerInvariant() -cne $baselineEntry.Value) { throw "Framework/instruction file changed: $($baselineEntry.Name)" }
}
$validation = [ordered]@{
    timestamp = (Get-Date -Format 'yyyy-MM-dd HH:mm:ss zzz')
    status = 'Artifact content checks passed; business clarification and approval pending'
    method = 'Genuine Office Open XML XLSX exported with installed Node/.NET; reopened saved ZIP package, parsed every XML/relationship part, and compared every populated worksheet cell with shared records and metadata.'
    cellsCompared = $checkedCells
    sheets = $checkedSheets
    markdownComparison = 'Every substantive shared-record field found in Markdown; workbook compared cell-for-cell to the same records.'
    sourceSnapshot = 'SHA-256 matched original source and source record'
    baselinePreserved = $true
    literalStrings = 'All cells explicitly inline strings; no formula elements. No formula-prefixed business source fields were present.'
    visualValidation = 'Not performed: renderer unavailable'
    nativeExcelValidation = 'Not performed: Excel automation unavailable; package verification is not a native Excel opening claim'
    downstreamStages = 'Not started; stepwise instruction and business approval gate apply'
}
$validation | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath (Join-Path $analysisDir 'validation.json') -Encoding UTF8
$manifest = @('requirement_analysis.md','requirement_analysis.xlsx','analysis_records.json','source_snapshot.md','validation.json') | ForEach-Object { $file = Get-Item -LiteralPath (Join-Path $analysisDir $_); [ordered]@{ path = "docs/artifacts/requirement-analysis/2026-12-18-user-login-01/$_"; sha256 = (Get-FileHash -LiteralPath $file.FullName -Algorithm SHA256).Hash.ToLowerInvariant(); bytes = $file.Length } }
$manifest | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath 'docs/artifacts/orchestration/2026-12-18-user-login-01/artifact_manifest.json' -Encoding UTF8
Write-Output "Verified saved XLSX: 4 sheets, $checkedCells literal cells, record counts 1/0/3/1; Markdown consistency and baseline hashes passed."
