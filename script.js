/**
 * ArtisanTable - Modern Artisanal Core Logic
 * Version: 1.0.0
 */

document.addEventListener('DOMContentLoaded', () => {
    ArtisanApp.init();
});

const ArtisanApp = {
    init() {
        this.setupNavigation();
        this.setupScrollAnimations();
        this.setupInteractions();
        this.setupBookingModal();
        console.log("ArtisanTable Interface Initialized.");
    },

    /**
     * Handles sticky header behavior and scroll-based styling
     */
    setupNavigation() {
        const header = document.getElementById('main-nav');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('header-active');
            } else {
                header.classList.remove('header-active');
            }
        });
    },

    /**
     * Scroll Reveal Logic: Makes elements fade in as the user scrolls
     */
    setupScrollAnimations() {
        const revealElements = document.querySelectorAll('.reveal');
        
        const observerOptions = {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        };

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Stop observing once revealed to save resources
                    revealObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealElements.forEach(el => revealObserver.observe(el));
    },

    /**
     * Micro-interactions for buttons and UI elements
     */
    setupInteractions() {
        // Simple FAB (Floating Action Button) Click
        const bookingFab = document.querySelector('.booking-fab');
        if (bookingFab) {
            bookingFab.addEventListener('click', () => {
                // Future: Open a reservation modal
                alert("Reservations feature coming soon!");
            });
        }

        // Add subtle hover sound or haptic feedback logic here in the future
    },

    /**
     * Booking modal: open, close, and basic submit handling
     */
    setupBookingModal() {
        const modal = document.getElementById('booking-modal');
        if (!modal) return;

        const openers = document.querySelectorAll('.booking-trigger');
        const closes = modal.querySelectorAll('[data-close]');
        const panel = modal.querySelector('.modal-panel');
        const form = document.getElementById('booking-form');
        const feedback = document.getElementById('booking-feedback');

        function open() {
            modal.classList.add('open');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }

        function close() {
            modal.classList.remove('open');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }

        openers.forEach(btn => btn.addEventListener('click', (e) => {
            e.preventDefault();
            open();
        }));

        closes.forEach(el => el.addEventListener('click', close));

        modal.addEventListener('click', (e) => {
            if (e.target === modal.querySelector('.modal-overlay')) close();
        });

        // Close on Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('open')) close();
        });

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const data = new FormData(form);
                const payload = Object.fromEntries(data.entries());

                // Basic validation
                if (!payload.name || !payload.email || !payload.date || !payload.time || !payload.party) {
                    feedback.textContent = 'Please complete the required fields.';
                    feedback.classList.remove('hidden');
                    return;
                }

                // Simulate submission
                feedback.textContent = 'Reservation request sent — we will contact you shortly.';
                feedback.classList.remove('hidden');
                console.log('Booking payload:', payload);

                // Close after a short delay
                setTimeout(() => {
                    feedback.classList.add('hidden');
                    form.reset();
                    close();
                }, 1600);
            });
        }
    },

    /**
     * Future Integration Point: Fetching menu from CMS
     * @param {String} category - e.g., 'Seasonal'
     */
    async loadMenuData(category) {
        try {
            // This is where you would call your API: fetch('/api/menu')
            console.log(`Fetching ${category} menu items...`);
        } catch (error) {
            console.error("Menu data could not be loaded", error);
        }
    }
};