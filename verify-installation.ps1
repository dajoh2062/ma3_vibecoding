# Travel Assistant - Verification Script
# Run this to verify all prerequisites are installed

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Verifying Installation" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$allGood = $true

# Check Java
Write-Host "Checking Java..." -ForegroundColor Cyan
$javaOutput = java -version 2>&1
if ($LASTEXITCODE -eq 0 -or $javaOutput) {
    $javaVersion = $javaOutput | Select-String "version" | Select-Object -First 1
    if ($javaVersion) {
        Write-Host "✅ Java: $javaVersion" -ForegroundColor Green
        
        # Check if it's Java 17 or higher
        if ($javaOutput -match '"(\d+)\.') {
            $majorVersion = [int]$matches[1]
            if ($majorVersion -lt 17) {
                Write-Host "⚠️  Warning: Java $majorVersion found, but Java 17+ is recommended" -ForegroundColor Yellow
            }
        }
    } else {
        Write-Host "❌ Java: Not found or not in PATH" -ForegroundColor Red
        $allGood = $false
    }
} else {
    Write-Host "❌ Java: Not found or not in PATH" -ForegroundColor Red
    $allGood = $false
}
Write-Host ""

# Check Maven
Write-Host "Checking Maven..." -ForegroundColor Cyan
$mavenOutput = mvn -version 2>&1
if ($LASTEXITCODE -eq 0 -or $mavenOutput) {
    $mavenVersion = $mavenOutput | Select-String "Apache Maven" | Select-Object -First 1
    if ($mavenVersion) {
        Write-Host "✅ Maven: $mavenVersion" -ForegroundColor Green
    } else {
        Write-Host "❌ Maven: Not found or not in PATH" -ForegroundColor Red
        $allGood = $false
    }
} else {
    Write-Host "❌ Maven: Not found or not in PATH" -ForegroundColor Red
    $allGood = $false
}
Write-Host ""

# Check Node.js
Write-Host "Checking Node.js..." -ForegroundColor Cyan
$nodeVersion = node -v 2>&1
if ($LASTEXITCODE -eq 0 -and $nodeVersion) {
    Write-Host "✅ Node.js: $nodeVersion" -ForegroundColor Green
    
    # Check version (should be 18+)
    $versionNum = [int]($nodeVersion -replace 'v(\d+)\..*', '$1')
    if ($versionNum -lt 18) {
        Write-Host "⚠️  Warning: Node.js $nodeVersion found, but v18+ is recommended" -ForegroundColor Yellow
    }
} else {
    Write-Host "❌ Node.js: Not found or not in PATH" -ForegroundColor Red
    $allGood = $false
}
Write-Host ""

# Check npm
Write-Host "Checking npm..." -ForegroundColor Cyan
$npmVersion = npm -v 2>&1
if ($LASTEXITCODE -eq 0 -and $npmVersion) {
    Write-Host "✅ npm: v$npmVersion" -ForegroundColor Green
} else {
    Write-Host "❌ npm: Not found or not in PATH" -ForegroundColor Red
    $allGood = $false
}
Write-Host ""

# Check if we're in the project directory
$isProjectDir = Test-Path "backend\pom.xml" -PathType Leaf
if ($isProjectDir) {
    Write-Host "✅ Current directory: Project root detected" -ForegroundColor Green
} else {
    Write-Host "⚠️  Current directory: Not in project root" -ForegroundColor Yellow
    Write-Host "   Navigate to: C:\Users\johan\Desktop\ma3_vibecoding" -ForegroundColor Yellow
}
Write-Host ""

# Final verdict
Write-Host "========================================" -ForegroundColor Cyan
if ($allGood) {
    Write-Host "  ✅ ALL CHECKS PASSED!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "You're ready to run the application! 🚀" -ForegroundColor Green
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    if ($isProjectDir) {
        Write-Host "  1. Run: .\start-all.bat" -ForegroundColor White
    } else {
        Write-Host "  1. Navigate to: C:\Users\johan\Desktop\ma3_vibecoding" -ForegroundColor White
        Write-Host "  2. Run: .\start-all.bat" -ForegroundColor White
    }
    Write-Host "  2. Wait for both services to start" -ForegroundColor White
    Write-Host "  3. Open browser to: http://localhost:3000" -ForegroundColor White
    Write-Host ""
    Write-Host "First run will take 5-10 minutes (downloads dependencies)" -ForegroundColor Yellow
} else {
    Write-Host "  ❌ SOME CHECKS FAILED" -ForegroundColor Red
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Solutions:" -ForegroundColor Yellow
    Write-Host "  1. If you just installed, close and open a NEW terminal" -ForegroundColor White
    Write-Host "  2. Run install-prerequisites.ps1 as Administrator" -ForegroundColor White
    Write-Host "  3. Check TERMINAL_INSTALL.md for manual installation" -ForegroundColor White
    Write-Host ""
}
Write-Host ""

