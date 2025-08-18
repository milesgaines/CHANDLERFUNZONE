// LUXURY CHANDLER FUN ZONE ANIMATIONS
document.addEventListener('DOMContentLoaded', function() {
    initializeLuxuryExperience();
});

function initializeLuxuryExperience() {
    addLoadingAnimation();
    createTastefulAnimations();
    initLuxuryScrollAnimations();
    initPremiumHeader();
    initMobileNavigation();
    initSmoothScrolling();
    initParallaxEffects();
    initLuxuryInteractions();
    initContactForms();
    initHeroSlider();
    initGalleryModal();
}

// Create tasteful floating balloons and confetti
function createTastefulAnimations() {
    // Create balloon container
    const balloonContainer = document.createElement('div');
    balloonContainer.className = 'floating-balloons';
    balloonContainer.style.cssText = `
        position: fixed;
        width: 100%;
        height: 100%;
        overflow: hidden;
        z-index: 1;
        pointer-events: none;
        top: 0;
        left: 0;
    `;
    document.body.appendChild(balloonContainer);

    // Create confetti container
    const confettiContainer = document.createElement('div');
    confettiContainer.className = 'floating-confetti';
    confettiContainer.style.cssText = `
        position: fixed;
        width: 100%;
        height: 100%;
        overflow: hidden;
        z-index: 1;
        pointer-events: none;
        top: 0;
        left: 0;
    `;
    document.body.appendChild(confettiContainer);

    // Create balloons
    const balloonColors = ['#d4af37', '#b08d57', '#1a1a2e'];
    for (let i = 0; i < 5; i++) {
        const balloon = document.createElement('div');
        balloon.style.cssText = `
            position: absolute;
            width: 25px;
            height: 35px;
            border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
            background: ${balloonColors[i % balloonColors.length]};
            opacity: 0.06;
            left: ${10 + (i * 20)}%;
            animation: float-up ${25 + (i * 2)}s linear infinite;
            animation-delay: ${i * 5}s;
        `;
        
        // Add balloon string
        const string = document.createElement('div');
        string.style.cssText = `
            position: absolute;
            width: 1px;
            height: 40px;
            background: currentColor;
            left: 50%;
            top: 100%;
            transform: translateX(-50%);
        `;
        balloon.appendChild(string);
        balloonContainer.appendChild(balloon);
    }

    // Create confetti pieces
    for (let i = 0; i < 8; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: absolute;
            width: 6px;
            height: 6px;
            background: ${balloonColors[i % balloonColors.length]};
            opacity: 0.4;
            left: ${15 + (i * 10)}%;
            animation: confetti-fall ${20 + (i * 3)}s linear infinite;
            animation-delay: ${i * 2.5}s;
            border-radius: 50%;
        `;
        confettiContainer.appendChild(confetti);
    }

    // Add celebration confetti on button clicks
    document.addEventListener('click', function(e) {
        if (e.target.matches('.primary-btn, .reserve-btn, .package-btn, .card-btn')) {
            createCelebrationBurst(e);
        }
    });
}

// Create celebration confetti burst
function createCelebrationBurst(e) {
    const burstContainer = document.createElement('div');
    burstContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 2;
    `;
    document.body.appendChild(burstContainer);

    const colors = ['#d4af37', '#b08d57', '#1a1a2e', '#fefefe'];
    
    for (let i = 0; i < 15; i++) {
        const piece = document.createElement('div');
        piece.style.cssText = `
            position: absolute;
            width: ${6 + Math.random() * 4}px;
            height: ${6 + Math.random() * 4}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            border-radius: 50%;
            opacity: 0.8;
            animation: celebration-burst ${2 + Math.random()}s ease-out forwards;
            animation-delay: ${Math.random() * 0.2}s;
        `;
        burstContainer.appendChild(piece);
    }

    setTimeout(() => {
        document.body.removeChild(burstContainer);
    }, 3000);
}

// Initialize hero image slider
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length === 0) return;

    let currentSlide = 0;
    
    const showSlide = (index) => {
        slides.forEach((slide, i) => {
            slide.style.opacity = i === index ? '1' : '0';
            slide.style.transition = 'opacity 2s ease-in-out';
        });
    };

    const nextSlide = () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    };

    // Initialize first slide
    showSlide(0);

    // Auto-advance slides every 6 seconds
    setInterval(nextSlide, 6000);
}

