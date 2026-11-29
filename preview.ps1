# Local preview server for richestrich.github.io
# Usage:
#   .\preview.ps1              # serve on http://localhost:8000 and open the browser
#   .\preview.ps1 -Port 9000   # try port 9000 first
#   .\preview.ps1 -NoBrowser   # do not open a browser
# Stop with Ctrl+C.

param(
    [int]$Port = 8000,
    [switch]$NoBrowser
)

$ErrorActionPreference = "Stop"

# Always serve the folder that contains this script, no matter where it is called from.
$root = $PSScriptRoot
if (-not $root) { $root = (Get-Location).Path }

$python = (Get-Command python -ErrorAction SilentlyContinue)
if (-not $python) {
    Write-Host "python not found on PATH." -ForegroundColor Red
    exit 1
}

function Test-PortFree {
    param([int]$Candidate)
    $listener = $null
    try {
        $listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Loopback, $Candidate)
        $listener.Start()
        return $true
    } catch {
        return $false
    } finally {
        if ($listener) { $listener.Stop() }
    }
}

$chosen = $null
foreach ($candidate in $Port..($Port + 19)) {
    if (Test-PortFree -Candidate $candidate) { $chosen = $candidate; break }
}

if (-not $chosen) {
    Write-Host "No free port in range $Port..$($Port + 19). Try -Port with another value." -ForegroundColor Red
    exit 1
}

$url = "http://localhost:$chosen/"

Write-Host ""
Write-Host "  Serving : $root" -ForegroundColor Cyan
Write-Host "  URL     : $url" -ForegroundColor Green
Write-Host "  Stop    : Ctrl+C" -ForegroundColor DarkGray
Write-Host ""

if (-not $NoBrowser) { Start-Process $url }

Set-Location $root
# http.server adds no caching headers by default, so edits show up on a plain refresh.
python -m http.server $chosen --bind 127.0.0.1
