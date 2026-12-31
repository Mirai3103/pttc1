export function initGlobalMotion() {
  if (typeof window === 'undefined') return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Smooth anchor scrolling via event delegation so it works across all Astro/React islands
  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest('a[href^="#"]');
    if (!(anchor instanceof HTMLAnchorElement)) return;
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const id = href.slice(1);
    const dest = document.getElementById(id);
    if (!dest) return;

    event.preventDefault();
    const stickyHeader = document.getElementById('sticky-header');
    const offset = id === 'trang-chu' ? 0 : stickyHeader ? stickyHeader.offsetHeight + 6 : 70;
    const destY = Math.max(0, dest.getBoundingClientRect().top + window.scrollY - offset);
    window.scrollTo({
      top: destY,
      behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
    });
    if (history.replaceState) {
      history.replaceState(null, '', `#${id}`);
    }
  });

  if (prefersReducedMotion.matches || typeof IntersectionObserver !== 'function') return;

  document.documentElement.classList.add('has-motion');

  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-revealed', 'true');
          revealObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
  );

  const observeReveals = () => {
    document.querySelectorAll('[data-reveal]:not([data-revealed="true"])').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.setAttribute('data-revealed', 'true');
      } else {
        revealObs.observe(el);
      }
    });
  };

  observeReveals();
}
