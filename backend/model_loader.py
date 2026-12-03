import joblib
from backend.config import MODEL_PATH

model = joblib.load(MODEL_PATH)

print("FraudShield AI Model Loaded Successfully!")