"""
GUIDE ME Frontend Configuration
Enterprise-grade Flask configuration with environment management
"""

import os
from datetime import timedelta
from pathlib import Path

from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Base directory
BASE_DIR = Path(__file__).resolve().parent


class Config:
    """
    Base configuration class with default settings
    """
    # Application
    APP_NAME = "GUIDE ME"
    APP_VERSION = "1.0.0"
    SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret-key-change-in-production")
    DEBUG = os.getenv("DEBUG", "False").lower() == "true"
    
    # Server
    HOST = os.getenv("HOST", "127.0.0.1")
    PORT = int(os.getenv("PORT", 5000))
    
    # Templates & Static
    TEMPLATES_FOLDER = os.path.join(BASE_DIR, "templates")
    STATIC_FOLDER = os.path.join(BASE_DIR, "static")
    
    # Session
    SESSION_TYPE = "filesystem"
    SESSION_PERMANENT = False
    SESSION_USE_SIGNER = True
    PERMANENT_SESSION_LIFETIME = timedelta(hours=24)
    
    # Security
    CSRF_ENABLED = True
    CSRF_SESSION_KEY = os.getenv("CSRF_SESSION_KEY", "csrf-key-change-me")
    
    # API Configuration
    API_BASE_URL = os.getenv("API_BASE_URL", "http://127.0.0.1:8000/api/v1")
    API_TIMEOUT = 30
    API_RETRY_COUNT = 3
    
    # CORS
    CORS_ORIGINS = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:5000",
        "http://127.0.0.1:5000"
    ]
    
    # Content Security Policy
    CSP = {
        "default-src": "'self'",
        "script-src": [
            "'self'",
            "'unsafe-inline'",
            "'unsafe-eval'",
            "https://cdn.jsdelivr.net",
            "https://cdnjs.cloudflare.com",
            "https://code.jquery.com",
            "https://unpkg.com",
            "https://cdn.plot.ly"
        ],
        "style-src": [
            "'self'",
            "'unsafe-inline'",
            "https://cdn.jsdelivr.net",
            "https://cdnjs.cloudflare.com",
            "https://fonts.googleapis.com"
        ],
        "font-src": [
            "'self'",
            "https://fonts.gstatic.com",
            "https://cdnjs.cloudflare.com"
        ],
        "img-src": [
            "'self'",
            "data:",
            "https://*"
        ],
        "connect-src": [
            "'self'",
            "http://127.0.0.1:8000",
            "http://localhost:8000",
            "https://api.guideme.com"
        ]
    }
    
    # Feature Flags
    ENABLE_DARK_MODE = True
    ENABLE_ANIMATIONS = True
    ENABLE_3D_VISUALIZATIONS = True
    ENABLE_VOICE_COMMANDS = False
    ENABLE_AI_CHAT = True
    
    # Cache
    CACHE_TYPE = "simple"
    CACHE_DEFAULT_TIMEOUT = 300
    CACHE_THRESHOLD = 500
    
    # File Upload
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB
    ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "gif", "svg", "webp"}
    
    # Logging
    LOG_LEVEL = os.getenv("LOG_LEVEL", "INFO")
    LOG_FILE = os.path.join(BASE_DIR, "logs", "frontend.log")
    
    # Third Party Services
    RECAPTCHA_SITE_KEY = os.getenv("RECAPTCHA_SITE_KEY", "")
    RECAPTCHA_SECRET_KEY = os.getenv("RECAPTCHA_SECRET_KEY", "")
    
    # Email
    MAIL_SERVER = os.getenv("MAIL_SERVER", "smtp.gmail.com")
    MAIL_PORT = int(os.getenv("MAIL_PORT", 587))
    MAIL_USE_TLS = True
    MAIL_USERNAME = os.getenv("MAIL_USERNAME", "")
    MAIL_PASSWORD = os.getenv("MAIL_PASSWORD", "")
    MAIL_DEFAULT_SENDER = os.getenv("MAIL_DEFAULT_SENDER", "noreply@guideme.com")


class DevelopmentConfig(Config):
    """Development environment configuration"""
    DEBUG = True
    ENV = "development"
    ASSETS_DEBUG = True
    COMPRESS_MINIFY = False
    CACHE_TYPE = "simple"
    
    # Development specific
    RELOAD_TEMPLATES = True
    EXPLAIN_TEMPLATE_LOADING = True
    PROPAGATE_EXCEPTIONS = True


class ProductionConfig(Config):
    """Production environment configuration"""
    DEBUG = False
    ENV = "production"
    ASSETS_DEBUG = False
    COMPRESS_MINIFY = True
    CACHE_TYPE = "filesystem"
    CACHE_DIR = os.path.join(BASE_DIR, "cache")
    
    # Production security
    SESSION_COOKIE_SECURE = True
    SESSION_COOKIE_HTTPONLY = True
    SESSION_COOKIE_SAMESITE = "Lax"
    REMEMBER_COOKIE_SECURE = True
    REMEMBER_COOKIE_HTTPONLY = True
    REMEMBER_COOKIE_DURATION = timedelta(days=14)
    
    # SSL
    SSL_REDIRECT = True
    SSL_CERT_PATH = os.getenv("SSL_CERT_PATH", "")
    SSL_KEY_PATH = os.getenv("SSL_KEY_PATH", "")


class TestingConfig(Config):
    """Testing environment configuration"""
    TESTING = True
    DEBUG = True
    ENV = "testing"
    WTF_CSRF_ENABLED = False
    SERVER_NAME = "localhost:5000"
    
    # In-memory database for testing
    CACHE_TYPE = "null"
    
    # Disable features for testing
    ENABLE_ANIMATIONS = False
    ENABLE_3D_VISUALIZATIONS = False


# Configuration mapping
config = {
    "development": DevelopmentConfig,
    "production": ProductionConfig,
    "testing": TestingConfig,
    "default": DevelopmentConfig
}


def get_config():
    """
    Get configuration based on environment
    Returns appropriate config class
    """
    env = os.getenv("FLASK_ENV", "default")
    return config.get(env, DevelopmentConfig)


# Instantiate configuration
app_config = get_config()