(()=>{
  const btns = Array.from(document.querySelectorAll('.fbtn'));
  const cards = Array.from(document.querySelectorAll('.preis-card'));
  if (!btns.length || !cards.length) return;

  function setFilter(key){
    btns.forEach(b => {
      const active = b.dataset.fil === key;
      b.classList.toggle('aktiv', active);
      b.setAttribute('aria-selected', String(active));
    });

    cards.forEach(c => {
      if(key === 'all'){ c.style.display = ''; return; }
      const cat = c.dataset.cat;
      const ok =
        (key === 'B' && cat === 'B') ||
        (key === 'VKU' && cat === 'VKU') ||
        (key === 'MOTO' && cat === 'MOTO');
      c.style.display = ok ? '' : 'none';
    });
  }

  btns.forEach(b => b.addEventListener('click', () => setFilter(b.dataset.fil)));

  const p = new URLSearchParams(location.search);
  const fromUrl = (p.get('fil') || '').toUpperCase();
  if(['MOTO','B','VKU'].includes(fromUrl)) setFilter(fromUrl); else setFilter('all');
})();
