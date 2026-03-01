gsap.registerPlugin(ScrollTrigger);

/* ═══════════════════════════════════════
   NAVIGATION: fade in on scroll
═══════════════════════════════════════ */
window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    if (window.scrollY > 60) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

/* ═══════════════════════════════════════
   HERO CONTENT: entrance animation
═══════════════════════════════════════ */
gsap.to('#hero-content', {
    opacity: 1,
    y: 0,
    duration: 1.6,
    ease: 'power3.out',
    delay: 0.4,
});

/* ═══════════════════════════════════════
   SECTION 2: PINNED HORIZONTAL SCROLL
   ─── The key effect from duplicate.png ───
   The section pins, then the perfume track
   slides horizontally as you scroll down.
═══════════════════════════════════════ */
const track = document.getElementById('perfume-track');
const section = document.querySelector('.collection-section');
const pinContainer = document.querySelector('.pin-container');
const items = document.querySelectorAll('.perfume-item');

// Total amount to slide = full track width minus one screen width
function setupHorizontalScroll() {
    const trackWidth = track.scrollWidth;
    const viewWidth = window.innerWidth;
    const slideAmount = trackWidth - viewWidth;

    // Give the section enough vertical height to accommodate the full slide
    // (slideAmount px of scroll → slideAmount px of horizontal movement)
    const sectionHeight = window.innerHeight + slideAmount;
    section.style.height = sectionHeight + 'px';

    // Kill existing ScrollTrigger if re-initializing
    if (window._hScrollTrigger) window._hScrollTrigger.kill();

    window._hScrollTrigger = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: `+=${slideAmount}`,
        pin: pinContainer,
        pinSpacing: false,
        scrub: 1.2,
        onUpdate: (self) => {
            const x = -self.progress * slideAmount;
            gsap.set(track, { x });

            // Highlight the bottle closest to center of screen
            const centerX = viewWidth / 2 - x;
            items.forEach(item => {
                const rect = item.getBoundingClientRect();
                const itemCenter = rect.left + rect.width / 2;
                const dist = Math.abs(itemCenter - viewWidth / 2);
                if (dist < rect.width * 0.7) {
                    item.classList.add('active');
                } else {
                    item.classList.remove('active');
                }
            });
        }
    });
}

setupHorizontalScroll();
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
    setupHorizontalScroll();
});

/* ═══════════════════════════════════════
   MANIFESTO: fade up reveal
═══════════════════════════════════════ */
gsap.from('.manifesto-quote', {
    scrollTrigger: {
        trigger: '.manifesto-section',
        start: 'top 75%',
        toggleActions: 'play none none reverse',
    },
    opacity: 0,
    y: 40,
    duration: 1.4,
    ease: 'power3.out',
});
