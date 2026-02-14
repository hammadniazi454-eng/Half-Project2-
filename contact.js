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

// ================= FAQ TOGGLE =================
function toggleFaq(element) {
    const faqItem = element.parentElement;
    const isActive = faqItem.classList.contains('active');

    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });

    // Open clicked item if it wasn't active
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// ================= FORM SUBMISSION =================
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // Simulate form submission
    const btn = this.querySelector('.submit-btn');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;

    setTimeout(() => {
        alert(`Thank you ${name}! Your message has been sent successfully. We'll get back to you at ${email} soon.`);
        this.reset();
        btn.innerHTML = originalText;
        btn.disabled = false;
    }, 2000);
});

// ================= BUSINESS HOURS STATUS =================
function updateStatus() {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();

    let isOpen = false;

    // Monday - Friday (1-5): 10 AM - 8 PM
    if (day >= 1 && day <= 5) {
        if (hour >= 10 && hour < 20) isOpen = true;
    }
    // Saturday (6): 11 AM - 9 PM
    else if (day === 6) {
        if (hour >= 11 && hour < 21) isOpen = true;
    }
    // Sunday (0): 12 PM - 6 PM
    else if (day === 0) {
        if (hour >= 12 && hour < 18) isOpen = true;
    }

    const badge = document.getElementById('statusBadge');
    if (isOpen) {
        badge.textContent = 'Open Now';
        badge.style.background = 'linear-gradient(135deg, #f5d27b, #c9a33b)';
    } else {
        badge.textContent = 'Closed Now';
        badge.style.background = 'linear-gradient(135deg, #666, #999)';
    }
}

updateStatus();
setInterval(updateStatus, 60000); // Update every minute

// ================= SMOOTH SCROLL =================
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

// ================= ANIMATION ON SCROLL =================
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

// Observe elements for animation
document.querySelectorAll('.contact-card, .faq-item, .hours-card').forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(el);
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