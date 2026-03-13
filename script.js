/**
 * 21st Castle Developers - Modern Website
 * JavaScript Interactions & Animations
 */

// ============================================
// Preloader
// ============================================
const preloader = document.getElementById('preloader');

window.addEventListener('load', () => {
    setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.classList.remove('no-scroll');
        initAnimations();
    }, 2000);
});

// ============================================
// Custom Cursor
// ============================================
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');

if (cursor && cursorFollower && window.matchMedia('(min-width: 1024px)').matches && window.matchMedia('(hover: hover)').matches) {
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let followerX = 0;
    let followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        // Cursor follows immediately
        cursorX = mouseX;
        cursorY = mouseY;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';

        // Follower has slight lag
        followerX += (mouseX - followerX) * 0.15;
        followerY += (mouseY - followerY) * 0.15;
        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effects
    const hoverElements = document.querySelectorAll('a, button, .project-card, .value, .feature');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            cursorFollower.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            cursorFollower.classList.remove('hover');
        });
    });
}

// ============================================
// Header Scroll Effect
// ============================================
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ============================================
// Mobile Menu
// ============================================
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.classList.remove('no-scroll');
    });
});

// ============================================
// Smooth Scrolling for Navigation Links
// ============================================
const navLinks = document.querySelectorAll('.nav-link, .mobile-link, .btn[href^="#"], .project-cta, .footer-column a[href^="#"]');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ============================================
// Active Navigation Link on Scroll
// ============================================
const sections = document.querySelectorAll('section[id]');
const desktopNavLinks = document.querySelectorAll('.nav-link');

function setActiveLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            desktopNavLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + sectionId) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', setActiveLink);

// ============================================
// Animated Counter
// ============================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };

    updateCounter();
}

// ============================================
// Intersection Observer for Animations
// ============================================
function initAnimations() {
    // AOS-style animations
    const animatedElements = document.querySelectorAll('[data-aos]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-aos-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, delay);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));

    // Counter animation
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-count'));
                animateCounter(entry.target, target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    statNumbers.forEach(el => counterObserver.observe(el));
}

// ============================================
// Testimonials Slider
// ============================================
const testimonialTrack = document.getElementById('testimonialTrack');
const testimonialDots = document.getElementById('testimonialDots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

if (testimonialTrack) {
    const testimonials = testimonialTrack.querySelectorAll('.testimonial-card');
    let currentSlide = 0;
    let slidesPerView = 1;
    let totalSlides = testimonials.length;

    // Determine slides per view based on viewport
    function updateSlidesPerView() {
        if (window.innerWidth >= 1024) {
            slidesPerView = 3;
        } else if (window.innerWidth >= 768) {
            slidesPerView = 2;
        } else {
            slidesPerView = 1;
        }
    }

    // Create dots
    function createDots() {
        testimonialDots.innerHTML = '';
        const dotsCount = Math.ceil(totalSlides / slidesPerView);

        for (let i = 0; i < dotsCount; i++) {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            testimonialDots.appendChild(dot);
        }
    }

    // Update slider
    function updateSlider() {
        const slideWidth = testimonials[0].offsetWidth + 32; // Including margin
        testimonialTrack.style.transform = `translateX(-${currentSlide * slideWidth}px)`;

        // Update dots
        const dots = testimonialDots.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }

    // Go to slide
    function goToSlide(index) {
        const maxSlide = Math.max(0, totalSlides - slidesPerView);
        currentSlide = Math.min(Math.max(0, index), maxSlide);
        updateSlider();
    }

    // Next slide
    function nextSlide() {
        const maxSlide = Math.max(0, totalSlides - slidesPerView);
        currentSlide = currentSlide >= maxSlide ? 0 : currentSlide + 1;
        updateSlider();
    }

    // Previous slide
    function prevSlide() {
        const maxSlide = Math.max(0, totalSlides - slidesPerView);
        currentSlide = currentSlide <= 0 ? maxSlide : currentSlide - 1;
        updateSlider();
    }

    // Event listeners
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    // Auto-play
    let autoplayInterval = setInterval(nextSlide, 5000);

    testimonialTrack.addEventListener('mouseenter', () => {
        clearInterval(autoplayInterval);
    });

    testimonialTrack.addEventListener('mouseleave', () => {
        autoplayInterval = setInterval(nextSlide, 5000);
    });

    // Initialize
    updateSlidesPerView();
    createDots();

    // Handle resize
    window.addEventListener('resize', () => {
        updateSlidesPerView();
        createDots();
        currentSlide = 0;
        updateSlider();
    });
}

// ============================================
// Contact Form
// ============================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        // Show loading state
        submitBtn.innerHTML = `
            <span>Sending...</span>
            <svg class="spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10" stroke-dasharray="60" stroke-dashoffset="20">
                    <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="1s" repeatCount="indefinite"/>
                </circle>
            </svg>
        `;
        submitBtn.disabled = true;

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Show success state
        submitBtn.innerHTML = `
            <span>Message Sent!</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"/>
            </svg>
        `;
        submitBtn.style.background = '#22c55e';

        // Reset form
        setTimeout(() => {
            contactForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            submitBtn.style.background = '';
        }, 3000);
    });
}

