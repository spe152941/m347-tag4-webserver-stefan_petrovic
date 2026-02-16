(function(){
  const btn = document.querySelector('[data-menue-btn]');
  const dd  = document.querySelector('[data-dropdown]');
  if(btn && dd){
    const offen = () => dd.classList.contains('oeffnen');
    const auf   = () => { dd.classList.add('oeffnen'); btn.setAttribute('aria-expanded','true'); };
    const zu    = () => { dd.classList.remove('oeffnen'); btn.setAttribute('aria-expanded','false'); };

    btn.addEventListener('click', (e)=>{ e.stopPropagation(); offen() ? zu() : auf(); });
    document.addEventListener('click', (e)=>{ if(offen() && !dd.contains(e.target) && e.target!==btn) zu(); });
    document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') zu(); });
    dd.querySelectorAll('a').forEach(a=> a.addEventListener('click', zu));
  }

  const here = location.pathname.replace(/\/index\.html$/,'');
  const markActive = (selector) => {
    document.querySelectorAll(selector).forEach(a=>{
      const href = (a.getAttribute('href')||'').replace(/\/index\.html$/,'');
      if(here.endsWith(href)) a.classList.add('aktiv');
    });
  };
  markActive('.dropdown-panel a');
  markActive('.hauptnav a');
})();
