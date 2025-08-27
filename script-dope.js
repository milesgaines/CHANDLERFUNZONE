// CHANDLER FUN ZONE - CLEAN FUNCTIONALITY

document.addEventListener('DOMContentLoaded', function() {
    console.log('Chandler Fun Zone - Loading...');
    
    // Initialize core features
    initParticles();
    initNavigation();
    initMobileMenu();
    initScrollAnimations();
    initFormHandling();
    initGallery();
});

// Simple Particles Background
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        // Mobile-optimized particle configuration
        const isMobile = window.innerWidth < 768;
        const particleCount = isMobile ? 25 : 50;
        const particleSpeed = isMobile ? 0.5 : 1;
        const lineDistance = isMobile ? 100 : 150;
        
        particlesJS('particles-js', {
            particles: {
                number: { 
                    value: particleCount, 
                    density: { enable: true, value_area: 800 } 
                },
                color: { value: ['#ff0080', '#00ff88', '#ff6600'] },
                shape: { type: 'circle' },
                opacity: { 
                    value: isMobile ? 0.15 : 0.2, 
                    random: true 
                },
                size: { 
                    value: isMobile ? 2 : 3, 
                    random: true 
                },
                line_linked: {
                    enable: true,
                    distance: lineDistance,
                    color: '#ff0080',
                    opacity: isMobile ? 0.08 : 0.1,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: particleSpeed,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out'
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: { 
                        enable: !isMobile, // Disable hover on mobile for performance
                        mode: 'repulse' 
                    },
                    onclick: { 
                        enable: true, 
                        mode: 'push' 
                    },
                    resize: true
                },
                modes: {
                    repulse: { distance: 80, duration: 0.3 },
                    push: { particles_nb: isMobile ? 1 : 2 }
                }
            },
            retina_detect: true
        });
        
        // Performance monitoring for mobile
        if (isMobile) {
            let frameCount = 0;
            let lastTime = performance.now();
            
            function checkPerformance() {
                frameCount++;
                const currentTime = performance.now();
                
                if (currentTime - lastTime >= 5000) { // Check every 5 seconds
                    const fps = frameCount / 5;
                    
                    if (fps < 30) { // If FPS drops below 30, reduce particles
                        console.log('Reducing particles for better mobile performance');
                        window.pJSDom[0].pJS.particles.array = window.pJSDom[0].pJS.particles.array.slice(0, 15);
                    }
                    
                    frameCount = 0;
                    lastTime = currentTime;
                }
                
                if (window.pJSDom && window.pJSDom[0]) {
                    requestAnimationFrame(checkPerformance);
                }
            }
            
            // Start performance monitoring after a delay
            setTimeout(checkPerformance, 2000);
        }
    }
}

// Navigation Controls
function initNavigation() {
    const nav = document.querySelector('.nav-epic');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Scroll effect for navigation
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(0, 0, 0, 0.98)';
        } else {
            nav.style.background = 'rgba(0, 0, 0, 0.95)';
        }
    });
    
    // Active link tracking
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
    
    // Smooth scrolling
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Mobile Menu
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
        
        // Close menu when clicking on links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    }
    
    // Add mobile menu styles with enhanced responsive design
    const mobileStyles = `
        @media (max-width: 768px) {
            .nav-menu {
                position: fixed;
                left: -100%;
                top: 70px;
                flex-direction: column;
                background: rgba(0, 0, 0, 0.98);
                width: 100%;
                text-align: center;
                transition: 0.3s ease-in-out;
                padding: 2rem 0;
                backdrop-filter: blur(15px);
                border-top: 1px solid rgba(255, 255, 255, 0.1);
                max-height: calc(100vh - 70px);
                overflow-y: auto;
            }
            .nav-menu.active {
                left: 0;
            }
            .nav-menu li {
                margin: 1.5rem 0;
                opacity: 0;
                transform: translateX(-20px);
                transition: all 0.3s ease-out;
            }
            .nav-menu.active li {
                opacity: 1;
                transform: translateX(0);
            }
            .nav-menu.active li:nth-child(1) { transition-delay: 0.1s; }
            .nav-menu.active li:nth-child(2) { transition-delay: 0.2s; }
            .nav-menu.active li:nth-child(3) { transition-delay: 0.3s; }
            .nav-menu.active li:nth-child(4) { transition-delay: 0.4s; }
            .nav-menu.active li:nth-child(5) { transition-delay: 0.5s; }
            
            .nav-link {
                font-size: 1.1rem;
                padding: 0.8rem 1.5rem;
                border-radius: 8px;
                display: inline-block;
                transition: all 0.3s ease;
            }
            .nav-link:hover {
                background: rgba(255, 255, 255, 0.1);
                transform: translateY(-2px);
            }
            
            .hamburger.active .bar:nth-child(2) {
                opacity: 0;
            }
            .hamburger.active .bar:nth-child(1) {
                transform: translateY(7px) rotate(45deg);
            }
            .hamburger.active .bar:nth-child(3) {
                transform: translateY(-7px) rotate(-45deg);
            }
            
            body.menu-open {
                overflow: hidden;
            }
        }
        
        /* Mobile touch improvements */
        @media (hover: none) and (pointer: coarse) {
            .nav-link:hover {
                background: rgba(255, 255, 255, 0.05);
                transform: none;
            }
        }
        
        /* Responsive viewport fix */
        :root {
            --vh: 1vh;
        }
        
        @media (max-width: 768px) {
            .hero-epic {
                min-height: calc(var(--vh, 1vh) * 100);
            }
        }
    `;
    
    const style = document.createElement('style');
    style.textContent = mobileStyles;
    document.head.appendChild(style);
    
    // Mobile viewport height fix
    function setVH() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
    
    window.addEventListener('resize', setVH);
    window.addEventListener('orientationchange', () => {
        setTimeout(setVH, 100);
    });
    setVH();
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll(
        '.sport-card, .package-epic, .gallery-item, .contact-item'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
}

