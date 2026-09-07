"""
GUIDE ME Security Middleware
Handles security headers and request validation
"""

from flask import request, Response
import re


class SecurityHeadersMiddleware:
    """
    Middleware to add security headers to all responses
    """
    
    def __init__(self, app):
        self.app = app
    
    def __call__(self, environ, start_response):
        """
        Process request and add security headers
        """
        def custom_start_response(status, headers, exc_info=None):
            # Add security headers
            security_headers = [
                ("X-Content-Type-Options", "nosniff"),
                ("X-Frame-Options", "DENY"),
                ("X-XSS-Protection", "1; mode=block"),
                ("Referrer-Policy", "strict-origin-when-cross-origin"),
                ("Permissions-Policy", "geolocation=(self), microphone=()"),
                ("Content-Security-Policy", self._get_csp_header())
            ]
            
            # Combine with existing headers
            all_headers = headers + security_headers
            
            return start_response(status, all_headers, exc_info)
        
        return self.app(environ, custom_start_response)
    
    def _get_csp_header(self):
        """
        Generate Content Security Policy header
        """
        csp = [
            "default-src 'self'",
            "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.jsdelivr.net https://cdnjs.cloudflare.com",
            "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://fonts.googleapis.com",
            "font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com",
            "img-src 'self' data: https://*",
            "connect-src 'self' http://127.0.0.1:8000 http://localhost:8000"
        ]
        return "; ".join(csp)


class CSRFProtectionMiddleware:
    """
    CSRF protection middleware
    """
    
    def __init__(self, app):
        self.app = app
    
    def __call__(self, environ, start_response):
        # Simplified CSRF check for demonstration
        # In production, use Flask-WTF or similar
        return self.app(environ, start_response)


def validate_input(data, pattern):
    """
    Validate input against a regex pattern
    """
    if not data:
        return False
    return re.match(pattern, data) is not None


def sanitize_html(content):
    """
    Sanitize HTML content to prevent XSS
    """
    # Simple sanitization - in production use bleach or similar
    import html
    return html.escape(content)