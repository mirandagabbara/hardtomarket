// Hard to Market: small behaviours for the static site
(function () {
  function show(group, variant) {
    document.querySelectorAll('[data-vgroup="' + group + '"]').forEach(function (el) {
      el.hidden = el.getAttribute('data-variant') !== variant;
    });
  }

  // Tabs and filters: each state is pre-rendered; buttons switch between them
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-show]');
    if (!b) return;
    var parts = b.getAttribute('data-show').split(':');
    show(parts[0], parts.slice(1).join(':'));
    var next = document.querySelector('[data-vgroup="' + parts[0] + '"]:not([hidden]) [data-show="' + b.getAttribute('data-show') + '"]');
    if (next) next.focus();
  });

  function collect(root) {
    var data = {};
    root.querySelectorAll('input, select, textarea').forEach(function (f) {
      if (!f.name) return;
      if (f.type === 'checkbox') {
        if (f.checked) (data[f.name] = data[f.name] || []).push(f.value);
      } else {
        data[f.name] = f.value.trim();
      }
    });
    return data;
  }

  function wire(group, type, buttonText) {
    var form = document.querySelector('[data-vgroup="' + group + '"][data-variant="form"]');
    if (!form) return;
    var btn = Array.prototype.find.call(form.querySelectorAll('button'), function (b) { return b.textContent.trim() === buttonText; });
    if (!btn) return;
    var note = document.createElement('p');
    note.setAttribute('role', 'alert');
    note.style.cssText = 'margin:12px 0 0;font-size:14px;color:#FF4A4F';
    btn.insertAdjacentElement('afterend', note);
    btn.addEventListener('click', function () {
      var data = collect(form);
      note.textContent = '';
      if (!data.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) {
        note.textContent = 'Enter a valid email address.';
        return;
      }
      if (type === 'pricing' && !data.name) {
        note.textContent = 'Enter your name.';
        return;
      }
      btn.disabled = true;
      fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ type: type, page: location.pathname }, data)) })
        .then(function (r) { if (!r.ok) throw new Error(); show(group, 'done'); })
        .catch(function () { note.textContent = 'That didn’t send. Email us at team@hardtomarket.com.'; })
        .finally(function () { btn.disabled = false; });
    });
  }
  wire('pricing', 'pricing', 'Request pricing');
  wire('news', 'newsletter', 'Subscribe');
})();

// Mobile menu
(function () {
  var btn = document.querySelector('.menubtn'), nav = document.getElementById('mainnav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
})();
