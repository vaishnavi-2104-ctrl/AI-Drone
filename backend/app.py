from flask import Flask, jsonify
from flask_cors import CORS
from db import db

app = Flask(__name__)

# Allow frontend to communicate with backend
CORS(app)


# Home API
@app.route("/")
def home():
    return jsonify({
        "message": "AI Disaster Rescue Drone Backend is Running!"
    })


# Drone status API
@app.route("/api/drone")
def drone_status():

    drone_data = {
        "drone_id": "DRONE-001",
        "status": "Online",
        "battery": 85,
        "location": "Mission Area"
    }

    return jsonify(drone_data)


# Disaster status API
@app.route("/api/disaster")
def disaster_status():

    disaster_data = {
        "detected": True,
        "type": "Flood",
        "severity": "High",
        "victims": 3
    }

    return jsonify(disaster_data)


# Save disaster data to MongoDB
@app.route("/api/save-disaster")
def save_disaster():

    disaster_data = {
        "detected": True,
        "type": "Flood",
        "severity": "High",
        "victims": 3
    }

    # Save data to MongoDB
    db["disasters"].insert_one(disaster_data)

    return jsonify({
        "message": "Disaster data saved to MongoDB!"
    })


# Get saved disaster data from MongoDB
@app.route("/api/disasters")
def get_disasters():

    disasters = list(db["disasters"].find({}, {"_id": 0}))

    return jsonify(disasters)


# Start Flask server
if __name__ == "__main__":
    app.run(debug=True)