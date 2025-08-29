import React, { useState, useEffect } from 'react';

// Main App component that renders the dashboard
export default function App() {
  // All CSS, including animations and new UI elements, is included here.
  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap');

    :root {
      --primary-color: #007bff;
      --primary-dark: #0056b3;
      --background-color: #f4f7f9;
      --card-background: #ffffff;
      --text-color: #2c3e50;
      --label-color: #555;
      --border-color: #dee2e6;
      --success-color: #28a745;
      --warning-color: #ffc107;
      --danger-color: #dc3545;
    }

    .dashboard-container {
        font-family: 'Roboto', sans-serif;
        background-color: var(--background-color);
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 2rem;
        min-height: 100vh;
    }

    .dashboard-form {
        background-color: var(--card-background);
        padding: 2.5rem;
        border-radius: 16px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        width: 100%;
        max-width: 800px;
        box-sizing: border-box;
        overflow: hidden; /* To contain the sliding animation */
    }

    .dashboard-form h2 {
        text-align: center;
        color: var(--text-color);
        margin-bottom: 2rem;
        font-weight: 700;
    }

    /* Progress Bar */
    .progress-bar {
        display: flex;
        justify-content: space-between;
        margin-bottom: 2.5rem;
        position: relative;
    }
    .progress-bar::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 0;
        transform: translateY(-50%);
        height: 4px;
        width: 100%;
        background-color: var(--border-color);
        z-index: 1;
    }
    .progress-bar .progress {
        position: absolute;
        top: 50%;
        left: 0;
        transform: translateY(-50%);
        height: 4px;
        background-color: var(--primary-color);
        z-index: 2;
        transition: width 0.4s ease;
    }
    .step {
        position: relative;
        z-index: 3;
        text-align: center;
    }
    .step-circle {
        width: 30px;
        height: 30px;
        background-color: #fff;
        border: 2px solid var(--border-color);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.4s ease;
        font-weight: 500;
    }
    .step.active .step-circle {
        border-color: var(--primary-color);
        background-color: var(--primary-color);
        color: white;
    }
    .step p {
        margin-top: 0.5rem;
        font-size: 0.9rem;
        color: var(--label-color);
    }

    /* Fieldset Styling and Animations */
    fieldset {
        border: none;
        padding: 0;
        margin: 0;
        opacity: 1;
        transform: translateX(0);
        transition: opacity 0.5s ease-out, transform 0.5s ease-out;
        box-sizing: border-box;
    }
    
    .form-step-container {
        display: flex;
        transition: transform 0.5s cubic-bezier(0.45, 0, 0.55, 1);
    }
    
    .form-step {
        min-width: 100%;
        box-sizing: border-box;
    }
    
    legend {
        font-weight: 600;
        color: var(--primary-dark);
        padding-bottom: 1rem;
        font-size: 1.2rem;
        width: 100%;
        border-bottom: 1px solid var(--border-color);
        margin-bottom: 1.5rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }

    .form-group {
        margin-bottom: 1.5rem;
    }

    .form-group label {
        display: block;
        font-weight: 500;
        color: var(--label-color);
        margin-bottom: 0.5rem;
    }

    .form-group input[type="text"],
    .form-group input[type="number"] {
        width: 100%;
        padding: 0.8rem;
        border: 1px solid var(--border-color);
        border-radius: 8px;
        box-sizing: border-box;
        transition: border-color 0.3s ease, box-shadow 0.3s ease;
    }
    
    .form-group input[type="text"]:focus,
    .form-group input[type="number"]:focus {
        border-color: var(--primary-color);
        box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.25);
        outline: none;
    }

    /* Custom Radio Buttons */
    .radio-group {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
      gap: 1rem;
    }
    .radio-group.vertical {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 0.75rem;
    }
    .radio-group label {
        display: block;
    }
    .radio-group input[type="radio"] {
        display: none;
    }
    .radio-label {
        display: block;
        padding: 0.8rem 1rem;
        border: 1px solid var(--border-color);
        border-radius: 8px;
        cursor: pointer;
        text-align: center;
        transition: all 0.3s ease;
    }
    .radio-label:hover {
        background-color: #f8f9fa;
        border-color: #adb5bd;
    }
    .radio-group input[type="radio"]:checked + .radio-label {
        background-color: var(--primary-color);
        color: white;
        border-color: var(--primary-dark);
    }
    .radio-group input[type="radio"]:disabled + .radio-label {
        background-color: #e9ecef;
        color: #6c757d;
        cursor: not-allowed;
        opacity: 0.7;
    }

    /* Navigation Buttons */
    .btn-group {
        display: flex;
        justify-content: space-between;
        margin-top: 2rem;
    }
    .btn {
        padding: 0.8rem 1.5rem;
        border: none;
        border-radius: 8px;
        font-size: 1rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    .btn-primary {
        background: linear-gradient(90deg, var(--primary-color), var(--primary-dark));
        color: white;
    }
    .btn-primary:hover {
        box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);
        transform: translateY(-2px);
    }
    .btn-secondary {
        background-color: #6c757d;
        color: white;
    }
    .btn-secondary:hover {
       background-color: #5a6268;
    }
    
    /* Result Display */
    .result-container {
        text-align: center;
        animation: fadeIn 0.8s ease-in-out;
    }
    .result-container h3 {
        color: var(--primary-dark);
        margin-bottom: 1.5rem;
    }
    .risk-gauge {
        width: 180px;
        height: 180px;
        margin: 0 auto 1.5rem;
        position: relative;
    }
    .risk-score-text {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 2.5rem;
        font-weight: 700;
    }
    .risk-label {
        font-size: 1.1rem;
        font-weight: 500;
        margin-top: 1rem;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;

  return (
    <>
      <style>{styles}</style>
      <PatientDashboard />
    </>
  );
}

