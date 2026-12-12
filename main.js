// =========================================
// CONTACT SETTINGS: edit these two lines
// =========================================
const CONTACT = {
    // WhatsApp number with country code, digits only (e.g. "8801712345678").
    // Leave empty until the real number is added.
    whatsappNumber: "8801790357730",
    // Message that is pre-typed when someone opens the chat.
    whatsappMessage: "Hi Dabasmita! I saw your portfolio and I'd like to talk about a video project.",
};

window.CONTACT = CONTACT; // shared with assistant.js

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

window.addEventListener("load", () => {
  if (!window.location.hash) {
    window.scrollTo(0, 0);
  }
});

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Mobile Menu Toggle ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const menuIcon = mobileMenuBtn.querySelector('i');

    function toggleMenu() {
        mobileMenu.classList.toggle('active');
        if (mobileMenu.classList.contains('active')) {
            menuIcon.classList.replace('ph-list', 'ph-x');
        } else {
            menuIcon.classList.replace('ph-x', 'ph-list');
        }
    }

    mobileMenuBtn.addEventListener('click', toggleMenu);

    // Close menu when a link is clicked
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // --- 2. Smooth Scrolling & Active State ---
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const navbarHeight = document.querySelector('.navbar').offsetHeight;

    // Active state based on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - navbarHeight - 50;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Smooth scroll offset for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                e.preventDefault();
                const targetPosition = targetElement.offsetTop - navbarHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- 3. FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', () => {
            const isActive = question.classList.contains('active');

            // Close all others
            faqItems.forEach(otherItem => {
                otherItem.querySelector('.faq-question').classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            });

            if (!isActive) {
                question.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });

    // --- 4. Scroll Animations (Intersection Observer) ---
    const animateElements = document.querySelectorAll('.animate-on-scroll');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    animateElements.forEach(el => observer.observe(el));

    // --- 5. Magic reveal (hidden easter egg: the wizard photo) ---
    // Mouse: the wizard photo shows inside a glowing circle wherever the mouse goes.
    // Touch: press and hold on the photo to reveal it under your finger.
    document.querySelectorAll('[data-magic-reveal]').forEach(el => {
        let holdTimer = null;
        let holding = false;

        const setPoint = (e) => {
            const r = el.getBoundingClientRect();
            el.style.setProperty('--x', `${e.clientX - r.left}px`);
            el.style.setProperty('--y', `${e.clientY - r.top}px`);
        };
        // Only turn the effect on when the wizard image exists and has loaded
        const wizard = el.querySelector('.magic-hidden');
        const markReady = () => el.classList.add('has-wizard');
        if (wizard) {
            if (wizard.complete && wizard.naturalWidth > 0) markReady();
            else wizard.addEventListener('load', markReady, { once: true });
        }

        // Spot size scales with the photo so it looks the same on every screen
        const setSize = () => el.style.setProperty('--reveal-size', `${Math.round(el.clientWidth * 0.21)}px`);
        setSize();
        window.addEventListener('resize', setSize);

        const stopHold = () => {
            clearTimeout(holdTimer);
            if (holding) {
                holding = false;
                el.classList.remove('is-revealing');
                // The tap that ends a long press should not also flip the card
                el.dataset.justHeld = '1';
                setTimeout(() => delete el.dataset.justHeld, 400);
            }
        };

        el.addEventListener('pointerenter', (e) => {
            if (e.pointerType !== 'mouse') return;
            setPoint(e);
            el.classList.add('is-revealing');
        });
        el.addEventListener('pointerleave', (e) => {
            if (e.pointerType === 'mouse') el.classList.remove('is-revealing');
        });
        el.addEventListener('pointerdown', (e) => {
            if (e.pointerType === 'mouse') return;
            holdTimer = setTimeout(() => {
                holding = true;
                setPoint(e);
                el.classList.add('is-revealing');
            }, 350);
        });
        el.addEventListener('pointermove', (e) => {
            if (e.pointerType === 'mouse' || holding) setPoint(e);
        });
        el.addEventListener('pointerup', stopHold);
        el.addEventListener('pointercancel', stopHold);
        // While holding, stop the page from scrolling so the finger can move the circle
        el.addEventListener('touchmove', (e) => { if (holding) e.preventDefault(); }, { passive: false });
        el.addEventListener('contextmenu', (e) => e.preventDefault());
    });

    // --- 6. Flip card (click/tap the photo to see contact info) ---
    document.querySelectorAll('[data-flip-card]').forEach(card => {
        const front = card.querySelector('.photo-card-front');
        const back = card.querySelector('.photo-card-back');
        const reveal = front.querySelector('[data-magic-reveal]');

        const setFlipped = (flipped) => {
            card.classList.toggle('is-flipped', flipped);
            front.setAttribute('aria-hidden', String(flipped));
            back.setAttribute('aria-hidden', String(!flipped));
            // Only the visible side can be reached with the keyboard
            front.tabIndex = flipped ? -1 : 0;
            back.querySelectorAll('a, button').forEach(a => a.tabIndex = flipped ? 0 : -1);
            setTimeout(() => {
                const target = flipped ? back.querySelector('a, button') : front;
                if (target && document.activeElement && card.contains(document.activeElement)) {
                    target.focus({ preventScroll: true });
                }
            }, 450);
        };
        setFlipped(false);

        front.addEventListener('click', () => {
            if (reveal && reveal.dataset.justHeld) return;
            setFlipped(true);
        });
        front.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFlipped(true);
            }
        });
        // Clicking an empty part of the back (or the back button) flips it back
        back.addEventListener('click', (e) => {
            if (e.target.closest('a')) return;
            setFlipped(false);
        });
    });

    // --- 7. WhatsApp button (the number itself is never shown on the page) ---
    const waDigits = CONTACT.whatsappNumber.replace(/\D/g, '');
    document.querySelectorAll('[data-whatsapp-link]').forEach(link => {
        if (waDigits) {
            link.href = `https://wa.me/${waDigits}?text=${encodeURIComponent(CONTACT.whatsappMessage)}`;
        } else {
            link.addEventListener('click', e => e.preventDefault());
        }
    });
});
