// Enhanced JavaScript for Modern Medicfond Landing Page

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize all components
    initNavigation();
    initScrollEffects();
    initAnimations();
    initPhoneApp();
    initProgressCircle();
    initIntersectionObserver();
    initSmoothScrolling();
    initParallaxEffects();
    
    // Show welcome message
    console.log('%c🌿 Welcome to Medicfond!', 'color: #10b981; font-size: 20px; font-weight: bold;');
    console.log('%c✨ Your wellness journey starts here!', 'color: #059669; font-size: 16px;');
}

// Navigation functionality
function initNavigation() {
    const nav = document.querySelector('.floating-nav');
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    
    if (!nav || !menuToggle || !navLinks) return;
    
    // Scroll effect on navigation
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            nav.style.background = 'rgba(255, 255, 255, 0.95)';
            nav.style.backdropFilter = 'blur(20px)';
            nav.style.boxShadow = '0 10px 25px -5px rgb(0 0 0 / 0.1)';
        } else {
            nav.style.background = 'rgba(255, 255, 255, 0.9)';
            nav.style.backdropFilter = 'blur(20px)';
            nav.style.boxShadow = '0 10px 15px -3px rgb(0 0 0 / 0.1)';
        }
        
        // Hide/show nav on scroll (mobile)
        if (window.innerWidth <= 768) {
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                nav.style.transform = 'translateY(-100%)';
            } else {
                nav.style.transform = 'translateY(0)';
            }
        }
        
        lastScrollY = currentScrollY;
    });
    
    // Mobile menu toggle
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
        
        // Animate hamburger lines
        const spans = menuToggle.querySelectorAll('span');
        if (menuToggle.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans.forEach(span => {
                span.style.transform = 'none';
                span.style.opacity = '1';
            });
        }
    });
    
    // Close mobile menu when clicking nav links
    navLinks.addEventListener('click', (e) => {
        if (e.target.classList.contains('nav-link')) {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
            
            const spans = menuToggle.querySelectorAll('span');
            spans.forEach(span => {
                span.style.transform = 'none';
                span.style.opacity = '1';
            });
        }
    });
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 100; // Account for fixed nav
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll effects and animations
function initScrollEffects() {
    const elements = document.querySelectorAll('.feature-card, .process-step, .stats-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('animate-fade-in-up');
            }
        });
    }, observerOptions);
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Enhanced animations
function initAnimations() {
    // Floating shapes animation
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
        const delay = index * 0.5;
        const duration = 6 + Math.random() * 4;
        
        shape.style.animationDelay = `${delay}s`;
        shape.style.animationDuration = `${duration}s`;
    });
    
    // Hero stats counter animation
    animateCounters();
    
    // Button hover effects
    initButtonEffects();
}

// Counter animation for stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number, .stats-number');
    
    const animateValue = (element, start, end, duration, suffix = '') => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const current = Math.floor(progress * (end - start) + start);
            element.textContent = current.toLocaleString() + suffix;
            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };
        requestAnimationFrame(step);
    };
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const text = element.textContent;
                let value = 0;
                let suffix = '';
                
                if (text.includes('K+')) {
                    value = parseInt(text.replace('K+', '')) * 1000;
                    suffix = '';
                    element.textContent = '0';
                    animateValue(element, 0, value, 2000);
                    setTimeout(() => {
                        element.textContent = text;
                    }, 2000);
                } else if (text.includes('M+')) {
                    value = parseInt(text.replace('M+', '')) * 1000000;
                    suffix = '';
                    element.textContent = '0';
                    animateValue(element, 0, value, 2000);
                    setTimeout(() => {
                        element.textContent = text;
                    }, 2000);
                } else if (text.includes('★')) {
                    const numValue = parseFloat(text.replace('★', ''));
                    element.textContent = '0★';
                    animateValue(element, 0, numValue * 10, 2000);
                    setTimeout(() => {
                        element.textContent = text;
                    }, 2000);
                }
                
                counterObserver.unobserve(element);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Button effects
function initButtonEffects() {
    const buttons = document.querySelectorAll('.btn, .download-btn, .feature-card');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
        
        // Ripple effect for buttons
        if (button.classList.contains('btn')) {
            button.addEventListener('click', createRipple);
        }
    });
}

// Ripple effect function
function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');
    
    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
        ripple.remove();
    }
    
    button.appendChild(circle);
    
    // Remove ripple after animation
    setTimeout(() => {
        circle.remove();
    }, 600);
}

