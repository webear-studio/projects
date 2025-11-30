// Hero Section Functionality
document.addEventListener('DOMContentLoaded', function() {
    const primaryButton = document.querySelector('.hero-button-primary');
    const secondaryButton = document.querySelector('.hero-button-secondary');

    // Primary button - scroll to contact
    if (primaryButton) {
        primaryButton.addEventListener('click', function(e) {
            e.preventDefault();
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Secondary button - watch video (placeholder functionality)
    if (secondaryButton) {
        secondaryButton.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Video feature coming soon! For now, please explore our courses or contact us for more information.');
        });
    }

    // Animate stats on scroll
    const stats = document.querySelectorAll('.hero-stat-number');
    let animated = false;

    function animateStats() {
        if (animated) return;

        const heroSection = document.querySelector('.hero');
        const rect = heroSection.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;

        if (isVisible) {
            stats.forEach(stat => {
                const finalValue = stat.textContent;
                const hasPlus = finalValue.includes('+');
                const hasPercent = finalValue.includes('%');
                const numericValue = parseInt(finalValue.replace(/[^0-9]/g, ''));

                let currentValue = 0;
                const increment = numericValue / 50;
                const duration = 2000;
                const stepTime = duration / 50;

                const counter = setInterval(() => {
                    currentValue += increment;
                    if (currentValue >= numericValue) {
                        currentValue = numericValue;
                        clearInterval(counter);
                    }
                    
                    let displayValue = Math.floor(currentValue).toString();
                    if (hasPlus) displayValue += '+';
                    if (hasPercent) displayValue += '%';
                    
                    stat.textContent = displayValue;
                }, stepTime);
            });
            
            animated = true;
        }
    }

    window.addEventListener('scroll', animateStats);
    animateStats(); // Check on load
});
