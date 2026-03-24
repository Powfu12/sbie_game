/* ================================================
   AUREL — Luxury Website JavaScript
   ================================================ */

(function () {
    'use strict';

    // ── Preloader ────────────────────────────────
    const preloader = document.getElementById('preloader');

    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
            // Trigger hero reveals after preloader
            document.querySelectorAll('.hero .reveal').forEach((el, i) => {
                setTimeout(() => el.classList.add('visible'), i * 180);
            });
        }, 2000);
    });

    // ── Navigation ───────────────────────────────
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    // Scroll: add .scrolled class
    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        const open = navLinks.classList.toggle('open');
        navToggle.classList.toggle('open', open);
        document.body.style.overflow = open ? 'hidden' : '';
    });

    // Close on nav link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            navToggle.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // ── Scroll Reveal ────────────────────────────
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const delay = parseInt(el.dataset.delay || 0);
                setTimeout(() => el.classList.add('visible'), delay);
                revealObserver.unobserve(el);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => {
        // Skip hero reveals — handled by preloader callback
        if (!el.closest('.hero')) {
            revealObserver.observe(el);
        }
    });

    // ── Hero Parallax ────────────────────────────
    const heroBg = document.getElementById('heroBg');

    window.addEventListener('scroll', () => {
        if (heroBg) {
            const scrollY = window.scrollY;
            heroBg.style.transform = `translateY(${scrollY * 0.4}px) scale(1.05)`;
        }
    }, { passive: true });

    // ── Animated Counters ────────────────────────
    function animateCounter(el) {
        const target = parseInt(el.dataset.target);
        const duration = 1800;
        const start = performance.now();

        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out expo
            const eased = 1 - Math.pow(1 - progress, 4);
            el.textContent = Math.round(eased * target);
            if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
    }

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.stat-number').forEach(animateCounter);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.atelier-stats');
    if (statsSection) counterObserver.observe(statsSection);

    // ── Testimonial Slider ───────────────────────
    const testimonials = document.querySelectorAll('.testimonial');
    const dotBtns = document.querySelectorAll('.dot-btn');
    let currentSlide = 0;
    let autoplayTimer;

    function showSlide(index) {
        testimonials[currentSlide].classList.remove('active');
        dotBtns[currentSlide].classList.remove('active');
        currentSlide = (index + testimonials.length) % testimonials.length;
        testimonials[currentSlide].classList.add('active');
        dotBtns[currentSlide].classList.add('active');
    }

    function startAutoplay() {
        autoplayTimer = setInterval(() => showSlide(currentSlide + 1), 5000);
    }

    function stopAutoplay() {
        clearInterval(autoplayTimer);
    }

    dotBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            stopAutoplay();
            showSlide(parseInt(btn.dataset.index));
            startAutoplay();
        });
    });

    startAutoplay();

    // Swipe support for testimonials
    const slider = document.getElementById('testimonialSlider');
    if (slider) {
        let touchStartX = 0;
        slider.addEventListener('touchstart', e => {
            touchStartX = e.touches[0].clientX;
        }, { passive: true });
        slider.addEventListener('touchend', e => {
            const diff = touchStartX - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 40) {
                stopAutoplay();
                showSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
                startAutoplay();
            }
        }, { passive: true });
    }

    // ── Smooth Anchor Scrolling ──────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const navHeight = nav.offsetHeight;
                const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ── Contact Form ─────────────────────────────
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();
            const btn = contactForm.querySelector('.form-submit');
            btn.textContent = 'Sending…';
            btn.disabled = true;

            setTimeout(() => {
                btn.textContent = 'Inquiry Received';
                btn.style.background = 'transparent';
                btn.style.color = 'var(--gold)';
                btn.style.borderColor = 'var(--gold-dark)';
                contactForm.reset();

                // Reset label positions after reset
                contactForm.querySelectorAll('.form-line').forEach(l => l.style.width = '0');

                setTimeout(() => {
                    btn.textContent = 'Send Inquiry';
                    btn.disabled = false;
                    btn.style.background = '';
                    btn.style.color = '';
                    btn.style.borderColor = '';
                }, 4000);
            }, 1500);
        });
    }

    // ── Magnetic hover on CTA buttons ───────────
    document.querySelectorAll('.btn-primary, .btn-ghost').forEach(btn => {
        btn.addEventListener('mousemove', e => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.15}px, ${y * 0.2}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });

    // ── Cursor custom (optional flair) ──────────
    // Subtle gold dot that follows mouse on desktop
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (!isMobile) {
        const cursor = document.createElement('div');
        cursor.style.cssText = `
            position: fixed;
            width: 6px; height: 6px;
            background: var(--gold);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9998;
            transform: translate(-50%, -50%);
            transition: opacity 0.3s, transform 0.15s;
            opacity: 0;
        `;
        document.body.appendChild(cursor);

        let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0;

        document.addEventListener('mousemove', e => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.opacity = '1';
        });

        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
        });

        // Hover on interactive elements → expand cursor
        document.querySelectorAll('a, button, .collection-card, .journal-card').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(3)';
                cursor.style.opacity = '0.4';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                cursor.style.opacity = '1';
            });
        });

        // Smooth cursor follow
        function animateCursor() {
            cursorX += (mouseX - cursorX) * 0.18;
            cursorY += (mouseY - cursorY) * 0.18;
            cursor.style.left = cursorX + 'px';
            cursor.style.top = cursorY + 'px';
            requestAnimationFrame(animateCursor);
        }
        animateCursor();
    }

})();
