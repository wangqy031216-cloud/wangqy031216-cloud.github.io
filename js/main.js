/* Personal Academic Homepage — Qianyi Wang (Liquid Glass Runtime Controller) */

(function () {
  var saved = localStorage.getItem('qw-theme');
  if (saved === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.documentElement.classList.add('dark');
  }
})();

function isDarkMode() {
  return document.documentElement.getAttribute('data-theme') === 'dark';
}

function updateThemeIcon(animate) {
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;
  var slot = btn.querySelector('.theme-icon-slot');
  if (!slot) {
    slot = document.createElement('span');
    slot.className = 'theme-icon-slot';
    slot.setAttribute('aria-hidden', 'true');
    slot.style.display = 'inline-flex';
    btn.appendChild(slot);
  }
  var dark = isDarkMode();
  var svg = dark
    ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'
    : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  slot.innerHTML = animate ? '<span class="icon-orbit-in">' + svg + '</span>' : svg;
  btn.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
}

function applyThemeState(toDark) {
  if (toDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.documentElement.classList.add('dark');
    localStorage.setItem('qw-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.classList.remove('dark');
    localStorage.setItem('qw-theme', 'light');
  }
  updateThemeIcon(true);
}

function toggleTheme() {
  var toDark = !isDarkMode();
  var btn = document.getElementById('theme-toggle');
  if (window.LiquidGlass && window.LiquidGlass.sweepTheme) {
    window.LiquidGlass.sweepTheme(btn, toDark, function () {
      applyThemeState(toDark);
    });
  } else {
    applyThemeState(toDark);
  }
}

/* Smooth Spring-Height + Optical De-Blur Accordion Drawer for Abs / Bib */
function toggleDrawer(boxId, btnEl) {
  var el = document.getElementById(boxId);
  if (!el) return;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // A second tap while the drawer is closing should reopen it immediately.
  var opening = btnEl ? btnEl.getAttribute('aria-expanded') !== 'true' : !el.classList.contains('open');

  if (el._drawerTimer) {
    clearTimeout(el._drawerTimer);
    el._drawerTimer = 0;
  }

  if (btnEl) {
    btnEl.classList.toggle('active', opening);
    btnEl.setAttribute('aria-expanded', opening ? 'true' : 'false');
    if (window.LiquidGlass && window.LiquidGlass.pulseElement) {
      window.LiquidGlass.pulseElement(btnEl);
    }
  }

  var list = el.closest('.pub-list');

  if (reduced) {
    el.classList.toggle('open', opening);
    if (window.LiquidGlass && list) window.LiquidGlass.followGlass(list);
    return;
  }

  if (opening) {
    el.classList.add('open');
    el.style.transition = 'none';
    el.style.height = 'auto';
    el.style.overflow = 'hidden';
    var targetH = el.scrollHeight;
    el.style.height = '0px';
    el.style.opacity = '0';
    el.style.transform = 'translateY(-6px) scale(0.988)';
    el.style.filter = 'blur(6px)';
    void el.offsetHeight;

    el.style.transition = 'height 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms cubic-bezier(0.22, 1, 0.36, 1), transform 380ms cubic-bezier(0.22, 1, 0.36, 1), filter 300ms cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.height = targetH + 'px';
    el.style.opacity = '1';
    el.style.transform = 'translateY(0) scale(1)';
    el.style.filter = 'blur(0px)';

    el._drawerTimer = setTimeout(function () {
      el.style.height = '';
      el.style.overflow = '';
      el.style.transition = '';
      el.style.transform = '';
      el.style.filter = '';
      el.style.opacity = '';
    }, 400);
  } else {
    var curH = el.scrollHeight;
    el.style.transition = 'none';
    el.style.height = curH + 'px';
    el.style.overflow = 'hidden';
    void el.offsetHeight;

    el.style.transition = 'height 260ms cubic-bezier(0.32, 0.72, 0, 1), opacity 200ms cubic-bezier(0.32, 0.72, 0, 1), transform 240ms cubic-bezier(0.32, 0.72, 0, 1), filter 200ms ease-out';
    el.style.height = '0px';
    el.style.opacity = '0';
    el.style.transform = 'translateY(-5px) scale(0.99)';
    el.style.filter = 'blur(5px)';

    el._drawerTimer = setTimeout(function () {
      el.classList.remove('open');
      el.style.height = '';
      el.style.overflow = '';
      el.style.transition = '';
      el.style.transform = '';
      el.style.filter = '';
      el.style.opacity = '';
    }, 280);
  }
}

function copyBib(boxId, btnEl) {
  var box = document.getElementById(boxId);
  if (!box) return;
  // The feedback label is animated and must never become part of a citation.
  var code = Array.from(box.childNodes).filter(function (node) {
    return node.nodeType === Node.TEXT_NODE;
  }).map(function (node) { return node.textContent; }).join('').trim();

  var label = btnEl.querySelector('.btn-label') || btnEl;
  function feedback(text) {
    if (window.LiquidGlass && window.LiquidGlass.swapText) {
      window.LiquidGlass.swapText(btnEl, text);
    } else {
      label.textContent = text;
    }
  }
  function finish(ok) {
    clearTimeout(btnEl._copyReset);
    btnEl.setAttribute('aria-live', 'polite');
    feedback(ok ? 'Copied!' : 'Retry');
    if (ok && window.LiquidGlass) window.LiquidGlass.pulseElement(btnEl);
    btnEl._copyReset = setTimeout(function () { feedback('Copy'); }, 1600);
  }
  function localCopy() {
    var input = document.createElement('textarea');
    input.value = code;
    input.readOnly = true;
    input.style.cssText = 'position:fixed;left:0;top:0;opacity:0;pointer-events:none';
    document.body.appendChild(input);
    input.select();
    var copied = false;
    try { copied = document.execCommand('copy'); } catch (err) {}
    input.remove();
    btnEl.focus({ preventScroll: true });
    finish(copied);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code).then(function () { finish(true); }, localCopy);
  } else {
    localCopy();
  }
}