// Initialize gallery modal
function initGalleryModal() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (img) {
                openImageModal(img.src, img.alt);
            }
        });
    });
}

function openImageModal(src, alt) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        cursor: pointer;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;

    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    img.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        border-radius: 15px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        transform: scale(0.8);
        transition: transform 0.3s ease;
    `;

    modal.appendChild(img);
    document.body.appendChild(modal);

    // Animate in
    setTimeout(() => {
        modal.style.opacity = '1';
        img.style.transform = 'scale(1)';
    }, 100);

    // Close on click
    modal.addEventListener('click', () => {
        modal.style.opacity = '0';
        img.style.transform = 'scale(0.8)';
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    });
}

// Add luxury loading animation
function addLoadingAnimation() {
    document.body.classList.add('loading');
    
    window.addEventListener('load', function() {
        setTimeout(() => {
            document.body.classList.remove('loading');
            document.body.classList.add('loaded');
        }, 300);
    });
}

// Enhanced scroll-based animations with luxury timing
function initLuxuryScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -80px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Stagger animations for grid items with luxury timing
                if (entry.target.parentElement.classList.contains('activities-grid') ||
                    entry.target.parentElement.classList.contains('packages-grid') ||
                    entry.target.parentElement.classList.contains('gallery-grid')) {
                    const items = Array.from(entry.target.parentElement.children);
                    const index = items.indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.15}s`;
                }
            }
        });
    }, observerOptions);

    // Add fade-up class to elements for animation
    const animatedElements = document.querySelectorAll(
        '.activity-card, .package-card, .gallery-item, .section-header, .contact-item, .feature'
    );
    
    animatedElements.forEach(element => {
        element.classList.add('fade-up');
        observer.observe(element);
    });
}

// Premium header with luxury scroll effects
function initPremiumHeader() {
    const header = document.querySelector('header');
    let lastScrollY = window.scrollY;
    let ticking = false;

    function updateHeader() {
        const scrollY = window.scrollY;
        
        if (scrollY > 50) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.backdropFilter = 'blur(25px)';
            header.style.boxShadow = '0 8px 32px rgba(26, 26, 46, 0.08)';
            header.style.borderBottom = '1px solid rgba(212, 175, 55, 0.2)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(20px)';
            header.style.boxShadow = 'none';
            header.style.borderBottom = '1px solid rgba(212, 175, 55, 0.1)';
        }

        // Luxury hide/show on scroll
        if (scrollY > lastScrollY && scrollY > 300) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollY = scrollY;
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateHeader);
            ticking = true;
        }
    });
}

// Luxury mobile navigation
function initMobileNavigation() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav ul');
    
    if (!mobileMenuBtn || !nav) return;
    
    let isOpen = false;
    
    mobileMenuBtn.addEventListener('click', () => {
        isOpen = !isOpen;
        
        if (isOpen) {
            // Open mobile menu with luxury styling
            nav.style.display = 'flex';
            nav.style.flexDirection = 'column';
            nav.style.position = 'fixed';
            nav.style.top = '0';
            nav.style.left = '0';
            nav.style.width = '100%';
            nav.style.height = '100vh';
            nav.style.background = 'linear-gradient(135deg, rgba(26, 26, 46, 0.98), rgba(22, 33, 62, 0.98))';
            nav.style.backdropFilter = 'blur(25px)';
            nav.style.padding = '8rem 2rem 2rem';
            nav.style.gap = '2rem';
            nav.style.alignItems = 'center';
            nav.style.justifyContent = 'flex-start';
            nav.style.zIndex = '999';
            nav.style.animation = 'luxurySlideIn 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            
            // Style nav links for mobile
            const navLinks = nav.querySelectorAll('.nav-link');
            navLinks.forEach((link, index) => {
                link.style.color = '#fefefe';
                link.style.fontSize = '1.5rem';
                link.style.padding = '1rem 2rem';
                link.style.textAlign = 'center';
                link.style.width = '100%';
                link.style.borderBottom = '1px solid rgba(212, 175, 55, 0.2)';
                link.style.animationDelay = `${index * 0.1}s`;
            });
            
            mobileMenuBtn.classList.add('active');
        } else {
            // Close mobile menu
            nav.style.display = 'none';
            mobileMenuBtn.classList.remove('active');
        }
    });
    
    // Close menu when clicking on links
    nav.addEventListener('click', (e) => {
        if (e.target.classList.contains('nav-link')) {
            nav.style.display = 'none';
            mobileMenuBtn.classList.remove('active');
            isOpen = false;
        }
    });
}

