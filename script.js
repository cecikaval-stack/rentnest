// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Basic validation
        if (!data.firstName || !data.lastName || !data.email) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Simulate form submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            alert('Thank you for your message! We\'ll get back to you within 24 hours.');
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Package Card Hover Effects
document.querySelectorAll('.package-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        if (!this.classList.contains('featured')) {
            this.style.transform = 'translateY(0)';
        } else {
            this.style.transform = 'scale(1.05)';
        }
    });
});

// Scroll animations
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

// Observe elements for scroll animations
document.querySelectorAll('.feature-card, .system-card, .benefit-item, .faq-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = '#ffffff';
        navbar.style.backdropFilter = 'none';
    }
});

// Form field animations
document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(field => {
    field.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    field.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
});

// Package selection tracking
document.querySelectorAll('.package-card .btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const packageName = this.closest('.package-card').querySelector('h3').textContent;
        
        // Track package interest (in a real app, this would send to analytics)
        console.log(`User interested in ${packageName} package`);
        
        // Add visual feedback
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
});

// FAQ accordion functionality (if needed in the future)
document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('click', function() {
        // This could be expanded to show/hide FAQ answers
        this.style.transform = 'scale(1.02)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
    });
});

// Loading animation for buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function() {
        if (this.type !== 'submit') {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        }
    });
});

// ROI Calculator functionality
function updateROICalculator() {
    const properties = parseInt(document.getElementById('properties')?.value) || 10;
    const avgRent = parseInt(document.getElementById('avg-rent')?.value) || 1500;
    const hoursPerWeek = parseInt(document.getElementById('hours-per-week')?.value) || 20;
    
    // Calculations
    const timeSaved = Math.round(hoursPerWeek * 0.75); // 75% time savings
    const revenueIncrease = Math.round((properties * avgRent) * 0.15); // 15% revenue increase
    const annualSavings = Math.round(revenueIncrease * 12);
    
    // Update display
    const timeSavedEl = document.getElementById('time-saved');
    const revenueIncreaseEl = document.getElementById('revenue-increase');
    const annualSavingsEl = document.getElementById('annual-savings');
    
    if (timeSavedEl) timeSavedEl.textContent = timeSaved;
    if (revenueIncreaseEl) revenueIncreaseEl.textContent = `£${revenueIncrease.toLocaleString()}`;
    if (annualSavingsEl) annualSavingsEl.textContent = `£${annualSavings.toLocaleString()}`;
}

// Package Wizard functionality
let currentStep = 1;
let wizardData = {
    properties: null,
    challenge: null
};

function nextStep() {
    if (currentStep < 2) {
        document.getElementById(`step${currentStep}`).classList.remove('active');
        currentStep++;
        document.getElementById(`step${currentStep}`).classList.add('active');
        
        // Show/hide navigation buttons
        document.getElementById('back-btn').style.display = 'inline-block';
        
        if (currentStep === 2) {
            document.getElementById('next-btn').style.display = 'none';
            // Auto-generate recommendation after step 2 with longer delay
            setTimeout(generateRecommendation, 1500);
        }
    }
}

function previousStep() {
    if (currentStep > 1) {
        document.getElementById(`step${currentStep}`).classList.remove('active');
        currentStep--;
        document.getElementById(`step${currentStep}`).classList.add('active');
        
        // Show/hide navigation buttons
        if (currentStep === 1) {
            document.getElementById('back-btn').style.display = 'none';
        }
        document.getElementById('next-btn').style.display = 'inline-block';
        document.getElementById('result').style.display = 'none';
    }
}

function resetWizard() {
    currentStep = 1;
    wizardData = { properties: null, challenge: null };
    
    // Reset all steps
    document.querySelectorAll('.wizard-step').forEach(step => step.classList.remove('active'));
    document.getElementById('step1').classList.add('active');
    
    // Reset buttons
    document.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('selected'));
    
    // Hide navigation
    document.getElementById('back-btn').style.display = 'none';
    document.getElementById('next-btn').style.display = 'none';
    document.getElementById('result').style.display = 'none';
}

