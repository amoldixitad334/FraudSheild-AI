import shap
import numpy as np
import pandas as pd
from sqlalchemy import desc, func, text
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy.orm import Session

from backend.model_loader import model
from backend.config import FRAUD_THRESHOLD
from backend.database import SessionLocal
from backend.models import TransactionHistory

app = FastAPI(
    title="FraudShield AI",
    description="Intelligent Financial Transaction Fraud Detection System",
    version="1.0.0",
    telemetry={
        "tracing": False,
        "metrics": False,
        "logs": False
    }
)
# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://fraudshield-ai-iota.vercel.app/"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Transaction(BaseModel):
    features: list[float]


@app.get("/")
def home():
    return {
        "message": "Welcome to FraudShield AI",
        "status": "Running"
    }


@app.get("/health")
def health_check():

    db = SessionLocal()

    try:
        db.execute(text("SELECT 1"))
        database_connected = True

    except Exception as e:
        print("DATABASE CONNECTION ERROR:", repr(e))
        database_connected = False

    finally:
        db.close()

    return {
        "status": (
            "Healthy"
            if model is not None and database_connected
            else "Degraded"
        ),
        "model_loaded": model is not None,
        "database_connected": database_connected
    }


@app.post("/predict")
def predict_fraud(transaction: Transaction):

    if len(transaction.features) != 30:
        raise HTTPException(
            status_code=400,
            detail="Exactly 30 transaction features are required."
        )

    probability = float(
        model.predict_proba([transaction.features])[0][1]
    )

    prediction = (
        "Fraud"
        if probability >= FRAUD_THRESHOLD
        else "Genuine"
    )

    # Save prediction in PostgreSQL
    db: Session = SessionLocal()

    try:
        new_transaction = TransactionHistory(
            prediction=prediction,
            fraud_probability=probability,
            threshold=FRAUD_THRESHOLD,
            features=transaction.features
        )

        print("FEATURES RECEIVED:", len(transaction.features))
        print("FEATURES TO SAVE:", new_transaction.features[:5])

        db.add(new_transaction)
        db.commit()
        db.refresh(new_transaction)

        transaction_id = new_transaction.id
        created_at = new_transaction.created_at

    except Exception as e:
        db.rollback()
        print("DATABASE ERROR:", str(e))

        raise HTTPException(
            status_code=500,
            detail="Failed to save transaction in database."
        )

    finally:
        db.close()

    return {
        "transaction_id": transaction_id,
        "prediction": prediction,
        "fraud_probability": round(probability, 4),
        "threshold": FRAUD_THRESHOLD,
        "created_at": created_at
    }
@app.get("/transactions")
def get_transactions():

    db: Session = SessionLocal()

    try:
        transactions = (
            db.query(TransactionHistory)
            .order_by(desc(TransactionHistory.created_at))
            .all()
        )

        return [
            {
                "id": transaction.id,
                "prediction": transaction.prediction,
                "fraud_probability": round(
                    transaction.fraud_probability, 4
                ),
                "threshold": transaction.threshold,
                "created_at": transaction.created_at
            }
            for transaction in transactions
        ]

    finally:
        db.close()
@app.get("/dashboard/stats")
def dashboard_stats():

    db: Session = SessionLocal()

    try:
        total = db.query(func.count(TransactionHistory.id)).scalar()

        fraud = db.query(func.count(TransactionHistory.id)).filter(
            TransactionHistory.prediction == "Fraud"
        ).scalar()

        genuine = db.query(func.count(TransactionHistory.id)).filter(
            TransactionHistory.prediction == "Genuine"
        ).scalar()

        fraud_percentage = (
            (fraud / total) * 100 if total > 0 else 0
        )

        return {
            "total_transactions": total,
            "fraud_transactions": fraud,
            "genuine_transactions": genuine,
            "fraud_percentage": round(fraud_percentage, 2)
        }

    finally:
        db.close()
@app.get("/explain/{transaction_id}")
def explain_transaction(transaction_id: int):

    db: Session = SessionLocal()

    try:
        transaction = db.query(TransactionHistory).filter(
            TransactionHistory.id == transaction_id
        ).first()

        if transaction is None:
            raise HTTPException(
                status_code=404,
                detail="Transaction not found."
            )

        if not transaction.features:
            raise HTTPException(
                status_code=400,
                detail="Features are not available for this transaction."
            )

        feature_names = [
            "Time",
            *[f"V{i}" for i in range(1, 29)],
            "Amount"
        ]

        sample = pd.DataFrame(
            [transaction.features],
            columns=feature_names
        )

        explainer = shap.TreeExplainer(model)
        shap_values = explainer.shap_values(sample)

        values = np.array(shap_values).reshape(-1)

        explanations = [
            {
                "feature": feature_names[i],
                "value": float(sample.iloc[0, i]),
                "shap_value": float(values[i])
            }
            for i in range(len(feature_names))
        ]

        explanations.sort(
            key=lambda x: abs(x["shap_value"]),
            reverse=True
        )

        return {
            "transaction_id": transaction.id,
            "prediction": transaction.prediction,
            "fraud_probability": transaction.fraud_probability,
            "top_features": explanations[:10]
        }

    finally:
        db.close()