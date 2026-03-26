from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from models import Student
from extensions import db
from utils import role_required

student_bp = Blueprint('student', __name__)

@student_bp.route('/', methods=['GET'])
@jwt_required()
@role_required(['teacher', 'admin'])
def get_students():
    records = Student.query.all()
    return jsonify([record.to_dict() for record in records]), 200

@student_bp.route('/me', methods=['GET'])
@jwt_required()
@role_required(['student'])
def get_my_record():
    from flask_jwt_extended import get_jwt_identity
    user_id = get_jwt_identity()
    record = Student.query.filter_by(user_id=user_id).first()
    if record:
        return jsonify(record.to_dict()), 200
    return jsonify({"error": "No student record linked to this account"}), 404

@student_bp.route('/', methods=['POST'])
@jwt_required()
@role_required(['teacher'])
def add_student():
    data = request.get_json()
    
    try:
        new_record = Student(
            name=data['name'],
            study_hours=float(data.get('study_hours', 0)),
            attendance=float(data.get('attendance', 0)),
            previous_score=float(data.get('previous_score', 0)),
            participation=data.get('participation', 'Medium'),
            predicted_score=float(data['predicted_score']),
            performance_level=data['performance_level']
        )
        
        db.session.add(new_record)
        db.session.commit()
        
        return jsonify({"message": "Student record added", "student": new_record.to_dict()}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@student_bp.route('/<int:id>', methods=['PUT'])
@jwt_required()
@role_required(['teacher'])
def update_student(id):
    record = Student.query.get_or_404(id)
    data = request.get_json()
    
    try:
        if 'name' in data: record.name = data['name']
        if 'study_hours' in data: record.study_hours = float(data['study_hours'])
        if 'attendance' in data: record.attendance = float(data['attendance'])
        if 'previous_score' in data: record.previous_score = float(data['previous_score'])
        if 'participation' in data: record.participation = data['participation']
        
        if 'predicted_score' in data: record.predicted_score = float(data['predicted_score'])
        if 'performance_level' in data: record.performance_level = data['performance_level']
        
        db.session.commit()
        return jsonify({"message": "Student updated", "student": record.to_dict()}), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@student_bp.route('/<int:id>', methods=['DELETE'])
@jwt_required()
@role_required(['teacher'])
def delete_student(id):
    record = Student.query.get_or_404(id)
    db.session.delete(record)
    db.session.commit()
    return jsonify({"message": "Student deleted successfully"}), 200
