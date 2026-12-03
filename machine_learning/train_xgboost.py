import pandas as pd
import joblib

from pathlib import Path
from xgboost import XGBClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    confusion_matrix,
    classification_report,
    average_precision_score,
    roc_auc_score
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

print("Dataset Loaded:", df.shape)

model = XGBClassifier(
    n_estimators=300,
    max_depth=5,
    learning_rate=0.05,
    subsample=0.8,
    colsample_bytree=0.8,
    scale_pos_weight=(y_train == 0).sum() / (y_train == 1).sum(),
    eval_metric="aucpr",
    random_state=42,
    n_jobs=-1
)

print("\nTraining XGBoost...")
model.fit(X_train, y_train)

print("Training Completed!")

y_pred = model.predict(X_test)
y_probability = model.predict_proba(X_test)[:, 1]

cm = confusion_matrix(y_test, y_pred)

print("\nCONFUSION MATRIX")
print(cm)

report = classification_report(
    y_test,
    y_pred,
    target_names=["Genuine", "Fraud"],
    digits=4,
    zero_division=0
)

print("\nCLASSIFICATION REPORT")
print(report)

print("PR-AUC:", average_precision_score(y_test, y_probability))
print("ROC-AUC:", roc_auc_score(y_test, y_probability))

Path("machine_learning/model").mkdir(parents=True, exist_ok=True)

joblib.dump(model, "machine_learning/model/xgboost_model.pkl")

with open("machine_learning/model/xgboost_report.txt", "w") as file:
    file.write("XGBOOST EVALUATION\n\n")
    file.write("CONFUSION MATRIX\n")
    file.write(str(cm))
    file.write("\n\nCLASSIFICATION REPORT\n")
    file.write(report)

print("\nXGBoost Model Saved Successfully!")
print("Evaluation Report Saved!")