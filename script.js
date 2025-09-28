// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// Smooth scrolling with Lenis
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

// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    easing: 'ease-out-cubic',
    once: true,
    offset: 100,
});

// Global Variables
let isLoaded = false;
const tl = gsap.timeline();

// Loading Screen Animation
class LoadingScreen {
    constructor() {
        this.loader = document.getElementById('loader');
        this.init();
    }

    init() {
        // Loading progress animation
        gsap.to('.loader-progress', {
            width: '100%',
            duration: 2,
            ease: 'power2.inOut',
            onComplete: () => {
                setTimeout(() => this.hideLoader(), 500);
            }
        });
    }

    hideLoader() {
        gsap.to(this.loader, {
            opacity: 0,
            duration: 0.8,
            ease: 'power2.inOut',
            onComplete: () => {
                this.loader.classList.add('hidden');
                this.onLoadComplete();
            }
        });
    }

    onLoadComplete() {
        isLoaded = true;
        document.body.classList.add('loaded');
        
        // Show navigation after loading
        const navbar = document.getElementById('navbar');
        gsap.to(navbar, {
            y: 0,
            duration: 0.8,
            delay: 0.3,
            ease: 'power2.out'
        });
        navbar.classList.add('visible');

        // Initialize page animations
        initializeAnimations();
        initializeInteractions();
    }
}

// Navigation Controller
class Navigation {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupScrollBehavior();
        this.setupActiveLinks();
    }

    setupEventListeners() {
        // Mobile menu toggle
        this.hamburger.addEventListener('click', () => {
            this.hamburger.classList.toggle('active');
            this.navMenu.classList.toggle('active');
        });

        // Close mobile menu on link click
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.hamburger.classList.remove('active');
                this.navMenu.classList.remove('active');
            });
        });
    }

    setupScrollBehavior() {
        let lastScrollTop = 0;
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                // Scrolling down
                gsap.to(this.navbar, {
                    y: -80,
                    duration: 0.3,
                    ease: 'power2.inOut'
                });
            } else {
                // Scrolling up
                gsap.to(this.navbar, {
                    y: 0,
                    duration: 0.3,
                    ease: 'power2.inOut'
                });
            }
            
            lastScrollTop = scrollTop;
        });
    }

    setupActiveLinks() {
        const sections = document.querySelectorAll('section[id]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.navLinks.forEach(link => link.classList.remove('active'));
                    const activeLink = document.querySelector(`[href="#${entry.target.id}"]`);
                    if (activeLink) activeLink.classList.add('active');
                }
            });
        }, {
            threshold: 0.3
        });

        sections.forEach(section => observer.observe(section));
    }
}

// Hero Section Animations
class HeroAnimations {
    constructor() {
        this.heroSection = document.querySelector('.hero');
        this.exploreBtn = document.getElementById('explore-btn');
        
        this.init();
    }

    init() {
        this.setupParallax();
        this.setupInteractions();
    }

    setupParallax() {
        const heroVideo = document.querySelector('.hero-video');
        
        gsap.to(heroVideo, {
            yPercent: -50,
            ease: 'none',
            scrollTrigger: {
                trigger: this.heroSection,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });
    }

    setupInteractions() {
        this.exploreBtn.addEventListener('click', (e) => {
            e.preventDefault();
            lenis.scrollTo('#intro', { duration: 2 });
        });

        // Floating animation for scroll indicator
        gsap.to('.scroll-line', {
            scaleY: 0.5,
            yoyo: true,
            repeat: -1,
            duration: 1.5,
            ease: 'power2.inOut'
        });
    }
}

// Timeline Animation Controller
class TimelineController {
    constructor() {
        this.timeline = document.querySelector('.timeline');
        this.timelineItems = document.querySelectorAll('.timeline-item');
        
        this.init();
    }

    init() {
        this.animateTimelineItems();
    }

