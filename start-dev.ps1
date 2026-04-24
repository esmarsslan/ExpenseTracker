$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$apiPath = Join-Path $root 'ExpenseTracker.Api'
$webPath = Join-Path $root 'Fintrack.Web'
$pidsFile = Join-Path $root '.dev-terminals.json'

function Get-ListeningProcessId([int]$port) {
    $conn = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($null -eq $conn) { return $null }
    return $conn.OwningProcess
}

$apiPid = Get-ListeningProcessId 5264
$webPid = Get-ListeningProcessId 4200
$started = @{}

if ($apiPid) {
    Write-Host "API already listening on http://localhost:5264 (PID: $apiPid)"
} else {
    $apiTerminal = Start-Process powershell -PassThru -ArgumentList @(
        '-NoExit',
        '-Command',
        "Set-Location '$apiPath'; dotnet run"
    )
    $started.apiTerminalPid = $apiTerminal.Id
    Write-Host "API terminal started (terminal PID: $($apiTerminal.Id))"
}

if ($webPid) {
    Write-Host "Web already listening on http://localhost:4200 (PID: $webPid)"
} else {
    $webTerminal = Start-Process powershell -PassThru -ArgumentList @(
        '-NoExit',
        '-Command',
        "Set-Location '$webPath'; npm start"
    )
    $started.webTerminalPid = $webTerminal.Id
    Write-Host "Web terminal started (terminal PID: $($webTerminal.Id))"
}

if ($started.Count -gt 0) {
    $started | ConvertTo-Json | Set-Content -Path $pidsFile -Encoding UTF8
    Write-Host "Saved terminal metadata to $pidsFile"
}

Write-Host "Ready: API http://localhost:5264, Web http://localhost:4200"
