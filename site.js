const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menu && nav) {
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', e => {
    if (e.target.closest('a')) { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }
  });
}
const purchaseUrl = window.TETBA_CONFIG?.selarUrl;
if (purchaseUrl) {
  document.querySelectorAll('[data-selar]').forEach(link => { link.href = purchaseUrl; });
}
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
