"""
GUIDE ME Dashboard Blueprint
Handles dashboard views and data aggregation
"""

from flask import Blueprint, render_template, session, jsonify, request
from datetime import datetime, timedelta
import random

dashboard_bp = Blueprint("dashboard", __name__, url_prefix="/dashboard")


@dashboard_bp.route("/")
def index():
    """Main dashboard page"""
    user = session.get("user", {})
    
    # Sample dashboard data
    dashboard_data = {
        "wellness_score": 78,
        "mood": "Good",
        "productivity": 85,
        "sleep": 7.5,
        "stress": 35,
        "weekly_data": generate_weekly_data(),
        "activity_feed": generate_activity_feed()
    }
    
    return render_template("dashboard/index.html", 
                          user=user, 
                          dashboard=dashboard_data)


@dashboard_bp.route("/api/data")
def api_data():
    """API endpoint for dashboard data"""
    period = request.args.get("period", "week")
    
    return jsonify({
        "status": "success",
        "period": period,
        "data": generate_dashboard_data(period)
    })


@dashboard_bp.route("/api/wellness-score")
def wellness_score():
    """API endpoint for wellness score"""
    return jsonify({
        "status": "success",
        "score": random.randint(65, 92),
        "trend": random.choice(["up", "down", "stable"]),
        "change": round(random.uniform(-5, 10), 1)
    })


def generate_weekly_data():
    """Generate sample weekly data"""
    days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    return {
        "labels": days,
        "wellness": [random.randint(60, 90) for _ in days],
        "stress": [random.randint(20, 60) for _ in days],
        "productivity": [random.randint(50, 95) for _ in days]
    }


def generate_activity_feed():
    """Generate sample activity feed"""
    activities = [
        {
            "icon": "green",
            "icon_class": "bi-check-circle",
            "text": "<strong>Goal Achieved</strong> - Completed 7 days of mindfulness meditation",
            "time": "2 minutes ago"
        },
        {
            "icon": "blue",
            "icon_class": "bi-heart-pulse",
            "text": "<strong>Wellness Check-in</strong> - Mood: Good, Energy: High",
            "time": "1 hour ago"
        },
        {
            "icon": "yellow",
            "icon_class": "bi-exclamation-triangle",
            "text": "<strong>Stress Alert</strong> - Stress levels slightly elevated. Take a break!",
            "time": "3 hours ago"
        },
        {
            "icon": "purple",
            "icon_class": "bi-lightbulb",
            "text": "<strong>AI Recommendation</strong> - Try a 5-minute breathing exercise",
            "time": "5 hours ago"
        }
    ]
    return activities


def generate_dashboard_data(period="week"):
    """Generate dashboard data for API"""
    return {
        "wellness_score": random.randint(65, 92),
        "mood": random.choice(["Great", "Good", "Okay", "Low"]),
        "productivity": random.randint(60, 95),
        "sleep": round(random.uniform(6, 9), 1),
        "stress": random.randint(20, 60),
        "water": round(random.uniform(1.5, 3.5), 1),
        "exercise": random.randint(20, 90),
        "weekly_data": generate_weekly_data()
    }