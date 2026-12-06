/* Paws-a-tively concept site. No framework, no build step.
   Edit the SHOP block to change hours. Everything else on the page reads from it. */
(function () {
  'use strict';

  var SHOP = {
    timeZone: 'America/Chicago',
    // 0 = Sunday. null = closed. Times are minutes after midnight.
    hours: {
      0: null,
      1: null,
      2: [480, 930],
      3: [480, 930],
      4: [480, 930],
      5: [480, 930],
      6: [480, 870]
    }
  };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var STORE_KEY = 'pawsatively-concept-requests';
  var TITLES = {
    home: 'Paws-a-tively website concept',
    services: 'Services | Paws-a-tively concept',
    book: 'Request an appointment | Paws-a-tively concept',
    gallery: 'Gallery | Paws-a-tively concept',
    visit: 'Visit | Paws-a-tively concept',
    admin: 'Demo inbox | Paws-a-tively concept'
  };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- storage (always guarded) ---------- */
  var memory = [];
  function load() {
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      return raw ? JSON.parse(raw) : memory;
    } catch (e) { return memory; }
  }
  function save(list) {
    memory = list;
    try { window.localStorage.setItem(STORE_KEY, JSON.stringify(list)); } catch (e) { /* stays in memory */ }
  }

  /* ---------- hours ---------- */
  function fmt(mins) {
    var h = Math.floor(mins / 60), m = mins % 60, ap = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return h + ':' + (m < 10 ? '0' : '') + m + ' ' + ap;
  }
  function chicagoNow() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: SHOP.timeZone, weekday: 'long', hour: 'numeric', minute: 'numeric', hour12: false
      }).formatToParts(new Date());
      var o = {};
      parts.forEach(function (p) { o[p.type] = p.value; });
      return { day: DAYS.indexOf(o.weekday), mins: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
    } catch (e) { return null; }
  }
  function nextOpen(fromDay) {
    for (var i = 1; i <= 7; i++) {
      var d = (fromDay + i) % 7;
      if (SHOP.hours[d]) { return { day: d, tomorrow: i === 1 }; }
    }
    return null;
  }
  function renderHours() {
    var now = chicagoNow();
    var order = [1, 2, 3, 4, 5, 6, 0];
    $all('[data-hours]').forEach(function (table) {
      var body = document.createElement('tbody');
      order.forEach(function (d) {
        var tr = document.createElement('tr');
        if (now && now.day === d) { tr.className = 'today'; }
        var th = document.createElement('th'); th.scope = 'row'; th.textContent = DAYS[d];
        var td = document.createElement('td');
        td.textContent = SHOP.hours[d] ? fmt(SHOP.hours[d][0]) + ' to ' + fmt(SHOP.hours[d][1]) : 'Closed';
        tr.appendChild(th); tr.appendChild(td); body.appendChild(tr);
      });
      table.replaceChild(body, table.tBodies[0]);
    });
    if (!now) { return; }
    var today = SHOP.hours[now.day], text, open = 'no';
    if (today && now.mins >= today[0] && now.mins < today[1]) {
      text = 'Open now until ' + fmt(today[1]); open = 'yes';
    } else if (today && now.mins < today[0]) {
      text = 'Closed now. Opens today at ' + fmt(today[0]);
    } else {
      var n = nextOpen(now.day);
      text = n ? 'Closed now. Opens ' + (n.tomorrow ? 'tomorrow' : DAYS[n.day]) + ' at ' + fmt(SHOP.hours[n.day][0]) : 'Closed';
    }
    $all('[data-open-status]').forEach(function (el) { el.textContent = text; el.setAttribute('data-open', open); });
  }

  /* ---------- router ---------- */
  function currentRoute() {
    var name = (window.location.hash || '').replace(/^#\/?/, '').split('?')[0];
    return TITLES[name] ? name : 'home';
  }
  var firstRender = true;
  function showRoute() {
    var name = currentRoute();
    $all('.route').forEach(function (sec) { sec.hidden = sec.getAttribute('data-route') !== name; });
    $all('[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === name) { a.setAttribute('aria-current', 'page'); } else { a.removeAttribute('aria-current'); }
    });
    document.title = TITLES[name];
    if (name === 'admin') { renderAdmin(); }
    if (!firstRender) {
      window.scrollTo(0, 0);
      var main = $('#main');
      if (main) { main.focus({ preventScroll: true }); }
    }
    firstRender = false;
  }

  /* ---------- toast ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* ---------- quick form on home ---------- */
  function setSelect(id, value) {
    var sel = $(id);
    if (!sel || !value) { return; }
    $all('option', sel).forEach(function (o) { if (o.textContent === value) { sel.value = o.value; } });
  }
  function initQuick() {
    var form = $('#quick-form');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var service = $('input[name="q-service"]:checked', form);
      var day = $('input[name="q-day"]:checked', form);
      setSelect('#b-service', service && service.value);
      setSelect('#b-day', day && day.value);
      window.location.hash = '#/book';
    });
    $all('[data-prefill]').forEach(function (a) {
      a.addEventListener('click', function () { setSelect('#b-service', a.getAttribute('data-prefill')); });
    });
  }

  /* ---------- booking request form ---------- */
  function initBook() {
    var form = $('#book-form'), done = $('#book-done'), err = $('#book-error');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var missing = [];
      $all('[required]', form).forEach(function (el) {
        var bad = !el.value.trim();
        if (el.id === 'o-phone' && !bad) { bad = el.value.replace(/\D/g, '').length < 10; }
        if (bad) { el.setAttribute('aria-invalid', 'true'); missing.push(el); } else { el.removeAttribute('aria-invalid'); }
      });
      if (missing.length) {
        err.textContent = 'Please fill in: ' + missing.map(function (el) {
          var label = $('label[for="' + el.id + '"]', form).textContent;
          return el.id === 'o-phone' && el.value.trim() ? 'a 10 digit phone number' : label.toLowerCase();
        }).join(', ') + '.';
        err.hidden = false;
        missing[0].focus();
        return;
      }
      err.hidden = true;
      var data = new FormData(form);
      var file = $('#b-photo').files && $('#b-photo').files[0];
      var req = {
        id: 'r' + Date.now(),
        at: new Date().toISOString(),
        dogName: data.get('dogName').trim(),
        breed: data.get('breed').trim(),
        size: data.get('size'),
        firstVisit: data.get('firstVisit'),
        service: data.get('service'),
        day: data.get('day'),
        time: data.get('time'),
        notes: (data.get('notes') || '').trim(),
        photoName: file ? file.name : '',
        owner: data.get('owner').trim(),
        phone: data.get('phone').trim(),
        done: false
      };
      var list = load().slice();
      list.unshift(req);
      save(list);
      var dl = $('#book-summary');
      dl.textContent = '';
      [['Dog', req.dogName + ', ' + req.breed + ', ' + req.size], ['Service', req.service],
        ['Preferred', req.day + ', ' + req.time.toLowerCase()], ['Contact', req.owner + ', ' + req.phone]
      ].forEach(function (row) {
        var dt = document.createElement('dt'); dt.textContent = row[0];
        var dd = document.createElement('dd'); dd.textContent = row[1];
        dl.appendChild(dt); dl.appendChild(dd);
      });
      form.hidden = true; done.hidden = false; done.focus();
    });
    $('#book-again').addEventListener('click', function () {
      form.reset(); form.hidden = false; done.hidden = true; $('#dog-name').focus();
    });
  }

  /* ---------- demo inbox ---------- */
  function renderAdmin() {
    var box = $('#admin-list'), list = load();
    box.textContent = '';
    if (!list.length) {
      var p = document.createElement('p');
      p.className = 'empty';
      p.textContent = 'No requests yet. Send one from the Request an appointment page and it will show up here.';
      box.appendChild(p);
      return;
    }
    list.forEach(function (r) {
      var card = document.createElement('article');
      card.className = 'admin-item' + (r.done ? ' is-done' : '');
      var h = document.createElement('h2');
      h.textContent = r.dogName + ' (' + r.breed + ', ' + r.size + ')';
      var line = document.createElement('p');
      line.textContent = r.service + '. ' + r.day + ', ' + r.time.toLowerCase() + '. ' + r.firstVisit + '.';
      var who = document.createElement('p');
      who.textContent = r.owner + ', ' + r.phone;
      card.appendChild(h); card.appendChild(line); card.appendChild(who);
      if (r.notes) { var n = document.createElement('p'); n.textContent = 'Notes: ' + r.notes; card.appendChild(n); }
      if (r.photoName) { var ph = document.createElement('p'); ph.className = 'meta'; ph.textContent = 'Photo chosen (not uploaded in this demo): ' + r.photoName; card.appendChild(ph); }
      var meta = document.createElement('p');
      meta.className = 'meta';
      meta.textContent = 'Received ' + new Date(r.at).toLocaleString() + (r.done ? '. Marked as called back.' : '');
      card.appendChild(meta);
      var actions = document.createElement('div');
      actions.className = 'admin-actions';
      var b1 = document.createElement('button');
      b1.type = 'button'; b1.className = 'btn btn-line';
      b1.textContent = r.done ? 'Mark as new' : 'Mark as called back';
      b1.addEventListener('click', function () {
        save(load().map(function (x) { if (x.id === r.id) { x.done = !x.done; } return x; }));
        renderAdmin();
      });
      var b2 = document.createElement('button');
      b2.type = 'button'; b2.className = 'btn btn-line'; b2.textContent = 'Delete';
      b2.addEventListener('click', function () {
        if (b2.getAttribute('data-armed')) {
          save(load().filter(function (x) { return x.id !== r.id; }));
          renderAdmin();
        } else { b2.setAttribute('data-armed', '1'); b2.textContent = 'Tap again to delete'; }
      });
      actions.appendChild(b1); actions.appendChild(b2); card.appendChild(actions);
      box.appendChild(card);
    });
  }
  function initAdmin() {
    var clear = $('#admin-clear');
    clear.addEventListener('click', function () {
      if (clear.getAttribute('data-armed')) {
        save([]); clear.removeAttribute('data-armed'); clear.textContent = 'Clear all demo requests';
        renderAdmin(); toast('Demo requests cleared');
      } else { clear.setAttribute('data-armed', '1'); clear.textContent = 'Tap again to clear everything'; }
    });
  }

  /* ---------- about dialog and tabs ---------- */
  function initAbout() {
    var dlg = $('#about');
    $all('[data-open-about]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (typeof dlg.showModal === 'function') { dlg.showModal(); } else { dlg.setAttribute('open', ''); }
      });
    });
    $all('[data-close-about]').forEach(function (b) {
      b.addEventListener('click', function () { if (dlg.open) { dlg.close(); } });
    });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) { dlg.close(); } });
    var tabs = $all('[role="tab"]', dlg);
    function select(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        $('#' + t.getAttribute('aria-controls')).hidden = !on;
      });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : -1;
        if (j < 0 && e.key !== 'ArrowLeft') { return; }
        j = (j + tabs.length) % tabs.length;
        select(tabs[j]); tabs[j].focus();
      });
    });
  }

  /* ---------- gallery photo viewer ---------- */
  function initGallery() {
    var dlg = $('#lightbox');
    var shots = $all('.shot');
    if (!dlg || !shots.length) { return; }
    var img = $('#lb-img'), title = $('#lb-title'), src = $('#lb-src'), count = $('#lb-count');
    var at = 0, opener = null;
    function show(i) {
      at = (i + shots.length) % shots.length;
      var b = shots[at], thumb = $('img', b);
      img.width = +b.getAttribute('data-w'); img.height = +b.getAttribute('data-h');
      img.src = b.getAttribute('data-full');
      img.alt = thumb.alt;
      title.textContent = $('.shot-title', b).textContent;
      src.textContent = $('.shot-src', b).textContent + '. Preview photo.';
      count.textContent = (at + 1) + ' of ' + shots.length;
    }
    function close() { if (dlg.open) { dlg.close(); } else { dlg.removeAttribute('open'); } }
    shots.forEach(function (b, i) {
      b.addEventListener('click', function () {
        opener = b;
        show(i);
        if (typeof dlg.showModal === 'function') { dlg.showModal(); } else { dlg.setAttribute('open', ''); }
      });
    });
    $('[data-lb-prev]', dlg).addEventListener('click', function () { show(at - 1); });
    $('[data-lb-next]', dlg).addEventListener('click', function () { show(at + 1); });
    $('[data-lb-close]', dlg).addEventListener('click', close);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) { close(); } });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(at - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(at + 1); }
    });
    dlg.addEventListener('close', function () { if (opener) { opener.focus(); opener = null; } });
    /* leaving the gallery, for example with the back button, shuts the viewer */
    window.addEventListener('hashchange', close);
  }

  /* ---------- copy number ---------- */
  function initCopy() {
    $all('[data-copy]').forEach(function (b) {
      b.addEventListener('click', function () {
        var text = b.getAttribute('data-copy');
        try {
          navigator.clipboard.writeText(text).then(function () { toast('Number copied'); }, function () { toast(text); });
        } catch (e) { toast(text); }
      });
    });
  }

  renderHours();
  initQuick();
  initBook();
  initAdmin();
  initAbout();
  initGallery();
  initCopy();
  window.addEventListener('hashchange', showRoute);
  showRoute();
  setInterval(renderHours, 60000);
})();
