/* brainlessitc — screenshot lightbox for app and plugin pages. */
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-lb]'));
  if (!items.length) return;
  var lb = document.createElement('div');
  lb.className = 'lb';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Screenshot viewer');
  lb.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button class="lb-close" type="button" aria-label="Close">✕</button>' +
    '<button class="lb-prev" type="button" aria-label="Previous screenshot">‹</button>' +
    '<button class="lb-next" type="button" aria-label="Next screenshot">›</button>';
  document.body.appendChild(lb);
  var img = lb.querySelector('img'), cap = lb.querySelector('figcaption'), cur = 0, last = null;

  function show(i) {
    cur = (i + items.length) % items.length;
    var el = items[cur];
    img.src = el.getAttribute('data-lb');
    img.alt = el.querySelector('img') ? el.querySelector('img').alt : '';
    cap.textContent = el.getAttribute('data-caption') || '';
  }
  function open(i) { last = document.activeElement; show(i); lb.classList.add('open'); document.body.style.overflow = 'hidden'; lb.querySelector('.lb-close').focus(); }
  function close() { lb.classList.remove('open'); document.body.style.overflow = ''; if (last) last.focus(); }

  items.forEach(function (el, i) { el.addEventListener('click', function () { open(i); }); });
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', function () { show(cur - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { show(cur + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(cur - 1);
    else if (e.key === 'ArrowRight') show(cur + 1);
  });
})();
