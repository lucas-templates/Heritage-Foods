// Recipe Timeline Animation
document.addEventListener('DOMContentLoaded', function() {
    // Animate timeline items on scroll
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const timelineObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    timelineItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        timelineObserver.observe(item);
    });

    // Ingredient Story Toggle
    const storyButtons = document.querySelectorAll('.btn-story');
    
    storyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const storyId = this.getAttribute('data-story');
            const storyContent = document.getElementById(`story-${storyId}`);
            
            // Close all other stories
            document.querySelectorAll('.story-content').forEach(content => {
                if (content !== storyContent) {
                    content.classList.remove('active');
                }
            });
            
            // Toggle current story
            storyContent.classList.toggle('active');
            
            // Update button text
            if (storyContent.classList.contains('active')) {
                this.textContent = 'Hide Story';
            } else {
                this.textContent = 'Read Story';
            }
        });
    });

    // Smooth scrolling for navigation links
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

    // Animate ingredient cards on scroll
    const cardObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.ingredient-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        cardObserver.observe(card);
    });

    // Hero button click handler
    const exploreButton = document.querySelector('.btn-primary-custom');
    if (exploreButton) {
        exploreButton.addEventListener('click', function() {
            const recipesSection = document.getElementById('recipes');
            if (recipesSection) {
                recipesSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
});

