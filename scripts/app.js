// Simple navigation for sections

// Smooth scroll and highlight active nav link
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const section = document.querySelector(this.getAttribute('href'));
        if (section) {
            window.scrollTo({
                top: section.offsetTop - 20,
                behavior: 'smooth'
            });
        }
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// Optional: highlight nav link on scroll
window.addEventListener('scroll', () => {
    let fromTop = window.scrollY + 80;
    navLinks.forEach(link => {
        const section = document.querySelector(link.getAttribute('href'));
        if (section && section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        }
    });
});
