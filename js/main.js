// Menú móvil
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

// Aparición suave de secciones
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add('visible'));
}

// Año en el pie
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// Formulario de contacto: abre el correo del visitante con el mensaje preparado
// (GitHub Pages no ejecuta código de servidor; se puede cambiar por Formspree u otro servicio)
const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const data = new FormData(form);
    const to = form.dataset.email;
    const subject = `Consulta web: ${data.get('servicio')} - ${data.get('empresa') || data.get('nombre')}`;
    const body = [
      `Nombre: ${data.get('nombre')}`,
      `Empresa: ${data.get('empresa')}`,
      `Email: ${data.get('email')}`,
      `Teléfono: ${data.get('telefono')}`,
      `Servicio: ${data.get('servicio')}`,
      '',
      data.get('mensaje'),
    ].join('\n');
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const status = document.querySelector('.form-status');
    if (status) status.textContent = 'Se ha abierto tu correo con el mensaje listo para enviar.';
  });
}
