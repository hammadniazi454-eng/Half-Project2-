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


