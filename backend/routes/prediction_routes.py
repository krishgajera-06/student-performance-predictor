from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
import joblib
import os
import numpy as np
from utils import role_required

prediction_bp = Blueprint('prediction', __name__)

MODEL_PATH = os.path.join(os.path.dirname(__file__), '..', 'ml', 'model.pkl')
model = None

def get_performance_level(score):
    if score >= 85: return "Excellent"
    if score >= 70: return "Good"
    if score >= 50: return "Average"
    return "Needs Improvement"

@prediction_bp.route('/', methods=['POST'])
@jwt_required()
@role_required(['teacher'])
def predict():
    global model
    if model is None:
        try:
            model = joblib.load(MODEL_PATH)
        except Exception as e:
            return jsonify({"error": "Model not trained yet."}), 500

    data = request.get_json()
    
    try:
        participation_map = {"Low": 0, "Medium": 1, "High": 2}
        
        part_input = data.get('participation', 'Medium')
        participation_val = participation_map.get(part_input, 1) if isinstance(part_input, str) else int(part_input)

        features = np.array([[
            float(data.get('study_hours', 0)),
            float(data.get('attendance', 0)),
            float(data.get('previous_score', 0)),
            participation_val
        ]])

        predicted_float = float(model.predict(features)[0])
        predicted_score = max(0, min(100, round(predicted_float)))
        performance_level = get_performance_level(predicted_score)

        return jsonify({
            "predicted_score": predicted_score,
            "performance": performance_level
        }), 200

    except ValueError as ve:
         return jsonify({"error": "Invalid input format. Use numbers."}), 400
    except Exception as e:
         return jsonify({"error": str(e)}), 500
