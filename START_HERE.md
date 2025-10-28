# 🚀 START HERE - Quick Setup Checklist

## ⚡ Do This First!

You currently need to install the required software. Choose your preferred method:

---

## 🎯 FASTEST METHOD: Automated Terminal Installation

### ✨ Install Everything Automatically

1. **Right-click** on PowerShell and select **"Run as Administrator"**
2. Navigate to this project:
   ```powershell
   cd C:\Users\johan\Desktop\ma3_vibecoding
   ```
3. Run the installation script:
   ```powershell
   .\install-prerequisites.ps1
   ```
4. Wait for installation to complete
5. **Close and open a NEW PowerShell** (regular, not admin)
6. Verify installation:
   ```powershell
   .\verify-installation.ps1
   ```
7. If all checks pass, run:
   ```powershell
   .\start-all.bat
   ```

**That's it!** 🎉

See `TERMINAL_INSTALL.md` for detailed terminal installation guide.

---

## 📋 Alternative: Manual Installation

If the automated script doesn't work, follow these steps:

### Phase 1: Install Software (First Time Only)

#### [ ] 1. Install Java JDK 17
- **Download**: https://learn.microsoft.com/en-us/java/openjdk/download#openjdk-17
- **Choose**: Microsoft Build of OpenJDK 17 (LTS) - Windows x64
- **Run** the `.msi` installer
- **Verify**: Open new terminal → type `java -version`
- ✅ Should show: `openjdk version "17.0.x"`

#### [ ] 2. Install Maven
- **Download**: https://maven.apache.org/download.cgi
- **Get**: `apache-maven-3.9.x-bin.zip`
- **Extract** to: `C:\Program Files\Apache\maven`
- **Set Environment Variables**:
  1. Windows Key + X → System → Advanced Settings → Environment Variables
  2. New System Variable: `MAVEN_HOME` = `C:\Program Files\Apache\maven`
  3. Edit System Variable `Path` → Add New → `%MAVEN_HOME%\bin`
  4. Click OK on everything
  5. **Close and reopen** all terminals
- **Verify**: Open new terminal → type `mvn -version`
- ✅ Should show: `Apache Maven 3.x.x`

#### [ ] 3. Install Node.js
- **Download**: https://nodejs.org/
- **Choose**: LTS version (20.x)
- **Run** the `.msi` installer
- Use default options
- **Verify**: Open new terminal → type `node -v` and `npm -v`
- ✅ Should show version numbers for both

---

### Phase 2: Run the Application

#### [ ] 4. Open Terminal
- Press `Windows Key + R`
- Type `powershell` and press Enter

#### [ ] 5. Navigate to Project
```bash
cd C:\Users\johan\Desktop\ma3_vibecoding
```

#### [ ] 6. Start Backend (First Terminal)
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
⏱️ **Wait for**: `Started TravelAssistantApplication` message
⚠️ **Keep this window open!**

#### [ ] 7. Start Frontend (New Terminal)
- Open a **NEW** PowerShell window
- Navigate to project:
```bash
cd C:\Users\johan\Desktop\ma3_vibecoding\frontend
npm install
npm run dev
```
⏱️ **Wait for**: `Local: http://localhost:3000/` message
⚠️ **Keep this window open too!**

#### [ ] 8. Open Browser
- Go to: **http://localhost:3000**
- 🎉 You should see the Travel Assistant app!

---

## 🎯 Even Easier Alternative (After Installation)

Once you have Java, Maven, and Node.js installed:

1. Navigate to project folder in File Explorer
2. Double-click `start-all.bat`
3. Wait for both windows to finish loading
4. Open browser to http://localhost:3000

---

## ⚠️ Common Issues

### "Java is not recognized"
- Did you restart terminal after installing?
- Check: `where java` to see if it's in PATH

### "mvn is not recognized"
- Did you set MAVEN_HOME environment variable?
- Did you add `%MAVEN_HOME%\bin` to PATH?
- Did you restart terminal?

### "Port 8080 already in use"
- Another app is using that port
- Find and close it, or change port in `backend/src/main/resources/application.properties`

### First build taking forever
- Normal! Maven downloads all dependencies first time
- Can take 5-10 minutes on first run
- Subsequent runs are much faster

---

## 📋 Quick Verification

Before trying to run, verify all installations:

```bash
java -version    # Should work
mvn -version     # Should work
node -v          # Should work
npm -v           # Should work
```

If **all four** work, you're ready to run the app!
If **any** don't work, you need to install/fix that one first.

---

## 🆘 Still Stuck?

Open `INSTALLATION_GUIDE.md` for detailed instructions with troubleshooting.

---

## ⏱️ Time Estimates

**First Time (with installations)**: 30-45 minutes
**After installation**: 2-3 minutes to start
**Subsequent runs**: 1-2 minutes

---

## 🎉 Success Looks Like:

**Backend Terminal:**
```
Started TravelAssistantApplication in 15.234 seconds (JVM running for 16.123)
```

**Frontend Terminal:**
```
➜  Local:   http://localhost:3000/
```

**Browser:**
Beautiful purple gradient page with "Welcome to Travel Assistant" 🎨

---

**Ready? Start with Phase 1, Step 1! 🚀**

