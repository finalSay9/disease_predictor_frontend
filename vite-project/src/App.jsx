import { useState } from 'react'
import toast, { Toaster } from 'react-hot-toast'
import PredictionForm from './components/PredictionForm'
import ResultCard from './components/ResultCard'
import './App.css'

function App() {
  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(false)

  const handlePrediction = async (formData) => {
    setLoading(true)
    setPrediction(null)

    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Prediction failed')
      }

      const data = await response.json()
      setPrediction(data)
      
      toast.success('Prediction completed successfully!', {
        duration: 3000,
      })
    } catch (error) {
      console.error('Error:', error)
      toast.error('Failed to get prediction. Please try again.', {
        duration: 5000,
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-container">
      <Toaster position="top-right" />
      <div className="container">
        <div className="header">
          <h1>Heart Disease Prediction</h1>
          <p>AI-powered risk assessment using machine learning</p>
        </div>

        <PredictionForm onSubmit={handlePrediction} loading={loading} />

        {prediction && <ResultCard prediction={prediction} />}
      </div>
    </div>
  )
}

export default App
