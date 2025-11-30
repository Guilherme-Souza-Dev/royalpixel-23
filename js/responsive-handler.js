// Responsive Handler - Dynamic adjustments for all devices
class ResponsiveHandler {
    constructor() {
        this.init();
        this.bindEvents();
    }

    init() {
        this.handleViewportChanges();
        this.optimizeForDevice();
        this.handleOrientation();
    }

    bindEvents() {
        window.addEventListener('resize', this.debounce(() => {
            this.handleViewportChanges();
            this.handleOrientation();
        }, 250));

        window.addEventListener('orientationchange', () => {
            setTimeout(() => {
                this.handleOrientation();
                this.handleViewportChanges();
            }, 100);
        });

        // Handle mobile menu
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (mobileToggle && navMenu) {
            mobileToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                mobileToggle.classList.toggle('active');
            });

            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!mobileToggle.contains(e.target) && !navMenu.contains(e.target)) {
                    navMenu.classList.remove('active');
                    mobileToggle.classList.remove('active');
                }
            });
        }
    }

    handleViewportChanges() {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        
        // Update CSS custom properties for viewport units
        document.documentElement.style.setProperty('--vw', `${vw * 0.01}px`);
        document.documentElement.style.setProperty('--vh', `${vh * 0.01}px`);
        
        // Adjust for different screen sizes
        if (vw <= 320) {
            this.handleSmallMobile();
        } else if (vw <= 480) {
            this.handleMobile();
        } else if (vw <= 768) {
            this.handleTablet();
        } else if (vw <= 1024) {
            this.handleDesktop();
        } else {
            this.handleLargeDesktop();
        }
    }

    handleSmallMobile() {
        // Optimize for very small screens (320px and below)
        const elements = document.querySelectorAll('.stat-badge');
        elements.forEach(el => {
            el.style.width = '100%';
            el.style.justifyContent = 'center';
        });
    }

    handleMobile() {
        // Mobile optimizations (321px - 480px)
        const heroButtons = document.querySelector('.hero-buttons');
        if (heroButtons) {
            heroButtons.style.flexDirection = 'column';
            heroButtons.style.alignItems = 'center';
        }
    }

    handleTablet() {
        // Tablet optimizations (481px - 768px)
        const heroButtons = document.querySelector('.hero-buttons');
        if (heroButtons) {
            heroButtons.style.flexDirection = 'row';
            heroButtons.style.justifyContent = 'center';
        }
    }

    handleDesktop() {
        // Desktop optimizations (769px - 1024px)
        this.resetMobileStyles();
    }

    handleLargeDesktop() {
        // Large desktop optimizations (1025px+)
        this.resetMobileStyles();
    }

    handleOrientation() {
        const isLandscape = window.innerHeight < window.innerWidth;
        const isMobile = window.innerWidth <= 768;
        
        if (isMobile && isLandscape) {
            // Landscape mobile adjustments
            document.body.classList.add('mobile-landscape');
            
            const hero = document.querySelector('.hero');
            if (hero) {
                hero.style.minHeight = '50vh';
                hero.style.padding = '1rem';
            }
        } else {
            document.body.classList.remove('mobile-landscape');
            
            const hero = document.querySelector('.hero');
            if (hero) {
                hero.style.minHeight = '';
                hero.style.padding = '';
            }
        }
    }

    optimizeForDevice() {
        // Detect device capabilities
        const isTouch = 'ontouchstart' in window;
        const isHighDPI = window.devicePixelRatio > 1;
        
        if (isTouch) {
            document.body.classList.add('touch-device');
            this.optimizeForTouch();
        }
        
        if (isHighDPI) {
            document.body.classList.add('high-dpi');
        }
        
        // Detect iOS Safari
        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
        if (isIOS) {
            document.body.classList.add('ios-device');
            this.handleIOSViewport();
        }
    }

    optimizeForTouch() {
        // Ensure all interactive elements are touch-friendly
        const interactiveElements = document.querySelectorAll('button, .btn, .nav-link, .contact-link, input, textarea');
        
        interactiveElements.forEach(el => {
            const computedStyle = window.getComputedStyle(el);
            const minSize = 44; // Minimum touch target size
            
            if (parseInt(computedStyle.height) < minSize) {
                el.style.minHeight = `${minSize}px`;
            }
            if (parseInt(computedStyle.width) < minSize) {
                el.style.minWidth = `${minSize}px`;
            }
        });
    }

    handleIOSViewport() {
        // Fix iOS viewport issues
        const fixViewport = () => {
            const vh = window.innerHeight * 0.01;
            document.documentElement.style.setProperty('--vh', `${vh}px`);
        };
        
        fixViewport();
        window.addEventListener('resize', fixViewport);
    }

    resetMobileStyles() {
        // Reset mobile-specific styles for larger screens
        const elements = document.querySelectorAll('.stat-badge');
        elements.forEach(el => {
            el.style.width = '';
            el.style.justifyContent = '';
        });
        
        const heroButtons = document.querySelector('.hero-buttons');
        if (heroButtons) {
            heroButtons.style.flexDirection = '';
            heroButtons.style.alignItems = '';
        }
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Initialize responsive handler when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ResponsiveHandler();
});

// Handle dynamic content loading
const observer = new MutationObserver(() => {
    // Re-initialize responsive features for dynamically added content
    const handler = new ResponsiveHandler();
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});