(()=>{
  const qs = (s,el=document)=>el.querySelector(s);

  const copy = qs('#copyAddr');
  if (copy) {
    copy.addEventListener('click', async () => {
      const text = (qs('#firma')?.innerText || '').trim();
      try{
        await navigator.clipboard.writeText(text);
        copy.textContent = 'Adresse kopiert ✓';
        setTimeout(()=> copy.textContent = 'Adresse kopieren', 1800);
      }catch{
        alert('Kopieren nicht möglich.');
      }
    });
  }

  qs('#printPage')?.addEventListener('click', () => window.print());

  const d = new Date();
  const iso = d.toISOString().slice(0,10);
  const disp = d.toLocaleDateString('de-CH', { year:'numeric', month:'2-digit', day:'2-digit' });
  const t = qs('#standDatum');
  if (t){ t.dateTime = iso; t.textContent = disp; }
  const y = qs('#copyYear');
  if (y){ y.textContent = d.getFullYear(); }
})();
