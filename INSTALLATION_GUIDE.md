# Installation Guide - Travel Assistant

## ⚠️ Prerequisites Not Found

You need to install the following software before running the application:

### Required Software

1. **Java Development Kit (JDK) 17 or higher**
2. **Apache Maven**
3. **Node.js 18 or higher** (includes npm)

---

## 📥 Step-by-Step Installation

### 1️⃣ Install Java JDK 17

**Option A: Using Microsoft Build of OpenJDK (Recommended for Windows)**

1. Download from: https://learn.microsoft.com/en-us/java/openjdk/download#openjdk-17
2. Choose: **Microsoft Build of OpenJDK 17 (LTS) - Windows x64**
3. Run the installer (.msi file)
4. Follow the installation wizard (default options are fine)
5. ✅ The installer automatically sets up PATH

**Option B: Using Eclipse Temurin**

1. Visit: https://adoptium.net/
2. Click "Download Temurin 17 (LTS)"
3. Choose your OS (Windows)
4. Run the installer
5. **Important**: Check "Set JAVA_HOME variable" and "Add to PATH" during installation

**Verify Installation:**
```bash
java -version
```
You should see something like: `openjdk version "17.0.x"`

---

### 2️⃣ Install Apache Maven

**Download and Install:**

1. Visit: https://maven.apache.org/download.cgi
2. Download: **apache-maven-3.9.x-bin.zip** (Binary zip archive)
3. Extract to: `C:\Program Files\Apache\maven` (or any location you prefer)

**Set Environment Variables:**

1. Press `Windows Key + X` → Select "System"
2. Click "Advanced system settings" → "Environment Variables"
3. Under "System Variables", click "New":
   - Variable name: `MAVEN_HOME`
   - Variable value: `C:\Program Files\Apache\maven` (your maven location)
4. Find "Path" in System Variables → Click "Edit" → "New"
5. Add: `%MAVEN_HOME%\bin`
6. Click OK on all windows
7. **Restart your terminal/PowerShell**

**Verify Installation:**
```bash
mvn -version
```
You should see Maven version information

---

### 3️⃣ Install Node.js

**Download and Install:**

1. Visit: https://nodejs.org/
2. Download the **LTS version** (Long Term Support) - currently 20.x
3. Run the installer (.msi file)
4. Follow the installation wizard
   - ✅ Accept license
   - ✅ Default installation location is fine
   - ✅ Default features are fine
   - ✅ Check "Automatically install necessary tools" if prompted
5. Complete the installation

**Verify Installation:**
```bash
node -v
npm -v
```
You should see version numbers for both

---

## 🚀 Running the Application

### After Installing All Prerequisites:

### Method 1: Easy Start (Recommended)

1. Open PowerShell or Command Prompt
2. Navigate to your project:
   ```bash
   cd C:\Users\johan\Desktop\ma3_vibecoding
   ```

3. Double-click `start-all.bat`
   - This will open two windows (backend and frontend)
   - Wait for both to finish starting

### Method 2: Manual Start

**Terminal 1 - Start Backend:**
```bash
cd C:\Users\johan\Desktop\ma3_vibecoding\backend
mvn clean install
mvn spring-boot:run
```
Wait for: `Started TravelAssistantApplication` message

**Terminal 2 - Start Frontend:**
```bash
cd C:\Users\johan\Desktop\ma3_vibecoding\frontend
npm install
npm run dev
```
Wait for: `Local: http://localhost:3000/` message

### Method 3: Using Batch Files

**Start Backend:**
```bash
cd C:\Users\johan\Desktop\ma3_vibecoding
start-backend.bat
```

**Start Frontend (in a new terminal):**
```bash
cd C:\Users\johan\Desktop\ma3_vibecoding
start-frontend.bat
```

---

## 🌐 Access the Application

Once both services are running:

1. Open your web browser
2. Navigate to: **http://localhost:3000**
3. You should see the Travel Assistant home page

---

## ✅ Verification Checklist

Before running, verify all installations:

```bash
# Check Java
java -version
# Expected: openjdk version "17.0.x" or higher

# Check Maven
mvn -version
# Expected: Apache Maven 3.x.x

# Check Node.js
node -v
# Expected: v18.x.x or v20.x.x

# Check npm
npm -v
# Expected: 9.x.x or 10.x.x
```

---

## 🔧 Troubleshooting

### Java not found
- Restart your terminal after installation
- Check if JAVA_HOME is set: `echo %JAVA_HOME%`
- Check if Java is in PATH: `where java`

### Maven not found
- Verify MAVEN_HOME: `echo %MAVEN_HOME%`
- Check PATH includes Maven: `echo %PATH%`
- Restart terminal after setting environment variables

### Node not found
- Restart terminal after installation
- Try reinstalling Node.js with default options

### Port already in use
**Backend (8080):**
```bash
netstat -ano | findstr :8080
```
Kill the process or change port in `backend/src/main/resources/application.properties`

**Frontend (3000):**
```bash
netstat -ano | findstr :3000
```
Kill the process or change port in `frontend/vite.config.js`

### First run is slow
- First Maven build downloads dependencies (can take 5-10 minutes)
- First npm install downloads packages (can take 2-5 minutes)
- This is normal - subsequent runs will be much faster

---

## 📊 What to Expect

### Backend Starting:
```
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_\__, | / / / /
 =========|_|==============|___/=/_/_/_/
 :: Spring Boot ::                (v3.1.5)

...
Started TravelAssistantApplication in X.XXX seconds
```

### Frontend Starting:
```
  VITE v5.0.8  ready in XXX ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

---

## 🎯 Quick Links

- **Application**: http://localhost:3000
- **Backend API**: http://localhost:8080/api
- **Immigration API**: http://localhost:8080/api/immigration/countries
- **Baggage API**: http://localhost:8080/api/baggage/check

---

## ⏱️ First Time Setup Timeline

1. **Install Java**: ~5 minutes
2. **Install Maven**: ~10 minutes (including environment setup)
3. **Install Node.js**: ~3 minutes
4. **First Backend Build**: ~5-10 minutes (downloads dependencies)
5. **First Frontend Install**: ~2-5 minutes (downloads packages)
6. **Backend Startup**: ~30-60 seconds
7. **Frontend Startup**: ~10-20 seconds

**Total First Time**: ~30-45 minutes
**Subsequent Runs**: ~1-2 minutes

---

## 💡 Pro Tips

1. Keep both terminal windows open while using the app
2. Don't close the windows or the services will stop
3. Changes to React code hot-reload automatically
4. Backend changes require restart (Ctrl+C, then run again)
5. Check both terminal windows for error messages if something doesn't work

---

## 🆘 Need Help?

If you encounter issues:
1. Check all three installations are working (java, mvn, node)
2. Make sure you're in the correct directory
3. Check if ports 8080 and 3000 are available
4. Look at the error messages in the terminal windows
5. Try running each command manually step-by-step

---

**Once everything is installed, you're ready to travel! ✈️**

