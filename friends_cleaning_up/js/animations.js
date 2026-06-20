// Scroll popup manager removed - no promotional messages

class ScrollAnimations {
    constructor() {
        this.init();
    }
    
    init() {
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -80px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    // Add a gentle bounce effect
                    entry.target.style.animation = 'fadeInUp 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards';
                }
            });
        }, observerOptions);
        
        // Observe all animatable elements
        document.querySelectorAll('.service-card, .glass-card, .feature-card, .portfolio-item, .testimonial-card').forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(40px)';
            el.style.animationDelay = `${index * 0.12}s`;
            observer.observe(el);
        });
        
        // Observe section headers
        document.querySelectorAll('.section-header, .hero-content').forEach(el => {
            observer.observe(el);
        });
        
        // Add parallax effect to hero blobs
        this.addParallaxEffect();
    }
    
    addParallaxEffect() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const blobs = document.querySelectorAll('.floating-blob');
            
            blobs.forEach((blob, index) => {
                const speed = 0.5 + (index * 0.2);
                const yPos = -(scrolled * speed);
                blob.style.transform = `translateY(${yPos}px)`;
            });
        }, { passive: true });
    }
}

class TestimonialEffects {
    constructor() {
        this.init();
    }
    
    init() {
        document.querySelectorAll('.testimonial-card').forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                this.addSparkle(e.currentTarget);
            });
            
            card.addEventListener('mouseleave', (e) => {
                this.removeSparkle(e.currentTarget);
            });
            
            // Add a gentle hover tilt effect
            card.addEventListener('mousemove', (e) => {
                this.tiltCard(e, card);
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }
    
    addSparkle(card) {
        card.style.animation = 'sparkle 1.8s ease-in-out infinite';
    }
    
    removeSparkle(card) {
        card.style.animation = '';
    }
    
    tiltCard(e, card) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
    }
}

class ParticleBackground {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.canvas.id = 'particle-canvas';
        this.canvas.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none; opacity: 0.15;';
        document.body.insertBefore(this.canvas, document.body.firstChild);
        
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.init();
    }
    
    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
        
        // Create fewer, more elegant particles for light theme
        for (let i = 0; i < 40; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                size: Math.random() * 2.5 + 1
            });
        }
        
        this.animate();
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            
            // Bounce off edges
            if (p.x < 0 || p.x > this.canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > this.canvas.height) p.vy *= -1;
            
            // Draw particles with light blue color
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            const gradient = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
            gradient.addColorStop(0, 'rgba(141, 217, 247, 0.6)');
            gradient.addColorStop(1, 'rgba(185, 243, 228, 0.3)');
            this.ctx.fillStyle = gradient;
            this.ctx.fill();
        });
        
        // Draw connections with soft colors
        this.particles.forEach((p1, i) => {
            this.particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 180) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = `rgba(141, 217, 247, ${0.25 * (1 - dist / 180)})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.stroke();
                }
            });
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

class CounterAnimation {
    constructor() {
        this.counters = document.querySelectorAll('.stat-number[data-count]');
        this.hasAnimated = false;
        this.init();
    }
    
    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.hasAnimated) {
                    this.hasAnimated = true;
                    this.animateCounters();
                }
            });
        }, { threshold: 0.5 });
        
        this.counters.forEach(counter => observer.observe(counter));
    }
    
    animateCounters() {
        this.counters.forEach((counter, index) => {
            const target = parseInt(counter.getAttribute('data-count'));
            const label = counter.nextElementSibling.textContent;
            const duration = 2500; // Longer, smoother animation
            const steps = 60;
            const increment = target / steps;
            let current = 0;
            let step = 0;
            
            const easeOutQuart = (x) => {
                return 1 - Math.pow(1 - x, 4);
            };
            
            const updateCounter = () => {
                step++;
                const progress = easeOutQuart(step / steps);
                current = progress * target;
                
                if (step < steps) {
                    if (label.includes('Friends') || label.includes('Happy')) {
                        counter.textContent = Math.floor(current).toLocaleString() + '+';
                    } else if (label.includes('Rate') || label.includes('Satisfaction')) {
                        counter.textContent = Math.floor(current) + '%';
                    } else {
                        counter.textContent = Math.floor(current) + '+';
                    }
                    requestAnimationFrame(updateCounter);
                } else {
                    if (label.includes('Friends') || label.includes('Happy')) {
                        counter.textContent = target.toLocaleString() + '+';
                    } else if (label.includes('Rate') || label.includes('Satisfaction')) {
                        counter.textContent = target + '%';
                    } else {
                        counter.textContent = target + '+';
                    }
                    // Add a celebratory pulse
                    counter.style.animation = 'pulse 0.6s ease';
                }
            };
            
            setTimeout(() => updateCounter(), index * 250);
        });
    }
}

// Enhanced page load animations
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all animation classes - popup manager removed
    new ScrollAnimations();
    
    if (document.querySelector('.testimonial-card')) {
        new TestimonialEffects();
    }
    
    new ParticleBackground();
    
    if (document.querySelector('.stat-number[data-count]')) {
        new CounterAnimation();
    }
    
    // Smooth fade-in for cards with stagger effect
    document.querySelectorAll('.service-card, .portfolio-item, .feature-card, .glass-card').forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px) scale(0.95)';
        el.style.transition = 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
        el.style.transitionDelay = `${index * 0.12}s`;
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0) scale(1)';
        }, 150);
    });
    
    // Add ripple effect to buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple-effect');
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Add smooth hover effects to images
    document.querySelectorAll('.service-card img, .portfolio-image, .about-image img').forEach(img => {
        img.style.transition = 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
        
        const parent = img.closest('.service-card, .portfolio-item, .about-image');
        if (parent) {
            parent.addEventListener('mouseenter', () => {
                img.style.transform = 'scale(1.08) rotate(1deg)';
            });
            parent.addEventListener('mouseleave', () => {
                img.style.transform = 'scale(1) rotate(0deg)';
            });
        }
    });
    
    // Add floating animation to badges
    document.querySelectorAll('.section-badge, .hero-badge').forEach(badge => {
        badge.style.animation = 'gentleFloat 3s ease-in-out infinite';
    });
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .ripple-effect {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
