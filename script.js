// Smooth scrolling for navigation links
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

// Hamburger menu functionality
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.style.display = 'none';
        });
    });
}

// ===== GALLERY FUNCTIONALITY =====
const galleryItems = document.querySelectorAll('.gallery-item');
const filterBtns = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxDesc = document.getElementById('lightbox-desc');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

let currentIndex = 0;
let filteredItems = [...galleryItems];

// Gallery Filter
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Filter items
        galleryItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });

        // Update filtered items for navigation
        filteredItems = Array.from(galleryItems).filter(item => {
            if (filter === 'all') return true;
            return item.getAttribute('data-category') === filter;
        });
    });
});

// Open Lightbox
galleryItems.forEach((item, index) => {
    item.addEventListener('click', function() {
        if (!this.classList.contains('hidden')) {
            openLightbox(item, index);
        }
    });

    // Also open on view button click
    const viewBtn = item.querySelector('.view-btn');
    if (viewBtn) {
        viewBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openLightbox(item, index);
        });
    }
});

function openLightbox(item, index) {
    const img = item.querySelector('img');
    const title = item.querySelector('.gallery-overlay h3').textContent;
    const desc = item.querySelector('.gallery-overlay p').textContent;

    lightboxImg.src = img.src;
    lightboxTitle.textContent = title;
    lightboxDesc.textContent = desc;
    lightbox.classList.add('active');

    // Set current index for navigation
    currentIndex = Array.from(filteredItems).indexOf(item);
}

// Close Lightbox
lightboxClose.addEventListener('click', closeLightbox);

function closeLightbox() {
    lightbox.classList.remove('active');
}

// Close on background click
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Navigation in lightbox
lightboxNext.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % filteredItems.length;
    updateLightbox();
});

lightboxPrev.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    updateLightbox();
});

function updateLightbox() {
    const item = filteredItems[currentIndex];
    const img = item.querySelector('img');
    const title = item.querySelector('.gallery-overlay h3').textContent;
    const desc = item.querySelector('.gallery-overlay p').textContent;

    lightboxImg.src = img.src;
    lightboxTitle.textContent = title;
    lightboxDesc.textContent = desc;
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'ArrowRight') lightboxNext.click();
    if (e.key === 'ArrowLeft') lightboxPrev.click();
    if (e.key === 'Escape') closeLightbox();
});

// ===== FORM SUBMISSION =====
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        
        // Get form values
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;

        // Simple validation
        if (name && email && message) {
            alert('Merci ' + name + '! Votre message a été reçu. Nous vous contacterons bientôt.');
            this.reset();
        } else {
            alert('Veuillez remplir tous les champs.');
        }
    });
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service cards, features, and gallery items
document.querySelectorAll('.service-card, .feature, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== ACTIVE NAVIGATION LINK =====
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

console.log('RK-SITE website with gallery loaded successfully!');