/* Unified Publications Filter (GlassTabs Lens Topic + Optional Live Search + Staggered Blur-Spring) */
var activePubTopic = 'all';
var pubGlassTimer = 0;

function applyPubFilters(animateCards) {
  var input = document.getElementById('pub-search-input');
  var q = input ? input.value.toLowerCase().trim() : '';
  var items = document.querySelectorAll('.pub-list .pub-item');
  var visibleCount = 0;
  var entering = [];

  items.forEach(function (item) {
    var topics = (item.getAttribute('data-topic') || '').toLowerCase();
    var text = item.textContent.toLowerCase();
    var topicMatch = activePubTopic === 'all' || topics.indexOf(activePubTopic) !== -1;
    var queryMatch = !q || text.indexOf(q) !== -1;
    var show = topicMatch && queryMatch;
    item.style.display = show ? '' : 'none';
    if (show) {
      if (animateCards) {
        item.classList.remove('pub-filter-in');
        item.style.setProperty('--filter-delay', (visibleCount * 55) + 'ms');
        entering.push(item);
      }
      visibleCount++;
    }
  });

  // Batch the filter animation restart to avoid one forced layout per paper.
  if (entering.length) {
    void entering[0].offsetWidth;
    entering.forEach(function (item) { item.classList.add('pub-filter-in'); });
  }
  var emptyMsg = document.getElementById('pub-empty-msg');
  if (emptyMsg) {
    emptyMsg.style.display = visibleCount === 0 ? 'block' : 'none';
  }

  if (window.LiquidGlass) {
    var list = document.querySelector('.pub-list');
    if (list && window.LiquidGlass.refreshScope) {
      clearTimeout(pubGlassTimer);
      pubGlassTimer = window.setTimeout(function () {
        if (window.LiquidGlass && window.LiquidGlass.refreshScope) {
          window.LiquidGlass.refreshScope(list, false);
        }
      }, 420);
    }
  }
}

function searchPubs() {
  applyPubFilters(false);
}

function selectTopicTab(tabBtn, topic) {
  var group = tabBtn.closest('[data-lg="lens"]');
  if (!group || topic === activePubTopic) return;
  activePubTopic = topic;

  var tabs = group.querySelectorAll('[role="radio"]');
  tabs.forEach(function (btn) {
    var selected = btn === tabBtn;
    btn.setAttribute('aria-checked', selected ? 'true' : 'false');
    btn.tabIndex = selected ? 0 : -1;
    var hl = btn.querySelector('[data-glass-highlight]');
    if (selected && !hl) {
      var span = document.createElement('span');
      span.className = 'tab-highlight';
      span.setAttribute('data-glass-highlight', '');
      span.setAttribute('aria-hidden', 'true');
      btn.insertBefore(span, btn.firstChild);
    } else if (!selected && hl) {
      hl.remove();
    }
  });

  if (window.LiquidGlass && window.LiquidGlass.syncLens) {
    window.LiquidGlass.syncLens(group, true);
  }
  applyPubFilters(true);
}

