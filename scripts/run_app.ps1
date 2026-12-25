param(
    [string]$BindHost = "127.0.0.1",
    [int]$Port = 8765,
    [switch]$NoBrowser
)

$ErrorActionPreference = "Stop"
$ProjectRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
Set-Location $ProjectRoot

$Url = "http://$BindHost`:$Port"
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  PTIT OJ Study Local Web App" -ForegroundColor Cyan
Write-Host "  URL: $Url" -ForegroundColor Green
Write-Host "  DB : $ProjectRoot\data\ptit_oj.db" -ForegroundColor Gray
Write-Host "  Press Ctrl+C to stop server." -ForegroundColor Yellow
Write-Host "==========================================" -ForegroundColor Cyan

if (-not $NoBrowser) {
    Start-Job -ScriptBlock {
        param($TargetUrl)
        Start-Sleep -Seconds 2
        Start-Process $TargetUrl
    } -ArgumentList $Url | Out-Null
}

python -m uvicorn app.server:app --host $BindHost --port $Port
