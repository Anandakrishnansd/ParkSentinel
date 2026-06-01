from flask import Flask, request, jsonify
import numpy as np

app = Flask(__name__)

@app.route('/api/ai/predict-theft', methods=['POST'])
def predict_theft():
    data = request.json or {}
    
    # Extract feature inputs
    vibration = float(data.get('vibration', 0.0))
    failed_unlocks = int(data.get('failedUnlocks', 0))
    moved_without_auth = bool(data.get('movedWithoutAuth', False))
    
    # AI Prediction Logic (Rule-based probabilistic proxy representing trained tree model)
    threat_score = 0.05
    if vibration > 1.5:
        threat_score += min(0.35, vibration * 0.05)
    if failed_unlocks > 0:
        threat_score += min(0.35, failed_unlocks * 0.15)
    if moved_without_auth:
        threat_score += 0.25
        
    status = "Safe"
    action = "Monitor"
    if threat_score > 0.65:
        status = "Possible theft attempt"
        action = "Trigger Siren & Dispatch Security Alert"
    elif threat_score > 0.35:
        status = "Suspicious Activity"
        action = "Increase Camera Frame Rate & Warn User"

    return jsonify({
        "threatScore": round(threat_score, 2),
        "status": status,
        "action": action,
        "inputEcho": {
            "vibration": vibration,
            "failedUnlocks": failed_unlocks,
            "movedWithoutAuth": moved_without_auth
        }
    })

@app.route('/api/ai/analytics', methods=['GET'])
def analytics():
    # Simulated prediction model results for slot usage & peak occupancy
    parking_usage = {
        "weeklyUsage": {
            "Monday": 45,
            "Tuesday": 72,
            "Wednesday": 55,
            "Thursday": 88,
            "Friday": 105,
            "Saturday": 60,
            "Sunday": 35
        },
        "theftAlertsBreakdown": {
            "Safe Parking": 85,
            "Alert Triggered": 12,
            "Unauthorized Access": 3
        },
        "predictions": {
            "predictedPeakHour": "5:30 PM",
            "estimatedStandFreeTime": "12 mins",
            "recommendedSafeZones": ["Zone A (Near Security Desk)", "Zone C"]
        }
    }
    return jsonify(parking_usage)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
