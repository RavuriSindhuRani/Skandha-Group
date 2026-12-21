# ======================================================================
# Skandha Group - Complete Source Code Packaging Script
# Creates a clean, portable ZIP file of the entire project
# Excludes unnecessary build caches, node_modules, and git history
# ======================================================================

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$rootDir = (Get-Item ".").FullName
$zipFile = Join-Path $rootDir "skandha-project-source.zip"

if (Test-Path $zipFile) {
    Remove-Item $zipFile -Force
}

Write-Host "Creating $zipFile..."
$zip = [System.IO.Compression.ZipFile]::Open($zipFile, [System.IO.Compression.ZipArchiveMode]::Create)
$files = Get-ChildItem -Path $rootDir -Recurse -File

$excludeDirs = @(
    '\.git\',
    '\node_modules\',
    '\client\node_modules\',
    '\server\node_modules\',
    '\dist\',
    '\client\dist\'
)

$excludeFiles = @(
    'skandha-project-source.zip',
    'dist-lightweight.zip'
)

$count = 0
foreach ($f in $files) {
    $skip = $false
    
    foreach ($exDir in $excludeDirs) {
        if ($f.FullName -like "*$exDir*") {
            $skip = $true
            break
        }
    }
    
    if ($skip) { continue }
    
    if ($excludeFiles -contains $f.Name) {
        continue
    }

    $relPath = $f.FullName.Substring($rootDir.Length + 1).Replace('\', '/')
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $f.FullName, $relPath, [System.IO.Compression.CompressionLevel]::Optimal)
    $count++
}

$zip.Dispose()
$mb = [math]::Round((Get-Item $zipFile).Length / 1MB, 2)
Write-Host "Successfully packaged $count project files into $zipFile" -ForegroundColor Green
Write-Host "Total ZIP Size: $mb MB (Well below the 2 GB limit!)" -ForegroundColor Cyan
