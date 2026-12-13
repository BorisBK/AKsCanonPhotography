// AKS CANON PHOTOGRAPHY — shared behaviour

document.addEventListener('DOMContentLoaded', () => {
  /* Header background on scroll */
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    if (window.scrollY > 12) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile nav toggle */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  const setNav = (open) => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? '✕' : '☰';
  };
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      setNav(!nav.classList.contains('open'));
    });
    nav.querySelectorAll('a').forEach((link) =>
      link.addEventListener('click', () => setNav(false))
    );
    // Tap outside the menu to close it
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) setNav(false);
    });
  }

  /* Grid images use small previews (Photos/previews/...) and keep the
     original in data-full. If a preview is missing, fall back to the original. */
  document.querySelectorAll('img[data-full]').forEach((img) => {
    const useFull = () => { if (img.src !== img.dataset.full) img.src = img.dataset.full; };
    img.addEventListener('error', useFull, { once: true });
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('loading') !== 'lazy') useFull();
  });

  /* Lightbox */
  const lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    const lbImg = lightbox.querySelector('img');
    const lbCap = lightbox.querySelector('.lightbox-cap');
    const closeBtn = lightbox.querySelector('.lightbox-close');

    const open = (src, caption) => {
      lbImg.src = src;
      lbImg.alt = caption || '';
      lbCap.textContent = caption || '';
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    };
    const close = () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
      lbImg.src = '';
    };

    document.querySelectorAll('.gallery-item:not(.placeholder)').forEach((item) => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const caption = item.dataset.caption || img.alt;
        open(img.dataset.full || img.src, caption);
      });
    });

    closeBtn.addEventListener('click', close);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }
});
