"""
GUIDE ME Profile Blueprint
Handles user profile management and updates
"""

from flask import Blueprint, render_template, session, request, jsonify, flash, redirect, url_for

profile_bp = Blueprint("profile", __name__, url_prefix="/profile")


@profile_bp.route("/")
def index():
    """User profile page"""
    user = session.get("user", {})
    
    if not user:
        flash("Please login to view your profile", "warning")
        return redirect(url_for("auth.login"))
    
    return render_template("profile/index.html", user=user)


@profile_bp.route("/edit", methods=["GET", "POST"])
def edit():
    """Edit profile page"""
    user = session.get("user", {})
    
    if not user:
        flash("Please login to edit your profile", "warning")
        return redirect(url_for("auth.login"))
    
    if request.method == "POST":
        name = request.form.get("name")
        bio = request.form.get("bio")
        email = request.form.get("email")
        
        # TODO: Update profile in database
        # Update session
        session["user"]["name"] = name
        session["user"]["bio"] = bio
        
        flash("Profile updated successfully!", "success")
        return redirect(url_for("profile.index"))
    
    return render_template("profile/edit.html", user=user)


@profile_bp.route("/api/update", methods=["POST"])
def update_profile():
    """API endpoint for profile updates"""
    data = request.json
    
    if not data.get("name"):
        return jsonify({"status": "error", "message": "Name is required"}), 400
    
    # TODO: Save to database
    
    return jsonify({
        "status": "success",
        "message": "Profile updated successfully",
        "user": data
    })


@profile_bp.route("/api/avatar", methods=["POST"])
def update_avatar():
    """API endpoint for avatar updates"""
    # TODO: Handle file upload
    
    return jsonify({
        "status": "success",
        "message": "Avatar updated successfully",
        "url": "https://ui-avatars.com/api/?name=User&background=6366f1&color=fff"
    })