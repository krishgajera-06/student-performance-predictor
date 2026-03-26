from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required
from models import User, Student
from utils import role_required

admin_bp = Blueprint('admin', __name__)

@admin_bp.route('/all-data', methods=['GET'])
@jwt_required()
@role_required(['admin'])
def get_all_data():
    users = User.query.all()
    students = Student.query.all()
    
    return jsonify({
        "users": [u.to_dict() for u in users],
        "students": [s.to_dict() for s in students]
    }), 200

@admin_bp.route('/analytics', methods=['GET'])
@jwt_required()
@role_required(['admin'])
def get_analytics():
    students = Student.query.all()
    
    total_students = len(students)
    if total_students == 0:
        return jsonify({"total_students": 0, "average_score": 0, "distribution": {}}), 200
        
    avg_score = sum(s.predicted_score for s in students) / len(students)
    
    distribution = {
        "Excellent": 0,
        "Good": 0,
        "Average": 0,
        "Needs Improvement": 0
    }
    
    for s in students:
        if s.performance_level in distribution:
            distribution[s.performance_level] += 1
        else:
            distribution["Needs Improvement"] += 1
            
    return jsonify({
        "total_students": total_students,
        "average_score": round(avg_score, 2),
        "distribution": distribution
    }), 200
