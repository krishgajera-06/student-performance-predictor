import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
import joblib
import os

def create_synthetic_data(num_samples=1000):
    np.random.seed(42)
    
    # Generate features
    study_hours = np.random.uniform(0, 15, num_samples)
    attendance = np.random.uniform(50, 100, num_samples)
    previous_score = np.random.uniform(40, 100, num_samples)
    
    # Participation: 0=Low, 1=Medium, 2=High
    participation = np.random.choice([0, 1, 2], num_samples)
    
    # Create target (predicted_score) with some noise and logical relationships
    base_score = (
        (study_hours / 15 * 35) + 
        (attendance / 100 * 35) + 
        (previous_score / 100 * 30)
    )
    
    # Participation boost
    participation_boost = np.where(participation == 2, 5, np.where(participation == 0, -5, 0))
    
    predicted_score = base_score + participation_boost + np.random.normal(0, 3, num_samples)
    predicted_score = np.clip(predicted_score, 0, 100) # Keep within 0-100
    
    df = pd.DataFrame({
        'study_hours': study_hours,
        'attendance': attendance,
        'previous_score': previous_score,
        'participation': participation,
        'predicted_score': predicted_score
    })
    
    return df

def train_and_save_model():
    print("Generating synthetic student data...")
    df = create_synthetic_data(1000)
    
    X = df[['study_hours', 'attendance', 'previous_score', 'participation']]
    y = df['predicted_score']
    
    print("Training RandomForestRegressor model...")
    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(X, y)
    
    # Save model
    model_path = os.path.join(os.path.dirname(__file__), 'model.pkl')
    joblib.dump(model, model_path)
    print(f"Model successfully saved to {model_path}")

if __name__ == '__main__':
    train_and_save_model()
