// Contact Form Functionality
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const newsletterForm = document.getElementById('newsletterForm');

    // Contact form submission
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form values
            const formData = {
                name: document.getElementById('contactName').value,
                email: document.getElementById('contactEmail').value,
                phone: document.getElementById('contactPhone').value,
                course: document.getElementById('contactCourse').value,
                message: document.getElementById('contactMessage').value
            };

            // Basic validation
            if (!formData.name || !formData.email || !formData.course || !formData.message) {
                showFormMessage(contactForm, 'Please fill in all required fields.', 'error');
                return;
            }

            if (!validateEmail(formData.email)) {
                showFormMessage(contactForm, 'Please enter a valid email address.', 'error');
                return;
            }

            // Simulate form submission (replace with actual API call)
            const submitButton = contactForm.querySelector('.contact-form-button');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;

            setTimeout(() => {
                showFormMessage(contactForm, 'Thank you for your message! We will get back to you soon.', 'success');
                contactForm.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;

                // Log form data (in production, send to server)
                console.log('Form submitted:', formData);
            }, 1500);
        });
    }

    // Newsletter form submission
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const emailInput = newsletterForm.querySelector('.footer-newsletter-input');
            const email = emailInput.value;

            if (!validateEmail(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            // Simulate newsletter subscription
            const submitButton = newsletterForm.querySelector('.footer-newsletter-button');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Subscribing...';
            submitButton.disabled = true;

            setTimeout(() => {
                alert('Thank you for subscribing! Check your email for exclusive content.');
                newsletterForm.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;

                console.log('Newsletter subscription:', email);
            }, 1500);
        });
    }

    // Helper function to show form messages
    function showFormMessage(form, message, type) {
        // Remove existing message if any
        const existingMessage = form.querySelector('.contact-form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create new message element
        const messageDiv = document.createElement('div');
        messageDiv.className = `contact-form-message ${type}`;
        messageDiv.textContent = message;

        // Insert at the beginning of the form
        form.insertBefore(messageDiv, form.firstChild);

        // Remove message after 5 seconds
        setTimeout(() => {
            messageDiv.style.opacity = '0';
            setTimeout(() => messageDiv.remove(), 300);
        }, 5000);
    }

    // Helper function to validate email
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Add input animations
    const formInputs = document.querySelectorAll('.contact-form-input, .contact-form-select, .contact-form-textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });

    // Course card buttons
    const courseButtons = document.querySelectorAll('.courses-card-button');
    courseButtons.forEach(button => {
        button.addEventListener('click', function() {
            const courseName = this.closest('.courses-card').querySelector('.courses-card-title').textContent;
            const contactSection = document.getElementById('contact');
            const courseSelect = document.getElementById('contactCourse');
            
            if (contactSection && courseSelect) {
                // Scroll to contact form
                contactSection.scrollIntoView({ behavior: 'smooth' });
                
                // Pre-select the course
                setTimeout(() => {
                    const courseMap = {
                        'General English': 'general',
                        'Business English': 'business',
                        'IELTS Preparation': 'ielts',
                        'English for Kids': 'kids'
                    };
                    
                    const courseValue = courseMap[courseName] || 'other';
                    courseSelect.value = courseValue;
                    
                    // Focus on name input
                    document.getElementById('contactName').focus();
                }, 500);
            }
        });
    });

    // Pricing card buttons
    const pricingButtons = document.querySelectorAll('.pricing-card-button');
    pricingButtons.forEach(button => {
        button.addEventListener('click', function() {
            const planName = this.closest('.pricing-card').querySelector('.pricing-card-title').textContent;
            const contactSection = document.getElementById('contact');
            const messageTextarea = document.getElementById('contactMessage');
            
            if (contactSection && messageTextarea) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
                
                setTimeout(() => {
                    messageTextarea.value = `I'm interested in the ${planName} plan. Please provide more information.`;
                    document.getElementById('contactName').focus();
                }, 500);
            }
        });
    });
});
