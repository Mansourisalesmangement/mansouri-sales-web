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

// Formulario de contacto: envío a Formspree sin salir de la página
const form = document.querySelector('#contact-form');
if (form) {
  const status = form.querySelector('.form-status');
  const button = form.querySelector('button[type="submit"]');
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    button.disabled = true;
    status.textContent = 'Enviando…';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        form.reset();
        status.textContent = '¡Gracias! Hemos recibido tu mensaje y te responderemos pronto.';
      } else {
        const data = await res.json().catch(() => ({}));
        status.textContent = (data.errors && data.errors.map((e) => e.message).join(', '))
          || 'No se ha podido enviar. Escríbenos a contacto@mansourisalesmanagement.com.';
      }
    } catch (err) {
      status.textContent = 'Error de conexión. Inténtalo de nuevo o escríbenos a contacto@mansourisalesmanagement.com.';
    } finally {
      button.disabled = false;
    }
  });
}
