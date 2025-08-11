// Pet Waala Application JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // Modal functionality
    const modal = document.getElementById('demoModal');
    const bookDemoBtn = document.getElementById('bookDemoBtn');
    const closeModalBtn = document.getElementById('closeModal');
    const modalBackdrop = document.querySelector('.modal-backdrop');

    // Open modal
    bookDemoBtn.addEventListener('click', function() {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    });

    // Close modal functions
    function closeModal() {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }

    closeModalBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);

    // Close modal on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });

    // Feature card interactions
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('click', function() {
            const feature = this.dataset.feature;
            showFeatureDetails(feature);
        });
    });

    function showFeatureDetails(feature) {
        // Add a subtle animation to show interaction
        const card = document.querySelector(`[data-feature="${feature}"]`);
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = '';
        }, 150);

        // Show feature-specific information (simulated)
        console.log(`Loading details for: ${feature}`);
        
        // In a real app, this would navigate to feature details or show more info
        alert(`Loading ${feature} service details...`);
    }

    // Demo form submission
    const demoForm = document.getElementById('demoForm');
    
    demoForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Show loading state
        submitBtn.textContent = 'Scheduling...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            alert('Demo scheduled successfully! We will contact you soon.');
            closeModal();
            demoForm.reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Show loading state
        submitBtn.textContent = 'Submitting...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            alert('Thank you for your inquiry! We will get back to you within 24 hours.');
            contactForm.reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Emergency button handlers
    const emergencyBtns = document.querySelectorAll('.emergency-btn');
    
    emergencyBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent card click
            
            const isAmbulance = this.textContent.includes('1962');
            
            if (isAmbulance) {
                if (confirm('This will connect you to emergency services (1962). Do you want to proceed?')) {
                    // In a real app, this would make the emergency call
                    alert('Connecting to emergency ambulance service...');
                }
            } else {
                // Emergency vet call
                showEmergencyVetModal();
            }
        });
    });

    function showEmergencyVetModal() {
        // Create a simple emergency vet modal
        const emergencyModal = document.createElement('div');
        emergencyModal.className = 'modal';
        emergencyModal.innerHTML = `
            <div class="modal-backdrop"></div>
            <div class="modal-content">
                <div class="modal-header">
                    <h3>🚨 Emergency Vet Call</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <p><strong>Available 24/7 Emergency Vets:</strong></p>
                    <div style="margin: 16px 0;">
                        <div style="padding: 12px; border: 1px solid var(--color-success); border-radius: 8px; margin-bottom: 8px;">
                            <strong>Dr. Sharma (Online Now)</strong><br>
                            Experience: 12 years | Rating: 4.9/5<br>
                            <button class="btn btn--primary btn--sm" style="margin-top: 8px;">Connect Now - ₹299</button>
                        </div>
                        <div style="padding: 12px; border: 1px solid var(--color-success); border-radius: 8px;">
                            <strong>Dr. Patel (Online Now)</strong><br>
                            Experience: 8 years | Rating: 4.8/5<br>
                            <button class="btn btn--primary btn--sm" style="margin-top: 8px;">Connect Now - ₹399</button>
                        </div>
                    </div>
                    <p style="font-size: 12px; color: var(--color-text-secondary);">
                        * Emergency consultation includes initial diagnosis and prescription
                    </p>
                </div>
            </div>
        `;
        
        document.body.appendChild(emergencyModal);
        document.body.style.overflow = 'hidden';
        
        // Close functionality
        const closeBtn = emergencyModal.querySelector('.modal-close');
        const backdrop = emergencyModal.querySelector('.modal-backdrop');
        
        function closeEmergencyModal() {
            document.body.removeChild(emergencyModal);
            document.body.style.overflow = 'auto';
        }
        
        closeBtn.addEventListener('click', closeEmergencyModal);
        backdrop.addEventListener('click', closeEmergencyModal);
        
        // Connect buttons
        const connectBtns = emergencyModal.querySelectorAll('.btn--primary');
        connectBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                alert('Connecting to veterinarian...');
                closeEmergencyModal();
            });
        });
    }

    // Feature booking buttons
    const bookingBtns = document.querySelectorAll('.feature-card .btn--primary:not(.emergency-btn)');
    
    bookingBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent card click
            
            const originalText = this.textContent;
            
            // Show loading state
            this.textContent = 'Loading...';
            this.disabled = true;
            
            setTimeout(() => {
                const service = this.closest('.feature-card').querySelector('h3').textContent;
                alert(`Redirecting to ${service} booking page...`);
                
                // Reset button
                this.textContent = originalText;
                this.disabled = false;
            }, 1000);
        });
    });

    // Social sharing functionality
    const socialLinks = document.querySelectorAll('.social-links a');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const platform = this.textContent.toLowerCase();
            const url = window.location.href;
            const text = 'Check out Pet Waala - India\'s Complete Pet Care Super App!';
            
            let shareUrl = '';
            
            switch(platform) {
                case 'facebook':
                    shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
                    break;
                case 'twitter':
                    shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
                    break;
                case 'instagram':
                    // Instagram doesn't support direct sharing, so just show a message
                    alert('Follow us on Instagram @petwaala for daily pet care tips!');
                    return;
            }
            
            if (shareUrl) {
                window.open(shareUrl, '_blank', 'width=600,height=400');
            }
        });
    });

    // Add scroll-based animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    const animateElements = document.querySelectorAll('.feature-card, .insight-card, .revenue-card, .roadmap-phase');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Download app buttons
    const downloadBtns = document.querySelectorAll('.app-download .btn');
    
    downloadBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const platform = this.textContent.includes('iOS') ? 'iOS' : 'Android';
            alert(`${platform} app will be available soon! We'll notify you when it's ready.`);
        });
    });

    // Add a simple search functionality (if needed)
    function searchFeatures(query) {
        const features = document.querySelectorAll('.feature-card');
        const searchQuery = query.toLowerCase();
        
        features.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const description = card.querySelector('p').textContent.toLowerCase();
            
            if (title.includes(searchQuery) || description.includes(searchQuery)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    }

    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K to focus search (if search is added later)
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            // Focus search input if available
        }
        
        // Quick emergency access with Ctrl/Cmd + E
        if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
            e.preventDefault();
            const emergencyCard = document.querySelector('[data-feature="emergency_vet"]');
            if (emergencyCard) {
                emergencyCard.scrollIntoView({ behavior: 'smooth' });
                emergencyCard.querySelector('.emergency-btn').focus();
            }
        }
    });

    console.log('Pet Waala application initialized successfully! 🐾');
});