# Student Performance Predictor

Student Performance Predictor is a full-stack web application that estimates whether a student is likely to pass or fail using academic input such as study hours, attendance, assignments completed, previous marks, and class participation.

## Objective

The main objective is to provide a user-friendly interface and prediction API that helps students and educators estimate academic success using a pre-trained machine learning model.

## Features

- Predict student pass/fail outcomes from academic data
- Responsive React UI for input collection
- Frontend validation for numeric ranges and required fields
- FastAPI backend prediction service
- Confidence score returned with each prediction
- Model metadata endpoint for accuracy and features

## Technology Stack

### Frontend
- React
- React Router
- Axios
- CSS

### Backend
- Python
- FastAPI
- Uvicorn
- joblib
- pandas
- numpy
- scikit-learn

## Installation Steps

1. Clone the repository:

```bash
git clone <repo-url>
cd student-perf
```

2. Install frontend dependencies:

```bash
cd frontend
npm install
```

3. Install backend dependencies:

```bash
cd ../backend
pip install -r requirements.txt
```

## Required Libraries 

### Backend
- fastapi==0.115.0
- uvicorn==0.30.6
- pandas==2.2.3
- numpy==1.26.4
- scikit-learn==1.5.2
- joblib==1.4.0
- matplotlib==3.9.2

### Frontend
- react
- react-dom
- react-router-dom
- axios
- react-scripts


## Database Setup

This project does not use a database. Predictions are generated from a pre-trained model artifact stored at `backend/models/student_model.pkl`.


## Instructions to Run the Project

### Start the backend

```bash
cd backend
uvicorn main:app --reload
```

The backend will run at http://127.0.0.1:8000.

### Run the frontend

```bash
cd frontend
npm start
```

The frontend will run at http://localhost:3000.

## Example Prediction Request

```json
{
  "study_hours": 8,
  "attendance": 85,
  "assignments": 7,
  "previous_marks": 78,
  "class_participation": "High"
}
```

## Expected Output

The application returns a prediction response such as:

```json
{
  "prediction": "Pass",
  "confidence": "92.1%"
}
```

The frontend displays whether the student is likely to pass or fail and shows the confidence score.





