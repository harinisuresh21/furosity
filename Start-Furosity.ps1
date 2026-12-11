$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
if (!(Test-Path -LiteralPath '.env')) {
    $secret = [Guid]::NewGuid().ToString('N') + [Guid]::NewGuid().ToString('N')
    [IO.File]::WriteAllText((Join-Path $PSScriptRoot '.env'), "POSTGRES_PASSWORD=$secret")
}
docker compose up --build -d --wait
if ($LASTEXITCODE -ne 0) { throw 'Docker Compose could not start the site. Check that Docker Desktop is running.' }
Write-Host 'Furosity is ready at http://localhost:3000'