/**
 * GUIDE ME - Core Application
 * Enterprise JavaScript with module pattern and global utilities
 * Version: 1.0.0
 */

'use strict';

// ============================================================
// APP CONFIGURATION
// ============================================================
const APP_CONFIG = {
    name: 'GUIDE ME',
    version: '1.0.0',
    apiBase: '/api/v1',
    debug: document.querySelector('meta[name="debug"]')?.content === 'true' || false
};

// ============================================================
// APP STATE
// ============================================================
const AppState = {
    user: null,
    theme: localStorage.getItem('guide-me-theme') || 'light',
    sidebarOpen: window.innerWidth > 768,
    currentPage: 'dashboard',
    notifications: [],
    loading: false
};

// ============================================================
// DOM UTILITIES
// ============================================================
const DOM = {
    /**
     * Get element by selector
     * @param {string} selector - CSS selector
     * @param {Element} context - Context element (optional)
     * @returns {Element|null}
     */
    get: (selector, context = document) => context.querySelector(selector),
    
    /**
     * Get all elements by selector
     * @param {string} selector - CSS selector
     * @param {Element} context - Context element (optional)
     * @returns {NodeList}
     */
    getAll: (selector, context = document) => context.querySelectorAll(selector),
    
    /**
     * Create element with attributes and content
     * @param {string} tag - HTML tag name
     * @param {object} attrs - Attributes object
     * @param {string|Element} content - Inner content
     * @returns {Element}
     */
    create: (tag, attrs = {}, content = '') => {
        const el = document.createElement(tag);
        Object.entries(attrs).forEach(([key, value]) => {
            if (key === 'className') {
                el.className = value;
            } else if (key === 'dataset') {
                Object.entries(value).forEach(([k, v]) => {
                    el.dataset[k] = v;
                });
            } else {
                el.setAttribute(key, value);
            }
        });
        if (content) {
            if (typeof content === 'string') {
                el.innerHTML = content;
            } else if (content instanceof Element) {
                el.appendChild(content);
            }
        }
        return el;
    },
    
    /**
     * Toggle class on element
     * @param {Element} el - Target element
     * @param {string} className - Class to toggle
     * @param {boolean} force - Force state (optional)
     */
    toggleClass: (el, className, force) => {
        if (el) {
            if (force !== undefined) {
                el.classList.toggle(className, force);
            } else {
                el.classList.toggle(className);
            }
        }
    },
    
    /**
     * Add event listener with delegation
     * @param {Element|string} target - Target element or selector
     * @param {string} event - Event name
     * @param {Function} handler - Event handler
     * @param {object} options - Event options
     */
    on: (target, event, handler, options = {}) => {
        if (typeof target === 'string') {
            document.addEventListener(event, (e) => {
                const el = e.target.closest(target);
                if (el) handler.call(el, e);
            }, options);
        } else if (target instanceof Element) {
            target.addEventListener(event, handler, options);
        }
    },
    
    /**
     * Remove event listener
     * @param {Element} target - Target element
     * @param {string} event - Event name
     * @param {Function} handler - Event handler
     */
    off: (target, event, handler) => {
        target.removeEventListener(event, handler);
    }
};

// ============================================================
// TOAST NOTIFICATIONS
// ============================================================
const Toast = {
    /**
     * Show a toast notification
     * @param {string} message - Toast message
     * @param {string} type - Toast type (success, error, warning, info)
     * @param {number} duration - Duration in milliseconds
     */
    show: (message, type = 'info', duration = 3000) => {
        if (typeof Toastify !== 'undefined') {
            const colors = {
                success: '#22c55e',
                error: '#ef4444',
                warning: '#eab308',
                info: '#6366f1'
            };
            
            Toastify({
                text: message,
                duration: duration,
                gravity: 'bottom',
                position: 'right',
                style: {
                    background: colors[type] || colors.info,
                    borderRadius: '12px',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
                    padding: '12px 20px',
                    fontSize: '14px',
                    fontWeight: '500'
                },
                className: `toast-${type}`
            }).showToast();
        } else {
            console.log(`[Toast] ${type}: ${message}`);
        }
    },
    
    /**
     * Show success toast
     * @param {string} message - Toast message
     */
    success: (message) => Toast.show(message, 'success'),
    
    /**
     * Show error toast
     * @param {string} message - Toast message
     */
    error: (message) => Toast.show(message, 'error'),
    
    /**
     * Show warning toast
     * @param {string} message - Toast message
     */
    warning: (message) => Toast.show(message, 'warning'),
    
    /**
     * Show info toast
     * @param {string} message - Toast message
     */
    info: (message) => Toast.show(message, 'info')
};

