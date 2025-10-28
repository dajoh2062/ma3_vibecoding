import { useState, useEffect } from 'react'
import axios from 'axios'
import './ImmigrationChecker.css'

function ImmigrationChecker() {
  const [countries, setCountries] = useState([])
  const [nationality, setNationality] = useState('')
  const [segments, setSegments] = useState([{ from: '', to: '', isTransit: false }])
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchCountries()
  }, [])

  const fetchCountries = async () => {
    try {
      const response = await axios.get('/api/immigration/countries')
      setCountries(response.data)
    } catch (err) {
      console.error('Error fetching countries:', err)
    }
  }

  const addSegment = () => {
    setSegments([...segments, { from: '', to: '', isTransit: false }])
  }

  const removeSegment = (index) => {
    if (segments.length > 1) {
      const newSegments = segments.filter((_, i) => i !== index)
      setSegments(newSegments)
    }
  }

  const updateSegment = (index, field, value) => {
    const newSegments = [...segments]
    newSegments[index][field] = value
    setSegments(newSegments)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setResults(null)

    if (!nationality) {
      setError('Please select your nationality')
      return
    }

    const invalidSegment = segments.find(s => !s.from || !s.to)
    if (invalidSegment) {
      setError('Please fill in all travel segments')
      return
    }

    setLoading(true)

    try {
      const response = await axios.post('/api/immigration/check', {
        nationality,
        segments
      })
      setResults(response.data)
    } catch (err) {
      setError('Failed to check immigration rules. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const getRequirementClass = (requirement) => {
    if (requirement.includes('No visa')) return 'requirement-none'
    if (requirement.includes('Visa-free')) return 'requirement-free'
    if (requirement.includes('on arrival')) return 'requirement-arrival'
    return 'requirement-advance'
  }

  return (
    <div className="immigration-checker">
      <div className="page-header">
        <h1>
          <span className="page-icon">🛂</span>
          Immigration Rules Checker
        </h1>
        <p className="page-description">
          Check visa requirements for your entire journey, including all transit points
        </p>
      </div>

      <form onSubmit={handleSubmit} className="checker-form">
        <div className="form-section">
          <label className="form-label">
            <span className="label-icon">🌍</span>
            Your Nationality
          </label>
          <select
            value={nationality}
            onChange={(e) => setNationality(e.target.value)}
            className="form-select"
            required
          >
            <option value="">Select your nationality</option>
            {countries.map(country => (
              <option key={country.code} value={country.code}>
                {country.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-section">
          <div className="section-header">
            <label className="form-label">
              <span className="label-icon">🗺️</span>
              Travel Route
            </label>
            <button
              type="button"
              onClick={addSegment}
              className="btn-add-segment"
            >
              + Add Segment
            </button>
          </div>

          {segments.map((segment, index) => (
            <div key={index} className="segment-card">
              <div className="segment-header">
                <span className="segment-number">Segment {index + 1}</span>
                {segments.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSegment(index)}
                    className="btn-remove"
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="segment-fields">
                <div className="field-group">
                  <label className="field-label">From</label>
                  <select
                    value={segment.from}
                    onChange={(e) => updateSegment(index, 'from', e.target.value)}
                    className="form-select"
                    required
                  >
                    <option value="">Select country</option>
                    {countries.map(country => (
                      <option key={country.code} value={country.code}>
                        {country.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="segment-arrow">→</div>

                <div className="field-group">
                  <label className="field-label">To</label>
                  <select
                    value={segment.to}
                    onChange={(e) => updateSegment(index, 'to', e.target.value)}
                    className="form-select"
                    required
                  >
                    <option value="">Select country</option>
                    {countries.map(country => (
                      <option key={country.code} value={country.code}>
                        {country.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field-group checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={segment.isTransit}
                      onChange={(e) => updateSegment(index, 'isTransit', e.target.checked)}
                      className="form-checkbox"
                    />
                    <span>Transit only</span>
                  </label>
                </div>
              </div>
            </div>
          ))}
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? 'Checking...' : 'Check Immigration Requirements'}
        </button>
      </form>

      {results && (
        <div className="results-section">
          <h2 className="results-title">Immigration Requirements</h2>
          
          <div className="results-grid">
            {results.rules.map((rule, index) => (
              <div key={index} className={`result-card ${getRequirementClass(rule.requirement)}`}>
                <div className="result-header">
                  <h3 className="result-country">{rule.countryName}</h3>
                  <span className="result-type-badge">{rule.type}</span>
                </div>
                
                <div className="result-requirement">
                  <span className="requirement-icon">
                    {rule.requirement.includes('No visa') ? '✅' : 
                     rule.requirement.includes('Visa-free') ? '✅' :
                     rule.requirement.includes('on arrival') ? '⚠️' : '❌'}
                  </span>
                  <strong>{rule.requirement}</strong>
                </div>
                
                <p className="result-details">{rule.details}</p>
                
                {rule.warning && (
                  <div className="result-warning">
                    <span className="warning-icon">⚠️</span>
                    {rule.warning}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ImmigrationChecker

