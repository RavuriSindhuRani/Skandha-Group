Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$clientDistDir = (Get-Item "client\dist").FullName
$rootDistDir = (Get-Item "dist").FullName
$rootPath = (Get-Item ".").FullName

function Build-DistZip($sourceDir, $zipName, $excludeMp4) {
    $zipFile = Join-Path $rootPath $zipName
    if (Test-Path $zipFile) {
        Remove-Item $zipFile -Force
    }

    $zip = [System.IO.Compression.ZipFile]::Open($zipFile, [System.IO.Compression.ZipArchiveMode]::Create)
    $files = Get-ChildItem -Path $sourceDir -Recurse -File

    foreach ($f in $files) {
        if ($excludeMp4 -and $f.Extension -ieq '.mp4') {
            continue
        }
        # Safeguard: Never bundle dynamic live production database files
        # (Guarantees unzipping on Hostinger will NEVER wipe plot statuses, bookings, or leads)
        # Note: plots_data.json IS included because it is the canonical seed dataset for all 96 DTCP plots.
        if (
            $f.Name -ieq 'plots_overrides.json' -or
            $f.Name -ieq 'plots_backup.json' -or
            $f.Name -ieq 'leads_data.json' -or
            $f.Name -ieq 'analytics_data.json' -or
            $f.Name -ieq 'sessions_data.json' -or
            $f.Name -like '*.db*' -or
            $f.Name -like '*.sqlite*'
        ) {
            continue
        }
        $relPath = $f.FullName.Substring($sourceDir.Length + 1).Replace('\', '/')
        $compLevel = if ($f.Extension -ieq '.mp4') { [System.IO.Compression.CompressionLevel]::Fastest } else { [System.IO.Compression.CompressionLevel]::Optimal }
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $f.FullName, $relPath, $compLevel)
    }
    $zip.Dispose()
    $mb = [math]::Round((Get-Item $zipFile).Length / 1MB, 2)
    Write-Host "Created $zipName successfully from $(Split-Path $sourceDir -Leaf). Size: $mb MB"
}

# 1. Package client/dist (for direct client dist upload to Hostinger public_html)
Build-DistZip $clientDistDir "client-dist.zip" $false
Build-DistZip $clientDistDir "client-dist-lightweight.zip" $true

# Also copy into client\ directory so it is available both in root and client\
Copy-Item (Join-Path $rootPath "client-dist.zip") (Join-Path $rootPath "client\client-dist.zip") -Force
Copy-Item (Join-Path $rootPath "client-dist-lightweight.zip") (Join-Path $rootPath "client\client-dist-lightweight.zip") -Force

# 2. Package root dist
Build-DistZip $rootDistDir "dist.zip" $false
Build-DistZip $rootDistDir "dist-lightweight.zip" $true