// ============================================================
// API CLIENT
// ============================================================
const API = {
    /**
     * Make API request
     * @param {string} endpoint - API endpoint
     * @param {object} options - Request options
     * @returns {Promise}
     */
    request: async (endpoint, options = {}) => {
        const url = `${APP_CONFIG.apiBase}${endpoint}`;
        const headers = {
            'Content-Type': 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
            ...options.headers
        };
        
        // Add CSRF token if available
        const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;
        if (csrfToken) {
            headers['X-CSRFToken'] = csrfToken;
        }
        
        try {
            AppState.loading = true;
            
            const response = await fetch(url, {
                ...options,
                headers,
                credentials: 'same-origin'
            });
            
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.message || `API Error: ${response.status}`);
            }
            
            return data;
        } catch (error) {
            console.error('[API Error]', error);
            Toast.error(error.message || 'An error occurred');
            throw error;
        } finally {
            AppState.loading = false;
        }
    },
    
    /**
     * GET request
     * @param {string} endpoint - API endpoint
     * @param {object} params - Query parameters
     * @returns {Promise}
     */
    get: (endpoint, params = {}) => {
        const query = new URLSearchParams(params).toString();
        const url = query ? `${endpoint}?${query}` : endpoint;
        return API.request(url, { method: 'GET' });
    },
    
    /**
     * POST request
     * @param {string} endpoint - API endpoint
     * @param {object} data - Request body
     * @returns {Promise}
     */
    post: (endpoint, data = {}) => {
        return API.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },
    
    /**
     * PUT request
     * @param {string} endpoint - API endpoint
     * @param {object} data - Request body
     * @returns {Promise}
     */
    put: (endpoint, data = {}) => {
        return API.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    },
    
    /**
     * DELETE request
     * @param {string} endpoint - API endpoint
     * @returns {Promise}
     */
    delete: (endpoint) => {
        return API.request(endpoint, { method: 'DELETE' });
    }
};

// ============================================================
// THEME MANAGER
// ============================================================
const ThemeManager = {
    /**
     * Get current theme
     * @returns {string}
     */
    get: () => AppState.theme,
    
    /**
     * Set theme
     * @param {string} theme - Theme name (light, dark)
     */
    set: (theme) => {
        AppState.theme = theme;
        localStorage.setItem('guide-me-theme', theme);
        
        // Apply theme to document
        document.documentElement.setAttribute('data-bs-theme', theme);
        
        // Update theme toggle icon
        const themeIcon = document.querySelector('#themeIcon');
        if (themeIcon) {
            themeIcon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
        }
        
        // Update sidebar theme toggle text
        const themeToggle = document.querySelector('.sidebar-theme-toggle span');
        if (themeToggle) {
            themeToggle.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
        }
        
        // Dispatch custom event
        document.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
    },
    
    /**
     * Toggle theme
     */
    toggle: () => {
        const newTheme = AppState.theme === 'light' ? 'dark' : 'light';
        ThemeManager.set(newTheme);
    },
    
    /**
     * Initialize theme
     */
    init: () => {
        // Check system preference if no saved theme
        if (!localStorage.getItem('guide-me-theme')) {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            AppState.theme = prefersDark ? 'dark' : 'light';
            localStorage.setItem('guide-me-theme', AppState.theme);
        }
        
        ThemeManager.set(AppState.theme);
        
        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem('guide-me-theme')) {
                ThemeManager.set(e.matches ? 'dark' : 'light');
            }
        });
    }
};

