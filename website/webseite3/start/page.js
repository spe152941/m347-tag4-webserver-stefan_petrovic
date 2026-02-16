(()=>{
  const root = document.querySelector('[data-hero]');
  if (!root) return;

  const slides = Array.from(root.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('.hero .hero-dots .dot'));
  const HERO_INTERVAL = 6000;
  let index = 0;
  let timer;

  function show(i) {
    slides.forEach((s, si) => s.classList.toggle('aktiv', si === i));
    dots.forEach((d, di) => d.classList.toggle('aktiv', di === i));
    index = i;
  }

  function next() {
    const i = (index + 1) % slides.length;
    show(i);
  }

  function start() {
    stop();
    timer = setInterval(next, HERO_INTERVAL);
  }

  function stop() {
    if (timer) clearInterval(timer);
  }

  show(0);
  start();

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      show(i);
      start();
    });
  });

  const hero = document.querySelector('.hero');
  hero.addEventListener('mouseenter', stop);
  hero.addEventListener('mouseleave', start);
  hero.addEventListener('focusin', stop);
  hero.addEventListener('focusout', start);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop(); else start();
  });
})();
