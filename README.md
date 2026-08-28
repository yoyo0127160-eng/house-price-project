# House Price Prediction Project

## Overview
A full-stack Machine Learning application that predicts real estate prices based on property features. The app consists of a trained RandomForest model, a FastAPI backend, and a React frontend.

## Tech Stack
- Machine Learning: Scikit-Learn (RandomForestRegressor)
- Backend: FastAPI
- Frontend: React

## Architecture
- Frontend (React) -> Backend (FastAPI) -> Model (RandomForest)

## Setup Instructions
### Backend
1. Navigate to the backend folder.
2. Install dependencies: pip install -r requirements.txt
3. Run the server: python -m uvicorn main:app --reload

### Frontend
1. Navigate to the frontend folder.
2. Install dependencies: npm install
3. Run the app: npm start

## Model Metrics
- MAE: 748.20
- R2 Score: 0.69
