"""
GUIDE ME Notifications Blueprint
Handles user notifications, alerts, and announcements
"""

from flask import Blueprint, render_template, session, request, jsonify, flash, redirect, url_for
from datetime import datetime, timedelta
import random

notifications_bp = Blueprint("notifications", __name__, url_prefix="/notifications")


@notifications_bp.route("/")
def index():
    """Notifications page"""
    user = session.get("user", {})
    
    if not user:
        flash("Please login to view notifications", "warning")
        return redirect(url_for("auth.login"))
    
    # Get notifications
    notifications = get_user_notifications()
    unread_count = sum(1 for n in notifications if not n["read"])
    
    return render_template("notifications/index.html", 
                          user=user,
                          notifications=notifications,
                          unread_count=unread_count)


@notifications_bp.route("/api/list")
def api_list():
    """API endpoint for notifications list"""
    page = request.args.get("page", 1, type=int)
    per_page = request.args.get("per_page", 20, type=int)
    
    notifications = get_user_notifications()
    
    # Paginate
    start = (page - 1) * per_page
    end = start + per_page
    paginated = notifications[start:end]
    
    return jsonify({
        "status": "success",
        "page": page,
        "per_page": per_page,
        "total": len(notifications),
        "unread_count": sum(1 for n in notifications if not n["read"]),
        "notifications": paginated
    })


@notifications_bp.route("/api/mark-read", methods=["POST"])
def mark_read():
    """API endpoint to mark notifications as read"""
    data = request.json
    notification_id = data.get("id")
    
    if notification_id:
        # TODO: Mark specific notification as read in database
        pass
    else:
        # Mark all as read
        # TODO: Mark all notifications as read in database
        pass
    
    return jsonify({
        "status": "success",
        "message": "Notifications marked as read"
    })


@notifications_bp.route("/api/mark-all-read", methods=["POST"])
def mark_all_read():
    """API endpoint to mark all notifications as read"""
    # TODO: Mark all notifications as read in database
    
    return jsonify({
        "status": "success",
        "message": "All notifications marked as read"
    })


def get_user_notifications():
    """Generate sample notifications"""
    now = datetime.now()
    
    notifications = [
        {
            "id": 1,
            "type": "success",
            "icon": "bi-check-circle",
            "icon_class": "success",
            "title": "Goal Achieved!",
            "message": "You've completed 7 days of mindfulness meditation. Keep up the great work!",
            "time": "2 minutes ago",
            "read": False,
            "action_url": "/wellness"
        },
        {
            "id": 2,
            "type": "warning",
            "icon": "bi-exclamation-triangle",
            "icon_class": "warning",
            "title": "Stress Alert",
            "message": "Your stress levels have been elevated for 3 consecutive days. Consider taking a break.",
            "time": "1 hour ago",
            "read": False,
            "action_url": "/analytics"
        },
        {
            "id": 3,
            "type": "info",
            "icon": "bi-lightbulb",
            "icon_class": "info",
            "title": "AI Recommendation",
            "message": "Based on your patterns, try a 5-minute breathing exercise during your lunch break.",
            "time": "3 hours ago",
            "read": False,
            "action_url": "/recommendations"
        },
        {
            "id": 4,
            "type": "success",
            "icon": "bi-heart-pulse",
            "icon_class": "success",
            "title": "Wellness Milestone",
            "message": "You've maintained a 70%+ wellness score for 30 days. Excellent consistency!",
            "time": "1 day ago",
            "read": True,
            "action_url": "/wellness"
        },
        {
            "id": 5,
            "type": "info",
            "icon": "bi-calendar-event",
            "icon_class": "info",
            "title": "Weekly Report Ready",
            "message": "Your weekly wellness report is now available. Review your progress.",
            "time": "2 days ago",
            "read": True,
            "action_url": "/reports"
        },
        {
            "id": 6,
            "type": "warning",
            "icon": "bi-clock",
            "icon_class": "warning",
            "title": "Sleep Schedule Alert",
            "message": "Your sleep schedule has been inconsistent. Try going to bed at the same time.",
            "time": "3 days ago",
            "read": True,
            "action_url": "/wellness"
        }
    ]
    
    return notifications