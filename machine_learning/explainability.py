import joblib
import shap
import pandas as pd

print("Loading XGBoost Model...")

model = joblib.load(
    "machine_learning/model/xgboost_model.pkl"
)

print("Model Loaded Successfully!")

print("Loading Dataset...")

df = pd.read_csv(
    "machine_learning/dataset/creditcard.csv"
)

X = df.drop("Class", axis=1)

# Select a small sample for explanation
sample = X.sample(
    n=100,
    random_state=42
)

print("Creating SHAP Explainer...")

explainer = shap.TreeExplainer(model)

shap_values = explainer.shap_values(sample)

print("\nSHAP Explanation Generated Successfully!")

# Feature importance
importance = pd.DataFrame({
    "Feature": sample.columns,
    "Importance": abs(shap_values).mean(axis=0)
})

importance = importance.sort_values(
    by="Importance",
    ascending=False
)

print("\nTOP 10 IMPORTANT FEATURES")
print(importance.head(10))

# Save feature importance
importance.to_csv(
    "machine_learning/model/shap_feature_importance.csv",
    index=False
)

print("\nSHAP Feature Importance Saved Successfully!")
import matplotlib.pyplot as plt

print("\nGenerating SHAP Summary Plot...")

shap.summary_plot(
    shap_values,
    sample,
    show=False
)

plt.title("FraudShield AI - SHAP Feature Importance")

plt.tight_layout()

plt.savefig(
    "machine_learning/model/shap_summary.png",
    dpi=300,
    bbox_inches="tight"
)

plt.show()

print("SHAP Summary Graph Saved Successfully!")