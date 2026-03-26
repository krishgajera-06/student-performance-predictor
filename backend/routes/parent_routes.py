from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import Parent, Student, User
from utils import role_required

parent_bp = Blueprint('parent', __name__)

@parent_bp.route('/child-performance', methods=['GET'])
@jwt_required()
@role_required(['parent'])
def get_child_performance():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user:
        return jsonify({"error": "User not found"}), 404
        
    parent_record = Parent.query.filter_by(email=user.email).first()
    if not parent_record:
        return jsonify({"error": "Parent record not linked. Please contact admin."}), 404
        
    student = Student.query.get(parent_record.linked_student_id)
    if not student:
        return jsonify({"error": "Linked student not found."}), 404
        
    return jsonify({
        "parent_info": parent_record.to_dict(),
        "child_performance": student.to_dict()
    }), 200
