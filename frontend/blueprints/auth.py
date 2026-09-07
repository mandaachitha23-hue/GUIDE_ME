"""
GUIDE ME Authentication Blueprint
Handles user authentication, registration, and session management
"""

from flask import Blueprint, render_template, request, redirect, url_for, flash, session, jsonify
from datetime import datetime

auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/login", methods=["GET", "POST"])
def login():
    """
    User login page
    GET: Display login form
    POST: Process login credentials
    """
    # If user is already logged in, redirect to dashboard
    if session.get("user"):
        return redirect(url_for("dashboard.index"))
    
    if request.method == "POST":
        email = request.form.get("email")
        password = request.form.get("password")
        remember = request.form.get("remember") == "on"
        
        # TODO: Implement actual authentication with backend API
        # This is a placeholder - in production, validate with backend
        
        # For development demo, accept any valid-looking credentials
        if email and password and len(email) > 5 and len(password) > 3:
            # Set session
            session["user"] = {
                "id": 1,
                "email": email,
                "name": email.split("@")[0].title(),
                "role": "user",
                "avatar": f"https://ui-avatars.com/api/?name={email.split('@')[0]}&background=6366f1&color=fff&size=40"
            }
            session["login_time"] = datetime.utcnow().isoformat()
            
            flash("Welcome back! You have been successfully logged in.", "success")
            return redirect(url_for("dashboard.index"))
        else:
            flash("Invalid credentials. Please check your email and password.", "error")
    
    return render_template("auth/login.html")


@auth_bp.route("/register", methods=["GET", "POST"])
def register():
    """
    User registration page
    GET: Display registration form
    POST: Process registration
    """
    if request.method == "POST":
        name = request.form.get("name")
        email = request.form.get("email")
        password = request.form.get("password")
        confirm_password = request.form.get("confirm_password")
        terms_accepted = request.form.get("terms") == "on"
        
        # Validation
        if not all([name, email, password, confirm_password]):
            flash("All fields are required.", "error")
            return render_template("auth/register.html")
        
        if password != confirm_password:
            flash("Passwords do not match.", "error")
            return render_template("auth/register.html")
        
        if len(password) < 8:
            flash("Password must be at least 8 characters long.", "error")
            return render_template("auth/register.html")
        
        if not terms_accepted:
            flash("You must accept the Terms of Service and Privacy Policy.", "error")
            return render_template("auth/register.html")
        
        # TODO: Implement actual registration with backend API
        
        flash("Registration successful! Please check your email to verify your account.", "success")
        return redirect(url_for("auth.login"))
    
    return render_template("auth/register.html")


@auth_bp.route("/logout")
def logout():
    """
    User logout
    Clear session and redirect to login
    """
    session.clear()
    flash("You have been successfully logged out.", "info")
    return redirect(url_for("auth.login"))


@auth_bp.route("/forgot-password", methods=["GET", "POST"])
def forgot_password():
    """
    Password reset request page
    GET: Display reset form
    POST: Process reset request
    """
    if request.method == "POST":
        email = request.form.get("email")
        
        if not email:
            flash("Email address is required.", "error")
            return render_template("auth/forgot_password.html")
        
        # TODO: Implement password reset email sending
        
        flash("Password reset link has been sent to your email address.", "success")
        return redirect(url_for("auth.login"))
    
    return render_template("auth/forgot_password.html")


@auth_bp.route("/reset-password/<token>", methods=["GET", "POST"])
def reset_password(token):
    """
    Password reset confirmation page
    GET: Display reset form
    POST: Process password reset
    """
    if request.method == "POST":
        password = request.form.get("password")
        confirm_password = request.form.get("confirm_password")
        
        if password != confirm_password:
            flash("Passwords do not match.", "error")
            return render_template("auth/reset_password.html", token=token)
        
        if len(password) < 8:
            flash("Password must be at least 8 characters long.", "error")
            return render_template("auth/reset_password.html", token=token)
        
        # TODO: Implement password reset with token validation
        
        flash("Password has been reset successfully. Please login with your new password.", "success")
        return redirect(url_for("auth.login"))
    
    return render_template("auth/reset_password.html", token=token)


@auth_bp.route("/verify-email/<token>")
def verify_email(token):
    """
    Email verification page
    """
    # TODO: Implement email verification
    flash("Email verified successfully!", "success")
    return redirect(url_for("auth.login"))


@auth_bp.route("/api/auth/status")
def auth_status():
    """
    API endpoint to check authentication status
    """
    user = session.get("user")
    return jsonify({
        "authenticated": bool(user),
        "user": user
    })