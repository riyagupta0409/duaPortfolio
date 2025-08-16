// Simple animation helpers: scroll reveal + parallax
export function initAnimations() {
  initReveal();
  initParallax();
}

function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || els.length === 0) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('inview');
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

  els.forEach((el) => io.observe(el));
}

function initParallax() {
  const els = document.querySelectorAll('[data-parallax]');
  if (els.length === 0) return;

  const handle = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    els.forEach((el) => {
      const speed = parseFloat(el.getAttribute('data-parallax')) || 0.2;
      el.style.transform = `translateY(${Math.round(scrollY * speed)}px)`;
    });
  };

  handle();
  window.addEventListener('scroll', handle, { passive: true });
}
