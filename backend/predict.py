from pathlib import Path

import joblib


MODEL_PATH = Path(__file__).resolve().parent / "models" / "student_model.pkl"


def load_artifact():
    """Load the trained model artifact from disk."""
    if not MODEL_PATH.exists():
        raise FileNotFoundError("Model artifact is missing. Restore backend/models/student_model.pkl before running predictions.")
    return joblib.load(MODEL_PATH)


def predict_result(payload: dict, artifact=None):
    """Predict the result from a raw input dictionary."""
    if artifact is None:
        artifact = load_artifact()

    model = artifact["model"]
    feature_vector = prepare_feature_vector(payload, artifact)
    prediction_code = int(model.predict([feature_vector])[0])
    probabilities = model.predict_proba([feature_vector])[0]
    confidence = round(float(max(probabilities)) * 100, 1)
    prediction = "Pass" if prediction_code == 1 else "Fail"
    return prediction, f"{confidence}%"


def prepare_feature_vector(payload: dict, artifact: dict) -> list:
    """Convert user input to the numeric vector expected by the model."""
    study_hours = payload.get("study_hours", payload.get("StudyHours", 0))
    attendance = payload.get("attendance", payload.get("Attendance", 0))
    assignments = payload.get("assignments", payload.get("AssignmentsCompleted", 0))
    previous_marks = payload.get("previous_marks", payload.get("PreviousMarks", 0))
    class_participation = payload.get("class_participation", payload.get("ClassParticipation", ""))

    if not isinstance(study_hours, (int, float)):
        raise ValueError("Study hours must be a number.")
    if not isinstance(attendance, (int, float)):
        raise ValueError("Attendance must be a number.")
    if not isinstance(assignments, (int, float)):
        raise ValueError("Assignments must be a number.")
    if not isinstance(previous_marks, (int, float)):
        raise ValueError("Previous marks must be a number.")

    participation_key = str(class_participation).strip().title()
    mapping = artifact.get("class_participation_mapping", {"Low": 0, "Medium": 1, "High": 2})
    if participation_key not in mapping:
        raise ValueError("Class participation must be Low, Medium, or High.")

    return [float(study_hours), float(attendance), float(assignments), float(previous_marks), float(mapping[participation_key])]