// ============================================================
// SIDEBAR MANAGER
// ============================================================
const SidebarManager = {
    /**
     * Get sidebar element
     * @returns {Element}
     */
    getSidebar: () => document.getElementById('sidebar'),
    
    /**
     * Check if sidebar is open
     * @returns {boolean}
     */
    isOpen: () => {
        const sidebar = SidebarManager.getSidebar();
        return sidebar && !sidebar.classList.contains('collapsed');
    },
    
    /**
     * Toggle sidebar
     */
    toggle: () => {
        const sidebar = SidebarManager.getSidebar();
        if (!sidebar) return;
        
        sidebar.classList.toggle('collapsed');
        AppState.sidebarOpen = !sidebar.classList.contains('collapsed');
        
        // Store preference
        localStorage.setItem('guide-me-sidebar', AppState.sidebarOpen);
        
        // Update toggle icon
        const toggleBtn = document.querySelector('#sidebarToggle');
        if (toggleBtn) {
            const icon = toggleBtn.querySelector('i');
            if (icon) {
                icon.className = AppState.sidebarOpen ? 'bi bi-chevron-left' : 'bi bi-chevron-right';
            }
        }
        
        // Dispatch event
        document.dispatchEvent(new CustomEvent('sidebarToggled', { 
            detail: { open: AppState.sidebarOpen } 
        }));
    },
    
    /**
     * Open sidebar
     */
    open: () => {
        const sidebar = SidebarManager.getSidebar();
        if (sidebar) {
            sidebar.classList.remove('collapsed');
            AppState.sidebarOpen = true;
        }
    },
    
    /**
     * Close sidebar
     */
    close: () => {
        const sidebar = SidebarManager.getSidebar();
        if (sidebar) {
            sidebar.classList.add('collapsed');
            AppState.sidebarOpen = false;
        }
    },
    
    /**
     * Initialize sidebar
     */
    init: () => {
        // Restore sidebar state
        const savedState = localStorage.getItem('guide-me-sidebar');
        if (savedState !== null) {
            const open = savedState === 'true';
            AppState.sidebarOpen = open;
            const sidebar = SidebarManager.getSidebar();
            if (sidebar) {
                sidebar.classList.toggle('collapsed', !open);
            }
        }
        
        // Handle mobile
        if (window.innerWidth <= 768) {
            SidebarManager.close();
            // Add mobile overlay
            const overlay = DOM.create('div', { className: 'sidebar-overlay', id: 'sidebarOverlay' });
            overlay.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.5);
                z-index: 1049;
                display: none;
            `;
            document.body.appendChild(overlay);
            
            // Toggle overlay with sidebar
            document.addEventListener('sidebarToggled', (e) => {
                const overlay = document.getElementById('sidebarOverlay');
                if (overlay) {
                    overlay.style.display = e.detail.open ? 'block' : 'none';
                }
            });
            
            // Close sidebar on overlay click
            DOM.on('#sidebarOverlay', 'click', SidebarManager.close);
        }
        
        // Toggle on button click
        DOM.on('#sidebarToggle', 'click', SidebarManager.toggle);
    }
};

// ============================================================
// NAVIGATION MANAGER
// ============================================================
const NavigationManager = {
    /**
     * Initialize navigation
     */
    init: () => {
        // Set active nav item based on current URL
        const currentPath = window.location.pathname;
        const navLinks = document.querySelectorAll('.nav-link, .nav-sublink');
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && href !== '#' && currentPath.startsWith(href)) {
                link.classList.add('active');
                
                // Expand parent submenu if needed
                const parentSubmenu = link.closest('.nav-submenu');
                if (parentSubmenu) {
                    parentSubmenu.classList.add('show');
                    const parentTrigger = parentSubmenu.previousElementSibling;
                    if (parentTrigger) {
                        parentTrigger.setAttribute('aria-expanded', 'true');
                    }
                }
            }
        });
        
        // Handle nav item clicks
        document.querySelectorAll('.nav-link[data-bs-toggle="collapse"]').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('data-bs-target');
                const target = document.querySelector(targetId);
                if (target) {
                    const isOpen = target.classList.contains('show');
                    target.classList.toggle('show');
                    this.setAttribute('aria-expanded', !isOpen);
                }
            });
        });
    }
};

// ============================================================
// GLOBAL SEARCH
// ============================================================
const SearchManager = {
    /**
     * Initialize global search
     */
    init: () => {
        const searchInput = document.getElementById('globalSearch');
        if (!searchInput) return;
        
        // Keyboard shortcut: Ctrl+K
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                searchInput.focus();
            }
            if (e.key === 'Escape') {
                searchInput.blur();
            }
        });
        
        // Search handler
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            if (query.length >= 2) {
                // TODO: Implement search
                console.log('Search:', query);
            }
        });
    }
};

// ============================================================
// APPLICATION INITIALIZATION
// ============================================================
class App {
    /**
     * Initialize the application
     */
    static init() {
        // Start with theme
        ThemeManager.init();
        
        // Initialize sidebar
        SidebarManager.init();
        
        // Initialize navigation
        NavigationManager.init();
        
        // Initialize search
        SearchManager.init();
        
        // Theme toggle buttons
        document.querySelectorAll('.theme-toggle, .sidebar-theme-toggle').forEach(btn => {
            btn.addEventListener('click', ThemeManager.toggle);
        });
        
        // Initialize AOS
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                once: true,
                easing: 'ease-out',
                offset: 50
            });
        }
        
        // Initialize GSAP if available
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
        }
        
        // Set initial page title
        App.updatePageTitle();
        
        // Log startup
        console.log(`%c🚀 ${APP_CONFIG.name} v${APP_CONFIG.version} initialized`, 
            'font-size: 16px; font-weight: bold; color: #6366f1;');
        console.log('📊 Environment:', APP_CONFIG.debug ? 'Development' : 'Production');
        
        // Dispatch ready event
        document.dispatchEvent(new CustomEvent('appReady'));
    }
    
    /**
     * Update page title
     */
    static updatePageTitle() {
        const path = window.location.pathname;
        const titleMap = {
            '/': 'Home',
            '/dashboard': 'Dashboard',
            '/wellness': 'Wellness',
            '/analytics': 'Analytics',
            '/profile': 'Profile',
            '/settings': 'Settings',
            '/goals': 'Goals',
            '/reports': 'Reports',
            '/notifications': 'Notifications'
        };
        
        let pageTitle = 'Dashboard';
        for (const [pathKey, title] of Object.entries(titleMap)) {
            if (path.startsWith(pathKey)) {
                pageTitle = title;
                break;
            }
        }
        
        const titleEl = document.querySelector('.navbar-title');
        if (titleEl) {
            titleEl.textContent = pageTitle;
        }
        
        // Update breadcrumb
        const breadcrumbEl = document.getElementById('breadcrumbCurrent');
        if (breadcrumbEl) {
            breadcrumbEl.textContent = pageTitle;
        }
    }
}

// ============================================================
// EXPOSE GLOBALS
// ============================================================
window.guideMe = {
    app: App,
    config: APP_CONFIG,
    state: AppState,
    dom: DOM,
    api: API,
    toast: Toast,
    theme: ThemeManager,
    sidebar: SidebarManager,
    navigation: NavigationManager,
    search: SearchManager
};

// ============================================================
// INITIALIZE ON DOM READY
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// ============================================================
// EXPOSE FOR MODULE IMPORTS
// ============================================================
export default App;
export { APP_CONFIG, AppState, DOM, Toast, API, ThemeManager, SidebarManager, NavigationManager, SearchManager };