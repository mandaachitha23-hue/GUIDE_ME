"""
GUIDE ME Wellness Blueprint
Handles wellness tracking, logging, and analytics
"""

from flask import Blueprint, render_template, session, request, jsonify, flash, redirect, url_for
from datetime import datetime,timedelta
import random

wellness_bp = Blueprint("wellness", __name__, url_prefix="/wellness")


@wellness_bp.route("/")
def index():
    """Wellness dashboard page"""
    user = session.get("user", {})
    
    wellness_metrics = {
        "physical": 82,
        "emotional": 75,
        "social": 68,
        "intellectual": 80,
        "spiritual": 65,
        "overall": 78
    }
    
    return render_template("wellness/index.html", 
                          user=user, 
                          metrics=wellness_metrics)


@wellness_bp.route("/track", methods=["GET", "POST"])
def track():
    """Wellness tracking page"""
    if request.method == "POST":
        mood = request.form.get("mood")
        energy = request.form.get("energy")
        notes = request.form.get("notes")
        
        # TODO: Save to database
        flash("Wellness data logged successfully!", "success")
        return redirect(url_for("wellness.index"))
    
    return render_template("wellness/track.html")


@wellness_bp.route("/analytics")
def analytics():
    """Wellness analytics page"""
    return render_template("wellness/analytics.html")


@wellness_bp.route("/api/log", methods=["POST"])
def log_wellness():
    """API endpoint for logging wellness data"""
    data = request.json
    
    # Validate
    if not data.get("mood"):
        return jsonify({"status": "error", "message": "Mood is required"}), 400
    
    # TODO: Save to database
    
    return jsonify({
        "status": "success",
        "message": "Wellness data logged successfully",
        "timestamp": datetime.utcnow().isoformat()
    })


@wellness_bp.route("/api/metrics")
def get_metrics():
    """API endpoint for wellness metrics"""
    return jsonify({
        "status": "success",
        "metrics": {
            "physical": random.randint(60, 95),
            "emotional": random.randint(55, 90),
            "social": random.randint(50, 85),
            "intellectual": random.randint(60, 92),
            "spiritual": random.randint(45, 80),
            "overall": random.randint(60, 90)
        },
        "trends": {
            "physical": "+5%",
            "emotional": "+3%",
            "social": "0%",
            "intellectual": "+8%",
            "spiritual": "-2%",
            "overall": "+4%"
        }
    })


@wellness_bp.route("/api/history")
def get_history():
    """API endpoint for wellness history"""
    days = 30
    history = []
    
    for i in range(days):
        date = (datetime.now() - timedelta(days=days-i-1)).strftime("%Y-%m-%d")
        history.append({
            "date": date,
            "score": random.randint(60, 92),
            "mood": random.randint(1, 5),
            "energy": random.randint(3, 10)
        })
    
    return jsonify({
        "status": "success",
        "history": history
    })