"""
GUIDE ME Analytics Blueprint
Handles data analytics, visualizations, and insights
"""

from flask import Blueprint, render_template, session, jsonify, request
from datetime import datetime, timedelta
import random

analytics_bp = Blueprint("analytics", __name__, url_prefix="/analytics")


@analytics_bp.route("/")
def index():
    """Analytics dashboard page"""
    user = session.get("user", {})
    return render_template("analytics/index.html", user=user)


@analytics_bp.route("/behavior")
def behavior():
    """Behavior analytics page"""
    return render_template("analytics/behavior.html")


@analytics_bp.route("/mood")
def mood():
    """Mood analytics page"""
    return render_template("analytics/mood.html")


@analytics_bp.route("/productivity")
def productivity():
    """Productivity analytics page"""
    return render_template("analytics/productivity.html")


@analytics_bp.route("/typing")
def typing():
    """Typing analytics page"""
    return render_template("analytics/typing.html")


@analytics_bp.route("/api/data")
def get_analytics_data():
    """API endpoint for analytics data"""
    period = request.args.get("period", "week")
    
    return jsonify({
        "status": "success",
        "period": period,
        "data": generate_analytics_data(period)
    })


@analytics_bp.route("/api/insights")
def get_insights():
    """API endpoint for AI insights"""
    return jsonify({
        "status": "success",
        "insights": generate_insights()
    })


def generate_analytics_data(period="week"):
    """Generate analytics data based on period"""
    if period == "week":
        labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
        count = 7
    elif period == "month":
        labels = [f"Week {i}" for i in range(1, 5)]
        count = 4
    else:  # quarter
        labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
        count = 12
    
    return {
        "wellness": [random.randint(60, 92) for _ in range(count)],
        "mood": [random.randint(1, 5) for _ in range(count)],
        "productivity": [random.randint(50, 95) for _ in range(count)],
        "stress": [random.randint(20, 60) for _ in range(count)],
        "labels": labels[:count]
    }


def generate_insights():
    """Generate AI insights"""
    insights = [
        {
            "type": "positive",
            "title": "Physical Activity Improving",
            "description": "Your physical activity has increased by 15% this month. Keep up the momentum!",
            "icon": "bi-arrow-up-circle",
            "color": "#22c55e"
        },
        {
            "type": "warning",
            "title": "Sleep Quality Declining",
            "description": "Your sleep quality has decreased by 8%. Try maintaining a consistent sleep schedule.",
            "icon": "bi-arrow-down-circle",
            "color": "#ef4444"
        },
        {
            "type": "insight",
            "title": "Optimal Productivity Window",
            "description": "Data shows you're most productive between 9 AM and 11 AM. Block this time for deep work.",
            "icon": "bi-lightbulb",
            "color": "#6366f1"
        },
        {
            "type": "positive",
            "title": "Stress Management",
            "description": "Your stress levels are trending downward. Continue your mindfulness practice.",
            "icon": "bi-arrow-up-circle",
            "color": "#22c55e"
        }
    ]
    return insights[:3]