// Smooth scrolling and navbar behavior
document.addEventListener('DOMContentLoaded', function() {
    
    // Elements
    const navbar = document.getElementById('navbar');
    const heroVideo = document.getElementById('heroVideo');
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    // Navbar scroll effect - fade background only
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Fade navbar background when scrolling
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Fade out scroll indicator
        if (scrollIndicator) {
            const opacity = 1 - (currentScroll / 300);
            scrollIndicator.style.opacity = Math.max(0, opacity);
        }
    });
    
    // Scroll indicator click
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            const contentSection = document.querySelector('.content-section');
            if (contentSection) {
                contentSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // Feature cards animation on scroll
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
    
    // Observe feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Video performance optimization
    if (heroVideo) {
        // Pause video when not in viewport
        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    heroVideo.play();
                } else {
                    heroVideo.pause();
                }
            });
        }, { threshold: 0.25 });
        
        videoObserver.observe(heroVideo);
    }
    
    // Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Dropdown hover effects
    const dropdownItems = document.querySelectorAll('.nav-item');
    dropdownItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.dropdown-icon');
            if (icon) {
                icon.style.transform = 'rotate(180deg)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.dropdown-icon');
            if (icon) {
                icon.style.transform = 'rotate(0deg)';
            }
        });
    });
    
    // CTA button interaction
    const ctaBtn = document.querySelector('.cta-btn');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', () => {
            console.log('CTA clicked - Add your action here');
        });
    }
    
    // Notification button
    const notificationBtn = document.querySelector('.notification-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', () => {
            console.log('Notification clicked');
        });
    }
    
});

// Preload video for better performance
window.addEventListener('load', () => {
    const heroVideo = document.getElementById('heroVideo');
    if (heroVideo) {
        heroVideo.play().catch(error => {
            console.log('Video autoplay prevented:', error);
        });
    }
});