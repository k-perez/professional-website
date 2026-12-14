const toggle = document.querySelector('[data-nav-toggle]');
const nav = document.querySelector('[data-nav]');

if (toggle instanceof HTMLButtonElement && nav instanceof HTMLElement) {
  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  };

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    setOpen(open);
    if (open) {
      const firstLink = nav.querySelector('a');
      if (firstLink instanceof HTMLElement) firstLink.focus();
    }
  });

  nav.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element) || !target.closest('a')) return;
    window.setTimeout(() => setOpen(false), 0);
  });

  window.matchMedia('(max-width: 900px)').addEventListener('change', (event) => {
    if (!event.matches) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
}
