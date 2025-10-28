# Quick Start Guide

## 🚀 Easy Start (Windows)

### Option 1: Start Everything at Once
Double-click `start-all.bat` - This will open two terminal windows:
- One for the backend (Spring Boot)
- One for the frontend (React)

### Option 2: Start Manually

1. **Start Backend** - Double-click `start-backend.bat`
   - Wait for the message: "Started TravelAssistantApplication"
   
2. **Start Frontend** - Double-click `start-frontend.bat`
   - Wait for the message showing the local URL

3. **Access the Application**
   - Open your browser to `http://localhost:3000`

## 📋 First Time Setup

### Prerequisites
Make sure you have installed:
- ✅ Java 17 or higher ([Download](https://adoptium.net/))
- ✅ Maven ([Download](https://maven.apache.org/download.cgi))
- ✅ Node.js 18+ ([Download](https://nodejs.org/))

To verify installations, open a terminal and run:
```bash
java -version
mvn -version
node -version
npm -version
```

## 🎯 Using the Application

### Immigration Rules Checker
1. Navigate to the "Immigration Rules" tab
2. Select your nationality
3. Add your travel route (can have multiple segments)
4. Mark segments as "transit only" if you're just passing through
5. Click "Check Immigration Requirements"

### Baggage Handling Checker
1. Navigate to the "Baggage Handling" tab
2. Enter your flight details:
   - Airport codes (e.g., JFK, LHR, SIN)
   - Airline codes (e.g., AA, BA, SQ)
   - Flight numbers (optional)
3. Add more flights if you have multiple connections
4. Click "Check Baggage Requirements"

## 💡 Tips

- **Airport Codes**: Use 3-letter IATA codes (JFK for New York, LHR for London, etc.)
- **Airline Codes**: Use 2-letter IATA codes (AA for American Airlines, BA for British Airways, etc.)
- **Transit**: Mark a segment as "transit only" if you're not leaving the airport
- **Verification**: Always verify the results with official sources before traveling

## 🛠️ Troubleshooting

### Backend won't start
- Check if Java 17+ is installed: `java -version`
- Check if Maven is installed: `mvn -version`
- Check if port 8080 is available

### Frontend won't start
- Check if Node.js is installed: `node -version`
- Try deleting `frontend/node_modules` and running `npm install` again
- Check if port 3000 is available

### Can't connect to backend
- Make sure the backend is running (check the backend terminal window)
- Look for the message "Started TravelAssistantApplication" in the backend terminal
- Check that backend is running on port 8080

## 📱 Supported Countries

The application currently supports these countries:
- United States (US)
- United Kingdom (UK)
- France (FR)
- Germany (DE)
- Japan (JP)
- China (CN)
- India (IN)
- Singapore (SG)
- UAE (AE)
- Canada (CA)
- Australia (AU)
- New Zealand (NZ)
- Thailand (TH)
- Malaysia (MY)
- South Korea (KR)
- Spain (ES)
- Italy (IT)
- Netherlands (NL)
- Turkey (TR)
- Mexico (MX)

## 🔧 Development

### Backend Development
```bash
cd backend
mvn spring-boot:run
```

### Frontend Development
```bash
cd frontend
npm run dev
```

### Building for Production

Backend:
```bash
cd backend
mvn clean package
java -jar target/travel-assistant-0.0.1-SNAPSHOT.jar
```

Frontend:
```bash
cd frontend
npm run build
# Serve the dist/ folder with any static file server
```

## ⚠️ Important Reminder

This tool provides **general guidance only**. Always verify:
- Visa requirements with official embassy/consulate
- Baggage policies with your airline
- Current travel restrictions
- Entry requirements (COVID, vaccinations, etc.)

Travel rules change frequently - use this as a starting point, not the final authority!

---

**Happy Travels! ✈️🌍**

