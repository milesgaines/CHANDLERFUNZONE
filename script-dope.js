// 🔥 EPIC CHANDLER FUN ZONE JAVASCRIPT 🔥

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 EPIC MODE ACTIVATED! 🚀');
    
    // Initialize all epic features
    initParticles();
    initNavigation();
    initScrollAnimations();
    initVideoControls();
    initFormHandling();
    initMobileMenu();
    initHeroAnimations();
    initGalleryEffects();
    initPackageHovers();
    
    // Epic loading animation
    const loader = document.createElement('div');
    loader.className = 'epic-loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-logo">
                <img src="images/chandler-fun-zone-main-logo.png" alt="Chandler Fun Zone" class="loader-logo-img">
            </div>
            <div class="loader-text">LOADING EPIC EXPERIENCE</div>
            <div class="loader-bar"><div class="loader-progress"></div></div>
        </div>
    `;
    document.body.appendChild(loader);
    
    // Add loader styles
    const loaderStyles = `
        .epic-loader {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #0a0a0a 0%, #1a0a1a 50%, #0a1a0a 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            transition: opacity 0.5s ease;
        }
        .loader-content {
            text-align: center;
            color: #ffffff;
        }
        .loader-logo {
            margin-bottom: 1rem;
            width: 200px;
            height: auto;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        .loader-logo-img {
            width: 100%;
            height: auto;
            animation: pulse 1s infinite;
            filter: drop-shadow(0 0 20px rgba(255, 0, 128, 0.7));
        }
        .loader-text {
            font-family: 'Orbitron', monospace;
            font-size: 1.2rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 2px;
            margin-bottom: 2rem;
            background: linear-gradient(135deg, #ff0080 0%, #ff6600 50%, #ffd700 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        .loader-bar {
            width: 300px;
            height: 4px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 2px;
            overflow: hidden;
        }
        .loader-progress {
            height: 100%;
            background: linear-gradient(90deg, #ff0080, #00ff88);
            border-radius: 2px;
            animation: loading 2s ease-in-out;
        }
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }
        @keyframes loading {
            0% { width: 0%; }
            100% { width: 100%; }
        }
    `;
    
    const style = document.createElement('style');
    style.textContent = loaderStyles;
    document.head.appendChild(style);
    
    // Remove loader after animation
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(loader);
        }, 500);
    }, 2500);
});

// 🎯 EPIC PARTICLES SYSTEM
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 150,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: ['#ff0080', '#00ff88', '#ff6600', '#ffd700']
                },
                shape: {
                    type: 'circle',
                    stroke: {
                        width: 0,
                        color: '#000000'
                    }
                },
                opacity: {
                    value: 0.3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#ff0080',
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false,
                    attract: {
                        enable: false,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'repulse'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 400,
                        line_linked: {
                            opacity: 1
                        }
                    },
                    bubble: {
                        distance: 400,
                        size: 40,
                        duration: 2,
                        opacity: 8,
                        speed: 3
                    },
                    repulse: {
                        distance: 200,
                        duration: 0.4
                    },
                    push: {
                        particles_nb: 4
                    },
                    remove: {
                        particles_nb: 2
                    }
                }
            },
            retina_detect: true
        });
    }
}

// 🧭 EPIC NAVIGATION
function initNavigation() {
    const nav = document.querySelector('.dope-nav');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.style.background = 'rgba(10, 10, 10, 0.98)';
            nav.style.borderBottomColor = 'rgba(255, 0, 128, 0.5)';
        } else {
            nav.style.background = 'rgba(10, 10, 10, 0.95)';
            nav.style.borderBottomColor = 'rgba(255, 0, 128, 0.3)';
        }
    });
    
    // Active link tracking
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 200) {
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
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 📱 MOBILE MENU
function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navCta = document.querySelector('.nav-cta');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.contains('mobile-open');
            
            if (isOpen) {
                navLinks.classList.remove('mobile-open');
                navCta.classList.remove('mobile-open');
                mobileToggle.classList.remove('active');
            } else {
                navLinks.classList.add('mobile-open');
                navCta.classList.add('mobile-open');
                mobileToggle.classList.add('active');
            }
        });
    }
    
    // Add mobile menu styles
    const mobileStyles = `
        @media (max-width: 768px) {
            .nav-links {
                position: fixed;
                top: 80px;
                left: -100%;
                width: 100%;
                height: calc(100vh - 80px);
                background: rgba(10, 10, 10, 0.98);
                backdrop-filter: blur(20px);
                flex-direction: column;
                justify-content: flex-start;
                align-items: center;
                padding: 3rem 0;
                transition: left 0.3s ease;
                z-index: 999;
            }
            .nav-links.mobile-open {
                left: 0;
            }
            .nav-cta {
                position: fixed;
                bottom: 2rem;
                left: 50%;
                transform: translateX(-50%);
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.3s ease;
                z-index: 999;
            }
            .nav-cta.mobile-open {
                opacity: 1;
                pointer-events: all;
            }
            .mobile-toggle.active span:nth-child(1) {
                transform: rotate(45deg) translate(5px, 5px);
            }
            .mobile-toggle.active span:nth-child(2) {
                opacity: 0;
            }
            .mobile-toggle.active span:nth-child(3) {
                transform: rotate(-45deg) translate(7px, -6px);
            }
        }
    `;
    
    const style = document.createElement('style');
    style.textContent = mobileStyles;
    document.head.appendChild(style);
}

// ✨ SCROLL ANIMATIONS
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
                
                // Add special animations for different elements
                if (entry.target.classList.contains('sport-card')) {
                    entry.target.style.animationDelay = `${Math.random() * 0.5}s`;
                    entry.target.style.animation = 'slideInUp 0.8s ease-out forwards';
                }
                
                if (entry.target.classList.contains('experience-zone')) {
                    entry.target.style.animationDelay = `${Math.random() * 0.5}s`;
                    entry.target.style.animation = 'slideInScale 0.8s ease-out forwards';
                }
                
                if (entry.target.classList.contains('package-epic')) {
                    entry.target.style.animationDelay = `${Math.random() * 0.3}s`;
                    entry.target.style.animation = 'bounceIn 0.8s ease-out forwards';
                }
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    const animatedElements = document.querySelectorAll('.sport-card, .experience-zone, .package-epic, .gallery-item-epic, .contact-method');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px) scale(0.9)';
        el.style.transition = 'all 0.8s ease-out';
        observer.observe(el);
    });
    
    // Add keyframe animations
    const animationStyles = `
        @keyframes slideInUp {
            0% {
                opacity: 0;
                transform: translateY(100px) scale(0.8);
            }
            100% {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }
        
        @keyframes slideInScale {
            0% {
                opacity: 0;
                transform: scale(0.5) rotate(10deg);
            }
            100% {
                opacity: 1;
                transform: scale(1) rotate(0deg);
            }
        }
        
        @keyframes bounceIn {
            0% {
                opacity: 0;
                transform: scale(0.3) translateY(50px);
            }
            50% {
                opacity: 1;
                transform: scale(1.05) translateY(-10px);
            }
            70% {
                transform: scale(0.9) translateY(0);
            }
            100% {
                opacity: 1;
                transform: scale(1) translateY(0);
            }
        }
    `;
    
    const style = document.createElement('style');
    style.textContent = animationStyles;
    document.head.appendChild(style);
}

// 🎬 VIDEO CONTROLS
function initVideoControls() {
    const video = document.querySelector('.hero-video-bg video');
    
    if (video) {
        // Ensure video plays automatically
        video.muted = true;
        video.autoplay = true;
        video.loop = true;
        
        // Play video when loaded
        video.addEventListener('loadeddata', () => {
            video.play().catch(e => console.log('Video autoplay prevented:', e));
        });
        
        // Add video overlay controls
        const videoContainer = video.closest('.hero-video-bg');
        const controls = document.createElement('div');
        controls.className = 'video-controls-epic';
        controls.innerHTML = `
            <button class="video-toggle" title="Play/Pause">
                <i class="fas fa-pause"></i>
            </button>
            <button class="video-mute" title="Mute/Unmute">
                <i class="fas fa-volume-mute"></i>
            </button>
        `;
        
        // Add controls styles
        const controlsStyles = `
            .video-controls-epic {
                position: absolute;
                bottom: 2rem;
                right: 2rem;
                display: flex;
                gap: 1rem;
                z-index: 10;
            }
            .video-controls-epic button {
                width: 50px;
                height: 50px;
                border: none;
                border-radius: 50%;
                background: rgba(255, 0, 128, 0.8);
                color: white;
                font-size: 1.2rem;
                cursor: pointer;
                transition: all 0.3s ease;
                backdrop-filter: blur(10px);
            }
            .video-controls-epic button:hover {
                background: rgba(255, 0, 128, 1);
                transform: scale(1.1);
                box-shadow: 0 0 20px rgba(255, 0, 128, 0.5);
            }
        `;
        
        const style = document.createElement('style');
        style.textContent = controlsStyles;
        document.head.appendChild(style);
        
        videoContainer.appendChild(controls);
        
        // Control functionality
        const toggleBtn = controls.querySelector('.video-toggle');
        const muteBtn = controls.querySelector('.video-mute');
        
        toggleBtn.addEventListener('click', () => {
            if (video.paused) {
                video.play();
                toggleBtn.innerHTML = '<i class="fas fa-pause"></i>';
            } else {
                video.pause();
                toggleBtn.innerHTML = '<i class="fas fa-play"></i>';
            }
        });
        
        muteBtn.addEventListener('click', () => {
            video.muted = !video.muted;
            muteBtn.innerHTML = video.muted ? 
                '<i class="fas fa-volume-mute"></i>' : 
                '<i class="fas fa-volume-up"></i>';
        });
    }
}

// 🎨 HERO ANIMATIONS
function initHeroAnimations() {
    const heroStats = document.querySelectorAll('.stat-number');
    
    // Animate numbers
    const animateNumber = (element, target) => {
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current).toLocaleString() + '+';
        }, 30);
    };
    
    // Start animations when hero is visible
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                heroStats.forEach(stat => {
                    const target = parseInt(stat.dataset.target || stat.textContent.replace(/\D/g, ''));
                    animateNumber(stat, target);
                });
                heroObserver.unobserve(entry.target);
            }
        });
    });
    
    const heroSection = document.querySelector('.hero-epic');
    if (heroSection) {
        heroObserver.observe(heroSection);
    }
    
    // Add floating elements animation
    for (let i = 0; i < 10; i++) {
        const floatingElement = document.createElement('div');
        floatingElement.className = 'floating-icon';
        floatingElement.innerHTML = ['⚡', '🎯', '🔥', '💫', '⭐'][Math.floor(Math.random() * 5)];
        floatingElement.style.cssText = `
            position: absolute;
            font-size: 2rem;
            opacity: 0.1;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: floatRandom ${5 + Math.random() * 10}s infinite linear;
            pointer-events: none;
            z-index: 1;
        `;
        
        if (heroSection) {
            heroSection.appendChild(floatingElement);
        }
    }
    
    // Add floating animation
    const floatingStyles = `
        @keyframes floatRandom {
            0% {
                transform: translate(0, 0) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 0.1;
            }
            90% {
                opacity: 0.1;
            }
            100% {
                transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    
    const style = document.createElement('style');
    style.textContent = floatingStyles;
    document.head.appendChild(style);
}

// 🖼️ GALLERY EFFECTS
function initGalleryEffects() {
    const galleryItems = document.querySelectorAll('.gallery-item-epic');
    
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            // Add glow effect to neighboring items
            galleryItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.style.opacity = '0.7';
                    otherItem.style.filter = 'blur(1px)';
                }
            });
        });
        
        item.addEventListener('mouseleave', () => {
            // Remove effects
            galleryItems.forEach(otherItem => {
                otherItem.style.opacity = '1';
                otherItem.style.filter = 'none';
            });
        });
        
        // Add click to expand effect
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (img) {
                createImageModal(img.src, item.querySelector('.gallery-overlay-epic h4')?.textContent);
            }
        });
    });
}

