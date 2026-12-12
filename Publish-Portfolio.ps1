$ErrorActionPreference = 'Stop'
$source = $PSScriptRoot
$repo = 'https://github.com/Prajya934/prajwal-gunjal-portfolio.git'
$pages = 'https://github.com/Prajya934/prajwal-gunjal-portfolio/settings/pages'
function Run-Checked([string]$command, [string[]]$arguments) {
    & $command @arguments
    if ($LASTEXITCODE -ne 0) { throw "$command failed (exit $LASTEXITCODE). See the message above." }
}
try {
    Write-Host 'Prajwal Gunjal - GitHub Pages publishing' -ForegroundColor Cyan
    if (-not (Get-Command git.exe -ErrorAction SilentlyContinue)) { throw 'Git for Windows is required: https://git-scm.com/download/win' }
    if (-not (Test-Path (Join-Path $source 'package.json'))) { throw 'Extract the entire ZIP first.' }
    Write-Host 'This uploads your source, resume, contact details and original certificates to a PUBLIC GitHub repository.'
    Write-Host 'Review these files first. The private Cognizant employment letter is not included.'
    if ((Read-Host 'Type YES to publish') -ne 'YES') { Write-Host 'Publishing cancelled.'; exit 0 }
    $parent = Join-Path $env:LOCALAPPDATA ('PortfolioPublish-' + [guid]::NewGuid().ToString('N').Substring(0,8))
    New-Item -ItemType Directory -Path $parent | Out-Null
    $dest = Join-Path $parent 'prajwal-gunjal'
    Write-Host '[1/3] Cloning your repository (empty repositories supported)...' -ForegroundColor Cyan
    Run-Checked 'git.exe' @('clone',$repo,$dest)
    & robocopy.exe $source $dest /E /XD .git node_modules dist .vercel /XF .env .env.* *.tsbuildinfo /R:1 /W:1 /NFL /NDL /NJS /NP
    if ($LASTEXITCODE -ge 8) { throw 'Copy failed.' }
    Set-Location -LiteralPath $dest
    Run-Checked 'git.exe' @('config','user.name','Prajwal Gunjal')
    Run-Checked 'git.exe' @('config','user.email','247148865+Prajya934@users.noreply.github.com')
    Run-Checked 'git.exe' @('add','-A')
    & git.exe diff --cached --quiet
    if ($LASTEXITCODE -eq 1) { Run-Checked 'git.exe' @('commit','-m','Publish interactive QA engineering portfolio') }
    elseif ($LASTEXITCODE -ne 0) { throw 'Git diff failed.' }
    Write-Host '[2/3] Uploading source and all assets...' -ForegroundColor Cyan
    Run-Checked 'git.exe' @('push','origin','HEAD:main')
    Write-Host 'GitHub upload completed.' -ForegroundColor Green
    Write-Host '[3/3] Enable GitHub Pages once:' -ForegroundColor Cyan
    Write-Host 'In the opened page, choose GitHub Actions under Build and deployment > Source.'
    Write-Host 'Then open Actions > Deploy portfolio to GitHub Pages > Run workflow (main).'
    Write-Host 'After a successful deployment: https://prajya934.github.io/prajwal-gunjal-portfolio/'
    Write-Host "Local Git checkout: $dest"
    Start-Process $pages
} catch {
    Write-Host $_.Exception.Message -ForegroundColor Red
    Write-Host 'No force push was used. Share the error if publishing did not complete.'
    exit 1
}
