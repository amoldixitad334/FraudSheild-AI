import pandas as pd
import numpy as np
import joblib
import os

from pathlib import Path

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LogisticRegression

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix,
    classification_report,
    average_precision_score,
    roc_auc_score
)

# ==========================================
# 1. LOAD DATASET
# ==========================================

print("\nLoading Dataset...")

df = pd.read_csv(
    "machine_learning/dataset/creditcard.csv"
)

print("Dataset Loaded Successfully!")
print("Dataset Shape:", df.shape)


# ==========================================
# 2. DATA PREPARATION
# ==========================================

X = df.drop("Class", axis=1)
y = df["Class"]

print("\nClass Distribution:")
print(y.value_counts())


# ==========================================
# 3. TRAIN TEST SPLIT
# ==========================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

print("\nTraining Records:", len(X_train))
print("Testing Records:", len(X_test))


# ==========================================
# 4. FEATURE SCALING
# ==========================================

preprocessor = ColumnTransformer(
    transformers=[
        ("scaler", StandardScaler(), ["Time", "Amount"])
    ],
    remainder="passthrough"
)


# ==========================================
# 5. MODEL CREATION
# ==========================================

model = Pipeline([
    ("preprocessor", preprocessor),

    ("classifier", LogisticRegression(
        class_weight="balanced",
        max_iter=1000,
        random_state=42
    ))
])


# ==========================================
# 6. MODEL TRAINING
# ==========================================

print("\nTraining Logistic Regression Model...")

model.fit(X_train, y_train)

print("Training Completed Successfully!")


# ==========================================
# 7. PREDICTIONS
# ==========================================

y_pred = model.predict(X_test)

y_probability = model.predict_proba(X_test)[:, 1]


# ==========================================
# 8. MODEL EVALUATION
# ==========================================

accuracy = accuracy_score(y_test, y_pred)

precision = precision_score(
    y_test, y_pred, zero_division=0
)

recall = recall_score(
    y_test, y_pred, zero_division=0
)

f1 = f1_score(
    y_test, y_pred, zero_division=0
)

pr_auc = average_precision_score(
    y_test, y_probability
)

roc_auc = roc_auc_score(
    y_test, y_probability
)


# ==========================================
# 9. CONFUSION MATRIX
# ==========================================

cm = confusion_matrix(y_test, y_pred)

print("\n" + "=" * 50)
print("CONFUSION MATRIX")
print("=" * 50)

print("\n                 Predicted")
print("              Genuine  Fraud")
print(f"Actual Genuine  {cm[0][0]:6}  {cm[0][1]:6}")
print(f"Actual Fraud    {cm[1][0]:6}  {cm[1][1]:6}")


# ==========================================
# 10. CLASSIFICATION REPORT
# ==========================================

report = classification_report(
    y_test,
    y_pred,
    labels=[0, 1],
    target_names=["Genuine", "Fraud"],
    digits=4,
    zero_division=0
)

print("\n" + "=" * 50)
print("COMPLETE CLASSIFICATION REPORT")
print("=" * 50)

print(report)


# ==========================================
# 11. PERFORMANCE SUMMARY
# ==========================================

print("\n" + "=" * 50)
print("MODEL PERFORMANCE SUMMARY")
print("=" * 50)

print(f"Accuracy  : {accuracy:.4f}")
print(f"Precision : {precision:.4f}")
print(f"Recall    : {recall:.4f}")
print(f"F1 Score  : {f1:.4f}")
print(f"PR-AUC    : {pr_auc:.4f}")
print(f"ROC-AUC   : {roc_auc:.4f}")


# ==========================================
# 12. SAVE MODEL
# ==========================================

model_dir = Path("machine_learning/model")

model_dir.mkdir(
    parents=True,
    exist_ok=True
)

joblib.dump(
    model,
    model_dir / "fraud_model.pkl"
)

print("\nModel Saved Successfully!")


# ==========================================
# 13. SAVE EVALUATION REPORT
# ==========================================

with open(
    model_dir / "evaluation.txt",
    "w",
    encoding="utf-8"
) as file:

    file.write("FRAUDSHIELD AI - MODEL EVALUATION\n\n")

    file.write("CONFUSION MATRIX\n")
    file.write(str(cm))

    file.write("\n\nCLASSIFICATION REPORT\n")
    file.write(report)

    file.write("\nMODEL PERFORMANCE\n")

    file.write(f"Accuracy: {accuracy:.4f}\n")
    file.write(f"Precision: {precision:.4f}\n")
    file.write(f"Recall: {recall:.4f}\n")
    file.write(f"F1 Score: {f1:.4f}\n")
    file.write(f"PR-AUC: {pr_auc:.4f}\n")
    file.write(f"ROC-AUC: {roc_auc:.4f}\n")

print("Evaluation Report Saved Successfully!")

print("\nFRAUDSHIELD AI TRAINING COMPLETED!")
