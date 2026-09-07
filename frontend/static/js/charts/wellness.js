/**
 * GUIDE ME - Wellness Charts
 * Chart.js configurations for wellness data visualization
 * Version: 1.0.0
 */

'use strict';

/**
 * Wellness Chart Class
 * Creates and manages wellness-related charts
 */
class WellnessChart {
    /**
     * Create a line chart for wellness trends
     * @param {string} canvasId - Canvas element ID
     * @param {object} data - Chart data
     * @param {object} options - Chart options
     * @returns {Chart} Chart instance
     */
    static createTrendChart(canvasId, data = null, options = {}) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return null;
        
        const defaultData = {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Wellness Score',
                data: [72, 68, 75, 82, 78, 85, 80],
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99,102,241,0.1)',
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#6366f1',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        };
        
        const defaultOptions = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        pointStyle: 'circle',
                        padding: 20,
                        font: { size: 11 }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    titleColor: '#fff',
                    bodyColor: '#e5e7eb',
                    padding: 12,
                    cornerRadius: 8,
                    displayColors: true
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: { color: 'rgba(0,0,0,0.05)' }
                },
                x: {
                    grid: { display: false }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        };
        
        const chartData = data || defaultData;
        const chartOptions = { ...defaultOptions, ...options };
        
        return new Chart(ctx, {
            type: 'line',
            data: chartData,
            options: chartOptions
        });
    }
    
    /**
     * Create a doughnut chart for wellness distribution
     * @param {string} canvasId - Canvas element ID
     * @param {object} data - Chart data
     * @param {object} options - Chart options
     * @returns {Chart} Chart instance
     */
    static createDistributionChart(canvasId, data = null, options = {}) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return null;
        
        const defaultData = {
            labels: ['Physical', 'Emotional', 'Social', 'Intellectual', 'Spiritual'],
            datasets: [{
                data: [82, 75, 68, 80, 65],
                backgroundColor: ['#6366f1', '#8b5cf6', '#22c55e', '#eab308', '#3b82f6'],
                borderWidth: 0
            }]
        };
        
        const defaultOptions = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        usePointStyle: true,
                        pointStyle: 'circle',
                        padding: 12,
                        font: { size: 11 }
                    }
                }
            },
            cutout: '65%'
        };
        
        const chartData = data || defaultData;
        const chartOptions = { ...defaultOptions, ...options };
        
        return new Chart(ctx, {
            type: 'doughnut',
            data: chartData,
            options: chartOptions
        });
    }
    
    /**
     * Create a radar chart for wellness dimensions
     * @param {string} canvasId - Canvas element ID
     * @param {object} data - Chart data
     * @param {object} options - Chart options
     * @returns {Chart} Chart instance
     */
    static createRadarChart(canvasId, data = null, options = {}) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return null;
        
        const defaultData = {
            labels: ['Physical', 'Emotional', 'Social', 'Intellectual', 'Spiritual'],
            datasets: [{
                label: 'Current',
                data: [82, 75, 68, 80, 65],
                backgroundColor: 'rgba(99,102,241,0.2)',
                borderColor: '#6366f1',
                pointBackgroundColor: '#6366f1',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 4
            }, {
                label: 'Target',
                data: [90, 85, 80, 85, 80],
                backgroundColor: 'rgba(34,197,94,0.1)',
                borderColor: '#22c55e',
                borderDash: [5, 5],
                pointBackgroundColor: '#22c55e',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 3
            }]
        };
        
        const defaultOptions = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        pointStyle: 'circle',
                        padding: 12,
                        font: { size: 10 }
                    }
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { stepSize: 20, font: { size: 9 } },
                    grid: { color: 'rgba(0,0,0,0.05)' }
                }
            }
        };
        
        const chartData = data || defaultData;
        const chartOptions = { ...defaultOptions, ...options };
        
        return new Chart(ctx, {
            type: 'radar',
            data: chartData,
            options: chartOptions
        });
    }
    
    /**
     * Create a gauge chart for wellness score
     * @param {string} canvasId - Canvas element ID
     * @param {number} score - Wellness score (0-100)
     * @param {object} options - Chart options
     * @returns {Chart} Chart instance
     */
    static createGaugeChart(canvasId, score = 78, options = {}) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return null;
        
        const data = {
            labels: ['Wellness', 'Remaining'],
            datasets: [{
                data: [score, 100 - score],
                backgroundColor: [
                    score > 70 ? '#22c55e' : score > 40 ? '#eab308' : '#ef4444',
                    '#f3f4f6'
                ],
                borderWidth: 0,
                cutout: '75%'
            }]
        };
        
        const defaultOptions = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: { enabled: false }
            },
            animation: {
                animateRotate: true,
                duration: 1500
            }
        };
        
        const chartOptions = { ...defaultOptions, ...options };
        
        return new Chart(ctx, {
            type: 'doughnut',
            data: data,
            options: chartOptions
        });
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WellnessChart;
}