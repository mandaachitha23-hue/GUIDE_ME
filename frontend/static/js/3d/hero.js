/**
 * GUIDE ME - 3D Hero Animation
 * Three.js interactive 3D visualization for landing page
 * Version: 1.0.0
 */

'use strict';

/**
 * Hero3D Class
 * Creates and manages 3D hero animation
 */
class Hero3D {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.particles = null;
        this.sphere = null;
        this.rings = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.clock = new THREE.Clock();
        
        this.init();
    }
    
    /**
     * Initialize Three.js scene
     */
    init() {
        const width = this.container.clientWidth || 400;
        const height = this.container.clientHeight || 400;
        
        // Scene
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0a0a1a);
        
        // Camera
        this.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
        this.camera.position.z = 5;
        
        // Renderer
        this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true
        });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.container.appendChild(this.renderer.domElement);
        
        // Create scene elements
        this.createParticles();
        this.createSphere();
        this.createRings();
        
        // Event listeners
        this.addEventListeners();
        
        // Start animation
        this.animate();
        
        // Handle resize
        this.handleResize();
    }
    
    /**
     * Create particle system
     */
    createParticles() {
        const count = 2000;
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        
        for (let i = 0; i < count * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 20;
            positions[i + 1] = (Math.random() - 0.5) * 20;
            positions[i + 2] = (Math.random() - 0.5) * 20;
            
            const color = new THREE.Color().setHSL(0.7 + Math.random() * 0.2, 0.8, 0.6);
            colors[i] = color.r;
            colors[i + 1] = color.g;
            colors[i + 2] = color.b;
        }
        
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        const material = new THREE.PointsMaterial({
            size: 0.05,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending,
            sizeAttenuation: true
        });
        
        this.particles = new THREE.Points(geometry, material);
        this.scene.add(this.particles);
    }
    
    /**
     * Create central sphere
     */
    createSphere() {
        const geometry = new THREE.SphereGeometry(0.8, 64, 64);
        const material = new THREE.MeshPhongMaterial({
            color: 0x6366f1,
            emissive: 0x6366f1,
            emissiveIntensity: 0.2,
            shininess: 100,
            transparent: true,
            opacity: 0.9,
            wireframe: false
        });
        
        this.sphere = new THREE.Mesh(geometry, material);
        this.scene.add(this.sphere);
        
        // Add glow ring around sphere
        const glowGeometry = new THREE.SphereGeometry(0.9, 32, 32);
        const glowMaterial = new THREE.MeshBasicMaterial({
            color: 0x818cf8,
            transparent: true,
            opacity: 0.15,
            wireframe: true
        });
        const glowMesh = new THREE.Mesh(glowGeometry, glowMaterial);
        this.sphere.add(glowMesh);
        
        // Lighting
        const ambientLight = new THREE.AmbientLight(0x404060);
        this.scene.add(ambientLight);
        
        const light1 = new THREE.DirectionalLight(0x818cf8, 1);
        light1.position.set(1, 1, 1);
        this.scene.add(light1);
        
        const light2 = new THREE.DirectionalLight(0x8b5cf6, 0.5);
        light2.position.set(-1, -1, 1);
        this.scene.add(light2);
        
        const pointLight = new THREE.PointLight(0x6366f1, 0.5, 10);
        pointLight.position.set(0, 0, 2);
        this.scene.add(pointLight);
    }
    
    /**
     * Create orbiting rings
     */
    createRings() {
        const ringConfigs = [
            { radius: 1.8, color: 0x6366f1, opacity: 0.3, speed: 0.5 },
            { radius: 2.2, color: 0x8b5cf6, opacity: 0.2, speed: -0.7 },
            { radius: 2.6, color: 0x818cf8, opacity: 0.15, speed: 0.9 }
        ];
        
        ringConfigs.forEach(config => {
            const geometry = new THREE.TorusGeometry(config.radius, 0.02, 16, 100);
            const material = new THREE.MeshBasicMaterial({
                color: config.color,
                transparent: true,
                opacity: config.opacity
            });
            
            const ring = new THREE.Mesh(geometry, material);
            ring.rotation.x = Math.PI / 2;
            ring.userData = {
                speed: config.speed,
                rotationX: (Math.random() - 0.5) * 0.3,
                rotationY: (Math.random() - 0.5) * 0.3
            };
            
            this.scene.add(ring);
            this.rings.push(ring);
        });
    }
    
    /**
     * Add event listeners
     */
    addEventListeners() {
        // Mouse movement
        document.addEventListener('mousemove', (event) => {
            const x = (event.clientX / window.innerWidth) * 2 - 1;
            const y = -(event.clientY / window.innerHeight) * 2 + 1;
            this.mouseX = x * 0.3;
            this.mouseY = y * 0.3;
        });
        
        // Touch movement for mobile
        document.addEventListener('touchmove', (event) => {
            if (event.touches.length > 0) {
                const touch = event.touches[0];
                const x = (touch.clientX / window.innerWidth) * 2 - 1;
                const y = -(touch.clientY / window.innerHeight) * 2 + 1;
                this.mouseX = x * 0.3;
                this.mouseY = y * 0.3;
            }
        });
    }
    
    /**
     * Handle window resize
     */
    handleResize() {
        const resizeObserver = new ResizeObserver(() => {
            const width = this.container.clientWidth;
            const height = this.container.clientHeight;
            
            if (width > 0 && height > 0) {
                this.renderer.setSize(width, height);
                this.camera.aspect = width / height;
                this.camera.updateProjectionMatrix();
            }
        });
        resizeObserver.observe(this.container);
        
        window.addEventListener('resize', () => {
            const width = this.container.clientWidth;
            const height = this.container.clientHeight;
            
            if (width > 0 && height > 0) {
                this.renderer.setSize(width, height);
                this.camera.aspect = width / height;
                this.camera.updateProjectionMatrix();
            }
        });
    }
    
    /**
     * Animation loop
     */
    animate() {
        requestAnimationFrame(() => this.animate());
        
        const delta = this.clock.getDelta();
        const elapsed = this.clock.getElapsedTime();
        
        // Rotate particles
        if (this.particles) {
            this.particles.rotation.x += delta * 0.02;
            this.particles.rotation.y += delta * 0.03;
        }
        
        // Rotate sphere
        if (this.sphere) {
            this.sphere.rotation.x += delta * 0.1;
            this.sphere.rotation.y += delta * 0.15;
            
            // Smooth follow mouse
            this.sphere.rotation.x += (this.mouseY * 0.2 - this.sphere.rotation.x) * 0.02;
            this.sphere.rotation.y += (this.mouseX * 0.2 - this.sphere.rotation.y) * 0.02;
        }
        
        // Rotate rings
        this.rings.forEach((ring, index) => {
            ring.rotation.z += delta * ring.userData.speed * 0.3;
            ring.rotation.x = Math.PI / 2 + Math.sin(elapsed * 0.5 + index) * 0.1;
            ring.rotation.y += delta * ring.userData.speed * 0.1;
            
            // Pulsing opacity
            ring.material.opacity = 0.15 + Math.sin(elapsed * 0.5 + index) * 0.1;
        });
        
        // Camera subtle movement
        this.camera.position.x = Math.sin(elapsed * 0.1) * 0.2 + this.mouseX * 0.5;
        this.camera.position.y = Math.sin(elapsed * 0.15) * 0.1 + this.mouseY * 0.3;
        this.camera.lookAt(0, 0, 0);
        
        this.renderer.render(this.scene, this.camera);
    }
    
    /**
     * Destroy the instance and clean up
     */
    destroy() {
        if (this.renderer) {
            this.renderer.dispose();
            if (this.container) {
                this.container.innerHTML = '';
            }
        }
    }
}

// Auto-initialize if container exists
document.addEventListener('DOMContentLoaded', function() {
    const container = document.getElementById('hero-3d-container');
    if (container) {
        const hero = new Hero3D('hero-3d-container');
    }
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Hero3D;
}