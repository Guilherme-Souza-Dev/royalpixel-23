// Otimizações de Performance
document.addEventListener('DOMContentLoaded', function() {
    // Lazy loading para imagens
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    // Preload de recursos críticos
    const preloadLinks = [
        { href: 'css/style.css', as: 'style' },
        { href: 'js/main.js', as: 'script' }
    ];
    
    preloadLinks.forEach(link => {
        const preloadLink = document.createElement('link');
        preloadLink.rel = 'preload';
        preloadLink.href = link.href;
        preloadLink.as = link.as;
        document.head.appendChild(preloadLink);
    });
    
    // Debounce para scroll events
    let scrollTimeout;
    const handleScroll = () => {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(() => {
            // Parallax otimizado
            const scrolled = window.pageYOffset;
            const parallaxLayers = document.querySelectorAll('.parallax-layer');
            
            parallaxLayers.forEach((layer, index) => {
                const speed = (index + 1) * 0.3; // Reduzido para melhor performance
                layer.style.transform = `translateX(${scrolled * speed * 0.05}px)`;
            });
        }, 16); // ~60fps
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Reduzir animações em dispositivos com pouca bateria
    if ('getBattery' in navigator) {
        navigator.getBattery().then(battery => {
            if (battery.level < 0.2) {
                document.body.classList.add('reduced-motion');
            }
        });
    }
    
    // Service Worker para cache (opcional)
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js')
                .catch(() => {
                    // Ignorar erro se não houver service worker
                });
        });
    }
});

// CSS para modo de movimento reduzido
const performanceStyles = document.createElement('style');
performanceStyles.textContent = `
    .reduced-motion * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
    
    /* Otimizações de GPU */
    .pixel-character,
    .profile-frame,
    .news-card,
    .project-card {
        will-change: transform;
        transform: translateZ(0);
    }
    
    /* Lazy loading placeholder */
    img[loading="lazy"] {
        background: linear-gradient(45deg, var(--purple-primary), var(--purple-dark));
    }
`;
document.head.appendChild(performanceStyles);