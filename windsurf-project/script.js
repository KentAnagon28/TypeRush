// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Removed scroll-based background changes to maintain transparency
        
        lastScroll = currentScroll;
    });

    // Typing demo functionality
    const demoInput = document.querySelector('.demo-input');
    const demoText = document.querySelector('.demo-text');
    
    if (demoInput && demoText) {
        const sampleText = "The quick brown fox jumps over the lazy dog.";
        let startTime = null;
        let errors = 0;
        let totalChars = 0;
        
        demoInput.addEventListener('input', function(e) {
            if (!startTime) {
                startTime = Date.now();
            }
            
            const typed = e.target.value;
            const currentChar = sampleText[typed.length - 1];
            
            if (typed.length <= sampleText.length) {
                if (typed[typed.length - 1] !== currentChar) {
                    errors++;
                }
                totalChars = typed.length;
                
                // Update demo text to show progress
                let highlightedText = '';
                for (let i = 0; i < sampleText.length; i++) {
                    if (i < typed.length) {
                        if (typed[i] === sampleText[i]) {
                            highlightedText += `<span style="color: #00ff00;">${sampleText[i]}</span>`;
                        } else {
                            highlightedText += `<span style="color: #ff0000;">${sampleText[i]}</span>`;
                        }
                    } else {
                        highlightedText += sampleText[i];
                    }
                }
                demoText.innerHTML = highlightedText + '<br><small>' + calculateWPM() + ' WPM | Accuracy: ' + calculateAccuracy() + '%</small>';
                
                // Check if completed
                if (typed.length === sampleText.length) {
                    const endTime = Date.now();
                    const timeTaken = (endTime - startTime) / 1000 / 60; // in minutes
                    const wpm = Math.round((sampleText.length / 5) / timeTaken);
                    const accuracy = Math.round(((sampleText.length - errors) / sampleText.length) * 100);
                    
                    demoText.innerHTML = `<span style="color: #00ffff;">Completed! ${wpm} WPM | ${accuracy}% Accuracy</span>`;
                }
            }
        });
        
        function calculateWPM() {
            if (!startTime) return '0';
            const timeElapsed = (Date.now() - startTime) / 1000 / 60;
            if (timeElapsed === 0) return '0';
            return Math.round((totalChars / 5) / timeElapsed);
        }
        
        function calculateAccuracy() {
            if (totalChars === 0) return '100';
            return Math.round(((totalChars - errors) / totalChars) * 100);
        }
    }

    // Form submission
    const form = document.querySelector('.form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            const username = formData.get('username') || form.querySelector('input[type="text"]').value;
            const email = formData.get('email') || form.querySelector('input[type="email"]').value;
            const password = formData.get('password') || form.querySelector('input[type="password"]').value;
            
            // Basic validation
            if (!username || !email || !password) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            if (password.length < 6) {
                showNotification('Password must be at least 6 characters', 'error');
                return;
            }
            
            // Simulate account creation
            showNotification('Account created successfully! Redirecting to game...', 'success');
            
            // Reset form
            form.reset();
            
            // Simulate redirect after 2 seconds
            setTimeout(() => {
                showNotification('Welcome to TypeRush! Start typing to begin your journey.', 'info');
            }, 2000);
        });
    }

    // Social login buttons
    const socialButtons = document.querySelectorAll('.btn-social');
    socialButtons.forEach(button => {
        button.addEventListener('click', function() {
            const provider = this.textContent;
            showNotification(`Connecting to ${provider}...`, 'info');
            
            // Simulate social login
            setTimeout(() => {
                showNotification(`Successfully connected with ${provider}!`, 'success');
            }, 1500);
        });
    });

    // Notification system
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            animation: slideIn 0.3s ease;
            max-width: 300px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
        `;
        
        // Set background color based on type
        switch(type) {
            case 'success':
                notification.style.background = 'linear-gradient(135deg, #00ff00, #00cc00)';
                break;
            case 'error':
                notification.style.background = 'linear-gradient(135deg, #ff0000, #cc0000)';
                break;
            case 'info':
                notification.style.background = 'linear-gradient(135deg, #00ffff, #00cccc)';
                notification.style.color = '#0a0e27';
                break;
        }
        
        // Add to page
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // Add CSS animations for notifications
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    const cards = document.querySelectorAll('.about-card, .feature-card, .step');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        observer.observe(card);
    });

    // Add fadeInUp animation
    const animationStyle = document.createElement('style');
    animationStyle.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(animationStyle);

    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    window.addEventListener('scroll', function() {
        if (hero && heroContent) {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroContent.style.transform = `translateY(${rate}px)`;
        }
    });

    // Button hover effects
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add ripple effect to buttons
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add ripple animation
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);

    // Mobile menu toggle (if needed in future)
    const mobileMenuToggle = document.createElement('button');
    mobileMenuToggle.className = 'mobile-menu-toggle';
    mobileMenuToggle.innerHTML = '☰';
    mobileMenuToggle.style.cssText = `
        display: none;
        background: transparent;
        border: none;
        color: #00ffff;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0.5rem;
    `;
    
    // Add mobile menu toggle for smaller screens
    const nav = document.querySelector('.nav');
    if (nav) {
        nav.appendChild(mobileMenuToggle);
        
        // Show mobile menu toggle on small screens
        const checkScreenSize = () => {
            if (window.innerWidth <= 768) {
                mobileMenuToggle.style.display = 'block';
            } else {
                mobileMenuToggle.style.display = 'none';
            }
        };
        
        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
        
        // Mobile menu functionality
        mobileMenuToggle.addEventListener('click', function() {
            const navMenu = document.querySelector('.nav-menu');
            if (navMenu) {
                navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
                navMenu.style.position = 'absolute';
                navMenu.style.top = '100%';
                navMenu.style.left = '0';
                navMenu.style.right = '0';
                navMenu.style.background = 'rgba(10, 14, 39, 0.95)';
                navMenu.style.flexDirection = 'column';
                navMenu.style.padding = '1rem';
                navMenu.style.borderTop = '1px solid rgba(0, 255, 255, 0.2)';
            }
        });
    }

    // Add loading animation for page load
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });
});
