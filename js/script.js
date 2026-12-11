'use strict';

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Mobile Menu Toggle ---
    const menuBtn = document.querySelector('.menu-button');
    const mobileNav = document.querySelector('.mobile-nav');
    const iconBars = document.querySelector('.fa-bars');
    const iconTimes = document.querySelector('.fa-times');

    if (menuBtn && mobileNav) {
        menuBtn.addEventListener('click', () => {
            const isHidden = window.getComputedStyle(mobileNav).display === 'none';
            if (isHidden) {
                mobileNav.style.display = 'flex';
                iconBars.style.display = 'none';
                iconTimes.style.display = 'block';
            } else {
                mobileNav.style.display = 'none';
                iconBars.style.display = 'block';
                iconTimes.style.display = 'none';
            }
        });
    }

    // --- 2. Smooth Scrolling & Active Link Highlighting ---
    const headerBar = document.querySelector('#main-header .nav-container');
    const navLinks = document.querySelectorAll('#main-header .nav-link[href^="#"]');
    const navTargets = new Map();

    navLinks.forEach(link => {
        const hash = link.getAttribute('href');
        const target = hash === '#' ? null : document.getElementById(hash.slice(1));
        if (target) navTargets.set(hash, target);
    });

    function updateActiveLink() {
        const headerBottom = headerBar.getBoundingClientRect().bottom;
        const page = document.scrollingElement;
        const atBottom = page.scrollTop > 0 &&
            page.scrollHeight - page.clientHeight - page.scrollTop <= 1;
        let activeHash = '#';

        for (const [hash, target] of navTargets) {
            const top = target.getBoundingClientRect().top;
            // A short final section can be visible before it reaches the header.
            if (top <= headerBottom + 1 || (atBottom && top < page.clientHeight)) {
                activeHash = hash;
            }
        }

        navLinks.forEach(link => {
            const isActive = link.getAttribute('href') === activeHash;
            link.classList.toggle('active', isActive);
            if (isActive) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', event => {
            const hash = link.getAttribute('href');
            const target = navTargets.get(hash);
            if (hash !== '#' && !target) return;

            event.preventDefault();

            if (mobileNav.style.display === 'flex') {
                mobileNav.style.display = 'none';
                iconBars.style.display = 'block';
                iconTimes.style.display = 'none';
            }

            const top = target
                ? window.scrollY + target.getBoundingClientRect().top - headerBar.getBoundingClientRect().bottom
                : 0;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });

    // --- 3. Return to Top Button ---
    const returnBtn = document.getElementById('return-button');
    let scrollFrame = null;

    function updateScrollState() {
        scrollFrame = null;
        updateActiveLink();
        returnBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
    }

    function scheduleScrollUpdate() {
        if (scrollFrame === null) {
            scrollFrame = window.requestAnimationFrame(updateScrollState);
        }
    }

    window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
    window.addEventListener('resize', scheduleScrollUpdate);
    window.addEventListener('pageshow', scheduleScrollUpdate);
    updateScrollState();

    returnBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- 4. Tabs Toggle (Edu, Job, Cert) ---
    const tabBtns = [
        { btn: document.getElementById('edu-btn'), content: document.getElementById('education-tab') },
        { btn: document.getElementById('job-btn'), content: document.getElementById('trabalhos-tab') },
        { btn: document.getElementById('cert-btn'), content: document.getElementById('cert-tab') }
    ];

    tabBtns.forEach(item => {
        if(item.btn && item.content) {
            item.btn.addEventListener('click', () => {
                // Remove active classes and hide contents
                tabBtns.forEach(t => {
                    t.btn.classList.remove('active-tab');
                    t.content.style.display = 'none';
                });
                
                // Add active class and show content
                item.btn.classList.add('active-tab');
                item.content.style.display = 'block';
            });
        }
    });


    // --- 5. Dynamic Footer Year ---
    const copyrightYear = document.getElementById('copyright-year');
    if (copyrightYear) {
        copyrightYear.textContent = new Date().getFullYear();
    }

    // --- 6. Scroll Reveal Animations (Intersection Observer) ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const fadeElements = document.querySelectorAll('.item-fade, .section-fade');
    
    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => {
        fadeObserver.observe(el);
    });
});