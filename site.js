const menu = document.querySelector('header details');
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) menu.open = false;
});
document.addEventListener('keydown', e => {
  if (menu.open && e.key === 'Escape') {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
const face = document.querySelector('.face');
const cast = document.querySelectorAll('[data-actor]');
for (const button of cast) {
  button.addEventListener('click', () => {
    const name = button.getAttribute('aria-label');
    for (const other of cast) other.setAttribute('aria-pressed', String(button === other));
    face.src = button.querySelector('img').src;
    face.alt = name;
    document.querySelector('figcaption b').textContent = name;
  });
}
