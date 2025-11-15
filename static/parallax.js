// small script to power the parallax / slide-up effect
(function () {
    const img = document.getElementById('heroImage');
    const hero = document.querySelector('.hero');
    const overlay = document.querySelector('.hero-overlay');
    const heroHeight = () => Math.max(window.innerHeight, 600);

    // set an initial height CSS variable so layout keeps the right height
    function setHeroHeight() {
    hero.style.setProperty('--hero-h', heroHeight() + 'px');
    }
    setHeroHeight();
    window.addEventListener('resize', setHeroHeight);

    // will hold requestAnimationFrame id
    let ticking = false;

    function onScroll() {
    if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
    }
    }

    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

    function update() {
    const scrollY = window.scrollY || window.pageYOffset;
    const h = heroHeight();

    // how far we've scrolled past the top of the document, expressed 0..1
    const progress = clamp(scrollY / h, 0, 1);

    // Parallax translation: move image up faster than content for depth
    // We translate image up to -40% of its height at max scroll
    const imgTranslate = -progress * 40; // percent

    // overlay fades out a bit as we scroll
    const overlayOpacity = clamp(1 - progress * 1.2, 0, 1);

    img.style.transform = `translate3d(0, ${imgTranslate}%, 0) scale(${1 - progress * 0.03})`;
    overlay.style.opacity = overlayOpacity;
    overlay.style.transform = `translateY(${progress * 10}vh)`;

    ticking = false;
    }

    // Init position
    update();

    // passive scroll listener for performance
    window.addEventListener('scroll', onScroll, { passive: true });

    // small nicety: set the footer year
    document.getElementById('year').textContent = new Date().getFullYear();
})();