// 📦 PACKAGE HOVER EFFECTS
function initPackageHovers() {
    const packages = document.querySelectorAll('.package-epic');
    
    packages.forEach(pkg => {
        pkg.addEventListener('mouseenter', () => {
            // Create particle burst effect
            createParticleBurst(pkg);
            
            // Add glow to other packages
            packages.forEach(otherPkg => {
                if (otherPkg !== pkg) {
                    otherPkg.style.opacity = '0.8';
                    otherPkg.style.transform = 'scale(0.95)';
                }
            });
        });
        
        pkg.addEventListener('mouseleave', () => {
            packages.forEach(otherPkg => {
                otherPkg.style.opacity = '1';
                otherPkg.style.transform = 'scale(1)';
            });
        });
    });
}

// 💥 PARTICLE BURST EFFECT
function createParticleBurst(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: linear-gradient(45deg, #ff0080, #00ff88);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            left: ${centerX}px;
            top: ${centerY}px;
        `;
        
        document.body.appendChild(particle);
        
        const angle = (i / 15) * Math.PI * 2;
        const velocity = 100 + Math.random() * 50;
        const lifetime = 1000 + Math.random() * 500;
        
        particle.animate([
            {
                transform: 'translate(0, 0) scale(1)',
                opacity: 1
            },
            {
                transform: `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: lifetime,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => {
            document.body.removeChild(particle);
        };
    }
}

