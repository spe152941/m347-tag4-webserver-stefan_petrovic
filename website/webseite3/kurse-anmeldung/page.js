(()=>{
  const qs  = (sel, el=document) => el.querySelector(sel);
  const qsa = (sel, el=document) => Array.from(el.querySelectorAll(sel));

  const tabs = qsa('.tabs .tab');
  const formTitle = qs('#formTitle');
  const catField  = qs('#catField');
  const motoGroup = qs('.gruppe-MOTO');
  const bGroup    = qs('.gruppe-B');
  const motoKlasse = qs('#motoKlasse');

  function setCategory(cat){
    tabs.forEach(t => {
      const active = t.dataset.cat === cat;
      t.classList.toggle('aktiv', active);
      t.setAttribute('aria-selected', String(active));
    });

    if(cat === 'B'){
      bGroup.hidden = false;
      motoGroup.hidden = true;
      catField.value = 'B';
      formTitle.textContent = 'Anmeldung – Kategorie B';
    }else{
      bGroup.hidden = true;
      motoGroup.hidden = false;
      catField.value = cat;
      motoKlasse.value = cat;
      formTitle.textContent = `Anmeldung – Kategorie ${cat}`;
    }
    filterCards();
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => setCategory(tab.dataset.cat));
  });

  const cards = qsa('#cards .card');
  const ortInput = qs('#ort');
  const urlParams = new URLSearchParams(location.search);
  const ortFromURL = urlParams.get('ort');
  if(ortFromURL){ ortInput.value = decodeURIComponent(ortFromURL); }

  const hint = qs('#pruefungHint');

  const EXAM_SLOTS = {
    'bern':  { title: 'Prüfungstermin – Bern Muri',    info: 'Mi 12.03. 09:30' },
    'zürich':{ title: 'Prüfungstermin – Zürich Albisgütli', info: 'Fr 14.03. 13:45' }
  };

  function updateExamHint(){
    const v = (ortInput.value || '').trim().toLowerCase();
    if(!v){
      hint.hidden = true;
      hint.innerHTML = '';
      return;
    }
    const slot = EXAM_SLOTS[v];
    if(slot){
      hint.hidden = false;
      hint.innerHTML = `
        <div>
          <strong>${slot.title}</strong> • ${slot.info}
        </div>
        <button class="mini" type="button" id="examEnroll">Anmelden</button>
      `;
      const btn = qs('#examEnroll', hint);
      if(btn){
        btn.addEventListener('click', () => {
          setCategory('B');
          const terminField = qs('#terminField');
          if(terminField) terminField.value = slot.title + ' – ' + slot.info;
          const standort = qs('#standort');
          if(standort) standort.value = ortInput.value.trim();
          const bem = qs('#bemerkung');
          if(bem){
            const line = `Prüfung: ${slot.title} • ${slot.info}`;
            bem.value = (bem.value ? bem.value + '\n' : '') + line;
          }
          qs('#anmeldung')?.scrollIntoView({behavior:'smooth', block:'start'});
        });
      }
    }else{
      hint.hidden = false;
      hint.innerHTML = `<div><strong>Derzeit keine Prüfungstermine verfügbar</strong> am gewählten Ort.</div>`;
    }
  }

  function filterCards(){
    const activeCat = tabs.find(t => t.classList.contains('aktiv'))?.dataset.cat || 'B';
    const ort = ortInput.value.trim().toLowerCase();
    cards.forEach(card => {
      const matchCat = card.dataset.cat === activeCat || (['A1','A2','A'].includes(activeCat) && ['A1','A2','A'].includes(card.dataset.cat));
      const matchOrt = !ort || card.dataset.ort.toLowerCase().includes(ort);
      card.style.display = (matchCat && matchOrt) ? '' : 'none';
    });
    updateExamHint();
  }
  filterCards();

  qs('#filterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    filterCards();
    const p = new URLSearchParams(location.search);
    if(ortInput.value) p.set('ort', ortInput.value); else p.delete('ort');
    history.replaceState(null,'', `${location.pathname}?${p.toString()}`);
  });

  const terminField = qs('#terminField');
  qsa('.card .mini').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.fill;
      setCategory(cat);
      terminField.value = btn.dataset.title || '';
      qs('#standort').value = btn.closest('.card')?.dataset.ort || '';
      qs('#anmeldung').scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  const form = qs('#anmeldung');
  const requiredIDs = ['name','vorname','email','phone','adresse','plzort','geburtsdatum','standort'];
  function showError(id, msg){ const el = qs(`.fehlermsg[data-for="${id}"]`); if(el) el.textContent = msg || ''; }
  function clearErrors(){ requiredIDs.forEach(id => showError(id, '')); showError('kursB',''); showError('motoKlasse',''); showError('kursM',''); }

  form.addEventListener('submit', (e) => {
    clearErrors();
    let ok = true;

    requiredIDs.forEach(id => {
      const input = qs('#'+id);
      if(!input.value.trim()){
        showError(id, 'Dieses Feld ist erforderlich.');
        ok = false;
      }
    });

    const email = qs('#email').value.trim();
    if(email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      showError('email','Bitte gültige E-Mail angeben.');
      ok = false;
    }

    if(!bGroup.hidden){
      if(!qs('#kursB').value){ showError('kursB','Bitte Kurs wählen.'); ok = false; }
    } else {
      if(!qs('#motoKlasse').value){ showError('motoKlasse','Bitte Klasse wählen.'); ok = false; }
      if(!qs('#kursM').value){ showError('kursM','Bitte Kurs wählen.'); ok = false; }
    }

    if(!ok){ e.preventDefault(); form.scrollIntoView({behavior:'smooth', block:'start'}); return; }

    e.preventDefault();
    alert('Danke! Deine Anmeldung wurde erfasst.');
    form.reset();
    terminField.value = '';
    setCategory('B');
  });

  const catURL = (urlParams.get('cat') || '').toUpperCase();
  if(['B','A1','A2','A'].includes(catURL)) setCategory(catURL); else setCategory('B');

  const bem = qs('#bemerkung');
  if (bem) {
    const parts = [];
    const paket = urlParams.get('paket');
    const fahrzeug = urlParams.get('fahrzeug');
    if (paket && paket.trim())   parts.push(`Paket: ${decodeURIComponent(paket)}`);
    if (fahrzeug && fahrzeug.trim()) parts.push(`Fahrzeug: ${decodeURIComponent(fahrzeug)}`);
    if (parts.length) bem.value = (bem.value ? bem.value + '\n' : '') + parts.join('\n');
  }
})();
