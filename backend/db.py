from pymongo import MongoClient

MONGO_URI = "mongodb+srv://Vaishnavi:123456789vaishu@cluster0.d27g1ac.mongodb.net/?appName=Cluster0"

client = MongoClient(MONGO_URI)

db = client["rescue_drone"]

print("MongoDB connected successfully!")