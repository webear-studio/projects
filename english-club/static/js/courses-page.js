// Courses Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    const enrollButtons = document.querySelectorAll('.courses-page-card-button');
    const levelTestButton = document.querySelector('.courses-page-cta-button-secondary');

    // Enroll button functionality
    enrollButtons.forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.courses-page-card');
            const courseName = card.querySelector('.courses-page-card-title').textContent;
            
            // Redirect to contact page with course pre-selected
            window.location.href = `index.html#contact?course=${encodeURIComponent(courseName)}`;
        });
    });

    // Level test button functionality
    if (levelTestButton) {
        levelTestButton.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Level test feature coming soon! For now, please contact us to schedule a free assessment.');
        });
    }

    // Animate cards on scroll
    const cards = document.querySelectorAll('.courses-page-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});
