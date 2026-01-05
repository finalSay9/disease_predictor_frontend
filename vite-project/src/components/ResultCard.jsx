import './ResultCard.css'

const ResultCard = ({ prediction }) => {
  const { prediction: result, probability, risk_level } = prediction
  const probabilityPercent = (probability * 100).toFixed(1)

  return (
    <div className={`result-card risk-${risk_level.toLowerCase()}`}>
      <div className="result-header">
        <h2>Prediction Results</h2>
        <span className={`badge badge-${risk_level.toLowerCase()}`}>
          {risk_level} Risk
        </span>
      </div>

      <div className="result-main">
        <div className={`result-status ${result === 1 ? 'disease' : 'no-disease'}`}>
          <div className="status-icon">{result === 1 ? '⚠️' : '✅'}</div>
          <h3>{result === 1 ? 'Heart Disease Detected' : 'No Heart Disease Detected'}</h3>
          <p>
            {result === 1
              ? 'The model indicates a presence of heart disease. Please consult a healthcare professional.'
              : 'The model indicates no heart disease detected. Maintain a healthy lifestyle.'}
          </p>
        </div>

        <div className="confidence-section">
          <div className="confidence-header">
            <span>Confidence Level</span>
            <strong>{probabilityPercent}%</strong>
          </div>
          <div className="progress-bar">
            <div 
              className={`progress-fill risk-${risk_level.toLowerCase()}`}
              style={{ width: `${probabilityPercent}%` }}
            ></div>
          </div>
        </div>

        <div className="disclaimer">
          <strong>Disclaimer:</strong> This prediction is for informational purposes only
          and should not replace professional medical advice. Always consult with a
          qualified healthcare provider for proper diagnosis and treatment.
        </div>
      </div>
    </div>
  )
}

export default ResultCard
