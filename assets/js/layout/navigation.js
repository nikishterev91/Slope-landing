(function (){
    "use strict";

    const nav = document.getElementById('nav');
    const onScroll = () => {
        nav.classList.toggle('nav--scrolled', window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav__links');

    document.addEventListener('DOMContentLoaded', () => {
        const langLinks = document.querySelectorAll('.nav__lang-link');

        langLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const chosenLang = e.currentTarget.textContent.trim().toLowerCase();

                document.cookie = `_locale=${chosenLang}; path=/; max-age=31536000; SameSite=Lax`;
            })
        })
    })

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('is-open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.addEventListener('click', (e) => {
            if ('A' === e.target.tagName) {
                navLinks.classList.remove('is-open');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const id = link.getAttribute('href');
            if (id.length <= 1) {
                return;
            }

            const target = document.querySelector(id);
            if (!target) {
                return;
            }

            e.preventDefault();

            const top = target.getBoundingClientRect().top + window.scrollY - 70;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });
})();
