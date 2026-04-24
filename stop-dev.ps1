$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$pidsFile = Join-Path $root '.dev-terminals.json'

function Stop-PortProcess([int]$port, [string]$label) {
    $conn = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($null -eq $conn) {
        Write-Host "$label is not running on port $port"
        return
    }

    $pidToStop = $conn.OwningProcess
    try {
        $proc = Get-Process -Id $pidToStop -ErrorAction Stop
        Stop-Process -Id $pidToStop -Force
        Write-Host "Stopped $label ($($proc.ProcessName), PID: $pidToStop)"
    } catch {
        Write-Host "Failed to stop $label PID ${pidToStop}: $($_.Exception.Message)"
    }
}

Stop-PortProcess 5264 'API'
Stop-PortProcess 4200 'Web'

if (Test-Path $pidsFile) {
    try {
        $terminals = Get-Content -Raw -Path $pidsFile | ConvertFrom-Json
        if ($terminals.apiTerminalPid) {
            Stop-Process -Id $terminals.apiTerminalPid -Force -ErrorAction SilentlyContinue
        }
        if ($terminals.webTerminalPid) {
            Stop-Process -Id $terminals.webTerminalPid -Force -ErrorAction SilentlyContinue
        }
        Remove-Item $pidsFile -Force -ErrorAction SilentlyContinue
    } catch {
        Write-Host "Could not process ${pidsFile}: $($_.Exception.Message)"
    }
}

Write-Host 'Done.'
