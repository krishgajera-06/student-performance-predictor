from flask import Blueprint, jsonify
from models import Prediction
from extensions import db
from sqlalchemy import func

analytics_bp = Blueprint('analytics', __name__)

@analytics_bp.route('/score-distribution', methods=['GET'])
def get_score_distribution():
    try:
        # Group by performance_level and count
        distribution = db.session.query(
            Prediction.performance_level, 
            func.count(Prediction.id).label('count')
        ).group_by(Prediction.performance_level).all()
        
        # Format for Recharts PieChart
        COLORS = {'Excellent': '#10b981', 'Good': '#3b82f6', 'Average': '#f59e0b', 'Needs Improvement': '#ef4444'}
        result = [
            {"name": row.performance_level, "value": row.count, "color": COLORS.get(row.performance_level, '#cbd5e1')} 
            for row in distribution
        ]
        
        return jsonify(result), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@analytics_bp.route('/performance-trend', methods=['GET'])
def get_performance_trend():
    try:
        # Simple trend: Group by study hours (rounded) and get average predicted_score
        trend = db.session.query(
            func.round(Prediction.study_hours).label('study_hr'), 
            func.avg(Prediction.predicted_score).label('avg_score')
        ).group_by('study_hr').order_by('study_hr').all()
        
        # Format for Recharts LineChart
        result = [
            {"studyHours": int(row.study_hr), "avgScore": round(float(row.avg_score), 1)} 
            for row in trend
        ]
        
        return jsonify(result), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
