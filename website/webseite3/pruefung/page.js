(()=>{
  const list = document.getElementById('ablaufList');
  const bar  = document.querySelector('.progress-bar');
  const txt  = document.querySelector('.progress-text strong');

  const KEY = 'drivesafe_pruefung_checklist_v1';

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
      Array.from(list.elements).forEach(inp => {
        if (inp.type === 'checkbox' && saved[inp.name] !== undefined) {
          inp.checked = !!saved[inp.name];
        }
      });
    } catch {}
    update();
  }

  function save() {
    const obj = {};
    Array.from(list.elements).forEach(inp => {
      if (inp.type === 'checkbox') obj[inp.name] = inp.checked;
    });
    localStorage.setItem(KEY, JSON.stringify(obj));
  }

  function update() {
    const boxes = Array.from(list.querySelectorAll('input[type="checkbox"]'));
    const done = boxes.filter(b => b.checked).length;
    const pct = Math.round((done / boxes.length) * 100);
    bar.style.width = pct + '%';
    bar.setAttribute('aria-valuenow', String(pct));
    if (txt) txt.textContent = pct + '%';
  }

  if (list) {
    list.addEventListener('change', () => { save(); update(); });
    load();
  }

  const resetBtn = document.querySelector('[data-reset]');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      Array.from(list.querySelectorAll('input[type="checkbox"]')).forEach(cb => cb.checked = false);
      save(); update();
    });
  }

  const ort = document.getElementById('pr-ort');
  const link = document.getElementById('zuTerminen');
  if (ort && link) {
    const apply = () => {
      const v = ort.value.trim();
      const p = new URLSearchParams({ ort: v });
      link.href = `../kurse-anmeldung/?${p.toString()}`;
    };
    ort.addEventListener('input', apply);
    apply();
  }
})();
