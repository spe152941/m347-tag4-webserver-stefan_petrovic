(()=>{
  const qs  = (sel, el=document) => el.querySelector(sel);

  const copyBtn = qs('#copyAddr');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const addr = (qs('#adresse')?.innerText || '').trim();
      try {
        await navigator.clipboard.writeText(addr);
        copyBtn.textContent = 'Adresse kopiert ✓';
        setTimeout(() => copyBtn.textContent = 'Adresse kopieren', 1800);
      } catch {
        alert('Adresse konnte nicht kopiert werden.');
      }
    });
  }

  const form = qs('#kontaktForm');
  if (form) {
    const show = (id,msg) => { const el = qs(`.fehlermsg[data-for="${id}"]`); if(el) el.textContent = msg||''; };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      ['vorname','name','email','betreff','nachricht','agree'].forEach(id => show(id,''));
      let ok = true;

      const need = ['vorname','name','email','betreff','nachricht'];
      need.forEach(id => {
        const el = qs('#'+id);
        if(!el.value.trim()){ show(id,'Dieses Feld ist erforderlich.'); ok = false; }
      });

      const email = qs('#email').value.trim();
      if(email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ show('email','Bitte gültige E-Mail angeben.'); ok=false; }

      const agree = qs('#agree');
      if(!agree.checked){ show('agree','Bitte Zustimmung erteilen.'); ok=false; }

      if(!ok) return;

      qs('#successMsg').hidden = false;
      form.reset();
      setTimeout(()=>{ qs('#successMsg').hidden = true; }, 4500);
    });

    const p = new URLSearchParams(location.search);
    const parts = [];
    if (p.get('paket'))    parts.push(`Paket: ${decodeURIComponent(p.get('paket'))}`);
    if (p.get('fahrzeug')) parts.push(`Fahrzeug: ${decodeURIComponent(p.get('fahrzeug'))}`);
    if (p.get('ort'))      parts.push(`Standort: ${decodeURIComponent(p.get('ort'))}`);
    if (parts.length){
      const msg = qs('#nachricht');
      msg.value = (msg.value ? msg.value + '\n' : '') + parts.join('\n');
      if (p.get('paket')) qs('#betreff').value = 'Kursberatung / Anmeldung';
    }
  }
})();