/* Smooth Travelling Magnifying Lens Preview on Top Nav Click before Optical Focus-Shift Navigation */
function initTopNavLens() {
  var nav = document.getElementById('site-nav');
  if (!nav) return;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var navigationTimer;
  var links = nav.querySelectorAll('a[role="tab"]');
  links.forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 || reduced) return;
      if (link.classList.contains('active')) return;
      var href = link.getAttribute('href');
      if (!href) return;
      e.preventDefault();
      links.forEach(function (a) {
        var sel = a === link;
        a.classList.toggle('active', sel);
        a.setAttribute('aria-selected', sel ? 'true' : 'false');
        var hl = a.querySelector('[data-glass-highlight]');
        if (sel && !hl) {
          var span = document.createElement('span');
          span.className = 'nav-highlight';
          span.setAttribute('data-glass-highlight', '');
          span.setAttribute('aria-hidden', 'true');
          a.insertBefore(span, a.firstChild);
        } else if (!sel && hl) {
          hl.remove();
        }
      });
      var alreadyGlided = 'glassMoving' in nav.dataset;
      if (window.LiquidGlass && window.LiquidGlass.syncLens) {
        window.LiquidGlass.syncLens(nav, true);
      }
      clearTimeout(navigationTimer);
      navigationTimer = window.setTimeout(function () {
        window.location.href = href;
      }, alreadyGlided ? 40 : 100);
    });
  });
}

/* Living GPU Ambient Aurora + Cursor-Tracking Iridescent Crystal Fresnel Rims + 3D Magnetic Tilt */
function initLiquidLightEffects() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Inject living GPU ambient aurora orbs once
  if (!document.querySelector('.ambient-aurora')) {
    var aurora = document.createElement('div');
    aurora.className = 'ambient-aurora';
    aurora.setAttribute('aria-hidden', 'true');
    aurora.setAttribute('data-glass-skip', '');
    aurora.innerHTML =
      '<div class="aurora-orb aurora-orb--warm"></div>' +
      '<div class="aurora-orb aurora-orb--cool"></div>' +
      '<div class="aurora-orb aurora-orb--cursor" id="aurora-cursor-orb"></div>';
    document.body.insertBefore(aurora, document.body.firstChild);
  }

  // Skip pointer-following optics on coarse/touch-only pointers
  if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return;

  var cursorOrb = document.getElementById('aurora-cursor-orb');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.glass-card'));
  var pointerX = -999;
  var pointerY = -999;
  var rafId = 0;

  var updateOptics = function () {
    rafId = 0;
    if (cursorOrb) {
      cursorOrb.style.opacity = '0.75';
      cursorOrb.style.transform = 'translate3d(' + (pointerX - 230) + 'px,' + (pointerY - 230) + 'px,0)';
    }
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var r = card.getBoundingClientRect();
      // Only update cards near or under the cursor (fast distance culling)
      var pad = 220;
      if (pointerX >= r.left - pad && pointerX <= r.right + pad && pointerY >= r.top - pad && pointerY <= r.bottom + pad) {
        var lx = pointerX - r.left;
        var ly = pointerY - r.top;
        card.style.setProperty('--mx', lx.toFixed(1) + 'px');
        card.style.setProperty('--my', ly.toFixed(1) + 'px');
        var inside = lx >= 0 && lx <= r.width && ly >= 0 && ly <= r.height;
        card.style.setProperty('--card-glow', inside ? '1' : '0.35');
        if (card.classList.contains('pillar-card')) {
          if (inside) {
            var nx = (lx / Math.max(r.width, 1) - 0.5) * 2;
            var ny = (ly / Math.max(r.height, 1) - 0.5) * 2;
            card.style.setProperty('--tilt-x', (-ny * 3.2).toFixed(2) + 'deg');
            card.style.setProperty('--tilt-y', (nx * 3.6).toFixed(2) + 'deg');
          } else {
            card.style.setProperty('--tilt-x', '0deg');
            card.style.setProperty('--tilt-y', '0deg');
          }
        }
      } else if (card.style.getPropertyValue('--card-glow') !== '0') {
        card.style.setProperty('--card-glow', '0');
        if (card.classList.contains('pillar-card')) {
          card.style.setProperty('--tilt-x', '0deg');
          card.style.setProperty('--tilt-y', '0deg');
        }
      }
    }
  };

  window.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    pointerX = e.clientX;
    pointerY = e.clientY;
    if (!rafId) rafId = requestAnimationFrame(updateOptics);
  }, { passive: true });

  document.addEventListener('pointerleave', function () {
    if (cursorOrb) cursorOrb.style.opacity = '0';
    for (var i = 0; i < cards.length; i++) {
      cards[i].style.setProperty('--card-glow', '0');
    }
  });
}

