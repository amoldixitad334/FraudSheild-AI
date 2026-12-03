import pandas as pd
import requests

df = pd.read_csv("machine_learning/dataset/creditcard.csv")

# Find an actual fraud transaction
transaction = df[df["Class"] == 1].iloc[0]

actual_class = int(transaction["Class"])
features = transaction.drop("Class").tolist()

response = requests.post(
    "http://127.0.0.1:8000/predict",
    json={"features": features}
)

print("Actual Class:", actual_class)
print("API Response:", response.json())