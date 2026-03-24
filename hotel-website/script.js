/* ============================================
   MOONLIGHT HOTEL - JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // Header Scroll Effect
    // ==========================================
    const header = document.getElementById('header');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Header background on scroll
        if (scrollY > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back to top button
        if (scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ==========================================
    // Mobile Menu
    // ==========================================
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');

        // Animate hamburger
        const spans = hamburger.querySelectorAll('span');
        if (hamburger.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close mobile menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });

    // ==========================================
    // Hero Slider
    // ==========================================
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval;

    function goToSlide(index) {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        currentSlide = index;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        goToSlide((currentSlide + 1) % slides.length);
    }

    function startSlider() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            clearInterval(slideInterval);
            goToSlide(parseInt(dot.dataset.slide));
            startSlider();
        });
    });

    startSlider();

    // ==========================================
    // Scroll Reveal Animation
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==========================================
    // Gallery Lightbox
    // ==========================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    let currentImage = 0;
    const galleryImages = [];

    galleryItems.forEach((item, index) => {
        const img = item.querySelector('img');
        const caption = item.dataset.caption || '';
        galleryImages.push({ src: img.src, caption: caption });

        item.addEventListener('click', () => {
            currentImage = index;
            openLightbox();
        });
    });

    function openLightbox() {
        lightboxImg.src = galleryImages[currentImage].src;
        lightboxCaption.textContent = galleryImages[currentImage].caption;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    lightboxClose.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImage = (currentImage - 1 + galleryImages.length) % galleryImages.length;
        lightboxImg.src = galleryImages[currentImage].src;
        lightboxCaption.textContent = galleryImages[currentImage].caption;
    });

    lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImage = (currentImage + 1) % galleryImages.length;
        lightboxImg.src = galleryImages[currentImage].src;
        lightboxCaption.textContent = galleryImages[currentImage].caption;
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') lightboxPrev.click();
        if (e.key === 'ArrowRight') lightboxNext.click();
    });

    // ==========================================
    // Set default dates for booking
    // ==========================================
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');

    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const formatDate = (date) => date.toISOString().split('T')[0];
    checkinInput.value = formatDate(today);
    checkoutInput.value = formatDate(tomorrow);
    checkinInput.min = formatDate(today);

    checkinInput.addEventListener('change', () => {
        const minCheckout = new Date(checkinInput.value);
        minCheckout.setDate(minCheckout.getDate() + 1);
        checkoutInput.min = formatDate(minCheckout);
        if (new Date(checkoutInput.value) <= new Date(checkinInput.value)) {
            checkoutInput.value = formatDate(minCheckout);
        }
    });

    // ==========================================
    // Form Submissions
    // ==========================================
    const bookingForm = document.getElementById('bookingForm');
    const contactForm = document.getElementById('contactForm');

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Cảm ơn bạn! Yêu cầu đặt phòng đã được ghi nhận.\nChúng tôi sẽ liên hệ xác nhận trong vòng 24 giờ.\n\n📞 Hotline: +84 256 123 4567');
    });

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Cảm ơn bạn đã liên hệ!\nChúng tôi sẽ phản hồi trong thời gian sớm nhất.\n\n🏨 Moonlight Hotel & Resort');
        contactForm.reset();
    });

    // ==========================================
    // Smooth scroll for nav links
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
