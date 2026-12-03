import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# Load Dataset
df = pd.read_csv("machine_learning/dataset/creditcard.csv")

# Set Style
sns.set_style("whitegrid")

# 1. Transaction Distribution
plt.figure(figsize=(8, 5))

sns.countplot(data=df, x="Class")

plt.title("Genuine vs Fraud Transactions")
plt.xlabel("Transaction Class")
plt.ylabel("Count")

plt.savefig("machine_learning/transaction_distribution.png")
plt.show()


# 2. Transaction Amount Distribution
plt.figure(figsize=(8, 5))

sns.histplot(
    data=df,
    x="Amount",
    hue="Class",
    bins=50,
    log_scale=(False, True)
)

plt.title("Transaction Amount Distribution")
plt.savefig("machine_learning/amount_distribution.png")
plt.show()


# 3. Correlation Heatmap
plt.figure(figsize=(18, 12))

correlation = df.corr()

sns.heatmap(
    correlation,
    cmap="coolwarm",
    linewidths=0.1
)

plt.title("Feature Correlation Heatmap")
plt.savefig("machine_learning/correlation_heatmap.png")
plt.show()


# 4. Statistical Summary
print("\nSTATISTICAL SUMMARY")
print(df.describe())

# 5. Fraud Transaction Statistics
print("\nFRAUD TRANSACTION AMOUNT")
print(df.groupby("Class")["Amount"].describe())