// 🖼️ IMAGE MODAL
function createImageModal(src, title) {
    const modal = document.createElement('div');
    modal.className = 'image-modal-epic';
    modal.innerHTML = `
        <div class="modal-backdrop-epic"></div>
        <div class="modal-content-epic">
            <button class="modal-close-epic">&times;</button>
            <img src="${src}" alt="${title || 'Gallery Image'}">
            ${title ? `<h3>${title}</h3>` : ''}
        </div>
    `;
    
    // Add modal styles
    const modalStyles = `
        .image-modal-epic {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: modalFadeIn 0.3s ease-out;
        }
        .modal-backdrop-epic {
            position: absolute;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            backdrop-filter: blur(10px);
        }
        .modal-content-epic {
            position: relative;
            max-width: 90vw;
            max-height: 90vh;
            background: rgba(255, 255, 255, 0.1);
            border: 2px solid rgba(255, 0, 128, 0.5);
            border-radius: 20px;
            padding: 2rem;
            text-align: center;
        }
        .modal-content-epic img {
            max-width: 100%;
            max-height: 70vh;
            border-radius: 15px;
            box-shadow: 0 20px 60px rgba(255, 0, 128, 0.3);
        }
        .modal-content-epic h3 {
            font-family: 'Orbitron', monospace;
            font-size: 1.5rem;
            margin-top: 1rem;
            background: linear-gradient(135deg, #ff0080, #00ff88);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        .modal-close-epic {
            position: absolute;
            top: 1rem;
            right: 1rem;
            width: 40px;
            height: 40px;
            border: none;
            background: rgba(255, 0, 128, 0.8);
            color: white;
            border-radius: 50%;
            font-size: 1.5rem;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        .modal-close-epic:hover {
            background: rgba(255, 0, 128, 1);
            transform: scale(1.1);
        }
        @keyframes modalFadeIn {
            0% { opacity: 0; transform: scale(0.9); }
            100% { opacity: 1; transform: scale(1); }
        }
    `;
    
    const style = document.createElement('style');
    style.textContent = modalStyles;
    document.head.appendChild(style);
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeModal = () => {
        modal.style.animation = 'modalFadeIn 0.3s ease-out reverse';
        setTimeout(() => {
            document.body.removeChild(modal);
            document.head.removeChild(style);
        }, 300);
    };
    
    modal.querySelector('.modal-close-epic').addEventListener('click', closeModal);
    modal.querySelector('.modal-backdrop-epic').addEventListener('click', closeModal);
    
    // Close on escape key
    const escapeHandler = (e) => {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', escapeHandler);
        }
    };
    document.addEventListener('keydown', escapeHandler);
}

