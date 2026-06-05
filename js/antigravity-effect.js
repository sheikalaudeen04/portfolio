// ===================================
// ANTIGRAVITY PARTICLE EFFECT
// Pure JavaScript implementation inspired by React Three Fiber
// ===================================

class AntigravityEffect {
    constructor(container, options = {}) {
        this.container = container;
        this.canvas = null;
        this.ctx = null;
        this.particles = [];
        this.mouse = { x: 0, y: 0 };
        this.virtualMouse = { x: 0, y: 0 };
        this.lastMouseMove = 0;
        this.animationId = null;
        
        // Configuration
        this.config = {
            count: options.count || 200,
            magnetRadius: options.magnetRadius || 80,
            ringRadius: options.ringRadius || 60,
            waveSpeed: options.waveSpeed || 0.4,
            waveAmplitude: options.waveAmplitude || 1,
            particleSize: options.particleSize || 2,
            lerpSpeed: options.lerpSpeed || 0.05,
            color: options.color || '#5227FF',
            autoAnimate: options.autoAnimate !== false,
            particleVariance: options.particleVariance || 1,
            rotationSpeed: options.rotationSpeed || 0.5,
            pulseSpeed: options.pulseSpeed || 3,
            fieldStrength: options.fieldStrength || 10
        };
        
        this.init();
    }
    
    init() {
        this.createCanvas();
        this.createParticles();
        this.bindEvents();
        this.animate();
    }
    
    createCanvas() {
        this.canvas = document.createElement('canvas');
        this.canvas.style.position = 'absolute';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '1';
        
        this.ctx = this.canvas.getContext('2d');
        this.container.appendChild(this.canvas);
        
        this.resize();
    }
    
    createParticles() {
        this.particles = [];
        
        for (let i = 0; i < this.config.count; i++) {
            const particle = {
                t: Math.random() * 100,
                speed: 0.01 + Math.random() / 200,
                mx: (Math.random() - 0.5) * this.canvas.width,
                my: (Math.random() - 0.5) * this.canvas.height,
                mz: (Math.random() - 0.5) * 20,
                cx: 0,
                cy: 0,
                cz: 0,
                randomRadiusOffset: (Math.random() - 0.5) * 2,
                factor: 20 + Math.random() * 100,
                opacity: 0.3 + Math.random() * 0.7
            };
            
            particle.cx = particle.mx;
            particle.cy = particle.my;
            particle.cz = particle.mz;
            
            this.particles.push(particle);
        }
    }
    
    bindEvents() {
        this.container.addEventListener('mousemove', (e) => {
            const rect = this.container.getBoundingClientRect();
            this.mouse.x = (e.clientX - rect.left - this.canvas.width / 2);
            this.mouse.y = (e.clientY - rect.top - this.canvas.height / 2);
            this.lastMouseMove = Date.now();
        });
        
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        const rect = this.container.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
        
        // Recreate particles with new dimensions
        this.createParticles();
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        const time = Date.now() * 0.001;
        
        // Auto-animate when mouse is idle
        let targetX = this.mouse.x;
        let targetY = this.mouse.y;
        
        if (this.config.autoAnimate && Date.now() - this.lastMouseMove > 2000) {
            targetX = Math.sin(time * 0.5) * (this.canvas.width / 8);
            targetY = Math.cos(time * 0.3) * (this.canvas.height / 8);
        }
        
        // Smooth mouse following
        const smoothFactor = 0.05;
        this.virtualMouse.x += (targetX - this.virtualMouse.x) * smoothFactor;
        this.virtualMouse.y += (targetY - this.virtualMouse.y) * smoothFactor;
        
        const globalRotation = time * this.config.rotationSpeed;
        
        this.particles.forEach((particle) => {
            // Update particle time
            particle.t += particle.speed / 2;
            
            // Calculate distance to virtual mouse
            const dx = particle.mx - this.virtualMouse.x;
            const dy = particle.my - this.virtualMouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            let targetPos = {
                x: particle.mx,
                y: particle.my,
                z: particle.mz
            };
            
            // Apply magnetic field effect
            if (dist < this.config.magnetRadius) {
                const angle = Math.atan2(dy, dx) + globalRotation;
                const wave = Math.sin(particle.t * this.config.waveSpeed + angle) * 
                           (0.5 * this.config.waveAmplitude);
                const deviation = particle.randomRadiusOffset * 
                                (5 / (this.config.fieldStrength + 0.1));
                const currentRingRadius = this.config.ringRadius + wave + deviation;
                
                targetPos.x = this.virtualMouse.x + currentRingRadius * Math.cos(angle);
                targetPos.y = this.virtualMouse.y + currentRingRadius * Math.sin(angle);
                targetPos.z = particle.mz + Math.sin(particle.t) * 
                            (1 * this.config.waveAmplitude);
            }
            
            // Lerp to target position
            particle.cx += (targetPos.x - particle.cx) * this.config.lerpSpeed;
            particle.cy += (targetPos.y - particle.cy) * this.config.lerpSpeed;
            particle.cz += (targetPos.z - particle.cz) * this.config.lerpSpeed;
            
            // Calculate size based on distance and pulse
            const currentDistToMouse = Math.sqrt(
                Math.pow(particle.cx - this.virtualMouse.x, 2) + 
                Math.pow(particle.cy - this.virtualMouse.y, 2)
            );
            const distFromRing = Math.abs(currentDistToMouse - this.config.ringRadius);
            let scaleFactor = 1 - distFromRing / 50;
            scaleFactor = Math.max(0.1, Math.min(1, scaleFactor));
            
            const finalSize = scaleFactor * 
                            (0.8 + Math.sin(particle.t * this.config.pulseSpeed) * 
                             0.2 * this.config.particleVariance) * 
                            this.config.particleSize;
            
            // Calculate opacity based on distance and depth
            const depthOpacity = 1 - Math.abs(particle.cz) / 20;
            const finalOpacity = particle.opacity * depthOpacity * scaleFactor;
            
            // Draw particle
            this.drawParticle(
                particle.cx + this.canvas.width / 2,
                particle.cy + this.canvas.height / 2,
                finalSize,
                finalOpacity
            );
        });
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }
    
    drawParticle(x, y, size, opacity) {
        this.ctx.save();
        this.ctx.globalAlpha = opacity;
        
        // Create gradient for particle
        const gradient = this.ctx.createRadialGradient(x, y, 0, x, y, size);
        gradient.addColorStop(0, this.config.color);
        gradient.addColorStop(1, this.config.color + '00');
        
        this.ctx.fillStyle = gradient;
        this.ctx.beginPath();
        this.ctx.arc(x, y, size, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Add inner glow
        this.ctx.globalAlpha = opacity * 0.5;
        this.ctx.fillStyle = '#ffffff';
        this.ctx.beginPath();
        this.ctx.arc(x, y, size * 0.3, 0, Math.PI * 2);
        this.ctx.fill();
        
        this.ctx.restore();
    }
    
    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        if (this.canvas && this.canvas.parentNode) {
            this.canvas.parentNode.removeChild(this.canvas);
        }
    }
    
    updateConfig(newConfig) {
        this.config = { ...this.config, ...newConfig };
    }
}

// Export for use in main.js
window.AntigravityEffect = AntigravityEffect;