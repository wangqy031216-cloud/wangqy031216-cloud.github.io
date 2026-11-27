function toggleBox(id) {
  var el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle('open');
}

function toggleMobileNav() {
  var nav = document.getElementById('navbarMain');
  if (!nav) return;
  nav.classList.toggle('show');
}
