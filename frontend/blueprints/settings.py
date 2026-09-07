"""
GUIDE ME Settings Blueprint
Handles application settings, preferences, and configurations
"""

from flask import Blueprint, render_template, session, request, jsonify, flash, redirect, url_for

settings_bp = Blueprint("settings", __name__, url_prefix="/settings")


@settings_bp.route("/")
def index():
    """Main settings page"""
    user = session.get("user", {})
    
    if not user:
        flash("Please login to access settings", "warning")
        return redirect(url_for("auth.login"))
    
    # Get user preferences from session or database
    preferences = session.get("preferences", {
        "theme": "light",
        "animations": True,
        "compact_mode": False,
        "language": "en",
        "notifications": {
            "wellness_reminders": True,
            "goal_achievements": True,
            "ai_recommendations": True,
            "stress_alerts": False,
            "email_notifications": True
        }
    })
    
    return render_template("settings/index.html", 
                          user=user, 
                          preferences=preferences,
                          theme=session.get("theme", "light"))


@settings_bp.route("/preferences", methods=["GET", "POST"])
def preferences():
    """User preferences settings"""
    user = session.get("user", {})
    
    if not user:
        flash("Please login to update preferences", "warning")
        return redirect(url_for("auth.login"))
    
    if request.method == "POST":
        # Get form data
        theme = request.form.get("theme", "light")
        animations = request.form.get("animations") == "on"
        compact_mode = request.form.get("compact_mode") == "on"
        language = request.form.get("language", "en")
        
        # Notification preferences
        wellness_reminders = request.form.get("wellness_reminders") == "on"
        goal_achievements = request.form.get("goal_achievements") == "on"
        ai_recommendations = request.form.get("ai_recommendations") == "on"
        stress_alerts = request.form.get("stress_alerts") == "on"
        email_notifications = request.form.get("email_notifications") == "on"
        
        # Save to session
        session["preferences"] = {
            "theme": theme,
            "animations": animations,
            "compact_mode": compact_mode,
            "language": language,
            "notifications": {
                "wellness_reminders": wellness_reminders,
                "goal_achievements": goal_achievements,
                "ai_recommendations": ai_recommendations,
                "stress_alerts": stress_alerts,
                "email_notifications": email_notifications
            }
        }
        
        # Update theme in session
        session["theme"] = theme
        
        flash("Preferences updated successfully!", "success")
        return redirect(url_for("settings.index"))
    
    return render_template("settings/preferences.html", user=user)


@settings_bp.route("/notifications")
def notifications():
    """Notification settings page"""
    user = session.get("user", {})
    
    if not user:
        flash("Please login to access settings", "warning")
        return redirect(url_for("auth.login"))
    
    preferences = session.get("preferences", {})
    notification_prefs = preferences.get("notifications", {})
    
    return render_template("settings/notifications.html", 
                          user=user, 
                          notifications=notification_prefs)


@settings_bp.route("/security")
def security():
    """Security settings page"""
    user = session.get("user", {})
    
    if not user:
        flash("Please login to access security settings", "warning")
        return redirect(url_for("auth.login"))
    
    return render_template("settings/security.html", user=user)


@settings_bp.route("/api/update", methods=["POST"])
def update_settings():
    """API endpoint for settings updates"""
    data = request.json
    
    if not data:
        return jsonify({"status": "error", "message": "No data provided"}), 400
    
    # Update session preferences
    preferences = session.get("preferences", {})
    preferences.update(data)
    session["preferences"] = preferences
    
    # If theme is updated, update session theme
    if "theme" in data:
        session["theme"] = data["theme"]
    
    return jsonify({
        "status": "success",
        "message": "Settings updated successfully",
        "preferences": preferences
    })


@settings_bp.route("/api/reset", methods=["POST"])
def reset_settings():
    """API endpoint to reset settings to defaults"""
    # Reset to default preferences
    default_preferences = {
        "theme": "light",
        "animations": True,
        "compact_mode": False,
        "language": "en",
        "notifications": {
            "wellness_reminders": True,
            "goal_achievements": True,
            "ai_recommendations": True,
            "stress_alerts": False,
            "email_notifications": True
        }
    }
    
    session["preferences"] = default_preferences
    session["theme"] = "light"
    
    return jsonify({
        "status": "success",
        "message": "Settings reset to defaults",
        "preferences": default_preferences
    })