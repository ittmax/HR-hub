# Setup Frontend Dependencies and Configuration
Write-Host "Setting up frontend dependencies..." -ForegroundColor Green

# Navigate to frontend directory
Set-Location frontend

# Install dependencies
Write-Host "Installing npm dependencies..." -ForegroundColor Yellow
npm install

# Initialize Tailwind CSS
Write-Host "Initializing Tailwind CSS..." -ForegroundColor Yellow
npx tailwindcss init -p

# Build the project
Write-Host "Building the project..." -ForegroundColor Yellow
npm run build

Write-Host "Frontend setup complete!" -ForegroundColor Green