// ============================================
// Back to Top Button
// ============================================
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// Parallax Effect for Hero Shapes
// ============================================
const heroShapes = document.querySelectorAll('.shape');

if (heroShapes.length && window.matchMedia('(min-width: 1024px)').matches) {
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;

        heroShapes.forEach((shape, index) => {
            const speed = (index + 1) * 0.1;
            shape.style.transform = `translate(0, ${scrollY * speed}px)`;
        });
    });
}

// ============================================
// Image Lazy Loading
// ============================================
const lazyImages = document.querySelectorAll('img[data-src]');

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));
}

// ============================================
// Keyboard Navigation
// ============================================
document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
        menuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }
});

// ============================================
// Project Cards Tilt Effect
// ============================================
const projectCards = document.querySelectorAll('.project-card');

if (window.matchMedia('(min-width: 1024px)').matches && window.matchMedia('(hover: hover)').matches) {
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// ============================================
// Gallery Lightbox
// ============================================
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const galleryItems = document.querySelectorAll('.gallery-item');

let currentImageIndex = 0;
const galleryImages = [];

// Collect gallery images
galleryItems.forEach((item, index) => {
    const img = item.querySelector('img');
    const caption = item.querySelector('.gallery-caption');
    if (img) {
        galleryImages.push({
            src: img.src,
            alt: img.alt,
            caption: caption ? caption.textContent : ''
        });
    }

    // Click handler for gallery items
    item.addEventListener('click', () => {
        currentImageIndex = index;
        openLightbox();
    });
});

function openLightbox() {
    if (galleryImages.length === 0) return;

    const image = galleryImages[currentImageIndex];
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = image.caption;

    lightbox.classList.add('active');
    document.body.classList.add('no-scroll');
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.classList.remove('no-scroll');
}

function showPrevImage() {
    currentImageIndex = currentImageIndex <= 0 ? galleryImages.length - 1 : currentImageIndex - 1;
    updateLightboxImage();
}

function showNextImage() {
    currentImageIndex = currentImageIndex >= galleryImages.length - 1 ? 0 : currentImageIndex + 1;
    updateLightboxImage();
}

function updateLightboxImage() {
    const image = galleryImages[currentImageIndex];
    lightboxImage.style.opacity = 0;

    setTimeout(() => {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightboxCaption.textContent = image.caption;
        lightboxImage.style.opacity = 1;
    }, 200);
}

// Lightbox event listeners
if (lightbox) {
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', showPrevImage);
    lightboxNext.addEventListener('click', showNextImage);

    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation for lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrevImage();
        if (e.key === 'ArrowRight') showNextImage();
    });
}

