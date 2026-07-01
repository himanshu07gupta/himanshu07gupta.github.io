export function initCommandPalette(): void {
  const root = document.getElementById('cmdk');
  const input = document.getElementById('cmdk-input') as HTMLInputElement | null;
  const list = document.getElementById('cmdk-list');
  if (!root || !input || !list) return;

  const items = Array.from(list.querySelectorAll<HTMLElement>('.cmdk-item'));
  let active = 0;

  const visible = () => items.filter((it) => !it.classList.contains('hidden'));
  const setActive = (i: number) => {
    const vis = visible();
    if (!vis.length) return;
    active = (i + vis.length) % vis.length;
    items.forEach((it) => it.classList.remove('is-active'));
    vis[active].classList.add('is-active');
    vis[active].scrollIntoView({ block: 'nearest' });
  };
  const filter = (q: string) => {
    const s = q.toLowerCase();
    items.forEach((it) => {
      const t = it.querySelector('.cmdk-item-label')?.textContent?.toLowerCase() ?? '';
      it.classList.toggle('hidden', !t.includes(s));
    });
    setActive(0);
  };
  const open = () => {
    root.classList.remove('hidden');
    requestAnimationFrame(() => root.classList.add('is-open'));
    input.value = '';
    filter('');
    input.focus();
    document.documentElement.classList.add('cmdk-open');
  };
  const close = () => {
    root.classList.remove('is-open');
    document.documentElement.classList.remove('cmdk-open');
    setTimeout(() => root.classList.add('hidden'), 200);
  };
  const run = (it?: HTMLElement) => {
    if (!it) return;
    const action = it.dataset.action ?? '';
    close();
    if (action === 'toggle-theme') {
      document.getElementById('theme-toggle')?.click();
      return;
    }
    if (action.startsWith('#')) {
      document.querySelector(action)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (it.dataset.external === 'true') {
      window.open(action, '_blank', 'noopener');
      return;
    }
    window.location.href = action;
  };

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      root.classList.contains('is-open') ? close() : open();
      return;
    }
    if (!root.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive(active + 1);
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive(active - 1);
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      run(visible()[active]);
    }
  });
  input.addEventListener('input', () => filter(input.value));
  items.forEach((it) => it.addEventListener('click', () => run(it)));
  root.querySelector('[data-cmdk-close]')?.addEventListener('click', close);
  document.querySelectorAll('[data-cmdk-open]').forEach((b) => b.addEventListener('click', open));
}
