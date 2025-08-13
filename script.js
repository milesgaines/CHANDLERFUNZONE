// DOM Elements
const balloonContainer = document.querySelector('.balloon-container');
const floatingIcons = document.querySelector('.floating-icons');
const confettiContainer = document.querySelector('.confetti-container');
const backToTop = document.querySelector('.back-to-top');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const nav = document.querySelector('nav ul');

// Create Balloons
function createBalloons() {
    const colors = ['#FFD700', '#FF6B6B', '#4CAF50', '#2196F3', '#9C27B0'];
    const totalBalloons = 15;
    
    for (let i = 0; i < totalBalloons; i++) {
        const balloon = document.createElement('div');
        balloon.classList.add('balloon');
        
        // Random balloon properties
        const size = Math.random() * 30 + 30;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = Math.random() * 10 + 10;
        const direction = Math.random() > 0.5 ? 1 : -1;
        
        // Set balloon styles
        balloon.style.width = `${size}px`;
        balloon.style.height = `${size * 1.2}px`;
        balloon.style.backgroundColor = color;
        balloon.style.left = `${left}%`;
        balloon.style.animationDelay = `${delay}s`;
        balloon.style.animationDuration = `${duration}s`;
        balloon.style.setProperty('--direction', direction);
        balloon.style.borderRadius = '50% 50% 50% 50% / 40% 40% 60% 60%';
        
        // Add a string to the balloon
        const string = document.createElement('div');
        string.style.position = 'absolute';
        string.style.width = '2px';
        string.style.height = '100px';
        string.style.backgroundColor = '#FFF';
        string.style.left = '50%';
        string.style.bottom = '-100px';
        string.style.transform = 'translateX(-50%)';
        
        balloon.appendChild(string);
        balloonContainer.appendChild(balloon);
    }
}

// Create Floating Icons
function createFloatingIcons() {
    const icons = document.querySelectorAll('.floating-icon');
    
    icons.forEach((icon, index) => {
        // Random positions
        const top = Math.random() * 70 + 15;
        const left = Math.random() * 70 + 15;
        const delay = index * 0.5;
        
        // Set styles
        icon.style.top = `${top}%`;
        icon.style.left = `${left}%`;
        
        // Create animation
        const animationDuration = Math.random() * 5 + 8;
        const floatX = Math.random() * 30 - 15;
        const floatY = Math.random() * 30 - 15;
        const rotation = Math.random() * 360;
        
        // Apply animation
        icon.animate([
            { transform: 'translate(0, 0) rotate(0deg)' },
            { transform: `translate(${floatX}px, ${floatY}px) rotate(${rotation}deg)` },
            { transform: 'translate(0, 0) rotate(0deg)' }
        ], {
            duration: animationDuration * 1000,
            iterations: Infinity,
            easing: 'ease-in-out',
            delay: delay * 1000
        });
    });
}

// Create Confetti
function createConfetti() {
    const colors = ['#FFD700', '#FF6B6B', '#4CAF50', '#2196F3', '#9C27B0'];
    const totalConfetti = 100;
    
    for (let i = 0; i < totalConfetti; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // Random confetti properties
        const size = Math.random() * 8 + 5;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const shape = Math.random() > 0.5 ? '50%' : '0%';
        
        // Set confetti styles
        confetti.style.width = `${size}px`;
        confetti.style.height = `${size}px`;
        confetti.style.backgroundColor = color;
        confetti.style.left = `${left}%`;
        confetti.style.top = `${top}%`;
        confetti.style.borderRadius = shape;
        
        // Apply animation
        const animationDuration = Math.random() * 20 + 10;
        const floatX = Math.random() * 100 - 50;
        const floatY = Math.random() * 100 - 50;
        const rotation = Math.random() * 720 - 360;
        
        confetti.animate([
            { transform: 'translate(0, 0) rotate(0deg)', opacity: Math.random() * 0.5 + 0.5 },
            { transform: `translate(${floatX}px, ${floatY}px) rotate(${rotation}deg)`, opacity: Math.random() * 0.5 }
        ], {
            duration: animationDuration * 1000,
            iterations: Infinity,
            direction: 'alternate',
            easing: 'ease-in-out',
            delay: Math.random() * 5000
        });
        
        confettiContainer.appendChild(confetti);
    }
}

