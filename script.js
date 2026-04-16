/**
 * LUXE HAIR - Luxury Hair Brand Landing Page
 * JavaScript Functionality
 * 
 * Features:
 * - Mobile navigation toggle
 * - Navbar scroll effect
 * - Smooth scrolling for anchor links
 * - Intersection Observer for animations
 * - Active nav link highlighting
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ==================== ELEMENT SELECTORS ====================
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');
    const navLinkItems = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    // ==================== MOBILE NAVIGATION ====================
    /**
     * Toggle mobile menu open/close
     * Adds/removes 'active' class to menu and toggle button
     */
    mobileToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        mobileToggle.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });
    
    /**
     * Close mobile menu when clicking on a nav link
     */
    navLinkItems.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            mobileToggle.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // ==================== NAVBAR SCROLL EFFECT ====================
    /**
     * Add 'scrolled' class to navbar when page is scrolled
     * Creates glassmorphism effect with backdrop blur
     */
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    // Throttle scroll event for performance
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        scrollTimeout = window.requestAnimationFrame(handleNavbarScroll);
    });
    
    // ==================== SMOOTH SCROLLING ====================
    /**
     * Smooth scroll to section when clicking anchor links
     * Calculates offset for fixed navbar
     */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" (empty link)
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                
                const navHeight = navbar.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ==================== ACTIVE NAV LINK HIGHLIGHTING ====================
    /**
     * Highlight current section in navigation
     * Uses Intersection Observer for efficient scroll detection
     */
    const observerOptions = {
        root: null,
        rootMargin: '-50% 0px -50% 0px', // Trigger when section is in middle of viewport
        threshold: 0
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Remove active class from all nav links
                navLinkItems.forEach(link => {
                    link.classList.remove('active');
                });
                
                // Add active class to current section's nav link
                const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);
    
    // Observe all sections with IDs
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
    
    // ==================== SCROLL REVEAL ANIMATIONS ====================
    /**
     * Reveal elements as they enter viewport
     * Adds 'revealed' class for CSS animations
     */
    const revealElements = document.querySelectorAll('.collection-card, .product-card, .testimonial-card, .feature-item');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger animation delay based on index
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Initialize elements with hidden state
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(el);
    });
    
    // ==================== WHATSAPP BUTTON TRACKING ====================
    /**
     * Add click tracking for WhatsApp buttons
     * Helps analyze conversion rates (can be connected to analytics)
     */
    const whatsappButtons = document.querySelectorAll('a[href*="wa.me"]');
    
    whatsappButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Add a subtle click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Log for analytics (replace with your analytics code)
            console.log('WhatsApp click:', this.href);
            
            // Optional: Add UTM parameters for tracking
            // const url = new URL(this.href);
            // url.searchParams.append('utm_source', 'website');
            // url.searchParams.append('utm_medium', 'button');
            // this.href = url.toString();
        });
    });
    
    // ==================== PRODUCT CARD HOVER EFFECT ====================
    /**
     * Enhanced hover effect for product cards
     * Smooth image zoom and button reveal
     */
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const image = card.querySelector('.product-image img');
        const actions = card.querySelector('.product-actions');
        
        card.addEventListener('mouseenter', function() {
            if (image) {
                image.style.transform = 'scale(1.05)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (image) {
                image.style.transform = '';
            }
        });
    });
    
    // ==================== FORM VALIDATION (if forms added later) ====================
    /**
     * Example validation function for future contact forms
     * @param {HTMLFormElement} form - The form to validate
     * @returns {boolean} - Whether form is valid
     */
    window.validateForm = function(form) {
        let isValid = true;
        const requiredFields = form.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.classList.add('error');
            } else {
                field.classList.remove('error');
            }
        });
        
        return isValid;
    };
    
    // ==================== LAZY LOADING IMAGES ====================
    /**
     * Lazy load images for better performance
     * Uses native loading="lazy" with fallback
     */
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[data-src]');
        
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
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }
    
    // ==================== INITIALIZATION ====================
    console.log('Luxe Hair - Luxury Hair Brand Landing Page Loaded');
    
    // Preload critical images
    const criticalImages = [
        'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=1920&q=80'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
});