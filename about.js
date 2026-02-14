// ================= FIXED NAVBAR SCROLL EFFECT =================
// FIXED: Properly targeting the navbar and handling scroll
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('mainNavbar');
    const spacer = document.querySelector('.navbar-spacer');

    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Debug: Log scroll position (remove in production)
    // console.log('Scroll Y:', window.scrollY);
});

// Add active class to nav links on click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function () {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// Add hover effect to cart icon
const cartIcon = document.querySelector('.fa-shopping-bag').parentElement;
cartIcon.addEventListener('mouseenter', () => {
    gsap.to(cartIcon, { scale: 1.1, duration: 0.3 });
});

cartIcon.addEventListener('mouseleave', () => {
    gsap.to(cartIcon, { scale: 1, duration: 0.3 });
});

gsap.registerPlugin(ScrollTrigger);

// Hero Parallax
gsap.to(".about-hero", {
    backgroundPosition: "50% 100%",
    ease: "none",
    scrollTrigger: {
        trigger: ".about-hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});

// Mission/Vision Cards Stagger
gsap.from(".mv-card", {
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    scrollTrigger: {
        trigger: ".mv-card",
        start: "top 85%",
    }
});

// Timeline Animation - Fixed
const timelineContainers = document.querySelectorAll(".timeline-container");

timelineContainers.forEach((container, index) => {
    // Set initial state
    gsap.set(container, {
        opacity: 0,
        x: index % 2 === 0 ? -50 : 50,
        y: 20
    });

    // Animate in
    gsap.to(container, {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.8,
        delay: index * 0.2,
        ease: "power3.out",
        scrollTrigger: {
            trigger: container,
            start: "top 85%",
            toggleActions: "play none none reverse"
        }
    });
});

// Bento Grid Items
gsap.from(".bento-item", {
    scale: 0.9,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    scrollTrigger: {
        trigger: ".bento-grid",
        start: "top 80%",
    }
});

// Core Values Flip
gsap.from(".value-card", {
    rotationX: 90,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    scrollTrigger: {
        trigger: ".value-card",
        start: "top 85%",
    }
});

// Smooth scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Show/hide back to top button based on scroll
window.addEventListener('scroll', function () {
    const backToTop = document.querySelector('.back-to-top');
    if (window.pageYOffset > 300) {
        backToTop.style.opacity = '1';
        backToTop.style.visibility = 'visible';
    } else {
        backToTop.style.opacity = '0';
        backToTop.style.visibility = 'hidden';
    }
});

// Initialize button as hidden
document.addEventListener('DOMContentLoaded', function () {
    const backToTop = document.querySelector('.back-to-top');
    backToTop.style.opacity = '0';
    backToTop.style.visibility = 'hidden';
    backToTop.style.transition = 'opacity 0.3s, visibility 0.3s';
});