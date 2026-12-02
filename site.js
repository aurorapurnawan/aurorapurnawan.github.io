/* Aurora Purnawan – shared scripts */
(() => {
  async function exists(url) {
    try {
      const response = await fetch(url, { method: 'HEAD', cache: 'no-store' });
      return response.ok;
    } catch (error) {
      return false;
    }
  }

  /* Screen recordings: assets/<name>.mp4 (or .mov / .webm), plus an optional cover image assets/<name>.jpg.
     Until a recording exists, the placeholder shows (or the frame stays hidden). */
  document.querySelectorAll('video[data-demo]').forEach(async (video) => {
    const phone = video.closest('.phone');
    const base = video.dataset.demo;
    for (const ext of ['mp4', 'mov', 'webm']) {
      const url = `${base}.${ext}`;
      if (await exists(url)) {
        if (await exists(`${base}.jpg`)) video.poster = `${base}.jpg`;
        video.src = url;
        phone.classList.remove('is-empty');
        return;
      }
    }
  });

  /* The CV link appears once cv.pdf is uploaded next to the pages */
  const cvItems = document.querySelectorAll('[data-cv]');
  if (cvItems.length) {
    exists('cv.pdf').then((ok) => {
      if (ok) cvItems.forEach((item) => { item.hidden = false; });
    });
  }

  /* Floating contact card: always open on wide screens, a tap-to-open button on smaller ones */
  const float = document.querySelector('.contact-float');
  if (float) {
    const wide = window.matchMedia('(min-width: 78rem)');
    const sync = () => { float.open = wide.matches; };
    sync();
    wide.addEventListener('change', sync);
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && float.open && !wide.matches) {
        float.open = false;
        float.querySelector('summary').focus();
      }
    });
    document.addEventListener('click', (event) => {
      if (float.open && !wide.matches && !float.contains(event.target)) float.open = false;
    });
  }
})();
