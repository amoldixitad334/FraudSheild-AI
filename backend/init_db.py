from backend.database import engine, Base
from backend.models import TransactionHistory

Base.metadata.create_all(bind=engine)

print("FraudShield AI Database Tables Created Successfully!")