// Premium smooth scrolling
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 30;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Luxury parallax effects
function initParallaxEffects() {
    const hero = document.querySelector('.hero');
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;
        
        if (hero && scrolled < window.innerHeight) {
            hero.style.transform = `translate3d(0, ${rate}px, 0)`;
        }
        
        ticking = false;
    }
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    });
}

// Luxury button interactions and effects
function initLuxuryInteractions() {
    // Enhanced button ripple effect
    document.addEventListener('click', function(e) {
        if (e.target.matches('.primary-btn, .secondary-btn, .reserve-btn, .package-btn, .card-btn')) {
            createLuxuryRipple(e);
        }
    });
    
    // Luxury hover effects for cards
    const cards = document.querySelectorAll('.activity-card, .package-card, .gallery-item');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-12px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add luxury loading states
    const buttons = document.querySelectorAll('button[type="submit"]');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.opacity = '0.8';
            this.style.transform = 'scale(0.98)';
            
            setTimeout(() => {
                this.style.opacity = '1';
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
}

// Create luxury ripple effect
function createLuxuryRipple(e) {
    const button = e.target;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        position: absolute;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(212, 175, 55, 0.6) 0%, transparent 70%);
        transform: scale(0);
        animation: luxuryRipple 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        pointer-events: none;
        z-index: 1;
    `;
    
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 800);
}

// Enhanced contact form handling
function initContactForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            // Add luxury focus effects
            input.addEventListener('focus', function() {
                this.style.transform = 'translateY(-2px)';
                this.style.boxShadow = '0 8px 25px rgba(212, 175, 55, 0.15)';
            });
            
            input.addEventListener('blur', function() {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = 'none';
            });
            
            // Add floating label effect
            input.addEventListener('input', function() {
                if (this.value) {
                    this.style.borderColor = '#d4af37';
                } else {
                    this.style.borderColor = 'rgba(212, 175, 55, 0.2)';
                }
            });
        });
    });
}

// Add luxury CSS animations
const luxuryStyles = document.createElement('style');
luxuryStyles.textContent = `
    @keyframes float-up {
        0% {
            transform: translateY(100vh) translateX(0) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 0.06;
        }
        90% {
            opacity: 0.06;
        }
        100% {
            transform: translateY(-100px) translateX(50px) rotate(180deg);
            opacity: 0;
        }
    }
    
    @keyframes confetti-fall {
        0% {
            transform: translateY(-50px) translateX(0) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 0.4;
        }
        90% {
            opacity: 0.4;
        }
        100% {
            transform: translateY(100vh) translateX(100px) rotate(720deg);
            opacity: 0;
        }
    }
    
    @keyframes celebration-burst {
        0% {
            transform: translate(0, 0) scale(1) rotate(0deg);
            opacity: 0.8;
        }
        100% {
            transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) scale(0) rotate(720deg);
            opacity: 0;
        }
    }
    
    @keyframes luxuryRipple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes luxurySlideIn {
        0% {
            opacity: 0;
            transform: translateY(-100%);
        }
        100% {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .mobile-menu-btn.active span:nth-child(1) {
        transform: rotate(-45deg) translate(-8px, 6px);
        background: #d4af37;
    }
    
    .mobile-menu-btn.active span:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-menu-btn.active span:nth-child(3) {
        transform: rotate(45deg) translate(-8px, -6px);
        background: #d4af37;
    }
    
    .luxury-glow {
        box-shadow: 0 0 30px rgba(212, 175, 55, 0.3);
    }
`;
document.head.appendChild(luxuryStyles);

// Handle phone calls
document.addEventListener('click', function(e) {
    if (e.target.textContent.includes('(818) 330-3007') || 
        e.target.textContent.includes('Call Us')) {
        e.preventDefault();
        window.location.href = 'tel:+18183303007';
    }
});

// Add performance optimizations
if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.5s ease';
                
                img.onload = () => {
                    img.style.opacity = '1';
                };
                
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Add touch device detection
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
}

console.log('✨ Luxury Chandler Fun Zone experience initialized! 🏆');
