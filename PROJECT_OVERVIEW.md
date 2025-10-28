# Travel Assistant - Project Overview

## 🎯 What This Application Does

Travel Assistant is a comprehensive web application that helps travelers plan their journeys by providing:

1. **Immigration Rules Checker** - Determines visa requirements for your nationality across your entire travel route
2. **Baggage Handling Checker** - Tells you if you need to collect and re-check your baggage during transit stops

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Browser (React App)                   │
│  ┌──────────────────┐      ┌──────────────────┐        │
│  │   Immigration    │      │     Baggage      │        │
│  │     Checker      │      │     Checker      │        │
│  └──────────────────┘      └──────────────────┘        │
└────────────────────┬────────────────────┬───────────────┘
                     │                    │
                     │   HTTP/REST API    │
                     │   (Port 3000)      │
                     │                    │
┌────────────────────┴────────────────────┴───────────────┐
│              Spring Boot Backend (Port 8080)            │
│  ┌──────────────────┐      ┌──────────────────┐        │
│  │   Immigration    │      │     Baggage      │        │
│  │   Controller     │      │   Controller     │        │
│  └────────┬─────────┘      └─────────┬────────┘        │
│           │                          │                  │
│  ┌────────┴─────────┐      ┌─────────┴────────┐        │
│  │   Immigration    │      │     Baggage      │        │
│  │     Service      │      │     Service      │        │
│  └──────────────────┘      └──────────────────┘        │
└─────────────────────────────────────────────────────────┘
```

## 📂 Project Structure

```
ma3_vibecoding/
│
├── backend/                          # Spring Boot Backend
│   ├── src/main/java/com/travelassist/
│   │   ├── TravelAssistantApplication.java    # Main application
│   │   ├── config/
│   │   │   └── WebConfig.java                 # CORS configuration
│   │   ├── controller/
│   │   │   ├── ImmigrationController.java     # Immigration API endpoints
│   │   │   └── BaggageController.java         # Baggage API endpoints
│   │   ├── service/
│   │   │   ├── ImmigrationService.java        # Immigration business logic
│   │   │   └── BaggageService.java            # Baggage business logic
│   │   └── model/                              # Data models
│   │       ├── ImmigrationRequest.java
│   │       ├── ImmigrationResponse.java
│   │       ├── BaggageRequest.java
│   │       ├── BaggageResponse.java
│   │       ├── Country.java
│   │       └── TravelSegment.java
│   ├── src/main/resources/
│   │   └── application.properties             # App configuration
│   └── pom.xml                                 # Maven dependencies
│
├── frontend/                         # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── ImmigrationChecker.jsx         # Immigration UI
│   │   │   ├── ImmigrationChecker.css
│   │   │   ├── BaggageChecker.jsx             # Baggage UI
│   │   │   └── BaggageChecker.css
│   │   ├── App.jsx                             # Main app component
│   │   ├── App.css                             # App styles
│   │   ├── main.jsx                            # Entry point
│   │   └── index.css                           # Global styles
│   ├── index.html                              # HTML template
│   ├── package.json                            # npm dependencies
│   └── vite.config.js                          # Vite configuration
│
├── start-all.bat                     # Windows: Start both services
├── start-backend.bat                 # Windows: Start backend only
├── start-frontend.bat                # Windows: Start frontend only
├── README.md                         # Full documentation
├── QUICK_START.md                    # Quick start guide
└── .gitignore                        # Git ignore rules
```

## 🔧 Technology Stack

### Backend
- **Framework**: Spring Boot 3.1.5
- **Language**: Java 17
- **Build Tool**: Maven
- **Key Features**:
  - RESTful API
  - CORS support for frontend integration
  - Comprehensive business logic for immigration and baggage rules
  - Support for airline alliances (Star Alliance, SkyTeam, Oneworld)

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: Modern CSS with gradients, shadows, and animations
- **Key Features**:
  - Responsive design
  - Beautiful, modern UI
  - Real-time validation
  - Dynamic form handling

## 🌟 Key Features Implemented

### Immigration Checker
✅ Support for 20+ countries
✅ Multiple travel segments (unlimited)
✅ Transit vs destination differentiation
✅ Four visa categories:
   - No visa required (citizen)
   - Visa-free entry
   - Visa on arrival
   - Visa required in advance
✅ Country-specific warnings
✅ Detailed explanations for each requirement

### Baggage Checker
✅ Multi-flight itinerary support
✅ Airline alliance detection (Star Alliance, SkyTeam, Oneworld)
✅ Country-specific baggage rules (US, Canada, Australia, etc.)
✅ Smart connection validation
✅ Detailed recommendations for each transit
✅ Overall journey summary
✅ Visual status indicators

## 🎨 UI/UX Features

- **Modern Gradient Design**: Purple gradient theme throughout
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Visual Feedback**: Color-coded results (green for good, yellow for caution, red for requirements)
- **Smooth Animations**: Transitions and hover effects
- **Intuitive Forms**: Clear labels, validation, and error messages
- **Accessibility**: Proper contrast ratios and semantic HTML

## 🔌 API Endpoints

### Immigration API
```
GET  /api/immigration/countries
POST /api/immigration/check
```

### Baggage API
```
POST /api/baggage/check
```

## 🚀 Quick Start

1. **Prerequisites**: Java 17+, Maven, Node.js 18+
2. **Start Backend**: Run `start-backend.bat` or `cd backend && mvn spring-boot:run`
3. **Start Frontend**: Run `start-frontend.bat` or `cd frontend && npm install && npm run dev`
4. **Access**: Open browser to `http://localhost:3000`

Or simply double-click `start-all.bat` on Windows!

## 📊 Business Logic

### Immigration Rules
The service implements visa requirements based on:
- Traveler nationality
- Destination/transit countries
- Common visa policies (Schengen, visa-free agreements, etc.)

### Baggage Handling Rules
The service determines baggage requirements based on:
- **Country Rules**: US, CA, AU, NZ, CN, IN require customs clearance
- **Airline Alliances**: Same alliance usually allows through-checking
- **Same Airline**: Usually allows through-checking
- **Different Airlines**: Usually requires pickup and re-check

## 🎯 Use Cases

1. **Planning International Travel**: Check visa requirements before booking
2. **Multi-City Trips**: Understand requirements for complex itineraries
3. **Transit Layovers**: Know if you need transit visas
4. **Baggage Planning**: Understand if you need extra layover time
5. **Flight Booking**: Choose connections wisely based on baggage rules

## 🔮 Future Enhancements (Ideas)

- Integration with real-time visa databases
- PDF export of requirements
- Save itineraries
- Email notifications for requirement changes
- More countries and airlines
- Historical visa denial rates
- Travel advisory integration
- COVID-19 requirements
- Passport validity checker
- Travel insurance recommendations

## ⚠️ Important Notes

- This is a **demonstration/educational project**
- Always verify requirements with official sources
- Travel rules change frequently
- Use as a planning tool, not the final authority

## 🤝 Contributing

Feel free to extend this project with:
- More countries and visa rules
- Additional airline alliances
- Real-time API integrations
- User authentication
- Database persistence
- More sophisticated business logic

## 📝 License

MIT License - Free to use and modify

---

**Built with ❤️ for travelers worldwide** ✈️🌍

