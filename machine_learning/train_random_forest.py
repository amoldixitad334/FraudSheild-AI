import pandas as pd
import joblib

from pathlib import Path

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    confusion_matrix,
    classification_report,
    average_precision_score,
    roc_auc_score
)

# 1. Load Dataset

print("Loading Dataset...")

df = pd.read_csv(
    "machine_learning/dataset/creditcard.csv"
)

X = df.drop("Class", axis=1)
y = df["Class"]

# 2. Train Test Split

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

print("Dataset Split Completed!")

# 3. Create Random Forest Model

model = RandomForestClassifier(
    n_estimators=200,
    max_depth=12,
    min_samples_split=5,
    min_samples_leaf=2,
    class_weight="balanced",
    random_state=42,
    n_jobs=-1
)

# 4. Train Model

print("\nTraining Random Forest...")

model.fit(X_train, y_train)

print("Training Completed!")

# 5. Predictions

y_pred = model.predict(X_test)

y_probability = model.predict_proba(X_test)[:, 1]

# 6. Evaluation

cm = confusion_matrix(y_test, y_pred)

print("\nCONFUSION MATRIX")
print(cm)

print("\nCLASSIFICATION REPORT")

report = classification_report(
    y_test,
    y_pred,
    target_names=["Genuine", "Fraud"],
    digits=4,
    zero_division=0
)

print(report)

print(
    "PR-AUC:",
    average_precision_score(y_test, y_probability)
)

print(
    "ROC-AUC:",
    roc_auc_score(y_test, y_probability)
)

# 7. Save Model

Path("machine_learning/model").mkdir(
    parents=True,
    exist_ok=True
)

joblib.dump(
    model,
    "machine_learning/model/random_forest.pkl"
)

print("\nRandom Forest Model Saved Successfully!")

# 8. Save Evaluation

with open(
    "machine_learning/model/random_forest_report.txt",
    "w"
) as file:

    file.write("RANDOM FOREST EVALUATION\n\n")
    file.write("CONFUSION MATRIX\n")
    file.write(str(cm))
    file.write("\n\nCLASSIFICATION REPORT\n")
    file.write(report)

print("Evaluation Report Saved!")
