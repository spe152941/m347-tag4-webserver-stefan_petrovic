(()=>{
  const btns = Array.from(document.querySelectorAll('.fbtn'));
  const cards = Array.from(document.querySelectorAll('.veh-card'));
  if (!btns.length) return;

  function setFilter(key){
    btns.forEach(b => b.classList.toggle('aktiv', b.dataset.fil === key));
    cards.forEach(c => {
      if(key === 'all'){ c.style.display = ''; return; }
      c.style.display = (c.dataset.cat === key) ? '' : 'none';
    });
  }

  btns.forEach(b => b.addEventListener('click', () => setFilter(b.dataset.fil)));

  const p = new URLSearchParams(location.search);
  const fromUrl = (p.get('fil') || '').toUpperCase();
  if(['A1','A2','A','B'].includes(fromUrl)) setFilter(fromUrl); else setFilter('all');
})();
