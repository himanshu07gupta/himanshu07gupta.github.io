function splitWords(el: HTMLElement): void {
  const text = el.textContent ?? '';
  el.textContent = '';
  let wi = 0;
  for (const token of text.split(/(\s+)/)) {
    if (token.trim() === '') {
      el.appendChild(document.createTextNode(token));
      continue;
    }
    const outer = document.createElement('span');
    outer.className = 'kinetic-word';
    const inner = document.createElement('span');
    inner.className = 'kinetic-inner';
    inner.textContent = token;
    inner.style.transitionDelay = `${wi * 0.05}s`;
    outer.appendChild(inner);
    el.appendChild(outer);
    wi++;
  }
}

export function initReveal(): void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll<HTMLElement>('.kinetic').forEach(splitWords);

  if (reduce) {
    document.querySelectorAll('.kinetic, .reveal').forEach((e) => e.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    document.querySelectorAll('.kinetic, .reveal').forEach((e) => io.observe(e));
  }

  const navLinks = document.querySelectorAll<HTMLAnchorElement>('[data-navlink]');
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const id = e.target.getAttribute('id');
          navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === `#${id}`));
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' },
  );
  document.querySelectorAll('section[id]').forEach((s) => spy.observe(s));

  const bar = document.getElementById('scroll-progress');
  if (bar) {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
}
