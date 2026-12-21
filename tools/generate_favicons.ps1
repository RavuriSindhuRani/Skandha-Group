Add-Type -AssemblyName System.Drawing

$srcPath = "d:\Skandha Group\client\public\assets\skandha_circle_orange_crest.png"
if (-not (Test-Path $srcPath)) {
    Write-Error "Source image not found: $srcPath"
    exit 1
}

$srcImg = [System.Drawing.Bitmap]::FromFile($srcPath)

function Resize-And-Save($img, $width, $height, $outPath) {
    $destRect = New-Object System.Drawing.Rectangle(0, 0, $width, $height)
    $destImg = New-Object System.Drawing.Bitmap($width, $height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $destImg.SetResolution($img.HorizontalResolution, $img.VerticalResolution)

    $graphics = [System.Drawing.Graphics]::FromImage($destImg)
    $graphics.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceOver
    $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

    $graphics.DrawImage($img, $destRect, 0, 0, $img.Width, $img.Height, [System.Drawing.GraphicsUnit]::Pixel)
    $graphics.Dispose()

    $destImg.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $destImg.Dispose()
    Write-Host "Generated: $outPath ($width x $height)"
}

Resize-And-Save $srcImg 48 48 "d:\Skandha Group\client\public\favicon-48x48.png"
Resize-And-Save $srcImg 96 96 "d:\Skandha Group\client\public\favicon-96x96.png"
Resize-And-Save $srcImg 192 192 "d:\Skandha Group\client\public\favicon-192x192.png"
Resize-And-Save $srcImg 512 512 "d:\Skandha Group\client\public\favicon-512x512.png"
Resize-And-Save $srcImg 32 32 "d:\Skandha Group\client\public\favicon-32x32.png"
Resize-And-Save $srcImg 16 16 "d:\Skandha Group\client\public\favicon-16x16.png"
Resize-And-Save $srcImg 180 180 "d:\Skandha Group\client\public\apple-touch-icon.png"
Resize-And-Save $srcImg 48 48 "d:\Skandha Group\client\public\favicon.png"

# Also generate a valid .ico file containing standard icon headers
# In .NET we can convert 48x48 or 32x32 bitmap to icon
$bm48 = New-Object System.Drawing.Bitmap("d:\Skandha Group\client\public\favicon-48x48.png")
$hIcon = $bm48.GetHicon()
$icon = [System.Drawing.Icon]::FromHandle($hIcon)
$fileStream = New-Object System.IO.FileStream("d:\Skandha Group\client\public\favicon.ico", [System.IO.FileMode]::Create)
$icon.Save($fileStream)
$fileStream.Close()
$icon.Dispose()
$bm48.Dispose()

$srcImg.Dispose()
Write-Host "All favicons generated successfully!"
