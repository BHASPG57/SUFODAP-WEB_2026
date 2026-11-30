/*---------------------------------------------------------------------
  File Name: custom.js (Blindado sin dependencia de jQuery para el loader)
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

// Se ejecuta apenas carga el HTML y tiene respaldo máximo de 800ms
document.addEventListener('DOMContentLoaded', function () {
  setTimeout(cerrarLoader, 450);

  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});

setTimeout(cerrarLoader, 800);

// Utilidad global para cotizar cualquier producto por WhatsApp
function cotizarWhatsApp(nombreProducto) {
  const telefono = "573232661925";
  const mensaje = encodeURIComponent(
    "Hola SUFODAP, me interesa cotizar el siguiente producto: " + nombreProducto
  );
  window.open("https://wa.me/" + telefono + "?text=" + mensaje, "_blank", "noopener");
}