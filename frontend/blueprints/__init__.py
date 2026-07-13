# Make sure __init__.py exists


"""
GUIDE ME Blueprints Package
Contains all application blueprints
"""

from .auth import auth_bp
from .dashboard import dashboard_bp
from .wellness import wellness_bp
from .analytics import analytics_bp
from .profile import profile_bp
from .settings import settings_bp
from .admin import admin_bp
from .notifications import notifications_bp

__all__ = [
    "auth_bp",
    "dashboard_bp",
    "wellness_bp",
    "analytics_bp",
    "profile_bp",
    "settings_bp",
    "admin_bp",
    "notifications_bp"
]
