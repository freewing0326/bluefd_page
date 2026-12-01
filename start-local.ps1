$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$localRuntime = Join-Path $PSScriptRoot '.tools/node-v22.23.5-win-x64'
if (Test-Path -LiteralPath (Join-Path $localRuntime 'node.exe')) {
    $env:Path = $localRuntime + ';' + $env:Path
}
& npm.cmd run dev
