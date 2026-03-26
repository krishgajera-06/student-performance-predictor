from app import create_app
from extensions import db, bcrypt
from models import User, Parent, Student

app = create_app()

with app.app_context():
    # Drop and recreate tables
    db.drop_all()
    db.create_all()

    # Create dummy users
    users = [
        User(name="Admin User", email="admin@school.com", password=bcrypt.generate_password_hash("password").decode('utf-8'), role="admin"),
        User(name="Teacher John", email="teacher@school.com", password=bcrypt.generate_password_hash("password").decode('utf-8'), role="teacher"),
        User(name="Parent Smith", email="parent@school.com", password=bcrypt.generate_password_hash("password").decode('utf-8'), role="parent"),
        User(name="Student Alice", email="student@school.com", password=bcrypt.generate_password_hash("password").decode('utf-8'), role="student")
    ]
    db.session.add_all(users)
    db.session.commit()

    # Create a dummy student data row
    student_data = Student(
        name="Student Alice",
        study_hours=5.0,
        attendance=85.0,
        previous_score=75.0,
        participation="High",
        predicted_score=82.0,
        performance_level="Good",
        user_id=users[3].id
    )
    db.session.add(student_data)
    db.session.commit()

    # Create a dummy parent link
    parent_link = Parent(
        name="Parent Smith",
        email="parent@school.com",  # Matches the Parent User
        linked_student_id=student_data.id
    )
    db.session.add(parent_link)
    db.session.commit()

    print("Database seeded successfully with users and student/parent links.")
