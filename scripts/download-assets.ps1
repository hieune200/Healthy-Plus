# Download assets into src/Assets
# Usage: .\download-assets.ps1
# This script downloads example images into the project's src/Assets folder.
# Run in PowerShell (ExecutionPolicy might need bypass):
# powershell -ExecutionPolicy Bypass -File .\scripts\download-assets.ps1

$assetsDir = Join-Path -Path $PSScriptRoot -ChildPath "..\src\Assets"
$assetsDir = Resolve-Path $assetsDir | Select-Object -ExpandProperty Path
if (!(Test-Path $assetsDir)){
    New-Item -ItemType Directory -Path $assetsDir | Out-Null
}

# Example image URLs (unsplash source). Replace or add your own licensed images.
$files = @(
    @{ url = 'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?w=1600&q=80&auto=format&fit=crop'; out='hero-doctor.jpg' },
    @{ url = 'https://images.unsplash.com/photo-1550831107-1553da8c8464?w=1200&q=80&auto=format&fit=crop'; out='doctor-group.jpg' },
    @{ url = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80&auto=format&fit=crop'; out='doctor-bg.jpg' }
)

foreach ($f in $files){
    $dest = Join-Path $assetsDir $($f.out)
    Write-Host "Downloading $($f.url) -> $dest"
    try{
        Invoke-WebRequest -Uri $f.url -OutFile $dest -UseBasicParsing -ErrorAction Stop
    } catch {
        Write-Warning "Failed to download $($f.url): $_"
    }
}

Write-Host "Done. Images saved to: $assetsDir"