/**
 * app.js — Arranque (index.html). Ya no hay pantalla de login: se cargan los
 * datos de la demo si hace falta, se inicia sesión con la administradora y
 * se entra directo a Vender. El perfil se cambia desde el botón
 * "Cambiar perfil" de la barra superior.
 */

document.addEventListener('DOMContentLoaded', async () => {
  const textoEl = document.getElementById('arranque-texto');
  const reintentarEl = document.getElementById('arranque-reintentar');

  reintentarEl.addEventListener('click', () => window.location.reload());

  try {
    await Demo.asegurar('');
    window.location.replace('pages/venta.html');
  } catch (err) {
    console.error(err);
    textoEl.textContent = 'No se pudieron preparar los datos. Intenta de nuevo.';
    reintentarEl.classList.remove('oculto');
  }
});
