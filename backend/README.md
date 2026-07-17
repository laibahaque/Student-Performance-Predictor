# Student Performance Prediction Backend

This backend powers a predictive analysis system for student performance using FastAPI and machine learning.

## Features

- Loads a CSV dataset of student records
- Cleans and preprocesses the data
- Trains multiple classification models
- Saves the best model using Joblib
- Exposes FastAPI endpoints for prediction

## Installation

```bash
cd backend
pip install -r requirements.txt
python train_model.py
```

## Run the API

```bash
uvicorn main:app --reload
```

## API Endpoints

- GET / -> health message
- GET /model-info -> model details
- POST /predict -> predict Pass/Fail

## Project Structure

- data/ -> CSV dataset
- models/ -> trained Joblib model
- plots/ -> EDA graphs
- utils/ -> preprocessing and evaluation helpers
