const toggle = document.querySelector('#nav-toggle');
const nav = document.querySelector('#site-nav');
const narrow = matchMedia('(max-width: 33.999rem)');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.hidden = !open;
}
function syncMenu() {
  if (narrow.matches && nav.contains(document.activeElement)) toggle.focus();
  if (!narrow.matches && document.activeElement === toggle) {
    nav.hidden = false;
    nav.querySelector('a').focus();
  }
  setMenu(!narrow.matches);
  toggle.hidden = !narrow.matches;
}
// Show the button before transferring focus from links at a narrow breakpoint.
function updateMenu() {
  if (narrow.matches) toggle.hidden = false;
  syncMenu();
}
updateMenu();
narrow.addEventListener('change', updateMenu);
toggle.addEventListener('click', () => setMenu(nav.hidden));
nav.parentElement.addEventListener('keydown', event => {
  if (event.key === 'Escape' && narrow.matches && !nav.hidden) {
    setMenu(false);
    toggle.focus();
  }
});
