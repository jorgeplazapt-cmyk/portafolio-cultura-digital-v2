/* Cultura y Práctica Digital — Sitio académico
   Funciones JS mínimas (sin dependencias) */

(function(){
  // Menú móvil
  const toggle=document.querySelector('.nav-toggle');
  const links=document.querySelector('.nav-links');
  if(toggle&&links){
    toggle.addEventListener('click',()=>{
      links.classList.toggle('open');
      toggle.setAttribute('aria-expanded',links.classList.contains('open'));
    });
  }

  // Resaltar enlace activo según archivo actual
  const here=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  document.querySelectorAll('.nav-links a').forEach(a=>{
    const href=(a.getAttribute('href')||'').toLowerCase();
    if(href===here||(here===''&&href==='index.html')){
      a.classList.add('active');
    }
  });

  // Animación al hacer scroll
  const io=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Año dinámico en el pie
  document.querySelectorAll('[data-year]').forEach(el=>{
    el.textContent=new Date().getFullYear();
  });
})();