// Form Handling
function initFormHandling() {
    const form = document.querySelector('.contact-form-epic');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Mobile-friendly submit feedback
            const submitBtn = form.querySelector('.btn-contact');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            
            // Simulate form submission with better mobile feedback
            setTimeout(() => {
                submitBtn.textContent = '✓ Message Sent!';
                submitBtn.style.background = 'linear-gradient(135deg, #00ff88, #00cc6a)';
                submitBtn.style.opacity = '1';
                
                // Show success message
                showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
                
                // Reset form and button after delay
                setTimeout(() => {
                    form.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                    submitBtn.style.opacity = '';
                }, 3000);
            }, 1500);
            
            console.log('Form submitted:', data);
        });
        
        // Enhanced input focus effects for mobile
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                input.style.transform = 'translateY(-2px)';
                input.style.boxShadow = '0 4px 12px rgba(255, 0, 128, 0.3)';
                
                // Mobile keyboard handling - scroll into view
                if (window.innerWidth < 768) {
                    setTimeout(() => {
                        input.scrollIntoView({ 
                            behavior: 'smooth', 
                            block: 'center',
                            inline: 'nearest'
                        });
                    }, 300);
                }
            });
            
            input.addEventListener('blur', () => {
                input.style.transform = 'translateY(0)';
                input.style.boxShadow = '';
            });
            
            // Add touch-friendly validation feedback
            input.addEventListener('invalid', (e) => {
                e.preventDefault();
                showNotification(`Please check the ${input.name} field`, 'error');
                input.focus();
            });
        });
        
        // Add mobile-optimized form validation
        inputs.forEach(input => {
            if (input.required) {
                input.addEventListener('blur', () => {
                    if (input.value.trim() === '') {
                        input.style.borderColor = '#ff0080';
                        input.style.background = 'rgba(255, 0, 128, 0.05)';
                    } else {
                        input.style.borderColor = '';
                        input.style.background = '';
                    }
                });
                
                input.addEventListener('input', () => {
                    if (input.value.trim() !== '') {
                        input.style.borderColor = '#00ff88';
                        input.style.background = 'rgba(0, 255, 136, 0.05)';
                    }
                });
            }
        });
    }
}

// Gallery Functionality
function initGallery() {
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

// Image Modal
function openImageModal(src, alt) {
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="modal-backdrop"></div>
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <img src="${src}" alt="${alt}">
        </div>
    `;
    
    // Add modal styles
    const modalStyles = `
        .image-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .modal-backdrop {
            position: absolute;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
        }
        .modal-content {
            position: relative;
            max-width: 90vw;
            max-height: 90vh;
            background: white;
            border-radius: 10px;
            padding: 1rem;
        }
        .modal-content img {
            max-width: 100%;
            max-height: 80vh;
            border-radius: 5px;
        }
        .modal-close {
            position: absolute;
            top: 10px;
            right: 15px;
            background: none;
            border: none;
            font-size: 2rem;
            cursor: pointer;
            color: #333;
        }
    `;
    
    const style = document.createElement('style');
    style.textContent = modalStyles;
    document.head.appendChild(style);
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeModal = () => {
        document.body.removeChild(modal);
        document.head.removeChild(style);
    };
    
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    }, { once: true });
}

// Simple Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add notification styles
    const notificationStyles = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: #333;
            color: white;
            padding: 1rem 2rem;
            border-radius: 5px;
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
        }
        .notification.success {
            background: #00ff88;
            color: #000;
        }
        .notification.error {
            background: #ff0080;
        }
        @keyframes slideIn {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
        }
    `;
    
    const style = document.createElement('style');
    style.textContent = notificationStyles;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Auto remove
    setTimeout(() => {
        if (document.body.contains(notification)) {
            document.body.removeChild(notification);
            document.head.removeChild(style);
        }
    }, 3000);
}

console.log('Chandler Fun Zone - Ready!');
