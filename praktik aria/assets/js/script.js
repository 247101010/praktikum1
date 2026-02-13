// --- MODERN MINIMALIST ANIMATIONS & INTERACTIONS ---

// 1. MOBILE MENU TOGGLE
const navSlide = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger?.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
        burger.classList.toggle('toggle');

        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('nav-active');
            burger.classList.remove('toggle');
        });
    });
};

navSlide();

// 2. SMOOTH SCROLL WITH ACTIVE LINK UPDATE
const smoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    
                    // Close mobile menu if open
                    const nav = document.querySelector('.nav-links');
                    if (nav?.classList.contains('nav-active')) {
                        nav.classList.remove('nav-active');
                        document.querySelector('.burger').classList.remove('toggle');
                    }
                }
            }
        });
    });
};

smoothScroll();

// 3. INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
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

// Observe all sections
document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

// 4. NAVBAR SCROLL EFFECT
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add shadow on scroll
    if (scrollTop > 50) {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.04)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// 5. CARD HOVER ANIMATION
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// 6. SKILL PILL ANIMATION
const skillPills = document.querySelectorAll('.skill-pill');
skillPills.forEach((pill, index) => {
    pill.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s backwards`;
});

// 7. TIMELINE ITEM STAGGER ANIMATION
const timelineItems = document.querySelectorAll('.timeline-item');
timelineItems.forEach((item, index) => {
    item.style.animation = `fadeInUp 0.6s ease ${index * 0.15}s backwards`;
});

// 8. CONTACT CARD ICON BOUNCE
const contactCards = document.querySelectorAll('.contact-card');
contactCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        const icon = card.querySelector('.icon');
        if (icon) {
            icon.style.animation = 'bounce 0.6s ease';
        }
    });
});

@keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
}

// 9. TEXT REVEAL ANIMATION ON SCROLL
const textElements = document.querySelectorAll('.about-text');
const textObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            textObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

textElements.forEach(text => textObserver.observe(text));

// 10. ACTIVE NAV LINK HIGHLIGHT
const highlightNavLink = () => {
    const sections = document.querySelectorAll('.section, .hero');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 60) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active-link');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active-link');
            }
        });
    });
};

highlightNavLink();

// 11. PAGE LOAD ANIMATION
window.addEventListener('load', () => {
    document.body.style.animation = 'fadeIn 0.8s ease';
});

console.log('Modern Minimalist Portfolio Loaded ✨');