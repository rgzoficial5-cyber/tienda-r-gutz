(() => {
  'use strict';
  const grid = document.getElementById('rg-real-grid');
  const status = document.getElementById('rg-real-status');
  const dialog = document.getElementById('rg-real-dialog');
  if (!grid || !status || !dialog) return;
  const photo = document.getElementById('rg-real-photo');
  const prev = document.getElementById('rg-real-prev');
  const next = document.getElementById('rg-real-next');
  const count = document.getElementById('rg-real-count');
  const close = document.getElementById('rg-real-close');
  const validPath = /^assets\/modelos-reales\/[a-f0-9]{64}\.(jpg|png|webp)$/;
  let images = [], position = 0, loading = false, lastLoad = 0, opener = null;
  function showPhoto(index) {
    if (!images[index]) return;
    position = index;
    photo.src = images[index];
    photo.alt = 'Modelo real R-GUTZ, fotografía ' + (index + 1);
    count.textContent = (index + 1) + ' / ' + images.length;
    prev.disabled = index === 0;
    next.disabled = index === images.length - 1;
  }
  function render(paths) {
    images = paths;
    grid.replaceChildren();
    paths.forEach((path, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', 'Ampliar fotografía ' + (index + 1));
      const img = document.createElement('img');
      img.src = path;
      img.alt = 'Modelo real R-GUTZ, fotografía ' + (index + 1);
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', () => { button.hidden = true; });
      button.append(img);
      button.addEventListener('click', () => {
        opener = button;
        showPhoto(index);
        if (!dialog.open) dialog.showModal();
        close.focus();
      });
      grid.append(button);
    });
    status.textContent = paths.length ? 'Personas reales. Estilo auténtico.' : 'Próximamente: fotografías de nuestros modelos reales.';
  }
  async function load() {
    if (loading || dialog.open) return;
    loading = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch('assets/modelos-reales/galeria.json', {cache: 'no-store', signal: controller.signal});
      if (!response.ok) throw new Error('Galería no disponible');
      const data = await response.json();
      if (!Array.isArray(data.images)) throw new Error('Formato inválido');
      const paths = [...new Set(data.images.filter(path => typeof path === 'string' && validPath.test(path)))];
      if (JSON.stringify(images) !== JSON.stringify(paths) || !lastLoad) render(paths);
      lastLoad = Date.now();
    } catch (error) {
      if (!images.length) status.textContent = 'No pudimos cargar la galería. Volvé a intentarlo más tarde.';
    } finally { clearTimeout(timeout); loading = false; }
  }
  close.addEventListener('click', () => dialog.close());
  prev.addEventListener('click', () => showPhoto(position - 1));
  next.addEventListener('click', () => showPhoto(position + 1));
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); showPhoto(position - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); showPhoto(position + 1); }
  });
  dialog.addEventListener('close', () => {
    photo.removeAttribute('src');
    if (opener && opener.isConnected) opener.focus();
  });
  void load();
  setInterval(() => { if (!document.hidden && !document.getElementById('tienda').hidden) void load(); }, 300000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - lastLoad > 300000) void load(); });
})();
