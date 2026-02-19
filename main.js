(function(){
  'use strict';
  /* NAV SCROLL */
  const nav = document.getElementById('navHeader');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60), {passive:true});
  /* HAMBURGER */
  const hbg = document.getElementById('hamburger');
  const nln = document.getElementById('navLinks');
  hbg.addEventListener('click', () => { hbg.classList.toggle('open'); nln.classList.toggle('open'); });
  nln.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { hbg.classList.remove('open'); nln.classList.remove('open'); }));
  /* SERVICE TABS */
  window.switchTab = function(tab){
    const nat = document.getElementById('tabNaturales');
    const jur = document.getElementById('tabJuridicas');
    const bN  = document.getElementById('btnNaturales');
    const bJ  = document.getElementById('btnJuridicas');
    if(tab === 'naturales'){
      nat.classList.remove('hidden'); jur.classList.add('hidden');
      bN.classList.add('active');     bJ.classList.remove('active');
    } else {
      jur.classList.remove('hidden'); nat.classList.add('hidden');
      bJ.classList.add('active');     bN.classList.remove('active');
    }
    const cards = document.querySelectorAll('#tab' + (tab==='naturales'?'Naturales':'Juridicas') + ' .service-card');
    cards.forEach(c => { c.style.animation = 'none'; c.offsetHeight; c.style.animation = ''; });
  };
  /* SCROLL REVEAL */
  const revealEls = document.querySelectorAll('.reveal');
  const ro = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); ro.unobserve(e.target); }});
  }, {threshold: 0.1});
  revealEls.forEach(el => ro.observe(el));
  /* ACTIVE NAV */
  const sections = document.querySelectorAll('section[id]');
  const navAs    = document.querySelectorAll('.nav-links a:not(.nav-cta)');
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting) navAs.forEach(a => {
        a.style.color = '';
        if(a.getAttribute('href') === '#'+e.target.id) a.style.color = 'var(--gold)';
      });
    });
  }, {rootMargin:'-40% 0px -40% 0px'}).observe(document.getElementById('inicio') || sections[0]);
  sections.forEach(s => new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting) navAs.forEach(a => {
        a.style.color = '';
        if(a.getAttribute('href') === '#'+e.target.id) a.style.color = 'var(--gold)';
      });
    });
  }, {rootMargin:'-40% 0px -40% 0px'}).observe(s));
  /* FORM VALIDATION */
  const form = document.getElementById('contactForm');
  if(!form) return;
  function setErr(fId, eId, msg){ const f=document.getElementById(fId),e=document.getElementById(eId); if(f)f.classList.add('error'); if(e)e.textContent=msg; }
  function clearErrs(){ form.querySelectorAll('.error').forEach(el=>el.classList.remove('error')); form.querySelectorAll('.field-error').forEach(el=>el.textContent=''); }
  function validEmail(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  form.addEventListener('submit', e => {
    e.preventDefault(); clearErrs();
    const nombre  = document.getElementById('nombre').value.trim();
    const email   = document.getElementById('email').value.trim();
    const tipo    = document.getElementById('tipo').value;
    const mensaje = document.getElementById('mensaje').value.trim();
    const priv    = document.getElementById('privacidad').checked;
    let ok = true;
    if(!nombre || nombre.length<3){ setErr('nombre','err-nombre','Por favor ingrese su nombre completo.'); ok=false; }
    if(!email || !validEmail(email)){ setErr('email','err-email','Ingrese un correo electrónico válido.'); ok=false; }
    if(!tipo){ setErr('tipo','err-tipo','Seleccione su tipo de cliente.'); ok=false; }
    if(!mensaje || mensaje.length<20){ setErr('mensaje','err-mensaje','Describa su caso en al menos 20 caracteres.'); ok=false; }
    if(!priv){ document.getElementById('err-privacidad').textContent='Debe aceptar la política de privacidad.'; ok=false; }
    if(!ok) return;
    const btn=document.getElementById('formSubmit'), txt=document.getElementById('submitText'),
          ldr=document.getElementById('submitLoader'), suc=document.getElementById('formSuccess');
    btn.disabled=true; txt.classList.add('hidden'); ldr.classList.remove('hidden');
    setTimeout(() => { ldr.classList.add('hidden'); btn.style.display='none'; suc.classList.remove('hidden'); form.reset(); }, 1800);
  });
  ['nombre','email','tipo','mensaje'].forEach(id => {
    const el=document.getElementById(id); if(!el) return;
    el.addEventListener('input', () => { el.classList.remove('error'); const e=document.getElementById('err-'+id); if(e) e.textContent=''; });
  });
  /* VIDEO FALLBACK */
  const vid = document.getElementById('bgVideo');
  if(vid) vid.addEventListener('error', () => { const w=vid.parentElement; if(w) w.style.background='linear-gradient(135deg,#1A1A1A 0%,#2C2C2C 100%)'; });
})();