// Helper for Gauge SVG
const GaugeCircle = ({ percentage, color }) => {
    const radius = 85;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <svg height="180" width="180" className="risk-gauge-svg">
            <circle stroke="#e6e6e6" cx="90" cy="90" r={radius} strokeWidth="10" fill="transparent" />
            <circle
                stroke={color}
                cx="90" cy="90"
                r={radius}
                strokeWidth="10"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                transform="rotate(-90 90 90)"
                style={{ transition: 'stroke-dashoffset 0.8s ease-out' }}
            />
        </svg>
    );
};


const PatientDashboard = () => {
    const [step, setStep] = useState(1);
    const [submitted, setSubmitted] = useState(false);
    const [riskScore, setRiskScore] = useState(0);
    const [formData, setFormData] = useState({
        age: '', sex: '', pregnant: '97', pneumonia: '0', diabetes: '0', copd: '0', asthma: '0',
        inmsupr: '0', hypertension: '0', cardiovascular: '0', renal_chronic: '0', obesity: '0',
        tobacco: '0', other_disease: '0', classification_final: '4', patient_type: '1',
        intubed: '0', icu: '0', date_died: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({ ...prevState, [name]: value }));
    };

    const nextStep = () => setStep(s => (s < 3 ? s + 1 : s));
    const prevStep = () => setStep(s => (s > 1 ? s - 1 : s));
    
    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock risk calculation for demonstration
        const calculatedScore = (Math.random() * 80 + 10).toFixed(0);
        setRiskScore(calculatedScore);
        setSubmitted(true);
        console.log("Form Submitted Data:", formData);
    };
    
    const getRiskDetails = () => {
      if (riskScore > 70) return { color: "var(--danger-color)", label: "High Risk" };
      if (riskScore > 40) return { color: "var(--warning-color)", label: "Moderate Risk" };
      return { color: "var(--success-color)", label: "Low Risk" };
    };

    const riskDetails = getRiskDetails();

    if (submitted) {
        return (
            <div className="dashboard-container">
                <div className="dashboard-form">
                    <div className="result-container">
                        <h3>Patient Risk Assessment Result</h3>
                        <div className="risk-gauge">
                             <GaugeCircle percentage={riskScore} color={riskDetails.color} />
                             <div className="risk-score-text" style={{ color: riskDetails.color }}>{riskScore}%</div>
                        </div>
                        <p className="risk-label" style={{ color: riskDetails.color }}>{riskDetails.label}</p>
                        <p>This score is a predictive estimate based on the provided data. Please consult with a medical professional for a comprehensive evaluation.</p>
                        <button className="btn btn-primary" style={{marginTop: '2rem'}} onClick={() => { setSubmitted(false); setStep(1); }}>Assess Another Patient</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="dashboard-container">
            <div className="dashboard-form">
                <h2>COVID-19 Patient Risk Assessment</h2>
                
                <div className="progress-bar">
                    <div className="progress" style={{ width: `${((step - 1) / 2) * 100}%` }}></div>
                    <div className={`step ${step >= 1 ? 'active' : ''}`}>
                        <div className="step-circle">1</div>
                        <p>Demographics</p>
                    </div>
                    <div className={`step ${step >= 2 ? 'active' : ''}`}>
                        <div className="step-circle">2</div>
                        <p>Conditions</p>
                    </div>
                    <div className={`step ${step >= 3 ? 'active' : ''}`}>
                        <div className="step-circle">3</div>
                        <p>Clinical Info</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-step-container" style={{ transform: `translateX(-${(step - 1) * 100}%)` }}>
                        <div className="form-step">
                          <fieldset>
                              <legend>1. Patient Demographics</legend>
                              <div className="form-group"><label htmlFor="age">AGE</label><input type="number" id="age" name="age" value={formData.age} onChange={handleChange} placeholder="Enter age in years" required/></div>
                              <div className="form-group"><label>SEX</label><div className="radio-group"><label><input type="radio" name="sex" value="1" checked={formData.sex === '1'} onChange={handleChange} required /><span className="radio-label">Female</span></label><label><input type="radio" name="sex" value="2" checked={formData.sex === '2'} onChange={handleChange} /><span className="radio-label">Male</span></label></div></div>
                              <div className="form-group"><label>PREGNANT (If Female)</label><div className="radio-group"><label><input type="radio" name="pregnant" value="1" checked={formData.pregnant === '1'} onChange={handleChange} disabled={formData.sex !== '1'} /><span className="radio-label">Yes</span></label><label><input type="radio" name="pregnant" value="0" checked={formData.pregnant === '0'} onChange={handleChange} disabled={formData.sex !== '1'}/><span className="radio-label">No</span></label><label><input type="radio" name="pregnant" value="97" checked={formData.pregnant === '97'} onChange={handleChange} disabled={formData.sex !== '1'}/><span className="radio-label">N/A</span></label></div></div>
                          </fieldset>
                        </div>
                        <div className="form-step">
                          <fieldset>
                              <legend>2. Pre-existing Conditions & Lifestyle</legend>
                                {[ { key: 'pneumonia', label: 'PNEUMONIA' }, { key: 'diabetes', label: 'DIABETES' }, { key: 'copd', label: 'COPD' }, { key: 'asthma', label: 'ASTHMA' }, { key: 'inmsupr', label: 'IMMUNOSUPPRESSION' }, { key: 'hypertension', label: 'HYPERTENSION' }, { key: 'cardiovascular', label: 'CARDIOVASCULAR' }, { key: 'renal_chronic', label: 'CHRONIC KIDNEY DISEASE' }, { key: 'obesity', label: 'OBESITY' }, { key: 'tobacco', label: 'TOBACCO USE' }, { key: 'other_disease', label: 'OTHER DISEASE' } ].map(c => (
                                    <div className="form-group" key={c.key}><label>{c.label}</label><div className="radio-group"><label><input type="radio" name={c.key} value="1" checked={formData[c.key] === '1'} onChange={handleChange} required /><span className="radio-label">Yes</span></label><label><input type="radio" name={c.key} value="0" checked={formData[c.key] === '0'} onChange={handleChange} /><span className="radio-label">No</span></label></div></div>
                                ))}
                          </fieldset>
                        </div>
                        <div className="form-step">
                          <fieldset>
                              <legend>3. Clinical Information & Outcome</legend>
                              <div className="form-group"><label>COVID-19 FINAL CLASSIFICATION</label><div className="radio-group vertical"><label><input type="radio" name="classification_final" value="1" checked={formData.classification_final === '1'} onChange={handleChange} required /><span className="radio-label">Confirmed (Severity 1)</span></label><label><input type="radio" name="classification_final" value="2" checked={formData.classification_final === '2'} onChange={handleChange} /><span className="radio-label">Confirmed (Severity 2)</span></label><label><input type="radio" name="classification_final" value="3" checked={formData.classification_final === '3'} onChange={handleChange} /><span className="radio-label">Confirmed (Severity 3)</span></label><label><input type="radio" name="classification_final" value="4" checked={formData.classification_final === '4'} onChange={handleChange} /><span className="radio-label">Negative / Inconclusive</span></label></div></div>
                              <div className="form-group"><label>PATIENT CARE TYPE</label><div className="radio-group"><label><input type="radio" name="patient_type" value="1" checked={formData.patient_type === '1'} onChange={handleChange} required /><span className="radio-label">Outpatient</span></label><label><input type="radio" name="patient_type" value="2" checked={formData.patient_type === '2'} onChange={handleChange} /><span className="radio-label">Hospitalized</span></label></div></div>
                              {[ { key: 'intubed', label: 'INTUBATED' }, { key: 'icu', label: 'ADMITTED TO ICU' }].map(item => (
                                  <div className="form-group" key={item.key}><label>{item.label}</label><div className="radio-group"><label><input type="radio" name={item.key} value="1" checked={formData[item.key] === '1'} onChange={handleChange} required /><span className="radio-label">Yes</span></label><label><input type="radio" name={item.key} value="0" checked={formData[item.key] === '0'} onChange={handleChange} /><span className="radio-label">No</span></label></div></div>
                              ))}
                              <div className="form-group"><label htmlFor="date_died">DATE DIED</label><input type="text" id="date_died" name="date_died" value={formData.date_died} onChange={handleChange} placeholder="YYYY-MM-DD (leave blank)"/></div>
                          </fieldset>
                        </div>
                    </div>
                    
                    <div className="btn-group">
                        {step > 1 && <button type="button" className="btn btn-secondary" onClick={prevStep}>Back</button>}
                        {step < 3 && <button type="button" className="btn btn-primary" onClick={nextStep} style={{marginLeft: 'auto'}}>Next</button>}
                        {step === 3 && <button type="submit" className="btn btn-primary" style={{marginLeft: 'auto'}}>Submit & Assess Risk</button>}
                    </div>
                </form>
            </div>
        </div>
    );
};

