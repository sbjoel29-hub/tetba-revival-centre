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
document.querySelectorAll('[data-book]').forEach(button => button.addEventListener('click', () => {
  const dialog = document.querySelector('#book-dialog');
  if (dialog && typeof dialog.showModal === 'function') dialog.showModal();
}));
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
const purchaseUrl = window.TETBA_CONFIG?.selarUrl?.trim();
if (purchaseUrl) {
  try {
    const url = new URL(purchaseUrl);
    if (url.protocol === 'https:' && (url.hostname === 'selar.com' || url.hostname.endsWith('.selar.com'))) {
      document.querySelectorAll('[data-selar]').forEach(link => {
        link.href = url.href;
        link.hidden = false;
      });
      const description = document.querySelector('#book-dialog p');
      if (description) description.textContent = 'Continue to Selar to view the current purchase options for Revive Us Again! by James Ocheje.';
    }
  } catch { /* Keep the ministry contact options available. */ }
}
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
