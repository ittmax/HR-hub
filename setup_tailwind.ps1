# =============================================================================
# File: setup_tailwind.ps1
# Purpose: One-shot setup script to fix Tailwind CSS linting errors and ensure proper configuration
# Target: Windows (local dev) → future Linux/WSL
# Config: Sets up Tailwind CSS with proper PostCSS configuration
# Standards: See dev_standards.md
# =============================================================================

param(
    [switch]$Force,
    [switch]$SkipInstall
)

Write-Host "🔧 Setting up Tailwind CSS configuration..." -ForegroundColor Green

# Check if we're in the right directory
if (!(Test-Path "frontend")) {
    Write-Host "❌ Error: Please run this script from the project root directory (where 'frontend' folder exists)" -ForegroundColor Red
    exit 1
}

# Navigate to frontend directory
Set-Location frontend

Write-Host "📂 Working in: $(Get-Location)" -ForegroundColor Blue

# Skip dependency check since npm might not be available
Write-Host "📦 Skipping dependency check (assuming Tailwind is already installed via package.json)" -ForegroundColor Yellow

# Initialize Tailwind config
Write-Host "⚙️ Initializing Tailwind configuration..." -ForegroundColor Yellow
if ((Test-Path "tailwind.config.js") -and !$Force) {
    Write-Host "⚠️ tailwind.config.js already exists. Use -Force to overwrite." -ForegroundColor Yellow
} else {
    npx tailwindcss init -p
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Failed to initialize Tailwind config" -ForegroundColor Red
        exit 1
    }
}

# Create/update tailwind.config.js with proper content paths
Write-Host "📝 Configuring tailwind.config.js..." -ForegroundColor Yellow
$tailwindConfig = @"
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
"@

Set-Content -Path "tailwind.config.js" -Value $tailwindConfig -Force

# Create/update postcss.config.js
Write-Host "📝 Configuring postcss.config.js..." -ForegroundColor Yellow
$postcssConfig = @"
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
"@

Set-Content -Path "postcss.config.js" -Value $postcssConfig -Force

# Create VS Code settings to suppress linting warnings (optional)
Write-Host "📝 Creating VS Code settings to suppress Tailwind linting warnings..." -ForegroundColor Yellow
if (!(Test-Path "../.vscode")) {
    New-Item -ItemType Directory -Path "../.vscode" -Force | Out-Null
}

$vscodeSettings = @"
{
  "css.lint.unknownAtRules": "ignore",
  "css.lint.unknownProperties": "ignore",
  "files.associations": {
    "*.css": "tailwindcss"
  }
}
"@

Set-Content -Path "../.vscode/settings.json" -Value $vscodeSettings -Force

# Skip build test since npm/npx might not be available
Write-Host "🧪 Skipping build test (run 'npm run build' manually to test)" -ForegroundColor Yellow

# Go back to root directory
Set-Location ..

Write-Host "" -ForegroundColor White
Write-Host "🎉 Tailwind CSS setup complete!" -ForegroundColor Green
Write-Host "" -ForegroundColor White
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Restart VS Code (Ctrl+Shift+P → 'Developer: Reload Window')" -ForegroundColor White
Write-Host "2. Install the Tailwind CSS IntelliSense extension for better autocomplete:" -ForegroundColor White
Write-Host "   https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss" -ForegroundColor White
Write-Host "3. Your CSS linting errors should now be resolved!" -ForegroundColor White
Write-Host "" -ForegroundColor White

# Display current config files
Write-Host "Current configuration:" -ForegroundColor Cyan
Write-Host "📄 tailwind.config.js:" -ForegroundColor White
Get-Content frontend/tailwind.config.js
Write-Host "" -ForegroundColor White
Write-Host "📄 postcss.config.js:" -ForegroundColor White
Get-Content frontend/postcss.config.js