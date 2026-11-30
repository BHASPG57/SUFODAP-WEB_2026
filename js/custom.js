/*---------------------------------------------------------------------
  File Name: custom.js
---------------------------------------------------------------------*/

function cerrarLoader() {
  const loader = document.querySelector('.loader_bg');
  if (loader) {
    loader.classList.add('oculto');
    setTimeout(function () {
      loader.style.display = 'none';
    }, 400);
  }
}

document.addEventListener('DOMContentLoaded', function () {
  setTimeout(cerrarLoader, 450);

  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Carrusel automático de marcas
  if (window.jQuery && $.fn.carousel) {
    $('#carouselMarcasSufodap').carousel({
      interval: 2500,
      ride: 'carousel',
      pause: 'hover'
    });
  }
});

setTimeout(cerrarLoader, 800);

function cotizarWhatsApp(nombreProducto) {
  const telefono = "573232661925";
  const mensaje = encodeURIComponent(
    "Hola SUFODAP, me interesa cotizar el siguiente producto: " + nombreProducto
  );
  window.open("https://wa.me/" + telefono + "?text=" + mensaje, "_blank", "noopener");
}