// Handle Back to Top button
function handleBackToTop() {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Handle Mobile Menu
function handleMobileMenu() {
    mobileMenuBtn.addEventListener('click', () => {
        nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    });
}

// Smooth Scrolling for all anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (window.innerWidth < 768) {
                    nav.style.display = 'none';
                }
            }
        });
    });
}

// Animate elements when they come into view
function animateOnScroll() {
    const elements = document.querySelectorAll('.card, .package, .gallery-item, .about-image, .contact-form');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(50px)';
        element.style.transition = 'all 0.6s ease-out';
        observer.observe(element);
    });
}

// Generate placeholder images if real images don't exist
function generatePlaceholderImages() {
    // Icons
    const iconElements = document.querySelectorAll('.floating-icon');
    const iconTypes = ['basketball', 'soccer', 'game-controller', 'carnival'];
    
    iconElements.forEach((icon, index) => {
        if (!icon.complete || icon.naturalHeight === 0) {
            // Create canvas for icon
            const canvas = document.createElement('canvas');
            canvas.width = 60;
            canvas.height = 60;
            const ctx = canvas.getContext('2d');
            
            // Draw icon placeholder
            ctx.fillStyle = ['#2196F3', '#4CAF50', '#9C27B0', '#FF6B6B'][index % 4];
            ctx.beginPath();
            ctx.arc(30, 30, 25, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.fillStyle = '#FFF';
            ctx.font = 'bold 10px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(iconTypes[index % 4], 30, 30);
            
            // Replace image source
            icon.src = canvas.toDataURL();
        }
    });
    
    // Gallery images
    const galleryImages = document.querySelectorAll('.gallery-item img');
    const galleryLabels = [
        'Basketball', 'Soccer', 'Games', 'Carnival', 
        'Birthday Party', 'Fun Zone'
    ];
    
    galleryImages.forEach((img, index) => {
        if (!img.complete || img.naturalHeight === 0) {
            // Create canvas
            const canvas = document.createElement('canvas');
            canvas.width = 300;
            canvas.height = 200;
            const ctx = canvas.getContext('2d');
            
            // Draw colorful background
            const colors = ['#FFD700', '#FF6B6B', '#4CAF50', '#2196F3', '#9C27B0', '#FF9800'];
            ctx.fillStyle = colors[index % colors.length];
            ctx.fillRect(0, 0, 300, 200);
            
            // Add text
            ctx.fillStyle = '#FFF';
            ctx.font = 'bold 24px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(galleryLabels[index % galleryLabels.length], 150, 100);
            
            // Replace image source
            img.src = canvas.toDataURL();
        }
    });
    
    // About image
    const aboutImage = document.querySelector('.about-image img');
    if (aboutImage && (!aboutImage.complete || aboutImage.naturalHeight === 0)) {
        // Create canvas
        const canvas = document.createElement('canvas');
        canvas.width = 500;
        canvas.height = 300;
        const ctx = canvas.getContext('2d');
        
        // Draw colorful background
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(0, 0, 500, 300);
        
        // Add text
        ctx.fillStyle = '#333';
        ctx.font = 'bold 36px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Chandler Fun Zone', 250, 150);
        
        // Replace image source
        aboutImage.src = canvas.toDataURL();
    }
}

// Initialize all animations and interactions
function initializeWebsite() {
    createBalloons();
    createFloatingIcons();
    createConfetti();
    handleBackToTop();
    handleMobileMenu();
    initSmoothScroll();
    animateOnScroll();
    generatePlaceholderImages();
}

// Run when DOM is fully loaded
document.addEventListener('DOMContentLoaded', initializeWebsite);
