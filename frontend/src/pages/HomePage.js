import { useState } from "react";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import SuccessAlert from "../components/SuccessAlert";
import { predictPerformance } from "../services/api";

const initialFormData = {
  study_hours: "",
  attendance: "",
  assignments: "",
  previous_marks: "",
  class_participation: "High",
};

const highlightItems = [
  "Logistic Regression",
  "Decision Tree",
  "Random Forest",
  "Accuracy Focused",
];

function HomePage() {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [apiError, setApiError] = useState("");
  const [showResult, setShowResult] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.study_hours || Number(formData.study_hours) < 0 || Number(formData.study_hours) > 15) {
      newErrors.study_hours = "Study hours must be between 0 and 15.";
    }
    if (!formData.attendance || Number(formData.attendance) < 0 || Number(formData.attendance) > 100) {
      newErrors.attendance = "Attendance must be between 0 and 100.";
    }
    if (!formData.assignments || Number(formData.assignments) < 0 || Number(formData.assignments) > 10) {
      newErrors.assignments = "Assignments must be between 0 and 10.";
    }
    if (!formData.previous_marks || Number(formData.previous_marks) < 0 || Number(formData.previous_marks) > 100) {
      newErrors.previous_marks = "Previous marks must be between 0 and 100.";
    }
    return newErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setResult(null);
      setApiError("");
      return;
    }

    setLoading(true);
    setErrors({});
    setApiError("");

    try {
      const payload = {
        study_hours: Number(formData.study_hours),
        attendance: Number(formData.attendance),
        assignments: Number(formData.assignments),
        previous_marks: Number(formData.previous_marks),
        class_participation: formData.class_participation,
      };
      const response = await predictPerformance(payload);
      setResult(response.data);
      setShowResult(true);
    } catch (error) {
      setApiError(error.response?.data?.detail || "The prediction service is unavailable. Please start the backend server.");
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleNewPrediction = () => {
    setShowResult(false);
    setResult(null);
    setFormData(initialFormData);
    setErrors({});
    setApiError("");
  };

  return (
    <>
      <section className="page home-page">
        <div className="hero-grid">
          <div className="hero-left">
            <h1>Predict student success with smart academic analysis.</h1>
            <p className="intro-copy">
              Our machine learning models analyze academic factors to estimate a student's likelihood of passing. Enter the details and get instant predictions with high confidence.
            </p>

            <div className="hero-highlights">
              {highlightItems.map((item) => (
                <div key={item}>
                  <span className="highlight-dot" /> {item}
                </div>
              ))}
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-image-wrap">
              <img className="hero-side-image" src="/right.png" alt="Student success visualization" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section className="prediction-section">
        <div className="predict-card card predict-focused">
          <div className="prediction-grid single">
              {!showResult ? (
                <div className="form-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Student Information</h3>
                      <p>Enter academic details to predict the likely result.</p>
                    </div>
                  </div>

                  <form className="predict-form" onSubmit={handleSubmit}>
                    <div className="form-grid">
                      <label>
                        Study Hours per Week
                        <input type="number" name="study_hours" value={formData.study_hours} onChange={handleChange} placeholder="e.g. 15" />
                        {errors.study_hours && <span className="input-error">{errors.study_hours}</span>}
                      </label>
                      <label>
                        Attendance (%)
                        <input type="number" name="attendance" value={formData.attendance} onChange={handleChange} placeholder="e.g. 85" />
                        {errors.attendance && <span className="input-error">{errors.attendance}</span>}
                      </label>
                      <label>
                        Assignments Completed (%)
                        <input type="number" name="assignments" value={formData.assignments} onChange={handleChange} placeholder="e.g. 90" />
                        {errors.assignments && <span className="input-error">{errors.assignments}</span>}
                      </label>
                      <label>
                        Previous Marks (%)
                        <input type="number" name="previous_marks" value={formData.previous_marks} onChange={handleChange} placeholder="e.g. 78" />
                        {errors.previous_marks && <span className="input-error">{errors.previous_marks}</span>}
                      </label>
                      <label className="full-width">
                        Class Participation
                        <select name="class_participation" value={formData.class_participation} onChange={handleChange}>
                          <option value="Low">Low</option>
                          <option value="Medium">Medium</option>
                          <option value="High">High</option>
                        </select>
                      </label>
                    </div>
                    <button className="primary-btn fullwidth" type="submit">
                      Predict Result
                    </button>
                  </form>

                  {loading && <Loader />}
                  {apiError && <ErrorMessage message={apiError} />}
                </div>
              ) : (
                <div className="result-view">
                  <div className="result-card-panel centered">
                    <div className="result-ring large">
                      <span>{result ? result.confidence.replace("%", "") : "78"}%</span>
                    </div>
                    <div className="result-copy">
                      <h3>{result ? (result.prediction === "Pass" ? "Likely to Pass" : "Likely to Fail") : "Likely to Pass"}</h3>
                      <p>{result ? "Based on the provided student details, the predicted likelihood of success is shown." : "The prediction result appears here after you submit the form."}</p>
                    </div>
                    <div className="result-actions">
                      <button className="primary-btn" onClick={handleNewPrediction}>Make another prediction</button>
                    </div>
                  </div>
                  {apiError && <ErrorMessage message={apiError} />}
                  {result && <SuccessAlert message="Prediction generated successfully." />}
                </div>
              )}
            </div>

            <div className="card-footnote">Your data is secure and used only for prediction.</div>
          </div>
      </section>
    </>
  );
}

export default HomePage;