function generateRecommendation() {
    // Only show recommendation if both steps are completed
    if (!wizardData.properties || !wizardData.challenge) {
        return;
    }
    
    let recommendedPlan = 'Professional';
    let reason = 'Based on your portfolio size and needs';
    let features = [
        'Advanced AI analytics for your portfolio size',
        'Automated workflows to save time',
        'Priority support for faster assistance'
    ];
    
    // Determine recommendation based on data
    if (wizardData.properties === '1-25' && wizardData.challenge === 'time') {
        recommendedPlan = 'Starter';
        reason = 'Perfect for smaller portfolios looking to save time';
        features = [
            'Basic AI insights to automate routine tasks',
            'Complete tenant management system',
            'Email support for quick assistance'
        ];
    } else if (wizardData.properties === '50+' || wizardData.challenge === 'growth') {
        recommendedPlan = 'Enterprise';
        reason = 'Ideal for large portfolios and growth-focused landlords';
        features = [
            'Unlimited properties and advanced automation',
            'Dedicated account manager',
            'Custom integrations and enterprise security'
        ];
    }
    
    // Update recommendation display
    document.getElementById('recommended-plan').textContent = recommendedPlan;
    document.getElementById('recommendation-reason').textContent = reason;
    
    const featuresList = document.getElementById('recommendation-features');
    featuresList.innerHTML = features.map(feature => `<li>${feature}</li>`).join('');
    
    // Show result
    document.getElementById('result').style.display = 'block';
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Add loaded class for any CSS animations
    document.body.classList.add('loaded');
    
    // Initialize ROI Calculator
    const calculatorInputs = ['properties', 'avg-rent', 'hours-per-week'];
    
    calculatorInputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('input', updateROICalculator);
            input.addEventListener('change', updateROICalculator);
        }
    });
    
    // Initialize calculator with default values
    updateROICalculator();
    
    // Initialize Package Wizard
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove selected class from siblings
            this.parentElement.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
            // Add selected class to clicked button
            this.classList.add('selected');
            
            // Store data based on button attributes
            if (this.hasAttribute('data-properties')) {
                wizardData.properties = this.getAttribute('data-properties');
                // Auto-advance to next step with longer delay
                setTimeout(nextStep, 800);
            } else if (this.hasAttribute('data-challenge')) {
                wizardData.challenge = this.getAttribute('data-challenge');
            }
        });
    });
    
    // Initialize Contact Form Enhancements
    initializeContactForm();
    
    // Initialize any tooltips or other interactive elements
    console.log('RentNest website loaded successfully!');
});

// Contact Form Enhancements
function initializeContactForm() {
    const form = document.getElementById('contactForm');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const submitBtn = document.querySelector('.btn-primary');
    const formSuccess = document.getElementById('formSuccess');
    
    if (!form) return;
    
    // Form progress tracking
    const formFields = form.querySelectorAll('input[required], select[required], textarea');
    let completedFields = 0;
    
    function updateProgress() {
        completedFields = 0;
        formFields.forEach(field => {
            if (field.type === 'checkbox') {
                if (field.checked) completedFields++;
            } else if (field.value.trim() !== '') {
                completedFields++;
            }
        });
        
        const progress = (completedFields / formFields.length) * 100;
        progressFill.style.width = progress + '%';
        progressText.textContent = Math.round(progress) + '% Complete';
    }
    
    // Add event listeners to form fields
    formFields.forEach(field => {
        field.addEventListener('input', updateProgress);
        field.addEventListener('change', updateProgress);
    });
    
    // Form submission handling
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            // Hide form and show success message
            form.style.display = 'none';
            formSuccess.style.display = 'block';
            
            // Reset button state
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }, 2000);
    });
    
    // Initialize progress
    updateProgress();
}

// Business status indicator
function updateBusinessStatus() {
    const statusDot = document.getElementById('statusDot');
    const statusText = document.getElementById('statusText');
    
    if (!statusDot || !statusText) return;
    
    const now = new Date();
    const hour = now.getHours();
    const day = now.getDay();
    
    // Check if business is open (Mon-Fri, 9AM-6PM GMT)
    const isOpen = day >= 1 && day <= 5 && hour >= 9 && hour < 18;
    
    if (isOpen) {
        statusDot.style.background = '#10b981';
        statusText.textContent = 'Open Now';
    } else {
        statusDot.style.background = '#ef4444';
        statusText.textContent = 'Closed';
    }
}

// Update business status on page load and every minute
document.addEventListener('DOMContentLoaded', function() {
    updateBusinessStatus();
    setInterval(updateBusinessStatus, 60000); // Update every minute
});
