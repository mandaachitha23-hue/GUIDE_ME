# Backup your current app.py

"""
GUIDE ME - Frontend Application
Complete version with all blueprints registered
"""

from flask import Flask, render_template, session, jsonify
from flask_cors import CORS
from flask_session import Session
import os

# ============================================================
# CREATE FLASK APP
# ============================================================

app = Flask(
    __name__,
    template_folder="templates",
    static_folder="static"
)

# ============================================================
# CONFIGURATION (No .env needed)
# ============================================================

app.config.update(
    SECRET_KEY="dev-secret-key-12345",
    SESSION_TYPE="filesystem",
    SESSION_PERMANENT=False,
    SESSION_USE_SIGNER=True,
    DEBUG=True,
    ENV="development"
)

# ============================================================
# INITIALIZE EXTENSIONS
# ============================================================

Session(app)
CORS(app)

# ============================================================
# IMPORT BLUEPRINTS
# ============================================================

from blueprints.auth import auth_bp
from blueprints.dashboard import dashboard_bp
from blueprints.wellness import wellness_bp
from blueprints.analytics import analytics_bp
from blueprints.profile import profile_bp
from blueprints.settings import settings_bp
from blueprints.admin import admin_bp
from blueprints.notifications import notifications_bp

# ============================================================
# REGISTER BLUEPRINTS
# ============================================================

app.register_blueprint(auth_bp, url_prefix="/auth")
app.register_blueprint(dashboard_bp, url_prefix="/dashboard")
app.register_blueprint(wellness_bp, url_prefix="/wellness")
app.register_blueprint(analytics_bp, url_prefix="/analytics")
app.register_blueprint(profile_bp, url_prefix="/profile")
app.register_blueprint(settings_bp, url_prefix="/settings")
app.register_blueprint(admin_bp, url_prefix="/admin")
app.register_blueprint(notifications_bp, url_prefix="/notifications")

# ============================================================
# MAIN ROUTES
# ============================================================

@app.route("/")
def index():
    """Homepage - Landing page"""
    return render_template("pages/index.html")

@app.route("/health")
def health():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "message": "GUIDE ME is running!",
        "version": "1.0.0",
        "blueprints": [
            "auth", "dashboard", "wellness", "analytics",
            "profile", "settings", "admin", "notifications"
        ]
    })

# ============================================================
# ERROR HANDLERS
# ============================================================

@app.errorhandler(404)
def not_found(error):
    return render_template("errors/404.html"), 404

@app.errorhandler(500)
def server_error(error):
    return render_template("errors/500.html"), 500

@app.errorhandler(403)
def forbidden(error):
    return render_template("errors/403.html"), 403

# ============================================================
# RUN APPLICATION
# ============================================================

if __name__ == "__main__":
    print("\n" + "="*50)
    print("🚀 GUIDE ME Application Starting...")
    print("="*50)
    print(f"📍 URL: http://127.0.0.1:5000")
    print(f"📖 Health Check: http://127.0.0.1:5000/health")
    print("="*50 + "\n")
    
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
