# FraudShield AI

An AI-powered credit card fraud detection system built using Machine Learning, FastAPI, React, and PostgreSQL.

## Features

- XGBoost-based fraud detection
- Real-time transaction prediction
- Fraud probability and configurable detection threshold
- SHAP-based prediction explanations
- PostgreSQL transaction history
- Interactive React dashboard
- Transaction filtering and CSV export
- Model evaluation metrics

## Technology Stack

- Python 3.15.2
- XGBoost, Scikit-learn, SHAP
- FastAPI, SQLAlchemy
- React, Vite, Axios, Recharts
- PostgreSQL

## Project Structure

- backend/ — FastAPI application and database integration
- frontend/ — React dashboard
- machine_learning/ — Model training and evaluation
- docs/ — Project documentation

## Setup

### Backend

1. Create and activate a virtual environment.
2. Install dependencies:

   pip install -r requirements.txt

3. Configure database credentials in .env.
4. Start the backend:

   uvicorn backend.main:app --reload

Backend: http://127.0.0.1:8000

API documentation: http://127.0.0.1:8000/docs

### Frontend

Open another terminal:

   cd frontend
   npm install
   npm run dev

Frontend: http://localhost:5173

## Environment Variables

Create a .env file in the project root:

DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=your_database_name

Never upload .env or database credentials to GitHub.

## Model Information

The project uses an XGBoost classifier trained on the Kaggle Credit Card Fraud Detection dataset.

The live fraud detection threshold is configured separately from the model's evaluation threshold.

## Disclaimer

This is an educational and portfolio project. Predictions should not be used as the sole basis for real financial decisions.
