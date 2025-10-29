# Travel Assistant

A comprehensive web application to help travelers check immigration requirements and baggage handling rules for their journeys.

## Features

### 🛂 Immigration Rules Checker
- Check visa requirements based on your nationality
- Support for multiple travel segments (transits and destinations)
- Clear indication of:
  - Visa-free entry
  - Visa on arrival
  - Visa required in advance
  - Special transit requirements

### 🧳 Baggage Handling Checker
- Determine if you need to collect and re-check baggage during transits
- Considers:
  - Airline alliances (Star Alliance, SkyTeam, Oneworld)
  - Country-specific customs requirements
  - Same airline vs. different airlines
- Provides detailed recommendations for each transit point

## Tech Stack

### Backend
- Java 17
- Spring Boot 3.1.5
- Maven

### Frontend
- React 18
- Vite
- React Router
- Axios

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- Node.js 18+ and npm

## Installation & Running

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Build the project:
```bash
mvn clean install
```

3. Run the Spring Boot application:
```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will start on `http://localhost:3000`

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Choose one of the two tools:
   - **Immigration Rules Checker**: Enter your nationality and travel route
   - **Baggage Handling Checker**: Enter your flight details
3. Get instant recommendations and requirements

## API Endpoints

### Immigration API
- `GET /api/immigration/countries` - Get list of all countries
- `POST /api/immigration/check` - Check immigration requirements
  ```json
  {
    "nationality": "US",
    "segments": [
      { "from": "US", "to": "UK", "isTransit": false },
      { "from": "UK", "to": "FR", "isTransit": true }
    ]
  }
  ```

### Baggage API
- `POST /api/baggage/check` - Check baggage handling requirements
  ```json
  {
    "flights": [
      { "from": "JFK", "to": "LHR", "airline": "BA", "flightNumber": "123" },
      { "from": "LHR", "to": "CDG", "airline": "AF", "flightNumber": "456" }
    ]
  }
  ```

## Important Disclaimer

This tool provides general guidance based on common travel rules. **Always verify requirements with:**
- Official embassy/consulate websites
- Your airline
- Immigration authorities
- Professional travel advisors

Travel rules can change frequently and may have additional requirements not covered by this tool.

## Project Structure

```
ma3_travelapplication
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/com/travelassist/
│   │       │   ├── TravelAssistantApplication.java
│   │       │   ├── config/
│   │       │   ├── controller/
│   │       │   ├── model/
│   │       │   └── service/
│   │       └── resources/
│   │           └── application.properties
│   └── pom.xml
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ImmigrationChecker.jsx
    │   │   ├── BaggageChecker.jsx
    │   │   └── *.css
    │   ├── App.jsx
    │   ├── App.css
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Contributing

This is a demonstration project. Feel free to extend it with:
- More countries and visa rules
- Real-time API integration for up-to-date visa information
- User accounts to save itineraries
- Email notifications
- PDF export of requirements

## License

MIT License - feel free to use this project for learning and development.

## Support

For issues or questions, please create an issue in the repository.

---

**Travel Safe! ✈️**