// 📝 FORM HANDLING
function initFormHandling() {
    const form = document.querySelector('.epic-form');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Create success animation
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Show epic success message
            showEpicNotification('🎉 EPIC MESSAGE SENT! We\'ll get back to you ASAP!', 'success');
            
            // Reset form with animation
            setTimeout(() => {
                form.reset();
                form.style.animation = 'bounceIn 0.5s ease-out';
            }, 1000);
            
            console.log('Form submitted with data:', data);
        });
        
        // Add input animations
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                input.style.transform = 'translateY(-2px) scale(1.02)';
                input.style.boxShadow = '0 10px 30px rgba(0, 255, 136, 0.3)';
            });
            
            input.addEventListener('blur', () => {
                input.style.transform = 'translateY(0) scale(1)';
                input.style.boxShadow = 'none';
            });
        });
    }
}

// 🔔 EPIC NOTIFICATIONS
function showEpicNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `epic-notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;
    
    // Add notification styles
    const notificationStyles = `
        .epic-notification {
            position: fixed;
            top: 2rem;
            right: 2rem;
            background: rgba(10, 10, 10, 0.95);
            border: 2px solid;
            border-radius: 15px;
            padding: 1rem 2rem;
            z-index: 10000;
            animation: slideInRight 0.5s ease-out;
            backdrop-filter: blur(20px);
            min-width: 300px;
        }
        .epic-notification.success {
            border-color: #00ff88;
            box-shadow: 0 0 30px rgba(0, 255, 136, 0.3);
        }
        .epic-notification.error {
            border-color: #ff0080;
            box-shadow: 0 0 30px rgba(255, 0, 128, 0.3);
        }
        .epic-notification.info {
            border-color: #ffd700;
            box-shadow: 0 0 30px rgba(255, 215, 0, 0.3);
        }
        .notification-content {
            display: flex;
            align-items: center;
            gap: 1rem;
            color: white;
            font-family: 'Rajdhani', sans-serif;
            font-weight: 600;
            font-size: 1rem;
        }
        .notification-icon {
            font-size: 1.5rem;
        }
        @keyframes slideInRight {
            0% {
                transform: translateX(100%);
                opacity: 0;
            }
            100% {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    
    const style = document.createElement('style');
    style.textContent = notificationStyles;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Auto remove notification
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.5s ease-out reverse';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
            if (document.head.contains(style)) {
                document.head.removeChild(style);
            }
        }, 500);
    }, 5000);
}

// 🎵 SOUND EFFECTS (Optional)
function playEpicSound(type) {
    // You can add actual audio files later
    console.log(`🎵 Playing ${type} sound effect!`);
}

// 🚀 PERFORMANCE OPTIMIZATION
function optimizePerformance() {
    // Lazy load images
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // Reduce animations on low-end devices
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
        document.body.classList.add('reduced-motion');
    }
}

// Initialize performance optimizations
window.addEventListener('load', optimizePerformance);

// Add epic console message
console.log(`
🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥
🔥  CHANDLER FUN ZONE - EPIC MODE  🔥
🔥     Website is now DOPE AF!     🔥
🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥
`);
