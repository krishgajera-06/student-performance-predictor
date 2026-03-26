import requests

print("--- Testing API Endpoints ---\n")

# 1. Test Prediction
print("1. Testing Prediction Endpoint (POST /api/predict/)...")
predict_payload = {
    "study_hours": 6,
    "attendance": 90,
    "previous_score": 80,
    "sleep_hours": 7,
    "participation": "High"
}

try:
    res = requests.post('http://127.0.0.1:5000/api/predict/', json=predict_payload)
    print(f"Status Code: {res.status_code}")
    print(f"Response: {res.json()}\n")
except Exception as e:
    print(f"Failed to reach prediction API: {e}\n")


# 2. Test Get Students (Teacher Analytics)
print("2. Testing Get Students Endpoint (GET /api/students/)...")
try:
    res = requests.get('http://127.0.0.1:5000/api/students/')
    print(f"Status Code: {res.status_code}")
    print(f"Response: {res.json()}\n")
except Exception as e:
    print(f"Failed to reach students API: {e}")
