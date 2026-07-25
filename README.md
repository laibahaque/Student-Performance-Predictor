# Student Performance Predictor

Student Performance Predictor is a full-stack web application that predicts whether a student is likely to pass or fail based on academic input such as study hours, attendance, assignments completed, previous marks, and class participation.

## Project Overview

This project includes:
- A React frontend for collecting student data and showing predictions
- A FastAPI backend for serving the prediction API
- A trained machine learning model artifact used by the backend

## Tech Stack

### Frontend
- React
- React Router
- Axios
- CSS

### Backend
- Python
- FastAPI
- Uvicorn
- Joblib

## Setup Instructions

### 1. Clone the repository

```bash
git clone <repo-url>
cd student-perf
```

### 2. Install frontend dependencies

```bash
cd frontend
npm install
```

### 3. Install backend dependencies

```bash
cd ../backend
pip install -r requirements.txt
```

## Run the Application

### Run the backend

```bash
cd backend
uvicorn main:app --reload
```

The backend will run at:
- http://127.0.0.1:8000

### Run the frontend

```bash
cd frontend
npm start
```
### Example prediction request:
  '{
    "study_hours": 8,
    "attendance": 85,
    "assignments": 7,
    "previous_marks": 78,
    "class_participation": "High"
  }'


