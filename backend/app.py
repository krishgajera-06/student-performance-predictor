import os
from flask import Flask
from flask_cors import CORS
from extensions import db, bcrypt, jwt

def create_app():
    app = Flask(__name__)
    
    # Configure CORS
    CORS(app, resources={r"/api/*": {"origins": "http://localhost:5173"}})
    
    # Configure Config
    basedir = os.path.abspath(os.path.dirname(__name__))
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(basedir, 'database.db')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['JWT_SECRET_KEY'] = 'student-performance-predictor-super-secret-key-123!@#'
    
    # Initialize extensions
    db.init_app(app)
    bcrypt.init_app(app)
    jwt.init_app(app)
    
    # Import Blueprints
    from routes.auth_routes import auth_bp
    from routes.student_routes import student_bp
    from routes.prediction_routes import prediction_bp
    from routes.parent_routes import parent_bp
    from routes.admin_routes import admin_bp
    
    # Register Blueprints
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(student_bp, url_prefix='/api/students')
    app.register_blueprint(prediction_bp, url_prefix='/api/predict')
    app.register_blueprint(parent_bp, url_prefix='/api/parent')
    app.register_blueprint(admin_bp, url_prefix='/api/admin')
    
    # Create tables
    with app.app_context():
        # import models to assure they're known to SQLAlchemy before create_all
        import models
        db.create_all()
        
    return app

app = create_app()

if __name__ == '__main__':
    app.run(debug=True, port=5000)