// Phone app simulation
function initPhoneApp() {
    const taskItems = document.querySelectorAll('.task-item');
    const progressCircle = document.querySelector('.progress-fill');
    const progressNumber = document.querySelector('.progress-number');
    const welcomeText = document.querySelector('.welcome-text');
    
    if (!taskItems.length) return;
    
    // Simulate task completion
    let completedTasks = 2; // Start with 2 completed
    let totalTasks = taskItems.length;
    
    // Update progress initially
    updateProgress(completedTasks, totalTasks);
    
    // Simulate dynamic behavior
    setTimeout(() => {
        // Complete another task
        if (taskItems[2] && !taskItems[2].classList.contains('completed')) {
            taskItems[2].classList.add('completed');
            taskItems[2].querySelector('i').className = 'fas fa-check-circle';
            completedTasks++;
            updateProgress(completedTasks, totalTasks);
        }
    }, 3000);
    
    setTimeout(() => {
        // Complete final task
        if (taskItems[3] && !taskItems[3].classList.contains('completed')) {
            taskItems[3].classList.add('completed');
            taskItems[3].querySelector('i').className = 'fas fa-check-circle';
            completedTasks++;
            updateProgress(completedTasks, totalTasks);
            
            // Celebration effect
            if (welcomeText) {
                welcomeText.textContent = 'Great Job! 🎉';
                setTimeout(() => {
                    welcomeText.textContent = 'Good Morning!';
                }, 2000);
            }
        }
    }, 6000);
    
    function updateProgress(completed, total) {
        const percentage = Math.round((completed / total) * 100);
        
        if (progressCircle) {
            progressCircle.style.setProperty('--progress', percentage);
        }
        
        if (progressNumber) {
            const currentPercent = parseInt(progressNumber.textContent);
            animateValue(progressNumber, currentPercent, percentage, 800, '%');
        }
    }
    
    function animateValue(element, start, end, duration, suffix = '') {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const current = Math.floor(progress * (end - start) + start);
            element.textContent = current + suffix;
            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };
        requestAnimationFrame(step);
    }
}

// Progress circle animation
function initProgressCircle() {
    const progressCircles = document.querySelectorAll('.progress-fill');
    
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const circle = entry.target;
                const progress = circle.style.getPropertyValue('--progress') || 75;
                
                // Animate the circle
                circle.style.transition = 'stroke-dashoffset 1.5s ease-in-out';
                circle.style.strokeDashoffset = `calc(283 - (283 * ${progress}) / 100)`;
                
                progressObserver.unobserve(circle);
            }
        });
    }, { threshold: 0.5 });
    
    progressCircles.forEach(circle => {
        progressObserver.observe(circle);
    });
}

// Intersection Observer for various animations
function initIntersectionObserver() {
    // Floating cards animation
    const floatingCards = document.querySelectorAll('.floating-card');
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.3 });
    
    floatingCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        cardObserver.observe(card);
    });
}

// Parallax effects
function initParallaxEffects() {
    const shapes = document.querySelectorAll('.shape');
    const floatingCards = document.querySelectorAll('.floating-card');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Parallax for floating shapes
        shapes.forEach((shape, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            shape.style.transform = `translateY(${yPos}px)`;
        });
        
        // Parallax for floating cards
        floatingCards.forEach((card, index) => {
            const speed = 0.3 + (index * 0.1);
            const yPos = -(scrolled * speed);
            card.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Watch Demo button functionality
document.addEventListener('click', function(e) {
    if (e.target.closest('.btn-play')) {
        e.preventDefault();
        // You can implement video modal or redirect to demo video
        console.log('Demo video would open here');
        
        // Example: Show alert for now
        alert('Demo video coming soon! 🎥');
    }
});

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Close mobile menu if open
        const navLinks = document.getElementById('nav-links');
        const menuToggle = document.getElementById('menu-toggle');
        
        if (navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
            
            const spans = menuToggle.querySelectorAll('span');
            spans.forEach(span => {
                span.style.transform = 'none';
                span.style.opacity = '1';
            });
        }
    }
});

// Touch gesture support for mobile
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', function(e) {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe up - could scroll to next section
            console.log('Swipe up detected');
        } else {
            // Swipe down - could scroll to previous section
            console.log('Swipe down detected');
        }
    }
}

// Performance optimization: Lazy load images
function lazyLoadImages() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Form validation (if any forms are added later)
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#ef4444';
            isValid = false;
        } else {
            input.style.borderColor = '#e5e7eb';
        }
    });
    
    return isValid;
}

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background-color: rgba(255, 255, 255, 0.4);
        transform: scale(0);
        animation: ripple-animation 600ms linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    @media (max-width: 768px) {
        .floating-nav {
            transition: transform 0.3s ease;
        }
        
        .nav-links.active {
            position: fixed;
            top: 70px;
            left: 0;
            right: 0;
            background: white;
            flex-direction: column;
            padding: 2rem;
            box-shadow: 0 10px 25px -5px rgb(0 0 0 / 0.1);
            display: flex !important;
        }
        
        .nav-links {
            display: none;
        }
        
        .menu-toggle span {
            transition: all 0.3s ease;
        }
    }
`;
document.head.appendChild(style);

// Initialize scroll-to-top button
function createScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, var(--primary-500), var(--primary-600));
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        box-shadow: var(--shadow-lg);
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    document.body.appendChild(scrollBtn);
    
    // Show/hide scroll button
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollBtn.style.display = 'flex';
        } else {
            scrollBtn.style.display = 'none';
        }
    });
    
    // Scroll to top functionality
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effects
    scrollBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.1)';
        this.style.boxShadow = 'var(--shadow-xl)';
    });
    
    scrollBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = 'var(--shadow-lg)';
    });
}

// Initialize scroll to top button when page loads
document.addEventListener('DOMContentLoaded', createScrollToTop);

// Error handling for missing elements
function safeQuerySelector(selector) {
    const element = document.querySelector(selector);
    if (!element) {
        console.warn(`Element not found: ${selector}`);
    }
    return element;
}

// Console art and info
console.log(`
%c    🌿 MEDICFOND 🌿    
%c  Your Health Companion  
%c                        
%c  Built with ❤️ and    
%c  modern web tech      
`, 
'color: #10b981; font-size: 16px; font-weight: bold;',
'color: #059669; font-size: 14px;',
'color: transparent;',
'color: #6b7280; font-size: 12px;',
'color: #6b7280; font-size: 12px;'
);