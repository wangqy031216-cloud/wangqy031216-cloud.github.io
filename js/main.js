(function () {
  var saved = localStorage.getItem('qw-theme');
  if (saved === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();

function updateThemeIcon() {
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;
  var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  btn.innerHTML = isDark
    ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
    : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  btn.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
}

function toggleTheme() {
  var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  if (isDark) {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('qw-theme', 'light');
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('qw-theme', 'dark');
  }
  updateThemeIcon();
}

function toggleDrawer(boxId, btnEl) {
  var el = document.getElementById(boxId);
  if (!el) return;
  var isOpen = el.classList.toggle('open');
  if (btnEl) {
    btnEl.classList.toggle('active', isOpen);
  }
}

function copyBib(boxId, btnEl) {
  var box = document.getElementById(boxId);
  if (!box) return;
  var code = box.innerText.replace(/^Copy(ied!)?\s*/i, '').trim();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code).then(function () {
      var orig = btnEl.textContent;
      btnEl.textContent = 'Copied!';
      setTimeout(function () {
        btnEl.textContent = orig;
      }, 1500);
    });
  }
}

function searchPubs(query) {
  var q = (query || '').toLowerCase().trim();
  var items = document.querySelectorAll('.pub-list .pub-item');
  var visibleCount = 0;
  items.forEach(function (item) {
    var text = item.textContent.toLowerCase();
    var match = !q || text.indexOf(q) !== -1;
    item.style.display = match ? '' : 'none';
    if (match) visibleCount++;
  });
  var emptyMsg = document.getElementById('pub-empty-msg');
  if (emptyMsg) {
    emptyMsg.style.display = visibleCount === 0 ? 'block' : 'none';
  }
}

function openLightbox(src, alt) {
  var lb = document.getElementById('lightbox');
  var img = document.getElementById('lightbox-img');
  if (!lb || !img) return;
  img.src = src;
  img.alt = alt || '';
  lb.classList.add('open');
}

function closeLightbox() {
  var lb = document.getElementById('lightbox');
  if (lb) lb.classList.remove('open');
}

function toggleMobileNav() {
  var nav = document.getElementById('site-nav');
  if (nav) nav.classList.toggle('open');
}

window.addEventListener('DOMContentLoaded', function () {
  updateThemeIcon();
});

window.addEventListener('scroll', function () {
  var bar = document.getElementById('scroll-progress');
  if (!bar) return;
  var docH = document.documentElement.scrollHeight - window.innerHeight;
  var pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
  bar.style.width = Math.min(100, Math.max(0, pct)) + '%';
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeLightbox();
});
