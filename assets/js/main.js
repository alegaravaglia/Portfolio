// =========================================================
// Alessandro Garavaglia — Portfolio 25·26
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- mobile nav toggle ---------- */
  const toggle = document.querySelector('.nav__toggle');
  const links  = document.querySelector('.nav__links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', links.classList.contains('is-open'));
    });
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => links.classList.remove('is-open'));
    });
  }

  /* ---------- reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => io.observe(el));

  /* ---------- scroll progress rail + active nav + accent color ---------- */
  const railFill = document.querySelector('.rail__fill');
  const railDot  = document.querySelector('.rail__dot');
  const navLinks = document.querySelectorAll('.nav__links a');
  const sections = document.querySelectorAll('[data-accent]');

  function hexToRgb(hex){
    const v = hex.replace('#','');
    const bigint = parseInt(v.length===3 ?
      v.split('').map(c=>c+c).join('') : v, 16);
    return [(bigint>>16)&255, (bigint>>8)&255, bigint&255];
  }

  function updateOnScroll(){
    const doc = document.documentElement;
    const scrollTop = window.scrollY;
    const scrollHeight = doc.scrollHeight - window.innerHeight;
    const pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

    if (railFill) railFill.style.height = pct + '%';
    if (railDot)  railDot.style.top = pct + '%';

    let current = null;
    sections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= window.innerHeight * 0.4) {
        current = sec;
      }
    });

    if (current) {
      const accent = current.getAttribute('data-accent') || '#00B47D';
      const id = current.id;
      if (railFill) railFill.style.backgroundColor = accent;
      if (railDot)  {
        railDot.style.backgroundColor = accent;
        const [r,g,b] = hexToRgb(accent);
        railDot.style.boxShadow = `0 0 0 4px rgba(${r},${g},${b},0.18)`;
      }
      navLinks.forEach(a => {
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + id);
      });
    }
  }

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  window.addEventListener('resize', updateOnScroll);
  updateOnScroll();

});
