// Global language state
let currentLanguage = 'en';

// Advanced preloader controller
class AdvancedPreloader {
    constructor() {
        this.loader = document.getElementById('loader');
        this.progressBar = document.querySelector('.loader-progress');
        this.progressGlow = document.querySelector('.loader-glow');
        this.percentage = document.querySelector('.loader-percentage');
        this.status = document.querySelector('.loader-status');
        this.progress = 0;
        this.loadingSteps = [
            { text: 'Initializing...', progress: 10 },
            { text: 'Loading Libraries...', progress: 30 },
            { text: 'Preparing Experience...', progress: 60 },
            { text: 'Almost Ready...', progress: 90 },
            { text: 'Welcome to Cannes!', progress: 100 }
        ];
        this.currentStep = 0;
        
        this.init();
    }
    
    init() {
        this.startLoading();
    }
    
    startLoading() {
        // Animate progress through steps
        this.loadingSteps.forEach((step, index) => {
            setTimeout(() => {
                this.updateProgress(step.progress, step.text);
                
                if (index === this.loadingSteps.length - 1) {
                    setTimeout(() => this.completeLoading(), 800);
                }
            }, index * 800);
        });
    }
    
    updateProgress(targetProgress, statusText) {
        // Animate progress bar
        const duration = 600;
        const startProgress = this.progress;
        const startTime = Date.now();
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const currentProgress = startProgress + (targetProgress - startProgress) * this.easeOutCubic(progress);
            
            this.progress = currentProgress;
            this.progressBar.style.width = `${currentProgress}%`;
            this.percentage.textContent = `${Math.round(currentProgress)}%`;
            
            // Show glow effect when progress is moving
            if (progress < 1) {
                this.progressGlow.style.opacity = '1';
                requestAnimationFrame(animate);
            } else {
                this.progressGlow.style.opacity = '0';
            }
        };
        
        animate();
        
        // Update status text with translation
        this.updateStatusText(statusText);
    }
    
    updateStatusText(text) {
        this.status.style.opacity = '0';
        setTimeout(() => {
            this.status.textContent = text;
            this.status.style.opacity = '1';
        }, 200);
    }
    
    completeLoading() {
        // Add hiding class for transition
        this.loader.classList.add('hiding');
        
        setTimeout(() => {
            this.loader.style.opacity = '0';
            setTimeout(() => {
                this.loader.style.display = 'none';
                this.onLoadComplete();
            }, 1000);
        }, 1000);
    }
    
    onLoadComplete() {
        document.body.classList.add('loaded');
        
        // Show navigation
        const navbar = document.getElementById('navbar');
        if (navbar) {
            navbar.classList.add('visible');
            navbar.style.transform = 'translateY(0)';
        }
        
        // Initialize all functionality
        initializeBasic();
        initializeLibraries();
        
        // Initialize language toggle after preloader
        setTimeout(() => {
            initializeLanguageToggle();
        }, 500);
    }
    
    easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }
}

// Simple Language Toggle Function
function initializeLanguageToggle() {
    let currentLang = 'en';
    
    function toggleLanguage() {
        console.log('Language toggle clicked, current:', currentLang);
        currentLang = currentLang === 'en' ? 'fr' : 'en';
        console.log('New language:', currentLang);
        
        // Update button appearance
        updateToggleButton();
        
        // Update all translatable elements
        updateAllTranslations();
        
        // Add visual feedback
        addToggleAnimation();
    }
    
    function updateToggleButton() {
        const button = document.getElementById('lang-toggle');
        if (!button) {
            console.warn('Language toggle button not found');
            return;
        }
        
        const flagSpan = button.querySelector('.lang-flag');
        const textSpan = button.querySelector('.lang-text');
        
        if (flagSpan && textSpan) {
            if (currentLang === 'fr') {
                flagSpan.textContent = '🇬🇧';
                textSpan.textContent = 'EN';
                button.setAttribute('title', 'Switch to English');
            } else {
                flagSpan.textContent = '🇫🇷';
                textSpan.textContent = 'FR';
                button.setAttribute('title', 'Passer au français');
            }
            console.log('Button updated successfully');
        } else {
            console.error('Flag span or text span not found in button');
        }
    }
    
    function updateAllTranslations() {
        const translatableElements = document.querySelectorAll('[data-en][data-fr]');
        console.log('Found', translatableElements.length, 'translatable elements');
        
        translatableElements.forEach(element => {
            const enText = element.getAttribute('data-en');
            const frText = element.getAttribute('data-fr');
            
            if (enText && frText) {
                // Animate text change
                element.style.transition = 'opacity 0.3s ease';
                element.style.opacity = '0';
                
                setTimeout(() => {
                    element.textContent = currentLang === 'en' ? enText : frText;
                    element.style.opacity = '1';
                }, 150);
            }
        });
    }
    
    function addToggleAnimation() {
        const button = document.getElementById('lang-toggle');
        if (button) {
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 150);
        }
    }
    
    // Initialize the toggle button
    function setupToggleButton() {
        const button = document.getElementById('lang-toggle');
        if (button) {
            console.log('Language toggle button found, setting up event listener');
            button.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleLanguage();
            });
            return true;
        }
        return false;
    }
    
    // Try to setup immediately, then retry if needed
    if (!setupToggleButton()) {
        console.log('Button not found immediately, retrying in 1 second...');
        setTimeout(() => {
            if (!setupToggleButton()) {
                console.error('Language toggle button could not be found after retry');
            }
        }, 1000);
    }
}

