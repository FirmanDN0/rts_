// Mobile Toggle Navigation
const mobileToggle = document.getElementById('mobile-toggle');
const navLinks = document.getElementById('nav-links');

if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');

        // Animate burger toggle
        const spans = mobileToggle.querySelectorAll('span');
        spans[0].style.transform = navLinks.classList.contains('show') ? 'rotate(45deg) translate(5px, 5px)' : 'none';
        spans[1].style.opacity = navLinks.classList.contains('show') ? '0' : '1';
        spans[2].style.transform = navLinks.classList.contains('show') ? 'rotate(-45deg) translate(6px, -6px)' : 'none';
    });
}

// Show consult button inside mobile menu for responsive design
const adjustMobileMenu = () => {
    const mobileOnlyConsult = document.querySelector('.mobile-only-consult');
    const mainConsult = document.getElementById('btn-consult-main');
    if (window.innerWidth <= 768) {
        if (mobileOnlyConsult) mobileOnlyConsult.style.display = 'block';
        if (mainConsult) mainConsult.style.display = 'none';
    } else {
        if (mobileOnlyConsult) mobileOnlyConsult.style.display = 'none';
        if (mainConsult) mainConsult.style.display = 'inline-block';
        if (navLinks) navLinks.classList.remove('show');
    }
};

window.addEventListener('resize', adjustMobileMenu);
window.addEventListener('DOMContentLoaded', adjustMobileMenu);

// Set active nav link based on current page
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        }
    });
});
