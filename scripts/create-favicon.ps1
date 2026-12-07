Add-Type -AssemblyName System.Drawing
$siteRoot = Split-Path $PSScriptRoot -Parent
$bitmap = New-Object System.Drawing.Bitmap 192,192
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$graphics.Clear([System.Drawing.ColorTranslator]::FromHtml('#0b203c'))
$gold = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#cfb16b'))
$white = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::White)
$font = New-Object System.Drawing.Font 'Georgia',78,([System.Drawing.FontStyle]::Bold),([System.Drawing.GraphicsUnit]::Pixel)
$format = New-Object System.Drawing.StringFormat
$format.Alignment = [System.Drawing.StringAlignment]::Center
$format.LineAlignment = [System.Drawing.StringAlignment]::Center
$graphics.DrawString('PT',$font,$white,([System.Drawing.RectangleF]::new(0,0,192,171)),$format)
$graphics.FillRectangle($gold,42,155,108,8)
$iconPath = Join-Path $siteRoot 'assets/images/favicon.png'
$bitmap.Save($iconPath,[System.Drawing.Imaging.ImageFormat]::Png)
$pngBytes = [IO.File]::ReadAllBytes($iconPath)
$stream = New-Object IO.MemoryStream
$writer = New-Object IO.BinaryWriter $stream
$writer.Write([uint16]0); $writer.Write([uint16]1); $writer.Write([uint16]1)
$writer.Write([byte]192); $writer.Write([byte]192); $writer.Write([byte]0); $writer.Write([byte]0)
$writer.Write([uint16]1); $writer.Write([uint16]32); $writer.Write([uint32]$pngBytes.Length); $writer.Write([uint32]22)
$writer.Write($pngBytes); $writer.Flush()
[IO.File]::WriteAllBytes((Join-Path $siteRoot 'favicon.ico'),$stream.ToArray())
$writer.Dispose(); $stream.Dispose(); $graphics.Dispose(); $bitmap.Dispose(); $font.Dispose(); $gold.Dispose(); $white.Dispose(); $format.Dispose()
Write-Output 'Created 192px PT favicon and ICO.'
