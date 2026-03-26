from flask import Blueprint, request, jsonify
from models import User
from extensions import db, bcrypt
from flask_jwt_extended import create_access_token
import datetime

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    
    if not data or not data.get('email') or not data.get('password'):
        return jsonify({'message': 'Missing email or password'}), 400
        
    user = User.query.filter_by(email=data.get('email')).first()
    
    if user and bcrypt.check_password_hash(user.password, data.get('password')):
        expires = datetime.timedelta(days=1)
        access_token = create_access_token(
            identity=str(user.id), 
            additional_claims={'role': user.role}, 
            expires_delta=expires
        )
        
        return jsonify({
            'token': access_token,
            'user': user.to_dict(),
            'role': user.role
        }), 200
        
    return jsonify({'message': 'Invalid credentials'}), 401