// Robust initialization with library loading checks
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing advanced preloader...');
    
    // Initialize advanced preloader
    new AdvancedPreloader();
});

function initializeLibraries() {
    // Check if libraries are loaded
    const checkLibraries = () => {
        const libraries = {
            gsap: typeof gsap !== 'undefined',
            barba: typeof barba !== 'undefined',
            lenis: typeof Lenis !== 'undefined',
            aos: typeof AOS !== 'undefined'
        };
        
        console.log('Library status:', libraries);
        return libraries;
    };

    const libs = checkLibraries();
    
    // Initialize advanced features if libraries are loaded
    if (libs.gsap) {
        initializeGSAP();
    } else {
        console.warn('GSAP not loaded, using fallback animations');
        initializeFallbackAnimations();
    }
    
    if (libs.barba) {
        initializeBarba();
    }
    
    if (libs.lenis) {
        initializeLenis();
    } else {
        initializeSmoothScroll();
    }
    
    if (libs.aos) {
        AOS.init({
            duration: 1000,
            easing: 'ease-out-cubic',
            once: true,
            offset: 100,
        });
    }
}

// Basic functionality that always works
function initializeBasic() {
    console.log('Initializing basic functionality...');
    
    // Navigation functionality
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Explore button functionality
    const exploreBtn = document.getElementById('explore-btn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const introSection = document.getElementById('intro');
            if (introSection) {
                introSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Tab functionality for itinerary
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.dataset.tab;
            
            // Remove active classes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class
            button.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // Interactive map functionality
    const mapLocations = document.querySelectorAll('.map-location');
    const locationInfo = document.getElementById('location-info');

    mapLocations.forEach(location => {
        location.addEventListener('click', () => {
            const locationType = location.dataset.location;
            updateLocationInfo(locationType);
        });
    });

    // Attraction cards modal functionality
    const attractionCards = document.querySelectorAll('.attraction-card');
    
    attractionCards.forEach(card => {
        const button = card.querySelector('.card-btn');
        if (button) {
            button.addEventListener('click', () => {
                const attractionType = card.dataset.attraction;
                showAttractionModal(attractionType);
            });
        }
    });
}

// GSAP animations (if GSAP is loaded)
function initializeGSAP() {
    console.log('Initializing GSAP animations...');
    
    if (typeof gsap === 'undefined') return;
    
    // Register plugins if available
    if (typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }
    if (typeof TextPlugin !== 'undefined') {
        gsap.registerPlugin(TextPlugin);
    }

    // Hero animations
    const heroElements = document.querySelectorAll('.title-line');
    heroElements.forEach((element, index) => {
        gsap.fromTo(element, 
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 1, delay: 1.5 + (index * 0.3), ease: 'power2.out' }
        );
    });

    // Subtitle animation
    const subtitle = document.querySelector('.hero-subtitle');
    if (subtitle) {
        gsap.fromTo(subtitle,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1, delay: 2.2, ease: 'power2.out' }
        );
    }

    // Description animation
    const description = document.querySelector('.hero-description');
    if (description) {
        gsap.fromTo(description,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1, delay: 2.5, ease: 'power2.out' }
        );
    }

    // CTA button animation
    const ctaButton = document.querySelector('.hero-cta');
    if (ctaButton) {
        gsap.fromTo(ctaButton,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1, delay: 2.8, ease: 'power2.out' }
        );
    }

    // Scroll indicator animation
    const scrollIndicator = document.querySelector('.hero-scroll');
    if (scrollIndicator) {
        gsap.fromTo(scrollIndicator,
            { opacity: 0 },
            { opacity: 1, duration: 1, delay: 3.5, ease: 'power2.out' }
        );
    }

    // Timeline animations with ScrollTrigger
    if (typeof ScrollTrigger !== 'undefined') {
        const timelineItems = document.querySelectorAll('.timeline-item');
        timelineItems.forEach((item, index) => {
            gsap.fromTo(item,
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    delay: index * 0.2,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });

        // Card animations
        const cards = document.querySelectorAll('.attraction-card, .dish-card, .gem-item');
        cards.forEach((card, index) => {
            gsap.fromTo(card,
                { opacity: 0, y: 50, scale: 0.9 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: 'back.out(1.7)',
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });
    }
}

// Fallback animations (CSS-based)
function initializeFallbackAnimations() {
    console.log('Initializing fallback animations...');
    
    // Add CSS animation classes
    const style = document.createElement('style');
    style.textContent = `
        .fade-in-up {
            animation: fadeInUp 1s ease-out forwards;
        }
        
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
        
        .stagger-delay-1 { animation-delay: 0.1s; }
        .stagger-delay-2 { animation-delay: 0.3s; }
        .stagger-delay-3 { animation-delay: 0.5s; }
        .stagger-delay-4 { animation-delay: 0.7s; }
    `;
    document.head.appendChild(style);

    // Apply animations
    setTimeout(() => {
        const titleLines = document.querySelectorAll('.title-line');
        titleLines.forEach((line, index) => {
            line.classList.add('fade-in-up', `stagger-delay-${index + 1}`);
        });

        const heroElements = document.querySelectorAll('.hero-subtitle, .hero-description, .hero-cta');
        heroElements.forEach((element, index) => {
            setTimeout(() => {
                element.classList.add('fade-in-up');
            }, (index + 2) * 300);
        });
    }, 1500);
}

// Barba.js initialization
function initializeBarba() {
    if (typeof barba === 'undefined') return;
    
    console.log('Initializing Barba.js...');
    
    barba.init({
        views: [{
            namespace: 'home',
            afterEnter: () => {
                if (typeof ScrollTrigger !== 'undefined') {
                    ScrollTrigger.refresh();
                }
                if (typeof AOS !== 'undefined') {
                    AOS.refresh();
                }
            }
        }],
        transitions: [{
            name: 'default-transition',
            leave(data) {
                return new Promise(resolve => {
                    data.current.container.style.opacity = '0';
                    setTimeout(resolve, 300);
                });
            },
            enter(data) {
                return new Promise(resolve => {
                    data.next.container.style.opacity = '0';
                    setTimeout(() => {
                        data.next.container.style.opacity = '1';
                        resolve();
                    }, 100);
                });
            }
        }]
    });
}

// Lenis smooth scrolling
function initializeLenis() {
    if (typeof Lenis === 'undefined') return;
    
    console.log('Initializing Lenis smooth scrolling...');
    
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Store lenis instance globally
    window.lenis = lenis;
}

// Fallback smooth scrolling
function initializeSmoothScroll() {
    console.log('Initializing fallback smooth scrolling...');
    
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
}

// Hide loader function
function hideLoader() {
    console.log('Hiding loader...');
    
    const loader = document.getElementById('loader');
    const navbar = document.getElementById('navbar');
    
    if (loader) {
        // Fade out loader
        loader.style.transition = 'opacity 0.8s ease';
        loader.style.opacity = '0';
        
        setTimeout(() => {
            loader.classList.add('hidden');
            loader.style.display = 'none';
            
            // Show navbar
            if (navbar) {
                navbar.classList.add('visible');
                navbar.style.transform = 'translateY(0)';
            }
            
            // Trigger any initial animations
            document.body.classList.add('loaded');
            
        }, 800);
    }
}

// Utility functions
function updateLocationInfo(locationType) {
    const locationInfo = document.getElementById('location-info');
    if (!locationInfo) return;

    const details = {
        croisette: {
            title: 'La Croisette Boulevard',
            description: 'The famous 3-kilometer promenade lined with luxury hotels, designer boutiques, and pristine beaches.',
            features: ['Luxury Shopping', 'Beach Clubs', 'Palace Hotels', 'Palm Tree Promenade']
        },
        palais: {
            title: 'Palais des Festivals',
            description: 'The heart of the Cannes Film Festival, featuring the iconic red carpet steps.',
            features: ['Film Festival', 'Red Carpet', 'Conference Center', 'Celebrity Handprints']
        },
        suquet: {
            title: 'Le Suquet Historic District',
            description: 'The old town of Cannes, perched on a hill overlooking the bay.',
            features: ['Medieval Castle', 'Panoramic Views', 'Historic Streets', 'Local Restaurants']
        },
        lerins: {
            title: 'Lérins Islands',
            description: 'Two peaceful islands just 15 minutes by ferry from Cannes.',
            features: ['Monastery', 'Nature Trails', 'Underwater Museum', 'Wine Tasting']
        }
    };

    const locationDetails = details[locationType] || {
        title: 'Discover Cannes',
        description: 'Click on any location to learn more about this glamorous destination.',
        features: []
    };

    locationInfo.innerHTML = `
        <h3>${locationDetails.title}</h3>
        <p>${locationDetails.description}</p>
        <div class="location-features">
            ${locationDetails.features.map(feature => `<span class="feature-badge">${feature}</span>`).join('')}
        </div>
    `;
}

function showAttractionModal(attractionType) {
    const details = {
        croisette: {
            title: 'La Croisette',
            image: 'images/la-croisette.jpg',
            description: 'The Boulevard de la Croisette is the veritable heart of Cannes, a 3-kilometer arc of pine- and palm-shaded pavement that separates the city from the azure Mediterranean.',
            features: ['Luxury Hotels', 'Designer Boutiques', 'Private Beaches', 'Promenade Walk']
        },
        palais: {
            title: 'Palais des Festivals',
            image: 'images/palais-festivals.jpg',
            description: 'This modern glass-and-steel structure is the epicenter of the city\'s event-driven economy, featuring the grand staircase of 24 steps.',
            features: ['Film Festival', 'Red Carpet Steps', 'Conference Center', 'Walk of Fame']
        },
        lesuquet: {
            title: 'Le Suquet',
            image: 'images/le-suquet.jpg',
            description: 'The city\'s historic heart rising steeply behind the Vieux Port, offering authentic Provençal atmosphere.',
            features: ['Medieval Castle', 'Historic Streets', 'Panoramic Views', 'Authentic Restaurants']
        }
    };

    const detail = details[attractionType];
    if (!detail) return;

    const modalHTML = `
        <div class="modal-overlay" id="attraction-modal">
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <h2>${detail.title}</h2>
                <img src="${detail.image}" alt="${detail.title}" class="modal-image">
                <p>${detail.description}</p>
                <div class="modal-features">
                    ${detail.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    const modal = document.getElementById('attraction-modal');
    const closeBtn = modal.querySelector('.modal-close');

    // Close modal handlers
    closeBtn.addEventListener('click', () => {
        modal.style.opacity = '0';
        setTimeout(() => modal.remove(), 300);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.opacity = '0';
            setTimeout(() => modal.remove(), 300);
        }
    });
}

// Add modal styles
const modalStyles = `
    <style>
    .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(5px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 1;
        transition: opacity 0.3s ease;
    }

    .modal-content {
        background: var(--soft-white);
        border-radius: var(--border-radius);
        padding: 3rem;
        max-width: 600px;
        max-height: 80vh;
        overflow-y: auto;
        position: relative;
        box-shadow: 0 30px 60px rgba(0, 0, 0, 0.15);
        transform: scale(1);
        transition: transform 0.3s ease;
    }

    .modal-close {
        position: absolute;
        top: 1rem;
        right: 1.5rem;
        background: none;
        border: none;
        font-size: 2rem;
        cursor: pointer;
        color: #718096;
        transition: color 0.3s ease;
    }

    .modal-close:hover {
        color: #d4ac0d;
    }

    .modal-image {
        width: 100%;
        height: 250px;
        object-fit: cover;
        border-radius: 12px;
        margin: 1rem 0;
    }

    .modal-features {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-top: 1.5rem;
    }

    .feature-tag {
        background: #d4ac0d;
        color: #fefefe;
        padding: 0.3rem 0.8rem;
        border-radius: 15px;
        font-size: 0.85rem;
        font-weight: 600;
    }

    .location-features {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-top: 1rem;
    }

    .feature-badge {
        background: #f8dc7c;
        color: #2c3e50;
        padding: 0.25rem 0.6rem;
        border-radius: 12px;
        font-size: 0.8rem;
        font-weight: 500;
    }

    @media (max-width: 768px) {
        .modal-content {
            padding: 2rem;
            margin: 1rem;
            max-height: 70vh;
        }
    }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', modalStyles);

// Navigation scroll behavior
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Scrolling down
        navbar.style.transform = 'translateY(-80px)';
    } else {
        // Scrolling up
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop;
});

console.log('Script loaded successfully!');