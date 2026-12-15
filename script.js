const toggle = document.getElementById('darkModeToggle');

if (toggle) {
    toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        toggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
    });
}

// Navigation highlighting
document.addEventListener('DOMContentLoaded', function() {
    // Hero name typing animation
    const nameEl = document.querySelector('.hero-title .name');
    if (nameEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const fullText = nameEl.textContent.trim();
        nameEl.textContent = '';
        let charIndex = 0;

        setTimeout(() => {
            const typeTimer = setInterval(() => {
                charIndex += 1;
                nameEl.textContent = fullText.slice(0, charIndex);
                if (charIndex >= fullText.length) {
                    clearInterval(typeTimer);
                }
            }, 110);
        }, 250);
    }

    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    // Function to update active navigation link
    function updateActiveNavLink() {
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (navLink) navLink.classList.add('active');
            }
        });
    }

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Update active link on scroll
    window.addEventListener('scroll', updateActiveNavLink);
    
    // Set initial active state
    updateActiveNavLink();

    // Scroll reveal animations for page sections & cards
    const revealTargets = document.querySelectorAll(
        '.section-header, .about-text > p, .about-text > h3, .education-list li, .achievement-card, .work-item, .project-item, .cert-row-card, .contact-content'
    );
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion && 'IntersectionObserver' in window && revealTargets.length > 0) {
        revealTargets.forEach((el) => el.classList.add('reveal-on-scroll'));

        const observer = new IntersectionObserver(
            (entries) => {
                let batchIndex = 0;
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const delay = Math.min(batchIndex * 55, 220);
                        entry.target.style.animationDelay = `${delay}ms`;
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                        batchIndex += 1;
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
        );

        revealTargets.forEach((el) => observer.observe(el));
    }

    // Certificate Lightbox
    const certElements = document.querySelectorAll('.achievement-card, .work-cert-wrapper');
    const lightbox = document.getElementById('certLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');

    if (lightbox && certElements.length > 0) {
        certElements.forEach(element => {
            element.addEventListener('click', () => {
                const certSrc = element.getAttribute('data-cert');
                const certTitle = element.getAttribute('data-title');
                
                if (certSrc) {
                    lightboxImg.src = certSrc;
                    lightboxCaption.textContent = certTitle;
                    lightbox.classList.add('active');
                    lightbox.setAttribute('aria-hidden', 'false');
                    document.body.style.overflow = 'hidden'; // Prevent scrolling
                }
            });
        });

        const closeLightbox = () => {
            lightbox.classList.remove('active');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = ''; // Restore scrolling
            
            // Clear src after fade-out transition to prevent flashing
            setTimeout(() => {
                if (!lightbox.classList.contains('active')) {
                    lightboxImg.src = '';
                }
            }, 300);
        };

        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });
    }
});


