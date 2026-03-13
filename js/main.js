/* ============================================================
   VIMEDENT — JavaScript principal
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. Navbar: sombra al hacer scroll ── */
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  });


  /* ── 2. Menú burger (móvil) ── */
  const burger   = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');

  burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Cierra el menú al dar click en un link
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });


  /* ── 3. Scroll reveal (anima elementos al entrar en vista) ── */
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Pequeño delay escalonado para que no aparezcan todos a la vez
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));


  /* ── 4. Resaltar el día de hoy en la tabla de horario ── */
  const days  = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
  const today = days[new Date().getDay()];

  document.querySelectorAll('.schedule-table tbody tr').forEach(row => {
    if (row.cells[0].textContent.trim() === today) {
      row.classList.add('day-today');
    }
  });

});
