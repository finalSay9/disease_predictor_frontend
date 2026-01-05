import { useForm } from 'react-hook-form'
import './PredictionForm.css'

const PredictionForm = ({ onSubmit, loading }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm()

  const onFormSubmit = (data) => {
    const formattedData = {
      age: parseInt(data.age),
      sex: parseInt(data.sex),
      chest_pain_type: parseInt(data.chest_pain_type),
      resting_bp: parseInt(data.resting_bp),
      cholesterol: parseInt(data.cholesterol),
      fasting_blood_sugar: parseInt(data.fasting_blood_sugar),
      resting_ecg: parseInt(data.resting_ecg),
      max_heart_rate: parseInt(data.max_heart_rate),
      exercise_angina: parseInt(data.exercise_angina),
      oldpeak: parseFloat(data.oldpeak),
      st_slope: parseInt(data.st_slope),
    }
    onSubmit(formattedData)
  }

  return (
    <div className="form-container">
      <h2>Patient Information</h2>
      
      <form onSubmit={handleSubmit(onFormSubmit)}>
        <div className="form-grid">
          
          <div className="form-field">
            <label>Age</label>
            <input
              type="number"
              placeholder="Enter age"
              {...register('age', {
                required: 'Age is required',
                min: { value: 1, message: 'Age must be at least 1' },
                max: { value: 120, message: 'Age must be less than 120' },
              })}
            />
            {errors.age && <span className="error">{errors.age.message}</span>}
          </div>

          <div className="form-field">
            <label>Sex</label>
            <select {...register('sex', { required: 'Sex is required' })}>
              <option value="">Select sex</option>
              <option value="0">Female</option>
              <option value="1">Male</option>
            </select>
            {errors.sex && <span className="error">{errors.sex.message}</span>}
          </div>

          <div className="form-field">
            <label>Chest Pain Type</label>
            <select {...register('chest_pain_type', { required: 'Required' })}>
              <option value="">Select type</option>
              <option value="0">Typical Angina</option>
              <option value="1">Atypical Angina</option>
              <option value="2">Non-anginal Pain</option>
              <option value="3">Asymptomatic</option>
            </select>
            {errors.chest_pain_type && <span className="error">{errors.chest_pain_type.message}</span>}
          </div>

          <div className="form-field">
            <label>Resting Blood Pressure (mm Hg)</label>
            <input
              type="number"
              placeholder="e.g., 120"
              {...register('resting_bp', {
                required: 'Required',
                min: { value: 80, message: 'Min 80' },
                max: { value: 250, message: 'Max 250' },
              })}
            />
            {errors.resting_bp && <span className="error">{errors.resting_bp.message}</span>}
          </div>

          <div className="form-field">
            <label>Cholesterol (mg/dl)</label>
            <input
              type="number"
              placeholder="e.g., 200"
              {...register('cholesterol', {
                required: 'Required',
                min: { value: 100, message: 'Min 100' },
                max: { value: 600, message: 'Max 600' },
              })}
            />
            {errors.cholesterol && <span className="error">{errors.cholesterol.message}</span>}
          </div>

          <div className="form-field">
            <label>Fasting Blood Sugar &gt; 120 mg/dl</label>
            <select {...register('fasting_blood_sugar', { required: 'Required' })}>
              <option value="">Select</option>
              <option value="0">No</option>
              <option value="1">Yes</option>
            </select>
            {errors.fasting_blood_sugar && <span className="error">{errors.fasting_blood_sugar.message}</span>}
          </div>

          <div className="form-field">
            <label>Resting ECG</label>
            <select {...register('resting_ecg', { required: 'Required' })}>
              <option value="">Select result</option>
              <option value="0">Normal</option>
              <option value="1">ST-T Wave Abnormality</option>
              <option value="2">Left Ventricular Hypertrophy</option>
            </select>
            {errors.resting_ecg && <span className="error">{errors.resting_ecg.message}</span>}
          </div>

          <div className="form-field">
            <label>Maximum Heart Rate</label>
            <input
              type="number"
              placeholder="e.g., 150"
              {...register('max_heart_rate', {
                required: 'Required',
                min: { value: 60, message: 'Min 60' },
                max: { value: 220, message: 'Max 220' },
              })}
            />
            {errors.max_heart_rate && <span className="error">{errors.max_heart_rate.message}</span>}
          </div>

          <div className="form-field">
            <label>Exercise Induced Angina</label>
            <select {...register('exercise_angina', { required: 'Required' })}>
              <option value="">Select</option>
              <option value="0">No</option>
              <option value="1">Yes</option>
            </select>
            {errors.exercise_angina && <span className="error">{errors.exercise_angina.message}</span>}
          </div>

          <div className="form-field">
            <label>ST Depression (Oldpeak)</label>
            <input
              type="number"
              step="0.1"
              placeholder="e.g., 2.5"
              {...register('oldpeak', {
                required: 'Required',
                min: { value: 0, message: 'Min 0' },
                max: { value: 10, message: 'Max 10' },
              })}
            />
            {errors.oldpeak && <span className="error">{errors.oldpeak.message}</span>}
          </div>

          <div className="form-field">
            <label>ST Slope</label>
            <select {...register('st_slope', { required: 'Required' })}>
              <option value="">Select slope</option>
              <option value="0">Upsloping</option>
              <option value="1">Flat</option>
              <option value="2">Downsloping</option>
            </select>
            {errors.st_slope && <span className="error">{errors.st_slope.message}</span>}
          </div>

        </div>

        <div className="form-buttons">
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Analyzing...' : 'Predict Risk'}
          </button>
          <button type="button" className="btn-secondary" onClick={() => reset()}>
            Reset
          </button>
        </div>
      </form>
    </div>
  )
}

export default PredictionForm
