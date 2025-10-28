# Travel Assistant - Automated Installation Script
# Run this in PowerShell as Administrator

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Travel Assistant - Setup Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if running as Administrator
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)

if (-not $isAdmin) {
    Write-Host "❌ ERROR: This script must be run as Administrator!" -ForegroundColor Red
    Write-Host ""
    Write-Host "To run as Administrator:" -ForegroundColor Yellow
    Write-Host "1. Right-click on PowerShell" -ForegroundColor Yellow
    Write-Host "2. Select 'Run as Administrator'" -ForegroundColor Yellow
    Write-Host "3. Navigate to this folder and run the script again" -ForegroundColor Yellow
    Write-Host ""
    pause
    exit 1
}

Write-Host "✅ Running as Administrator" -ForegroundColor Green
Write-Host ""

# Function to check if a command exists
function Test-Command($command) {
    try {
        if (Get-Command $command -ErrorAction Stop) {
            return $true
        }
    }
    catch {
        return $false
    }
}

# Check current installations
Write-Host "Checking current installations..." -ForegroundColor Cyan
Write-Host ""

$javaInstalled = Test-Command "java"
$mavenInstalled = Test-Command "mvn"
$nodeInstalled = Test-Command "node"

if ($javaInstalled) {
    $javaVer = java -version 2>&1 | Select-String "version" | Select-Object -First 1
    Write-Host "✅ Java already installed: $javaVer" -ForegroundColor Green
} else {
    Write-Host "❌ Java not found" -ForegroundColor Yellow
}

if ($mavenInstalled) {
    $mavenVer = mvn -version 2>&1 | Select-String "Apache Maven" | Select-Object -First 1
    Write-Host "✅ Maven already installed: $mavenVer" -ForegroundColor Green
} else {
    Write-Host "❌ Maven not found" -ForegroundColor Yellow
}

if ($nodeInstalled) {
    $nodeVer = node -v
    Write-Host "✅ Node.js already installed: $nodeVer" -ForegroundColor Green
} else {
    Write-Host "❌ Node.js not found" -ForegroundColor Yellow
}

Write-Host ""

# If all installed, exit
if ($javaInstalled -and $mavenInstalled -and $nodeInstalled) {
    Write-Host "🎉 All prerequisites are already installed!" -ForegroundColor Green
    Write-Host ""
    Write-Host "You can now run the application with:" -ForegroundColor Cyan
    Write-Host "  .\start-all.bat" -ForegroundColor White
    Write-Host ""
    pause
    exit 0
}

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Installing Missing Software" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Try winget first
$useWinget = $false
if (Test-Command "winget") {
    Write-Host "✅ winget found - will use Windows Package Manager" -ForegroundColor Green
    $useWinget = $true
} else {
    Write-Host "⚠️  winget not found - checking for Chocolatey..." -ForegroundColor Yellow
    
    if (-not (Test-Command "choco")) {
        Write-Host "Installing Chocolatey..." -ForegroundColor Cyan
        Set-ExecutionPolicy Bypass -Scope Process -Force
        [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072
        try {
            Invoke-Expression ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
            Write-Host "✅ Chocolatey installed successfully" -ForegroundColor Green
        } catch {
            Write-Host "❌ Failed to install Chocolatey" -ForegroundColor Red
            Write-Host "Please install manually from: https://chocolatey.org/install" -ForegroundColor Yellow
            pause
            exit 1
        }
    } else {
        Write-Host "✅ Chocolatey found" -ForegroundColor Green
    }
}

Write-Host ""

# Install Java
if (-not $javaInstalled) {
    Write-Host "Installing Java JDK 17..." -ForegroundColor Cyan
    if ($useWinget) {
        winget install Microsoft.OpenJDK.17 --silent --accept-source-agreements --accept-package-agreements
    } else {
        choco install openjdk17 -y
    }
    Write-Host "✅ Java installation completed" -ForegroundColor Green
    Write-Host ""
}

# Install Maven
if (-not $mavenInstalled) {
    Write-Host "Installing Apache Maven..." -ForegroundColor Cyan
    if ($useWinget) {
        winget install Apache.Maven --silent --accept-source-agreements --accept-package-agreements
    } else {
        choco install maven -y
    }
    Write-Host "✅ Maven installation completed" -ForegroundColor Green
    Write-Host ""
}

# Install Node.js
if (-not $nodeInstalled) {
    Write-Host "Installing Node.js..." -ForegroundColor Cyan
    if ($useWinget) {
        winget install OpenJS.NodeJS.LTS --silent --accept-source-agreements --accept-package-agreements
    } else {
        choco install nodejs-lts -y
    }
    Write-Host "✅ Node.js installation completed" -ForegroundColor Green
    Write-Host ""
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Installation Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "⚠️  IMPORTANT NEXT STEPS:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Close this PowerShell window" -ForegroundColor White
Write-Host "2. Open a NEW PowerShell window (regular, not admin)" -ForegroundColor White
Write-Host "3. Navigate to: $PSScriptRoot" -ForegroundColor White
Write-Host "4. Run: .\verify-installation.ps1" -ForegroundColor White
Write-Host "5. If all checks pass, run: .\start-all.bat" -ForegroundColor White
Write-Host ""
Write-Host "Environment variables need a fresh terminal to work!" -ForegroundColor Cyan
Write-Host ""
pause