    animateTimelineItems() {
        this.timelineItems.forEach((item, index) => {
            gsap.fromTo(item, 
                {
                    opacity: 0,
                    y: 50
                },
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
    }
}

// Attraction Cards Controller
class AttractionCards {
    constructor() {
        this.cards = document.querySelectorAll('.attraction-card');
        this.init();
    }

    init() {
        this.setupHoverEffects();
        this.setupClickHandlers();
    }

    setupHoverEffects() {
        this.cards.forEach(card => {
            const image = card.querySelector('.card-image img');
            const button = card.querySelector('.card-btn');

            card.addEventListener('mouseenter', () => {
                gsap.to(image, {
                    scale: 1.1,
                    duration: 0.6,
                    ease: 'power2.out'
                });
                
                gsap.to(button, {
                    y: -3,
                    boxShadow: '0 15px 35px rgba(212, 172, 13, 0.4)',
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });

            card.addEventListener('mouseleave', () => {
                gsap.to(image, {
                    scale: 1,
                    duration: 0.6,
                    ease: 'power2.out'
                });
                
                gsap.to(button, {
                    y: 0,
                    boxShadow: '0 8px 20px rgba(212, 172, 13, 0.3)',
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });
        });
    }

    setupClickHandlers() {
        this.cards.forEach(card => {
            const button = card.querySelector('.card-btn');
            const attractionType = card.dataset.attraction;

            button.addEventListener('click', () => {
                this.showAttractionDetails(attractionType);
            });
        });
    }

    showAttractionDetails(attraction) {
        const details = this.getAttractionDetails(attraction);
        
        // Create modal or show detailed information
        this.createModal(details);
    }

    createModal(details) {
        const modalHTML = `
            <div class="modal-overlay" id="attraction-modal">
                <div class="modal-content">
                    <button class="modal-close">&times;</button>
                    <h2>${details.title}</h2>
                    <img src="${details.image}" alt="${details.title}" class="modal-image">
                    <p>${details.description}</p>
                    <div class="modal-features">
                        ${details.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        const modal = document.getElementById('attraction-modal');
        const closeBtn = modal.querySelector('.modal-close');

        // Animate modal appearance
        gsap.fromTo(modal, 
            { opacity: 0 },
            { opacity: 1, duration: 0.3 }
        );
        
        gsap.fromTo(modal.querySelector('.modal-content'),
            { scale: 0.8, y: 50 },
            { scale: 1, y: 0, duration: 0.4, ease: 'back.out(1.7)' }
        );

        // Close modal handlers
        closeBtn.addEventListener('click', () => this.closeModal(modal));
        modal.addEventListener('click', (e) => {
            if (e.target === modal) this.closeModal(modal);
        });
    }

    closeModal(modal) {
        gsap.to(modal, {
            opacity: 0,
            duration: 0.3,
            onComplete: () => modal.remove()
        });
    }

    getAttractionDetails(attraction) {
        const details = {
            croisette: {
                title: 'La Croisette',
                image: 'https://images.unsplash.com/photo-1568849676085-51415703900f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                description: 'The Boulevard de la Croisette is more than just a street; it is the veritable heart of Cannes, a 3-kilometer arc of pine- and palm-shaded pavement that separates the city from the azure Mediterranean. A walk along its length is an essential Cannes experience, a journey through the history of luxury and the pinnacle of Riviera life.',
                features: ['Luxury Hotels', 'Designer Boutiques', 'Private Beaches', 'Promenade Walk']
            },
            palais: {
                title: 'Palais des Festivals',
                image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                description: 'This modern glass-and-steel structure, opened in 1982, is the epicenter of the city\'s event-driven economy. Its most famous feature is the grand staircase of 24 steps, which, when covered by the iconic red carpet each May, becomes one of the most photographed thresholds in the world.',
                features: ['Film Festival', 'Red Carpet Steps', 'Conference Center', 'Walk of Fame']
            },
            lesuquet: {
                title: 'Le Suquet',
                image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                description: 'Rising steeply behind the Vieux Port is Le Suquet, the city\'s historic heart and its most profound contrast to the modern glamour of La Croisette. To climb its winding, cobbled lanes is to step back in time, away from the grand stage of the promenade and into the authentic, atmospheric "backstage" of Cannes.',
                features: ['Medieval Castle', 'Historic Streets', 'Panoramic Views', 'Authentic Restaurants']
            }
        };

        return details[attraction] || {};
    }
}

// Parallax Controller for Hidden Gems Section
class ParallaxController {
    constructor() {
        this.parallaxElements = document.querySelectorAll('.parallax-img');
        this.init();
    }

    init() {
        this.parallaxElements.forEach(element => {
            gsap.to(element, {
                yPercent: -30,
                ease: 'none',
                scrollTrigger: {
                    trigger: element.parentElement,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1
                }
            });
        });
    }
}

// Interactive Map Controller
class InteractiveMap {
    constructor() {
        this.mapLocations = document.querySelectorAll('.map-location');
        this.locationInfo = document.getElementById('location-info');
        
        this.init();
    }

    init() {
        this.setupMapInteractions();
        this.animateMapElements();
    }

    setupMapInteractions() {
        this.mapLocations.forEach(location => {
            location.addEventListener('click', () => {
                const locationType = location.dataset.location;
                this.updateLocationInfo(locationType);
                this.highlightLocation(location);
            });

            location.addEventListener('mouseenter', () => {
                gsap.to(location, {
                    scale: 1.1,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });

            location.addEventListener('mouseleave', () => {
                gsap.to(location, {
                    scale: 1,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });
        });
    }

    animateMapElements() {
        // Pulse animation for map locations
        this.mapLocations.forEach((location, index) => {
            gsap.to(location, {
                scale: 1.05,
                yoyo: true,
                repeat: -1,
                duration: 2 + index * 0.3,
                ease: 'power2.inOut'
            });
        });
    }

    highlightLocation(selectedLocation) {
        // Remove previous highlights
        this.mapLocations.forEach(location => {
            gsap.to(location, {
                opacity: 0.6,
                duration: 0.3
            });
        });

        // Highlight selected location
        gsap.to(selectedLocation, {
            opacity: 1,
            scale: 1.2,
            duration: 0.3,
            ease: 'back.out(1.7)'
        });
    }

    updateLocationInfo(locationType) {
        const locationDetails = this.getLocationDetails(locationType);
        
        // Animate info panel update
        gsap.to(this.locationInfo, {
            opacity: 0,
            y: 20,
            duration: 0.3,
            onComplete: () => {
                this.locationInfo.innerHTML = `
                    <h3>${locationDetails.title}</h3>
                    <p>${locationDetails.description}</p>
                    <div class="location-features">
                        ${locationDetails.features.map(feature => `<span class="feature-badge">${feature}</span>`).join('')}
                    </div>
                `;
                
                gsap.to(this.locationInfo, {
                    opacity: 1,
                    y: 0,
                    duration: 0.3
                });
            }
        });
    }

    getLocationDetails(location) {
        const details = {
            croisette: {
                title: 'La Croisette Boulevard',
                description: 'The famous 3-kilometer promenade lined with luxury hotels, designer boutiques, and pristine beaches. Walk in the footsteps of celebrities and enjoy the Mediterranean glamour.',
                features: ['Luxury Shopping', 'Beach Clubs', 'Palace Hotels', 'Palm Tree Promenade']
            },
            palais: {
                title: 'Palais des Festivals',
                description: 'The heart of the Cannes Film Festival, featuring the iconic red carpet steps and hosting major international events throughout the year.',
                features: ['Film Festival', 'Red Carpet', 'Conference Center', 'Celebrity Handprints']
            },
            suquet: {
                title: 'Le Suquet Historic District',
                description: 'The old town of Cannes, perched on a hill overlooking the bay. Discover medieval streets, the castle museum, and authentic Provençal restaurants.',
                features: ['Medieval Castle', 'Panoramic Views', 'Historic Streets', 'Local Restaurants']
            },
            lerins: {
                title: 'Lérins Islands',
                description: 'Two peaceful islands just 15 minutes by ferry from Cannes. Visit the monastery, explore nature trails, and discover the underwater museum.',
                features: ['Monastery', 'Nature Trails', 'Underwater Museum', 'Wine Tasting']
            }
        };

        return details[location] || {
            title: 'Discover Cannes',
            description: 'Click on any location to learn more about the attractions and experiences awaiting you in this glamorous French Riviera destination.',
            features: []
        };
    }
}

// Itinerary Tab Controller
class ItineraryTabs {
    constructor() {
        this.tabButtons = document.querySelectorAll('.tab-btn');
        this.tabContents = document.querySelectorAll('.tab-content');
        
        this.init();
    }

    init() {
        this.tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetTab = button.dataset.tab;
                this.switchTab(targetTab, button);
            });
        });
    }

    switchTab(targetTab, activeButton) {
        // Remove active classes
        this.tabButtons.forEach(btn => btn.classList.remove('active'));
        this.tabContents.forEach(content => content.classList.remove('active'));

        // Add active class to clicked button
        activeButton.classList.add('active');

        // Show target content with animation
        const targetContent = document.getElementById(targetTab);
        
        gsap.fromTo(targetContent,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
        );
        
        targetContent.classList.add('active');
    }
}

// Text Animation Controller
class TextAnimations {
    constructor() {
        this.init();
    }

    init() {
        this.setupCounters();
        this.setupTextReveals();
        this.setupTypewriterEffects();
    }

    setupCounters() {
        // Could be used for statistics if needed
        const counters = document.querySelectorAll('[data-count]');
        
        counters.forEach(counter => {
            const target = parseInt(counter.dataset.count);
            
            ScrollTrigger.create({
                trigger: counter,
                start: 'top 80%',
                onEnter: () => {
                    gsap.to({ val: 0 }, {
                        val: target,
                        duration: 2,
                        ease: 'power2.out',
                        onUpdate: function() {
                            counter.textContent = Math.floor(this.targets()[0].val);
                        }
                    });
                }
            });
        });
    }

    setupTextReveals() {
        const textElements = document.querySelectorAll('.intro-paragraph, .timeline-content p, .gem-item p');
        
        textElements.forEach(element => {
            gsap.fromTo(element,
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    scrollTrigger: {
                        trigger: element,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });
    }

    setupTypewriterEffects() {
        // Typewriter effect for hero subtitle
        const heroSubtitle = document.querySelector('.hero-subtitle');
        if (heroSubtitle) {
            const text = heroSubtitle.textContent;
            heroSubtitle.textContent = '';
            
            gsap.to(heroSubtitle, {
                duration: 2,
                delay: 3,
                text: text,
                ease: 'none'
            });
        }
    }
}

// Page Transitions with Barba.js
class PageTransitions {
    constructor() {
        this.init();
    }

    init() {
        barba.init({
            views: [{
                namespace: 'home',
                afterEnter: () => {
                    // Re-initialize animations for new content
                    this.refreshAnimations();
                }
            }],
            transitions: [{
                name: 'default-transition',
                leave(data) {
                    return gsap.to(data.current.container, {
                        opacity: 0,
                        y: -50,
                        duration: 0.5,
                        ease: 'power2.inOut'
                    });
                },
                enter(data) {
                    return gsap.fromTo(data.next.container,
                        { opacity: 0, y: 50 },
                        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.inOut' }
                    );
                }
            }]
        });
    }

    refreshAnimations() {
        // Refresh ScrollTrigger after page transition
        ScrollTrigger.refresh();
        
        // Re-initialize AOS
        AOS.refresh();
    }
}

// Scroll-based animations
class ScrollAnimations {
    constructor() {
        this.init();
    }

    init() {
        this.setupGalleryAnimations();
        this.setupStaggeredAnimations();
        this.setupScaleAnimations();
    }

    setupGalleryAnimations() {
        const galleryItems = document.querySelectorAll('.attraction-card, .dish-card, .gem-item');
        
        galleryItems.forEach((item, index) => {
            gsap.fromTo(item,
                { opacity: 0, y: 50, scale: 0.9 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: 'back.out(1.7)',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });
    }

    setupStaggeredAnimations() {
        // Staggered animation for day cards
        const dayCards = document.querySelectorAll('.day-card');
        
        ScrollTrigger.batch(dayCards, {
            onEnter: (elements) => {
                gsap.fromTo(elements,
                    { opacity: 0, y: 60 },
                    { 
                        opacity: 1, 
                        y: 0, 
                        stagger: 0.15, 
                        duration: 0.6, 
                        ease: 'power2.out' 
                    }
                );
            },
            once: true
        });
    }

    setupScaleAnimations() {
        const scaleElements = document.querySelectorAll('.market-content, .location-info');
        
        scaleElements.forEach(element => {
            gsap.fromTo(element,
                { scale: 0.8, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: element,
                        start: 'top 75%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });
    }
}

// Performance and Utilities
class Performance {
    constructor() {
        this.init();
    }

    init() {
        this.optimizeImages();
        this.setupIntersectionObserver();
        this.preloadCriticalResources();
    }

    optimizeImages() {
        const images = document.querySelectorAll('img[loading="lazy"]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src; // Trigger loading
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    setupIntersectionObserver() {
        // Optimize animations to run only when elements are visible
        const animateElements = document.querySelectorAll('[data-animate]');
        
        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, { threshold: 0.1 });

        animateElements.forEach(element => animationObserver.observe(element));
    }

    preloadCriticalResources() {
        // Preload critical images
        const criticalImages = [
            'https://images.unsplash.com/photo-1551854897-7eb3a477a928?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1568849676085-51415703900f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
        ];

        criticalImages.forEach(src => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = src;
            document.head.appendChild(link);
        });
    }
}

// Easter Eggs and Special Effects
class SpecialEffects {
    constructor() {
        this.init();
    }

    init() {
        this.setupParticleEffects();
        this.setupColorTransitions();
        this.setupHoverMagnification();
    }

    setupParticleEffects() {
        // Add subtle floating particles on hero section
        const hero = document.querySelector('.hero');
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: rgba(244, 197, 66, 0.3);
                border-radius: 50%;
                pointer-events: none;
                z-index: 1;
            `;
            
            hero.appendChild(particle);
            
            gsap.set(particle, {
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
            });
            
            gsap.to(particle, {
                y: '-=100vh',
                opacity: 0,
                duration: Math.random() * 10 + 5,
                repeat: -1,
                ease: 'none',
                delay: Math.random() * 5
            });
        }
    }

    setupColorTransitions() {
        // Dynamic color transitions based on scroll position
        ScrollTrigger.create({
            trigger: '.hidden-gems-section',
            start: 'top center',
            end: 'bottom center',
            onEnter: () => {
                gsap.to('body', {
                    '--primary-gold': '#e74c3c',
                    duration: 1
                });
            },
            onLeave: () => {
                gsap.to('body', {
                    '--primary-gold': '#d4ac0d',
                    duration: 1
                });
            }
        });
    }

    setupHoverMagnification() {
        const images = document.querySelectorAll('.card-image img, .intro-image img');
        
        images.forEach(img => {
            img.addEventListener('mouseenter', () => {
                gsap.to(img, {
                    scale: 1.05,
                    filter: 'brightness(1.1)',
                    duration: 0.4,
                    ease: 'power2.out'
                });
            });

            img.addEventListener('mouseleave', () => {
                gsap.to(img, {
                    scale: 1,
                    filter: 'brightness(1)',
                    duration: 0.4,
                    ease: 'power2.out'
                });
            });
        });
    }
}

// Main initialization function
function initializeAnimations() {
    // Initialize all animation controllers
    new HeroAnimations();
    new TimelineController();
    new ParallaxController();
    new ScrollAnimations();
    new TextAnimations();
    new SpecialEffects();
}

function initializeInteractions() {
    // Initialize all interactive controllers
    new Navigation();
    new AttractionCards();
    new InteractiveMap();
    new ItineraryTabs();
    new Performance();
}

// Add custom styles for dynamically created elements
function addCustomStyles() {
    const styles = `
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
        }

        .modal-content {
            background: var(--soft-white);
            border-radius: var(--border-radius);
            padding: 3rem;
            max-width: 600px;
            max-height: 80vh;
            overflow-y: auto;
            position: relative;
            box-shadow: var(--shadow-hover);
        }

        .modal-close {
            position: absolute;
            top: 1rem;
            right: 1.5rem;
            background: none;
            border: none;
            font-size: 2rem;
            cursor: pointer;
            color: var(--text-light);
            transition: var(--transition);
        }

        .modal-close:hover {
            color: var(--primary-gold);
        }

        .modal-image {
            width: 100%;
            height: 250px;
            object-fit: cover;
            border-radius: var(--border-radius);
            margin: 1rem 0;
        }

        .modal-features {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-top: 1.5rem;
        }

        .feature-tag {
            background: var(--primary-gold);
            color: var(--soft-white);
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
            background: var(--light-gold);
            color: var(--charcoal);
            padding: 0.25rem 0.6rem;
            border-radius: 12px;
            font-size: 0.8rem;
            font-weight: 500;
        }

        .particle {
            animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
        }

        @media (max-width: 768px) {
            .modal-content {
                padding: 2rem;
                margin: 1rem;
                max-height: 70vh;
            }
            
            .modal-features {
                justify-content: center;
            }
        }
        </style>
    `;
    document.head.insertAdjacentHTML('beforeend', styles);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Add custom styles
    addCustomStyles();
    
    // Initialize loading screen
    new LoadingScreen();
    
    // Initialize page transitions
    new PageTransitions();
});

// Handle window resize
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            lenis.scrollTo(target, { duration: 1.5 });
        }
    });
});

// Export for potential external use
window.CannesApp = {
    lenis,
    gsap,
    ScrollTrigger,
    reinitializeAnimations: () => {
        ScrollTrigger.refresh();
        AOS.refresh();
    }
};