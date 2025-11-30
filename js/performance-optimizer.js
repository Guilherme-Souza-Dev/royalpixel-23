// Otimizador de Performance
class PerformanceOptimizer {
    constructor() {
        this.isLowPerformance = false;
        this.animationLevel = 'full';
        this.init();
    }

    init() {
        this.detectPerformance();
        this.optimizeAnimations();
        this.setupVisibilityOptimization();
    }

    detectPerformance() {
        // Detectar dispositivos com baixa performance
        const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        const memory = navigator.deviceMemory;
        const cores = navigator.hardwareConcurrency;

        // Critérios para baixa performance
        if (
            (memory && memory < 4) ||
            (cores && cores < 4) ||
            (connection && connection.effectiveType === 'slow-2g') ||
            (connection && connection.effectiveType === '2g') ||
            this.isMobileDevice()
        ) {
            this.isLowPerformance = true;
            this.animationLevel = 'reduced';
        }

        // Verificar preferência do usuário
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            this.animationLevel = 'minimal';
        }

        this.applyOptimizations();
    }

    isMobileDevice() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    }

    applyOptimizations() {
        const body = document.body;
        
        switch (this.animationLevel) {
            case 'minimal':
                body.classList.add('minimal-animations');
                this.disableHeavyAnimations();
                break;
            case 'reduced':
                body.classList.add('reduced-animations');
                this.reduceAnimationComplexity();
                break;
            default:
                // Animações completas
                break;
        }
    }

    disableHeavyAnimations() {
        // Desabilitar animações pesadas
        const style = document.createElement('style');
        style.textContent = `
            .minimal-animations * {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
            
            .minimal-animations .parallax-layer,
            .minimal-animations .floating-pixels,
            .minimal-animations .news-particles {
                display: none !important;
            }
            
            .minimal-animations .character {
                animation: none !important;
            }
        `;
        document.head.appendChild(style);
    }

    reduceAnimationComplexity() {
        const style = document.createElement('style');
        style.textContent = `
            .reduced-animations .parallax-layer {
                animation-duration: 10s !important;
            }
            
            .reduced-animations .character {
                animation-duration: 4s !important;
            }
            
            .reduced-animations .floating-pixels .floating-pixel:nth-child(n+6) {
                display: none;
            }
            
            .reduced-animations .news-particles .particle:nth-child(n+4) {
                display: none;
            }
        `;
        document.head.appendChild(style);
    }

    optimizeAnimations() {
        // Usar requestAnimationFrame para animações suaves
        let lastTime = 0;
        const targetFPS = this.isLowPerformance ? 30 : 60;
        const frameTime = 1000 / targetFPS;

        const optimizedAnimate = (currentTime) => {
            if (currentTime - lastTime >= frameTime) {
                // Executar animações apenas quando necessário
                this.updateVisibleAnimations();
                lastTime = currentTime;
            }
            requestAnimationFrame(optimizedAnimate);
        };

        requestAnimationFrame(optimizedAnimate);
    }

    updateVisibleAnimations() {
        // Pausar animações fora da viewport
        const animatedElements = document.querySelectorAll('.character, .parallax-layer');
        
        animatedElements.forEach(element => {
            if (this.isElementVisible(element)) {
                element.style.animationPlayState = 'running';
            } else {
                element.style.animationPlayState = 'paused';
            }
        });
    }

    isElementVisible(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top < window.innerHeight &&
            rect.bottom > 0 &&
            rect.left < window.innerWidth &&
            rect.right > 0
        );
    }

    setupVisibilityOptimization() {
        // Pausar animações quando a aba não está visível
        document.addEventListener('visibilitychange', () => {
            const animatedElements = document.querySelectorAll('[style*="animation"]');
            
            if (document.hidden) {
                animatedElements.forEach(el => {
                    el.style.animationPlayState = 'paused';
                });
            } else {
                animatedElements.forEach(el => {
                    el.style.animationPlayState = 'running';
                });
            }
        });
    }

    // Método para reduzir partículas dinamicamente
    reduceParticles() {
        const particles = document.querySelectorAll('.floating-pixel, .particle');
        particles.forEach((particle, index) => {
            if (index % 2 === 0) { // Manter apenas metade
                particle.style.display = 'none';
            }
        });
    }

    // Método para otimizar imagens
    optimizeImages() {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            // Lazy loading nativo
            img.loading = 'lazy';
            
            // Reduzir qualidade em dispositivos móveis
            if (this.isMobileDevice() && img.src.includes('placeholder')) {
                img.src = img.src.replace('300x150', '200x100');
            }
        });
    }
}

// Inicializar otimizador
document.addEventListener('DOMContentLoaded', () => {
    new PerformanceOptimizer();
});

// Monitorar performance em tempo real
if ('PerformanceObserver' in window) {
    const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach(entry => {
            // Se FPS estiver baixo, reduzir animações
            if (entry.name === 'measure' && entry.duration > 16.67) {
                document.body.classList.add('performance-warning');
            }
        });
    });
    
    observer.observe({ entryTypes: ['measure'] });
}