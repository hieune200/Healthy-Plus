<#
Update .env interactively (PowerShell)

This script helps you create or update the project `.env` file by
prompting for API keys securely (no echo). Run this locally - do NOT
paste secrets into chat. The script will write plaintext keys into
`.env` so keep that file out of source control.

Usage (from repo root):
  powershell -ExecutionPolicy Bypass -File .\scripts\update-env.ps1

#>

Write-Host "Update .env - interactive helper" -ForegroundColor Cyan

$cwd = Get-Location
$envPath = Join-Path $cwd '.env'

function Read-SecureStringPlain([string]$prompt) {
  $ss = Read-Host -AsSecureString $prompt
  if (-not $ss) { return '' }
  $bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($ss)
  try { [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr) } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr) }
}

Write-Host "You can leave a value blank to keep existing or placeholder values." -ForegroundColor Yellow

$openai = Read-SecureStringPlain "OPENAI_API_KEY (press Enter to skip)"
$gemini = Read-SecureStringPlain "GEMINI_API_KEY (press Enter to skip)"
$geminiModel = Read-Host "GEMINI_MODEL (default: text-bison-001)"
if ([string]::IsNullOrWhiteSpace($geminiModel)) { $geminiModel = 'text-bison-001' }
$chatProvider = Read-Host "CHAT_PROVIDER (gemini|openai|leave blank for auto)"

# Read existing .env into a dictionary
$existing = @{}
if (Test-Path $envPath) {
  Get-Content $envPath | ForEach-Object {
    if ($_ -match '^[\s#]*$') { return }
    if ($_ -match '^[\s]*#') { return }
    $idx = $_.IndexOf('=')
    if ($idx -gt 0) {
      $k = $_.Substring(0,$idx).Trim()
      $v = $_.Substring($idx+1).Trim()
      $existing[$k] = $v
    }
  }
}

function Set-OrDefault($key, $value, $default) {
  if (-not [string]::IsNullOrWhiteSpace($value)) { $existing[$key] = $value; return }
  if (-not $existing.ContainsKey($key)) { $existing[$key] = $default }
}

Set-OrDefault 'OPENAI_API_KEY' $openai 'sk-your-openai-key-here'
Set-OrDefault 'OPENAI_MODEL' '' 'gpt-3.5-turbo'
Set-OrDefault 'GEMINI_API_KEY' $gemini 'your-gemini-or-google-api-key-here'
Set-OrDefault 'GEMINI_MODEL' $geminiModel 'text-bison-001'
Set-OrDefault 'GEMINI_API_URL' '' 'https://generativelanguage.googleapis.com/v1beta2'

if (-not [string]::IsNullOrWhiteSpace($chatProvider)) { $existing['CHAT_PROVIDER'] = $chatProvider }

# Preserve other common keys if present (PORT etc.)
if (-not $existing.ContainsKey('PORT')) { $existing['PORT'] = '5000' }

# Write .env with comments header
$header = @(
  '# .env generated/updated by scripts/update-env.ps1',
  '# Do NOT commit this file to version control. It contains secrets.'
)

$lines = @()
$lines += $header
foreach ($k in $existing.Keys) {
  $lines += "${k}=${existing[$k]}"
}

Set-Content -Path $envPath -Value $lines -Encoding UTF8

Write-Host "Wrote $envPath" -ForegroundColor Green
Write-Host "Reminder: do not commit .env to source control. Restart your server to apply changes." -ForegroundColor Yellow

Write-Host "To restart the dev proxy run: npm run server (or npm run dev)" -ForegroundColor Cyan
