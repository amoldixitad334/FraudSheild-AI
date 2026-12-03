from backend.database import test_connection

if __name__ == "__main__":
    try:
        test_connection()
    except Exception as e:
        print("Database Connection Failed!")
        print(e)