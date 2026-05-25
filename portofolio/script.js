// ==================== THEME TOGGLE ==================== 
const themeBtn = document.getElementById('theme-btn');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to 'dark'
const currentTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

// Theme toggle event listener
themeBtn.addEventListener('click', () => {
    const theme = htmlElement.getAttribute('data-theme');
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeBtn.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    } else {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
}

// ==================== SMOOTH SCROLLING & ACTIVE NAV ==================== 
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = 'var(--accent-color)';
        } else {
            link.style.color = '';
        }
    });
});

// ==================== CONTACT FORM HANDLING ==================== 
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(contactForm);
        const name = e.target[0].value;
        const email = e.target[1].value;
        const message = e.target[2].value;
        
        // Simple validation
        if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
            showNotification('Mohon isi semua kolom form', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Mohon masukkan email yang valid', 'error');
            return;
        }
        
        // Simulate form submission (in real project, send to server)
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Mengirim...';
        submitBtn.disabled = true;
        
        // Simulate delay
        setTimeout(() => {
            showNotification('Pesan berhasil dikirim! Terima kasih telah menghubungi saya.', 'success');
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

// ==================== NOTIFICATION SYSTEM ==================== 
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Styles
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'success' ? 'var(--success-color)' : 'var(--accent-secondary)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInLeft 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ==================== SCROLL ANIMATIONS ==================== 
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInLeft 0.8s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements with animations
document.querySelectorAll('.about-text, .project-card, .skill-category, .contact-item').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ==================== NAVBAR BACKGROUND ON SCROLL ==================== 
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 14, 39, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 217, 255, 0.1)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Update navbar background for light theme
const updateNavbarForTheme = () => {
    const theme = htmlElement.getAttribute('data-theme');
    if (theme === 'light' && window.scrollY > 50) {
        navbar.style.background = 'rgba(248, 249, 250, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 102, 255, 0.1)';
    }
};

window.addEventListener('scroll', updateNavbarForTheme);

// ==================== SKILL PROGRESS ANIMATION ==================== 
let skillsAnimated = false;

const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !skillsAnimated) {
            skillsAnimated = true;
            animateSkills();
            skillsObserver.unobserve(entry.target);
        }
    });
});

const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    skillsObserver.observe(skillsSection);
}

function animateSkills() {
    const progressBars = document.querySelectorAll('.skill-progress');
    progressBars.forEach((bar, index) => {
        setTimeout(() => {
            bar.style.animation = 'slideInLeft 1s ease forwards';
        }, index * 100);
    });
}

// ==================== MOBILE MENU TOGGLE ==================== 
// Add mobile menu functionality if navbar becomes responsive
const createMobileMenu = () => {
    const navContainer = document.querySelector('.nav-container');
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    
    if (mediaQuery.matches) {
        // Mobile menu logic can be added here
    }
};

window.addEventListener('resize', createMobileMenu);
createMobileMenu();

// ==================== PARALLAX EFFECT ==================== 
const heroImage = document.querySelector('.hero-image');

if (heroImage) {
    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        const heroSection = document.querySelector('.hero');
        
        if (window.scrollY < heroSection.offsetHeight) {
            heroImage.style.transform = `translateY(${scrollPosition * 0.5}px)`;
        }
    });
}

// ==================== CLICK OUTSIDE TO CLOSE (Future use for mobile menu) ==================== 
document.addEventListener('click', (e) => {
    // Can be used for mobile menu close functionality
});

// ==================== PAGE LOAD ANIMATION ==================== 
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Set initial opacity
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';

// ==================== SOCIAL LINKS (Demo) ==================== 
const socialIcons = document.querySelectorAll('.social-icon');

socialIcons.forEach(icon => {
    icon.addEventListener('click', (e) => {
        // Prevent default link behavior for demo
        if (icon.href === '#') {
            e.preventDefault();
        }
        // You can add actual social media links by changing the href attribute
    });
});

// ==================== PROJECT CARD CLICK HANDLING ==================== 
const projectLinks = document.querySelectorAll('.project-link');

projectLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        if (link.href === '#') {
            e.preventDefault();
            showNotification('Klik pada proyek untuk melihat detail lengkap', 'info');
        }
    });
});

// ==================== CONSOLE MESSAGE ==================== 
console.log('Welcome to My Portfolio! 👋');
console.log('Frontend Developer | Web Designer | JavaScript Enthusiast');
console.log('Feel free to explore my projects and get in touch!');

// ==================== KEYBOARD SHORTCUTS ==================== 
document.addEventListener('keydown', (e) => {
    // Alt + L = Go to LinkedIn (you can customize)
    if (e.altKey && e.key === 'l') {
        console.log('LinkedIn shortcut triggered');
    }
    
    // Alt + G = Go to GitHub (you can customize)
    if (e.altKey && e.key === 'g') {
        console.log('GitHub shortcut triggered');
    }
});

// ==================== FORM INPUT FOCUS EFFECTS ==================== 
const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea');

formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
        this.parentElement.style.transition = 'transform 0.3s ease';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});

// ==================== UTILITY FUNCTIONS ==================== 

// Scroll to top button functionality (if added in future)
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Get scroll position percentage
function getScrollPercentage() {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    return scrolled.toFixed(2);
}

// ==================== WINDOW RESIZE HANDLER ==================== 
let resizeTimer;

window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Handle resize events
        updateNavbarForTheme();
    }, 250);
});

// ==================== DARK MODE AUTO-DETECT (System preference) ==================== 
if (localStorage.getItem('theme') === null) {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = prefersDark ? 'dark' : 'light';
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateThemeIcon(theme);
}

// ==================== ACCESSIBILITY: FOCUS VISIBLE ==================== 
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// Add focus-visible styles to stylesheet
const style = document.createElement('style');
style.textContent = `
    body.keyboard-nav button:focus,
    body.keyboard-nav a:focus,
    body.keyboard-nav input:focus,
    body.keyboard-nav textarea:focus {
        outline: 2px solid var(--accent-color);
        outline-offset: 2px;
    }
`;
document.head.appendChild(style);
