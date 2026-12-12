// =========================================
// CONTACT SETTINGS: edit these two lines
// =========================================
const CONTACT = {
    // WhatsApp number with country code, digits only (e.g. "8801712345678").
    // Leave empty until the real number is added.
    whatsappNumber: "",
    // Message that is pre-typed when someone opens the chat.
    whatsappMessage: "Hi Dabasmita! I saw your portfolio and I'd like to talk about a video project.",
};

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

    // --- 5. Magic reveal (hover to see the wizard side) ---
    const canHover = window.matchMedia('(hover: hover)').matches;

    document.querySelectorAll('[data-magic-reveal]').forEach(el => {
        const setPoint = (e) => {
            const r = el.getBoundingClientRect();
            el.style.setProperty('--x', `${e.clientX - r.left}px`);
            el.style.setProperty('--y', `${e.clientY - r.top}px`);
        };

        el.addEventListener('pointerenter', (e) => {
            if (e.pointerType !== 'mouse') return;
            setPoint(e);
            el.classList.add('is-revealing');
        });
        el.addEventListener('pointermove', (e) => {
            if (e.pointerType === 'mouse') setPoint(e);
        });
        el.addEventListener('pointerleave', (e) => {
            if (e.pointerType === 'mouse') el.classList.remove('is-revealing');
        });

        // Touch screens: tap to reveal the whole wizard photo, tap again to hide it
        el.addEventListener('click', (e) => {
            if (canHover) return;
            setPoint(e);
            el.classList.toggle('is-full');
        });
    });

    // --- 6. Flip card (photo on front, contact info on back) ---
    document.querySelectorAll('[data-flip-card]').forEach(card => {
        const front = card.querySelector('.photo-card-front');
        const back = card.querySelector('.photo-card-back');
        const backLinks = back.querySelectorAll('a, button');

        const setFlipped = (flipped) => {
            card.classList.toggle('is-flipped', flipped);
            front.setAttribute('aria-hidden', String(flipped));
            back.setAttribute('aria-hidden', String(!flipped));
            // Keep keyboard focus on the visible side only
            backLinks.forEach(a => a.tabIndex = flipped ? 0 : -1);
            front.querySelectorAll('a, button').forEach(a => a.tabIndex = flipped ? -1 : 0);
        };
        setFlipped(false);

        card.querySelectorAll('[data-flip-toggle]').forEach(btn => {
            btn.addEventListener('click', () => {
                const flipped = !card.classList.contains('is-flipped');
                setFlipped(flipped);
                const target = (flipped ? back : front).querySelector('[data-flip-toggle]');
                setTimeout(() => target && target.focus({ preventScroll: true }), 450);
            });
        });
    });

    // --- 7. WhatsApp links ---
    const waDigits = CONTACT.whatsappNumber.replace(/\D/g, '');
    document.querySelectorAll('[data-whatsapp-link]').forEach(link => {
        if (waDigits) {
            link.href = `https://wa.me/${waDigits}?text=${encodeURIComponent(CONTACT.whatsappMessage)}`;
        } else {
            link.addEventListener('click', e => e.preventDefault());
        }
    });
    if (waDigits) {
        document.querySelectorAll('[data-whatsapp-display]').forEach(el => {
            el.textContent = `+${waDigits}`;
        });
    }
});