/* Lightbox Dialog */
function openLightbox(src, alt) {
  var lb = document.getElementById('lightbox');
  var img = document.getElementById('lightbox-img');
  var cap = document.getElementById('lightbox-caption-text');
  if (!lb || !img) return;
  img.src = src;
  img.alt = alt || '';
  if (cap) cap.textContent = alt || '';
  lb.classList.add('open');
}

function closeLightbox() {
  var lb = document.getElementById('lightbox');
  if (lb) lb.classList.remove('open');
}

/* Morphing Mobile Navigation Overlay */
function toggleMobileNav() {
  var overlay = document.getElementById('mobile-nav-overlay');
  var btn = document.getElementById('mobile-menu-btn');
  if (!overlay) return;
  var open = overlay.classList.toggle('open');
  if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  document.body.style.overflow = open ? 'hidden' : '';
}

/* Scroll Progress + Staggered Optical De-Blur Reveal */
function initScrollReveal() {
  var els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
        if (window.LiquidGlass && window.LiquidGlass.refreshScope) {
          window.setTimeout(function () {
            window.LiquidGlass.refreshScope(entry.target, true);
          }, 560);
        }
      }
    });
  }, { rootMargin: '0px 0px 80px 0px', threshold: 0.02 });

  var aboveIdx = 0;
  els.forEach(function (el) {
    var rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) {
      var delay = aboveIdx * 90;
      aboveIdx++;
      window.setTimeout(function () {
        el.classList.add('is-visible');
      }, delay);
    } else {
      io.observe(el);
    }
  });
}

window.addEventListener('DOMContentLoaded', function () {
  updateThemeIcon(false);
  initScrollReveal();
  initTopNavLens();
  document.querySelectorAll('.glass-tabs').forEach(function (group) {
    var radios = Array.from(group.querySelectorAll('[role="radio"]'));
    radios.forEach(function (button) {
      button.tabIndex = button.getAttribute('aria-checked') === 'true' ? 0 : -1;
    });
    group.addEventListener('keydown', function (event) {
      var i = radios.indexOf(event.target);
      if (i < 0) return;
      switch (event.key) {
        case 'ArrowRight': case 'ArrowDown': i = (i + 1) % radios.length; break;
        case 'ArrowLeft': case 'ArrowUp': i = (i + radios.length - 1) % radios.length; break;
        case 'Home': i = 0; break;
        case 'End': i = radios.length - 1; break;
        default: return;
      }
      event.preventDefault();
      radios[i].focus({ preventScroll: true });
      radios[i].click();
    });
  });
  initLiquidLightEffects();

  if (window.LiquidGlass && window.LiquidGlass.init) {
    window.LiquidGlass.init(document);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        window.LiquidGlass.refreshAll(true, true);
      });
    }
  }
});

window.addEventListener('scroll', function () {
  var bar = document.getElementById('scroll-progress');
  if (!bar) return;
  var docH = document.documentElement.scrollHeight - window.innerHeight;
  var pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
  bar.style.width = Math.min(100, Math.max(0, pct)) + '%';
}, { passive: true });

window.addEventListener('resize', function () {
  if (window.innerWidth > 760) {
    var overlay = document.getElementById('mobile-nav-overlay');
    var btn = document.getElementById('mobile-menu-btn');
    if (overlay && overlay.classList.contains('open')) {
      overlay.classList.remove('open');
      if (btn) btn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  }
}, { passive: true });

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closeLightbox();
    var overlay = document.getElementById('mobile-nav-overlay');
    if (overlay && overlay.classList.contains('open')) toggleMobileNav();
  }
});
