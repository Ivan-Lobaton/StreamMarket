// Pon aquí un número de prueba con indicativo y sin espacios (ej.: '57' + 10 dígitos).
// Si queda vacío, WhatsApp deja elegir a qué contacto enviar el mensaje.
const NUMERO_WHATSAPP = '';
const MENSAJE = 'Hola, quiero cotizar un servicio de streaming.';

document.querySelectorAll('.js-whatsapp').forEach((enlace) => {
    enlace.href = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(MENSAJE)}`;
});

document.getElementById('anio').textContent = new Date().getFullYear();

// Barra compacta al bajar
const barra = document.querySelector('.navbar');
const actualizarBarra = () => barra.classList.toggle('scrolled', window.scrollY > 30);
window.addEventListener('scroll', actualizarBarra, { passive: true });
actualizarBarra();

// Aparición de secciones al hacer scroll
if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const observador = new IntersectionObserver((entradas) => {
        entradas.filter((e) => e.isIntersecting).forEach((e) => {
            e.target.classList.add('visible');
            observador.unobserve(e.target);
        });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach((el) => observador.observe(el));
}

// Cerrar el menú móvil al elegir una sección
const menu = document.getElementById('menu');
menu.querySelectorAll('.nav-link').forEach((enlace) => {
    enlace.addEventListener('click', () => bootstrap.Offcanvas.getInstance(menu)?.hide());
});
