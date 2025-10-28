import { useState } from 'react'
import axios from 'axios'
import './BaggageChecker.css'

function BaggageChecker() {
  const [flights, setFlights] = useState([
    { from: '', to: '', airline: '', flightNumber: '' },
    { from: '', to: '', airline: '', flightNumber: '' }
  ])
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const addFlight = () => {
    setFlights([...flights, { from: '', to: '', airline: '', flightNumber: '' }])
  }

  const removeFlight = (index) => {
    if (flights.length > 2) {
      const newFlights = flights.filter((_, i) => i !== index)
      setFlights(newFlights)
    }
  }

  const updateFlight = (index, field, value) => {
    const newFlights = [...flights]
    newFlights[index][field] = value
    setFlights(newFlights)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setResults(null)

    const invalidFlight = flights.find(f => !f.from || !f.to || !f.airline)
    if (invalidFlight) {
      setError('Please fill in all required fields for each flight')
      return
    }

    // Validate flight connections
    for (let i = 0; i < flights.length - 1; i++) {
      if (flights[i].to !== flights[i + 1].from) {
        setError(`Flight ${i + 2} must depart from ${flights[i].to}`)
        return
      }
    }

    setLoading(true)

    try {
      const response = await axios.post('/api/baggage/check', { flights })
      setResults(response.data)
    } catch (err) {
      setError('Failed to check baggage rules. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="baggage-checker">
      <div className="page-header">
        <h1>
          <span className="page-icon">🧳</span>
          Baggage Handling Checker
        </h1>
        <p className="page-description">
          Find out if you need to collect and re-check your baggage during transit
        </p>
      </div>

      <form onSubmit={handleSubmit} className="checker-form">
        <div className="form-section">
          <div className="section-header">
            <label className="form-label">
              <span className="label-icon">✈️</span>
              Flight Segments
            </label>
            <button
              type="button"
              onClick={addFlight}
              className="btn-add-segment"
            >
              + Add Flight
            </button>
          </div>

          <div className="flights-list">
            {flights.map((flight, index) => (
              <div key={index} className="flight-card">
                <div className="flight-header">
                  <span className="flight-number-badge">Flight {index + 1}</span>
                  {flights.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removeFlight(index)}
                      className="btn-remove"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <div className="flight-fields">
                  <div className="field-row">
                    <div className="field-group">
                      <label className="field-label">From (Airport/City Code)</label>
                      <input
                        type="text"
                        value={flight.from}
                        onChange={(e) => updateFlight(index, 'from', e.target.value.toUpperCase())}
                        placeholder="e.g., JFK, LHR, SIN"
                        className="form-input"
                        maxLength="3"
                        required
                      />
                    </div>

                    <div className="flight-arrow">→</div>

                    <div className="field-group">
                      <label className="field-label">To (Airport/City Code)</label>
                      <input
                        type="text"
                        value={flight.to}
                        onChange={(e) => updateFlight(index, 'to', e.target.value.toUpperCase())}
                        placeholder="e.g., JFK, LHR, SIN"
                        className="form-input"
                        maxLength="3"
                        required
                      />
                    </div>
                  </div>

                  <div className="field-row">
                    <div className="field-group">
                      <label className="field-label">Airline Code</label>
                      <input
                        type="text"
                        value={flight.airline}
                        onChange={(e) => updateFlight(index, 'airline', e.target.value.toUpperCase())}
                        placeholder="e.g., AA, BA, SQ"
                        className="form-input"
                        maxLength="2"
                        required
                      />
                      <small className="field-hint">2-letter IATA code</small>
                    </div>

                    <div className="field-group">
                      <label className="field-label">Flight Number (Optional)</label>
                      <input
                        type="text"
                        value={flight.flightNumber}
                        onChange={(e) => updateFlight(index, 'flightNumber', e.target.value)}
                        placeholder="e.g., 123"
                        className="form-input"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="info-box">
          <h4>💡 Common Airline Codes</h4>
          <div className="airline-codes">
            <span>AA (American)</span>
            <span>BA (British Airways)</span>
            <span>UA (United)</span>
            <span>DL (Delta)</span>
            <span>SQ (Singapore)</span>
            <span>QR (Qatar)</span>
            <span>LH (Lufthansa)</span>
            <span>AF (Air France)</span>
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? 'Checking...' : 'Check Baggage Requirements'}
        </button>
      </form>

      {results && (
        <div className="results-section">
          <div className={`summary-card ${results.overallSummary.includes('⚠️') ? 'summary-warning' : 'summary-success'}`}>
            <h2>Summary</h2>
            <p className="summary-text">{results.overallSummary}</p>
          </div>

          <h3 className="results-subtitle">Transit Point Details</h3>
          
          <div className="results-grid">
            {results.segments.map((segment, index) => (
              <div key={index} className={`result-card ${segment.needsPickup ? 'pickup-required' : 'pickup-not-required'}`}>
                <div className="result-header">
                  <h3 className="transit-location">
                    Transit at: {segment.from}
                  </h3>
                  <span className={`status-badge ${segment.needsPickup ? 'badge-warning' : 'badge-success'}`}>
                    {segment.needsPickup ? '⚠️ Pickup Required' : '✅ Through-Check'}
                  </span>
                </div>
                
                <div className="segment-route">
                  <span className="route-text">Flying to: {segment.to}</span>
                </div>
                
                <div className="result-details">
                  <h4>Reason:</h4>
                  <p>{segment.reason}</p>
                </div>
                
                <div className="result-recommendation">
                  <h4>Recommendation:</h4>
                  <p>{segment.recommendation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default BaggageChecker

