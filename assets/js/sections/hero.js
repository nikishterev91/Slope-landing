(function () {
    "use strict";

    const prevSlide = document.getElementById('prevSlide');
    const nextSlide = document.getElementById('nextSlide');
    const slides = document.querySelectorAll('.preview-card__slide');
    const imgs = document.querySelectorAll('.preview-card__img');
    const dots = document.querySelectorAll('.preview-card__dot');

    if (prevSlide && nextSlide && slides.length > 0) {
        let currentIdx = 0;
        const totalSlides = slides.length;

        const goToSlide = (idx) => {
            slides[currentIdx].classList.remove('active');
            imgs[currentIdx].classList.remove('active');
            dots[currentIdx].classList.remove('active');

            currentIdx = (idx + totalSlides) % totalSlides;

            slides[currentIdx].classList.add('active');
            imgs[currentIdx].classList.add('active');
            dots[currentIdx].classList.add('active');
        };

        prevSlide.addEventListener('click', () => goToSlide(currentIdx - 1));
        nextSlide.addEventListener('click', () => goToSlide(currentIdx + 1));

        dots.forEach((dot , idx) => {
            dot.style.cursor = 'pointer';
            dot.addEventListener('click', () => goToSlide(idx));
        });
    }

    if (slides.length > 0) {
        slides.forEach((s, idx) => {
            s.classList.toggle("active", idx === 0);
            imgs[idx].classList.toggle("active", idx === 0);
            dots[idx].classList.toggle("active", idx === 0);
        });
    }
})();
