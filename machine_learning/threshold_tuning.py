import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    precision_score,
    recall_score,
    f1_score
)

print("Loading Dataset...")

df = pd.read_csv("machine_learning/dataset/creditcard.csv")

X = df.drop("Class", axis=1)
y = df["Class"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

model = joblib.load(
    "machine_learning/model/xgboost_model.pkl"
)

print("Model Loaded Successfully!")

probabilities = model.predict_proba(X_test)[:, 1]

print("\nTHRESHOLD COMPARISON")

for threshold in [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]:

    predictions = (probabilities >= threshold).astype(int)

    precision = precision_score(y_test, predictions)
    recall = recall_score(y_test, predictions)
    f1 = f1_score(y_test, predictions)

    print("\nThreshold:", threshold)
    print("Precision:", round(precision, 4))
    print("Recall:", round(recall, 4))
    print("F1 Score:", round(f1, 4))

print("\nThreshold Testing Completed!")