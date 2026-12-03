import pandas as pd

# Load Dataset
df = pd.read_csv("machine_learning/dataset/creditcard.csv")

# Dataset Information
print("\nDATASET SHAPE")
print(df.shape)

# First Five Records
print("\nFIRST FIVE RECORDS")
print(df.head())

# Dataset Information
print("\nDATASET INFORMATION")
print(df.info())

# Missing Values
print("\nMISSING VALUES")
print(df.isnull().sum())

# Fraud Distribution
print("\nTRANSACTION DISTRIBUTION")
print(df["Class"].value_counts())

# Fraud Percentage
print("\nFRAUD PERCENTAGE")
print(df["Class"].value_counts(normalize=True) * 100)