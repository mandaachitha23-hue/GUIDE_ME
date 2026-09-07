"""
GUIDE ME Admin Blueprint
Handles admin dashboard, user management, and system monitoring
"""

from flask import Blueprint, render_template, session, request, jsonify, flash, redirect, url_for
from datetime import datetime, timedelta
import random

admin_bp = Blueprint("admin", __name__, url_prefix="/admin")


@admin_bp.route("/")
def index():
    """Admin dashboard page"""
    user = session.get("user", {})
    
    # Check if user is admin
    if user.get("role") != "admin":
        flash("Access denied. Admin privileges required.", "error")
        return redirect(url_for("dashboard.index"))
    
    # System statistics
    stats = {
        "total_users": 1250,
        "active_users": 890,
        "new_users_today": 45,
        "total_sessions": 3456,
        "system_health": "operational",
        "uptime": "99.97%",
        "response_time": "124ms",
        "storage_used": "2.4 GB",
        "storage_total": "10 GB"
    }
    
    # Recent activity
    recent_activity = generate_recent_activity()
    
    # System metrics
    system_metrics = generate_system_metrics()
    
    return render_template("admin/index.html", 
                          user=user, 
                          stats=stats,
                          recent_activity=recent_activity,
                          system_metrics=system_metrics)


@admin_bp.route("/users")
def users():
    """User management page"""
    user = session.get("user", {})
    
    if user.get("role") != "admin":
        flash("Access denied. Admin privileges required.", "error")
        return redirect(url_for("dashboard.index"))
    
    # Sample user data
    users_list = generate_user_list()
    
    return render_template("admin/users.html", 
                          user=user, 
                          users=users_list)


@admin_bp.route("/system")
def system():
    """System status page"""
    user = session.get("user", {})
    
    if user.get("role") != "admin":
        flash("Access denied. Admin privileges required.", "error")
        return redirect(url_for("dashboard.index"))
    
    return render_template("admin/system.html", user=user)


@admin_bp.route("/api/stats")
def api_stats():
    """API endpoint for admin statistics"""
    return jsonify({
        "status": "success",
        "data": {
            "total_users": random.randint(1000, 2000),
            "active_users": random.randint(700, 1500),
            "new_users_today": random.randint(20, 80),
            "total_sessions": random.randint(2000, 5000),
            "system_health": random.choice(["operational", "degraded", "maintenance"]),
            "uptime": f"{random.uniform(99.5, 99.99):.2f}%",
            "response_time": f"{random.randint(80, 200)}ms"
        }
    })


@admin_bp.route("/api/users")
def api_users():
    """API endpoint for user list"""
    page = request.args.get("page", 1, type=int)
    per_page = request.args.get("per_page", 20, type=int)
    
    users = generate_user_list()
    
    # Paginate
    start = (page - 1) * per_page
    end = start + per_page
    paginated_users = users[start:end]
    
    return jsonify({
        "status": "success",
        "page": page,
        "per_page": per_page,
        "total": len(users),
        "users": paginated_users
    })


@admin_bp.route("/api/system-metrics")
def api_system_metrics():
    """API endpoint for system metrics"""
    return jsonify({
        "status": "success",
        "metrics": generate_system_metrics()
    })


def generate_recent_activity():
    """Generate sample recent activity"""
    activities = [
        {
            "user": "John Doe",
            "action": "Logged in",
            "time": "2 minutes ago",
            "status": "success"
        },
        {
            "user": "Jane Smith",
            "action": "Updated wellness data",
            "time": "15 minutes ago",
            "status": "success"
        },
        {
            "user": "Mike Johnson",
            "action": "Registered new account",
            "time": "1 hour ago",
            "status": "success"
        },
        {
            "user": "Sarah Wilson",
            "action": "Generated report",
            "time": "2 hours ago",
            "status": "success"
        },
        {
            "user": "Tom Brown",
            "action": "Failed login attempt",
            "time": "3 hours ago",
            "status": "error"
        },
        {
            "user": "Emily Davis",
            "action": "Reset password",
            "time": "5 hours ago",
            "status": "success"
        }
    ]
    return activities


def generate_user_list():
    """Generate sample user list"""
    first_names = ["John", "Jane", "Mike", "Sarah", "Tom", "Emily", "David", "Lisa", "James", "Anna"]
    last_names = ["Doe", "Smith", "Johnson", "Wilson", "Brown", "Davis", "Miller", "Garcia", "Rodriguez", "Martinez"]
    roles = ["user", "user", "user", "user", "premium", "premium", "user", "admin"]
    
    users = []
    for i in range(1, 101):
        users.append({
            "id": i,
            "name": f"{random.choice(first_names)} {random.choice(last_names)}",
            "email": f"user{i}@example.com",
            "role": random.choice(roles),
            "status": random.choice(["active", "active", "active", "inactive"]),
            "joined": (datetime.now() - timedelta(days=random.randint(1, 365))).strftime("%Y-%m-%d"),
            "last_active": (datetime.now() - timedelta(hours=random.randint(1, 72))).strftime("%Y-%m-%d %H:%M")
        })
    return users


def generate_system_metrics():
    """Generate system metrics"""
    return {
        "cpu": {
            "usage": random.randint(20, 80),
            "cores": 8,
            "threads": 16
        },
        "memory": {
            "used": random.randint(2, 8),
            "total": 16,
            "unit": "GB"
        },
        "storage": {
            "used": random.randint(100, 500),
            "total": 1000,
            "unit": "GB"
        },
        "network": {
            "incoming": f"{random.randint(100, 500)} Mbps",
            "outgoing": f"{random.randint(50, 200)} Mbps"
        },
        "database": {
            "connections": random.randint(10, 50),
            "queries_per_second": random.randint(100, 500),
            "response_time": f"{random.randint(5, 50)} ms"
        },
        "api": {
            "requests_per_minute": random.randint(100, 500),
            "avg_response_time": f"{random.randint(50, 200)} ms",
            "error_rate": f"{random.uniform(0, 2):.2f}%"
        }
    }