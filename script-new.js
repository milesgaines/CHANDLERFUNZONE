// ENHANCED CHANDLER FUN ZONE - MOBILE-FIRST INTERACTIONS
document.addEventListener('DOMContentLoaded', function() {
    initializeAllFeatures();
});

function initializeAllFeatures() {
    initMobileNavigation();
    initAdvancedScrollAnimations();
    initOptimizedHeaderEffects();
    initResponsiveMarkers();
    initButtonRipples();
    initSmoothScroll();
    initPerformanceOptimizations();
    
    // Add touch support detection
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
    }
    
    console.log('🎈 Chandler Fun Zone - Advanced mobile interactions initialized!');
}

// MOBILE NAVIGATION FUNCTIONALITY
function initMobileNavigation() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const modernNav = document.querySelector('.modern-nav');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!mobileMenuToggle || !modernNav) return;
    
    // Toggle mobile menu
    mobileMenuToggle.addEventListener('click', () => {
        const isOpen = modernNav.classList.contains('mobile-open');
        
        if (isOpen) {
            closeMobileNav();
        } else {
            openMobileNav();
        }
    });
    
    // Close mobile nav when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileNav();
        });
    });
    
    // Close mobile nav when clicking outside
    document.addEventListener('click', (e) => {
        if (modernNav.classList.contains('mobile-open')) {
            if (!modernNav.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                closeMobileNav();
            }
        }
    });
    
    // Close mobile nav on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modernNav.classList.contains('mobile-open')) {
            closeMobileNav();
        }
    });
    
    // Close mobile nav on window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 992 && modernNav.classList.contains('mobile-open')) {
            closeMobileNav();
        }
    });
    
    function openMobileNav() {
        modernNav.classList.add('mobile-open');
        mobileMenuToggle.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Animate nav items
        const navItems = modernNav.querySelectorAll('.nav-item');
        navItems.forEach((item, index) => {
            item.style.animation = `nav-item-slide-in 0.3s ease-out ${index * 0.1}s both`;
        });
    }
    
    function closeMobileNav() {
        modernNav.classList.remove('mobile-open');
        mobileMenuToggle.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ENHANCED SCROLL ANIMATIONS
function initAdvancedScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Special animations for different elements
                if (entry.target.classList.contains('stat-card')) {
                    const delay = Array.from(entry.target.parentNode.children).indexOf(entry.target) * 100;
                    entry.target.style.animationDelay = `${delay}ms`;
                }
                
                if (entry.target.classList.contains('feature-bubble')) {
                    const delay = Array.from(entry.target.parentNode.children).indexOf(entry.target) * 50;
                    entry.target.style.animationDelay = `${delay}ms`;
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll([
        '.stat-card',
        '.feature-bubble',
        '.marker',
        '.hero-buttons-exciting',
        '.hero-badge-animated'
    ].join(','));
    
    animateElements.forEach(el => observer.observe(el));
}

// PERFORMANCE OPTIMIZED HEADER EFFECTS
function initOptimizedHeaderEffects() {
    const header = document.querySelector('.dynamic-header');
    if (!header) return;
    
    let lastScrollY = window.scrollY;
    let ticking = false;
    
    function updateHeader() {
        const scrollY = window.scrollY;
        const scrollingDown = scrollY > lastScrollY;
        const scrolledPast = scrollY > 100;
        
        // Add/remove classes based on scroll position
        if (scrolledPast) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Hide/show header on scroll direction (only on mobile)
        if (window.innerWidth <= 768) {
            if (scrollingDown && scrollY > 300) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollY = scrollY;
        ticking = false;
    }
    
    function onScroll() {
        if (!ticking) {
            requestAnimationFrame(updateHeader);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', onScroll, { passive: true });
}

// ACTIVITY MARKERS RESPONSIVE POSITIONING
function initResponsiveMarkers() {
    const markers = document.querySelectorAll('.marker');
    
    function adjustMarkerPositions() {
        const heroContainer = document.querySelector('.hero-aerial');
        if (!heroContainer) return;
        
        markers.forEach(marker => {
            // Adjust for different screen sizes
            if (window.innerWidth <= 576) {
                // Mobile adjustments
                if (marker.classList.contains('basketball-marker')) {
                    marker.style.top = '30%';
                    marker.style.left = '20%';
                }
                if (marker.classList.contains('soccer-marker')) {
                    marker.style.top = '40%';
                    marker.style.right = '25%';
                    marker.style.left = 'auto';
                }
                if (marker.classList.contains('carnival-marker')) {
                    marker.style.bottom = '25%';
                    marker.style.left = '35%';
                    marker.style.top = 'auto';
                }
            }
        });
    }
    
    // Adjust on load and resize
    adjustMarkerPositions();
    window.addEventListener('resize', adjustMarkerPositions);
}

// BUTTON RIPPLE EFFECTS
function initButtonRipples() {
    const buttons = document.querySelectorAll('.cta-primary-mega, .cta-secondary-cool');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple element
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple-effect 0.6s ease-out;
                pointer-events: none;
            `;
            
            // Ensure button has relative positioning
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            
            this.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.parentNode.removeChild(ripple);
                }
            }, 600);
        });
    });
}

// SMOOTH SCROLL FOR NAVIGATION LINKS
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.dynamic-header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// PERFORMANCE OPTIMIZATIONS
function initPerformanceOptimizations() {
    // Lazy load heavy animations
    const heavyAnimationElements = document.querySelectorAll('.marker, .hero-aerial-image');
    
    const heavyAnimationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-heavy');
                heavyAnimationObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    heavyAnimationElements.forEach(el => heavyAnimationObserver.observe(el));
    
    // Reduce animations on low-end devices
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) {
        document.documentElement.classList.add('reduced-animations');
    }
}

// DYNAMIC CSS ANIMATIONS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple-effect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes nav-item-slide-in {
        0% {
            opacity: 0;
            transform: translateX(-20px);
        }
        100% {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .animate-in {
        animation: fade-in-up 0.6s ease-out both;
    }
    
    @keyframes fade-in-up {
        0% {
            opacity: 0;
            transform: translateY(30px);
        }
        100% {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .touch-device .cta-primary-mega:hover,
    .touch-device .cta-secondary-cool:hover {
        transform: none;
    }
    
    .reduced-animations * {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
    }
`;
document.head.appendChild(style);

// PHONE NUMBER INTERACTION
document.addEventListener('click', function(e) {
    const phoneText = e.target.textContent;
    if (phoneText && (phoneText.includes('(818) 330-3007') || phoneText.includes('Call Now'))) {
        e.preventDefault();
        window.location.href = 'tel:+18183303007';
    }
});

// LOADING OPTIMIZATION
window.addEventListener('load', function() {
    // Add smooth fade-in effect for the page
    document.body.style.transition = 'opacity 0.3s ease-in';
    document.body.style.opacity = '1';
    
    // Initialize any heavy animations after load
    setTimeout(() => {
        document.body.classList.add('fully-loaded');
    }, 500);
});
