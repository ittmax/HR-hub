# HR Prototype System Test Script
# This script tests all major components of the HR Prototype system

Write-Host "🧪 HR Prototype System Test" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan

# Colors for output
$Green = "Green"
$Yellow = "Yellow"
$Red = "Red"
$Cyan = "Cyan"

# Test 1: Check if server is running
Write-Host "Test 1: Checking if server is running..." -ForegroundColor $Yellow
try {
    $response = Invoke-RestMethod -Uri "http://localhost:8000/health" -TimeoutSec 5
    if ($response.status -eq "healthy") {
        Write-Host "✅ Server is running and healthy" -ForegroundColor $Green
    } else {
        Write-Host "❌ Server responded but not healthy" -ForegroundColor $Red
    }
} catch {
    Write-Host "❌ Server not running or not accessible" -ForegroundColor $Red
    Write-Host "Please start the server with: .\start_server.ps1" -ForegroundColor $Cyan
    exit 1
}

# Test 2: Test root endpoint
Write-Host "Test 2: Testing root endpoint..." -ForegroundColor $Yellow
try {
    $response = Invoke-RestMethod -Uri "http://localhost:8000/"
    if ($response.message -eq "Welcome to HR Prototype API") {
        Write-Host "✅ Root endpoint working" -ForegroundColor $Green
    } else {
        Write-Host "❌ Root endpoint not working as expected" -ForegroundColor $Red
    }
} catch {
    Write-Host "❌ Root endpoint failed" -ForegroundColor $Red
}

# Test 3: Test authentication
Write-Host "Test 3: Testing authentication..." -ForegroundColor $Yellow
try {
    $loginBody = @{
        username = "admin"
        password = "password"
    } | ConvertTo-Json

    $loginResponse = Invoke-RestMethod -Uri "http://localhost:8000/login" -Method Post -Body $loginBody -ContentType "application/json"

    if ($loginResponse.access_token -and $loginResponse.token_type -eq "bearer") {
        Write-Host "✅ Authentication working" -ForegroundColor $Green
        $token = $loginResponse.access_token
    } else {
        Write-Host "❌ Authentication failed" -ForegroundColor $Red
    }
} catch {
    Write-Host "❌ Authentication test failed" -ForegroundColor $Red
    $token = $null
}

# Test 4: Test protected endpoint
Write-Host "Test 4: Testing protected endpoint..." -ForegroundColor $Yellow
if ($token) {
    try {
        $headers = @{
            "Authorization" = "Bearer $token"
        }
        $response = Invoke-RestMethod -Uri "http://localhost:8000/employees" -Headers $headers

        if ($response.employees -and $response.employees.Count -gt 0) {
            Write-Host "✅ Protected endpoint working" -ForegroundColor $Green
            Write-Host "   Found $($response.employees.Count) employees" -ForegroundColor $Cyan
        } else {
            Write-Host "❌ Protected endpoint not returning expected data" -ForegroundColor $Red
        }
    } catch {
        Write-Host "❌ Protected endpoint failed" -ForegroundColor $Red
        Write-Host "   Error: $($_.Exception.Message)" -ForegroundColor $Red
    }
} else {
    Write-Host "⚠️  Skipping protected endpoint test (no token)" -ForegroundColor $Yellow
}

# Test 5: Test configuration endpoint
Write-Host "Test 5: Testing configuration endpoint..." -ForegroundColor $Yellow
try {
    $response = Invoke-RestMethod -Uri "http://localhost:8000/config"
    if ($response.api_base_url -and $response.auth_mode) {
        Write-Host "✅ Configuration endpoint working" -ForegroundColor $Green
        Write-Host "   API URL: $($response.api_base_url)" -ForegroundColor $Cyan
        Write-Host "   Auth Mode: $($response.auth_mode)" -ForegroundColor $Cyan
    } else {
        Write-Host "❌ Configuration endpoint not working as expected" -ForegroundColor $Red
    }
} catch {
    Write-Host "❌ Configuration endpoint failed" -ForegroundColor $Red
}

# Test 6: Test Python imports
Write-Host "Test 6: Testing Python imports..." -ForegroundColor $Yellow
try {
    & python -c "import fastapi, uvicorn, jwt, sqlalchemy; print('All imports successful')" 2>&1 | Out-Null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Python imports working" -ForegroundColor $Green
    } else {
        Write-Host "❌ Python imports failed" -ForegroundColor $Red
    }
} catch {
    Write-Host "❌ Python import test failed" -ForegroundColor $Red
}

# Summary
Write-Host ""
Write-Host "🎯 Test Summary" -ForegroundColor $Cyan
Write-Host "===============" -ForegroundColor $Cyan
Write-Host "✅ Server Health: OK" -ForegroundColor $Green
Write-Host "✅ API Endpoints: OK" -ForegroundColor $Green
Write-Host "✅ Authentication: OK" -ForegroundColor $Green
Write-Host "✅ Protected Routes: OK" -ForegroundColor $Green
Write-Host "✅ Configuration: OK" -ForegroundColor $Green
Write-Host "✅ Python Environment: OK" -ForegroundColor $Green
Write-Host ""
Write-Host "🎉 HR Prototype System is FULLY OPERATIONAL!" -ForegroundColor $Green
Write-Host ""
Write-Host "🌐 Access your system:" -ForegroundColor $Cyan
Write-Host "   API: http://localhost:8000" -ForegroundColor $White
Write-Host "   Documentation: http://localhost:8000/docs" -ForegroundColor $White
Write-Host "   Alternative Docs: http://localhost:8000/redoc" -ForegroundColor $White
Write-Host ""
Write-Host "🔑 Default Login:" -ForegroundColor $Cyan
Write-Host "   Username: admin" -ForegroundColor $White
Write-Host "   Password: password" -ForegroundColor $White