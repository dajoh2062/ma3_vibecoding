import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import ImmigrationChecker from './components/ImmigrationChecker'
import BaggageChecker from './components/BaggageChecker'
import './App.css'

function Navigation() {
  const location = useLocation();
  
  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-brand">
          <span className="nav-icon">✈️</span>
          <span className="nav-title">Travel Assistant</span>
        </div>
        <div className="nav-links">
          <Link 
            to="/immigration" 
            className={`nav-link ${location.pathname === '/immigration' ? 'active' : ''}`}
          >
            <span className="nav-link-icon">🛂</span>
            Immigration Rules
          </Link>
          <Link 
            to="/baggage" 
            className={`nav-link ${location.pathname === '/baggage' ? 'active' : ''}`}
          >
            <span className="nav-link-icon">🧳</span>
            Baggage Handling
          </Link>
        </div>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1 className="hero-title">
          <span className="hero-icon">✈️</span>
          Welcome to Travel Assistant
        </h1>
        <p className="hero-subtitle">
          Your comprehensive travel planning companion for immigration rules and baggage handling
        </p>
      </div>
      
      <div className="features-grid">
        <Link to="/immigration" className="feature-card">
          <div className="feature-icon">🛂</div>
          <h2>Immigration Rules Checker</h2>
          <p>
            Check visa requirements for your nationality across your entire travel itinerary, 
            including all transit points and final destinations.
          </p>
          <div className="feature-cta">
            Get Started →
          </div>
        </Link>
        
        <Link to="/baggage" className="feature-card">
          <div className="feature-icon">🧳</div>
          <h2>Baggage Handling Checker</h2>
          <p>
            Find out if you need to collect and re-check your baggage during transit stops, 
            based on airlines, countries, and flight connections.
          </p>
          <div className="feature-cta">
            Check Now →
          </div>
        </Link>
      </div>
      
      <div className="info-section">
        <div className="info-card">
          <h3>📋 How It Works</h3>
          <ol className="info-list">
            <li>Choose a tool from the navigation above</li>
            <li>Enter your travel details (nationality, routes, flights)</li>
            <li>Get instant personalized recommendations</li>
            <li>Plan your journey with confidence</li>
          </ol>
        </div>
        
        <div className="info-card warning-card">
          <h3>⚠️ Important Disclaimer</h3>
          <p>
            This tool provides general guidance based on common travel rules. 
            Always verify requirements with official sources, embassies, and airlines 
            before traveling. Rules can change frequently.
          </p>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="app">
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/immigration" element={<ImmigrationChecker />} />
            <Route path="/baggage" element={<BaggageChecker />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>© 2025 Travel Assistant | Always verify information with official sources</p>
        </footer>
      </div>
    </Router>
  )
}

export default App

