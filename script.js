// Smooth scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all elements with fade-in-on-scroll class
document.addEventListener('DOMContentLoaded', () => {
    const scrollElements = document.querySelectorAll('.feature-card, .testimonial-card, .showcase-text, .showcase-image');
    scrollElements.forEach(el => {
        el.classList.add('fade-in-on-scroll');
        observer.observe(el);
    });

    // Top banner close functionality
    const topBanner = document.getElementById('topBanner');
    const closeBannerBtn = document.getElementById('closeBanner');
    const navbar = document.querySelector('.navbar');
    const hero = document.querySelector('.hero');

    if (closeBannerBtn && topBanner) {
        closeBannerBtn.addEventListener('click', () => {
            topBanner.classList.add('hidden');
            navbar.classList.add('no-banner');
            // Adjust hero padding when banner is closed
            if (hero) {
                hero.style.paddingTop = '120px';
            }
            // Save to localStorage so banner stays closed
            localStorage.setItem('bannerClosed', 'true');
        });
    }

    // Check if banner was previously closed
    if (localStorage.getItem('bannerClosed') === 'true' && topBanner && navbar) {
        topBanner.classList.add('hidden');
        navbar.classList.add('no-banner');
        if (hero) {
            hero.style.paddingTop = '120px';
        }
    }
});

// Mobile navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animate hamburger icon
        const spans = navToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translateY(8px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const topBanner = document.getElementById('topBanner');
            const bannerHeight = topBanner && !topBanner.classList.contains('hidden') ? 44 : 0;
            const offsetTop = target.offsetTop - 70 - bannerHeight; // Account for fixed navbar and banner
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar stays black (no background change on scroll)
// Removed the scroll-based background change since navbar is now solid black

// Parallax effect for hero image
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image');
    if (heroImage && scrolled < window.innerHeight) {
        heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroImage.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
    }
});

// Add hover effect to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

