import { useState } from "react";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import SuccessAlert from "../components/SuccessAlert";
import PredictionCard from "../components/PredictionCard";
import { predictPerformance } from "../services/api";

function PredictPage() {
  const [formData, setFormData] = useState({
    study_hours: "",
    attendance: "",
    assignments: "",
    previous_marks: "",
    class_participation: "High",
  });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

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
    } catch (error) {
      setApiError(error.response?.data?.detail || "The prediction service is unavailable. Please start the backend server.");
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page predict-page">
      <PredictionCard
        title="Student Prediction Form"
        description="Enter student academic details to predict the likely result."
      >
        <form className="predict-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Study Hours
              <input type="number" name="study_hours" value={formData.study_hours} onChange={handleChange} />
              {errors.study_hours && <span className="input-error">{errors.study_hours}</span>}
            </label>
            <label>
              Attendance
              <input type="number" name="attendance" value={formData.attendance} onChange={handleChange} />
              {errors.attendance && <span className="input-error">{errors.attendance}</span>}
            </label>
            <label>
              Assignments Completed
              <input type="number" name="assignments" value={formData.assignments} onChange={handleChange} />
              {errors.assignments && <span className="input-error">{errors.assignments}</span>}
            </label>
            <label>
              Previous Marks
              <input type="number" name="previous_marks" value={formData.previous_marks} onChange={handleChange} />
              {errors.previous_marks && <span className="input-error">{errors.previous_marks}</span>}
            </label>
            <label>
              Class Participation
              <select name="class_participation" value={formData.class_participation} onChange={handleChange}>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </label>
          </div>
          <button className="primary-btn" type="submit">
            Predict Result
          </button>
        </form>

        {loading && <Loader />}
        {apiError && <ErrorMessage message={apiError} />}
        {result && (
          <div className="result-card">
            <SuccessAlert message="Prediction completed successfully." />
            <h3>Prediction: {result.prediction}</h3>
            <p>Confidence: {result.confidence}</p>
          </div>
        )}
      </PredictionCard>
    </section>
  );
}

export default PredictPage;