// ============================================
// Initialize
// ============================================
document.body.classList.add('no-scroll');

// Trigger animations if preloader is already hidden
if (preloader.classList.contains('hidden')) {
    initAnimations();
}

// ============================================
// Floor Plan Sliders + Lightbox
// ============================================
(function () {
    const sliders = document.querySelectorAll('.fp-slider');
    const lightbox = document.getElementById('fpLightbox');
    const lbImg = document.getElementById('fpLbImg');
    const lbCounter = document.getElementById('fpLbCounter');
    const lbClose = document.getElementById('fpLbClose');
    const lbPrev = document.getElementById('fpLbPrev');
    const lbNext = document.getElementById('fpLbNext');

    let lbImages = [];
    let lbCurrent = 0;

    // Per-slider state
    const state = {};

    sliders.forEach(slider => {
        const type = slider.dataset.type;
        const slides = slider.querySelectorAll('.fp-slide');
        const dots = slider.querySelectorAll('.fp-dot');
        state[type] = { current: 0, slides, dots };

        function showSlide(idx) {
            slides.forEach(s => s.classList.remove('active'));
            dots.forEach(d => d.classList.remove('active'));
            slides[idx].classList.add('active');
            dots[idx].classList.add('active');
            state[type].current = idx;
        }

        // Dot click
        dots.forEach((dot, i) => dot.addEventListener('click', e => {
            e.stopPropagation();
            showSlide(i);
        }));

        // Arrow buttons
        const prevBtn = slider.querySelector('.fp-arrow-prev');
        const nextBtn = slider.querySelector('.fp-arrow-next');
        prevBtn.addEventListener('click', e => {
            e.stopPropagation();
            const prev = (state[type].current - 1 + slides.length) % slides.length;
            showSlide(prev);
        });
        nextBtn.addEventListener('click', e => {
            e.stopPropagation();
            const next = (state[type].current + 1) % slides.length;
            showSlide(next);
        });

        // Auto-advance every 3s
        setInterval(() => {
            const next = (state[type].current + 1) % slides.length;
            showSlide(next);
        }, 3000);

        // Click to open lightbox (not on arrows/dots)
        slider.addEventListener('click', e => {
            if (e.target.closest('.fp-arrow') || e.target.closest('.fp-dots')) return;
            lbImages = Array.from(slides).map(s => ({ src: s.src, alt: s.alt }));
            lbCurrent = state[type].current;
            openLightbox();
        });
    });

    function openLightbox() {
        lbImg.src = lbImages[lbCurrent].src;
        lbImg.alt = lbImages[lbCurrent].alt;
        lbCounter.textContent = `${lbCurrent + 1} / ${lbImages.length}`;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
    }

    function navigate(dir) {
        lbCurrent = (lbCurrent + dir + lbImages.length) % lbImages.length;
        lbImg.src = lbImages[lbCurrent].src;
        lbImg.alt = lbImages[lbCurrent].alt;
        lbCounter.textContent = `${lbCurrent + 1} / ${lbImages.length}`;
    }

    lbClose.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click', () => navigate(-1));
    lbNext.addEventListener('click', () => navigate(1));
    lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', e => {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigate(-1);
        if (e.key === 'ArrowRight') navigate(1);
    });
})();

(function () {
    const slides = document.querySelectorAll('.about-villa-slide');
    if (!slides.length) return;
    let current = 0;
    setInterval(() => {
        slides[current].classList.remove('active');
        current = (current + 1) % slides.length;
        slides[current].classList.add('active');
    }, 2500);
})();

// Email Provider Modal
function openEmailModal() {
    document.getElementById('emailModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeEmailModal() {
    document.getElementById('emailModal').classList.remove('active');
    document.body.style.overflow = '';
}
document.getElementById('emailModal').addEventListener('click', function(e) {
    if (e.target === this) closeEmailModal();
});
