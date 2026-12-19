(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem('school.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('school.' + k, JSON.stringify(v)); } catch (e) {} }
  };
  const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
  const norm = t => String(t).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim().toLowerCase();

  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* ---------- theme ---------- */
  const savedTheme = store.get('theme', 'dark');
  if (savedTheme === 'light') document.documentElement.setAttribute('data-theme', 'light');
  $('#themeBtn').textContent = savedTheme === 'light' ? '☀️' : '🌙';
  $('#themeBtn').onclick = () => {
    const light = document.documentElement.getAttribute('data-theme') === 'light';
    if (light) { document.documentElement.removeAttribute('data-theme'); store.set('theme', 'dark'); $('#themeBtn').textContent = '🌙'; }
    else { document.documentElement.setAttribute('data-theme', 'light'); store.set('theme', 'light'); $('#themeBtn').textContent = '☀️'; }
  };

  /* ---------- routing ---------- */
  const views = ['home', 'books', 'laws', 'pdfs', 'links', 'games'];
  function go(view) {
    if (!views.includes(view)) view = 'home';
    $$('.view').forEach(v => v.classList.toggle('is-active', v.id === 'view-' + view));
    $$('.tab').forEach(t => t.classList.toggle('is-active', t.dataset.view === view));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function route() { go((location.hash || '#home').slice(1)); }
  window.addEventListener('hashchange', route);

  /* ---------- recent ---------- */
  function pushRecent(item) {
    let r = store.get('recent', []).filter(x => x.u !== item.u);
    r.unshift(item); r = r.slice(0, 6); store.set('recent', r); renderRecent();
  }
  function renderRecent() {
    const box = $('#recentList'); const r = store.get('recent', []);
    if (!r.length) { box.innerHTML = '<p class="empty">لسه مفتحتش حاجة. ابدأ من الكتب.</p>'; return; }
    box.innerHTML = r.map(x => `<a class="row" href="${x.u}" target="_blank" rel="noopener">
      <div class="row-ico" style="--c1:#5b8cff;--c2:#3ddc97">${x.e || '📄'}</div>
      <div class="row-body"><h4>${x.t}</h4><p>${x.d || ''}</p></div>
      <span class="row-go">افتح</span></a>`).join('');
  }
  $('#clearRecent').onclick = () => { store.set('recent', []); renderRecent(); toast('اتمسح'); };

  /* ---------- books ---------- */
  function bookRow(sub, b) {
    const url = CDN + b.f;
    return `<div class="row" data-sub="${sub.id}">
      <div class="row-ico" style="--c1:${sub.c1};--c2:${sub.c2}">${sub.emoji}</div>
      <div class="row-body"><h4>${b.t}</h4><p>${sub.name} • ${b.s}</p></div>
      <a class="row-go" href="${url}" target="_blank" rel="noopener" data-open="${sub.id}"
         data-t="${b.t}" data-d="${sub.name}">افتح</a>
    </div>`;
  }
  function renderBooks(filter = 'all', q = '') {
    const list = $('#bookList');
    let html = '';
    const subs = SUBJECTS.filter(s => (filter === 'all' || s.id === filter) &&
      (!q || s.name.includes(q) || s.tag.includes(q) || s.books.some(b => b.t.toLowerCase().includes(q.toLowerCase()))));
    if (!subs.length) { list.innerHTML = '<p class="empty">مفيش نتيجة للبحث ده</p>'; return; }
    subs.forEach(s => {
      html += `<div class="row" style="cursor:default;align-items:flex-start">
        <div class="row-ico" style="--c1:${s.c1};--c2:${s.c2}">${s.emoji}</div>
        <div class="row-body"><h4>${s.name}</h4>
          <div class="sub-list">${s.books.map(b => `<a class="sub-link" href="${CDN + b.f}" target="_blank"
            rel="noopener" data-open="${s.id}" data-t="${b.t}" data-d="${s.name}">${b.t} • ${b.s}</a>`).join('')}</div>
        </div></div>`;
    });
    list.innerHTML = html;
  }
  const chips = $('#bookChips');
  chips.innerHTML = `<button class="chip on" data-f="all">كل المواد</button>` +
    SUBJECTS.map(s => `<button class="chip" data-f="${s.id}">${s.emoji} ${s.tag}</button>`).join('');
  chips.onclick = e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip', chips).forEach(c => c.classList.toggle('on', c === b));
    renderBooks(b.dataset.f, $('#bookSearch').value.trim());
  };
  $('#bookSearch').oninput = e => {
    const on = $('.chip.on', chips);
    renderBooks(on ? on.dataset.f : 'all', e.target.value.trim());
  };

  /* ---------- files ---------- */
  const fileRow = (f, badge) => `<a class="row" href="${f.f}" target="_blank" rel="noopener"
      data-open="file" data-t="${f.t}" data-d="${f.d}">
      <div class="row-ico" style="--c1:${f.c1};--c2:${f.c2}">${f.emoji}</div>
      <div class="row-body"><h4>${f.t}</h4><p>${f.d} • ${f.s}</p></div>
      <span class="row-go">${badge}</span></a>`;
  $('#pdfLocal').innerHTML = PDF_LOCAL.map(f => fileRow(f, 'افتح')).join('');
  $('#pdfMade').innerHTML = PDF_MADE.map(f => fileRow(f, 'اقرا')).join('');
  $('#pdfWeb').innerHTML = PDF_WEB.map(f => `<a class="row" href="${f.u}" target="_blank" rel="noopener">
      <div class="row-ico" style="--c1:${f.c1};--c2:${f.c2}">${f.emoji}</div>
      <div class="row-body"><h4>${f.t}</h4><p>${f.d}</p></div>
      <span class="row-go">زور</span></a>`).join('');

  /* ---------- links & games ---------- */
  $('#linkGrid').innerHTML = SITES.map(s => `<a class="link-card" href="${s.u}" target="_blank" rel="noopener">
      <div class="link-ico" style="--c1:${s.c1};--c2:${s.c2}">${s.emoji}</div>
      <b>${s.t}</b><span>${s.d}</span></a>`).join('');

  $('#gameGrid').innerHTML = GAMES.map(g => `<a class="game-card" href="${g.u}" style="--c1:${g.c1};--c2:${g.c2}">
      <span class="badge">أوفلاين</span><div class="g-emoji">${g.emoji}</div>
      <div><b>${g.t}</b><span>${g.d}</span></div></a>`).join('');

  $('#gameWeb').innerHTML = GAMES_WEB.map(g => `<a class="game-card" href="${g.u}" target="_blank" rel="noopener" style="--c1:${g.c1};--c2:${g.c2}">
      <span class="badge">نت</span><div class="g-emoji">${g.emoji}</div>
      <div><b>${g.t}</b><span>${g.d}</span></div></a>`).join('');

  /* ---------- laws ---------- */
  const lawFx = s => s
    .replace(/\{([^{}]+)\}/g, '$1')
    .replace(/([\u0600-\u06FF]+)/g, '<i class="v">$1</i>');
  const lawLen = s => s.replace(/<[^>]+>/g, '').length;
  const lawSize = s => lawLen(s) > 38 ? ' xs' : lawLen(s) > 26 ? ' sm' : '';
  const lawCell = s => '<span class="eq2' + lawSize(s) + '">' + lawFx(s) + '</span>';
  function lawBlock(b) {
    switch (b.k) {
      case 'lbl': return '<p class="law-lbl">' + b.x + '</p>';
      case 'lbl2': return '<p class="law-lbl2">' + b.x + '</p>';
      case 'p': return '<p class="law-p">' + b.x + '</p>';
      case 'eq': return '<div class="eq' + lawSize(b.x) + '">' + lawFx(b.x) + '</div>';
      case 'ul': return '<ul class="law-ul">' + b.x.map(i => '<li>' + i + '</li>').join('') + '</ul>';
      case 'note': return '<div class="law-note">' + b.x + '</div>';
      case 'keys': return '<div class="law-keys">' + b.x + '</div>';
      case 'cards': return '<div class="law-cards">' + b.x.map(c =>
        '<div class="law-card">' +
          '<div class="lc-t' + (c.t.indexOf('{') > -1 ? ' fx">' + lawCell(c.t) : '">' + c.t) + '</div>' +
          (c.s ? '<div class="lc-s"><span class="lc-lbl">مثال</span>' + lawCell(c.s) + '</div>' : '') +
          (c.a ? '<div class="lc-a"><span class="lc-lbl">المساحة</span>' + c.a + '</div>' : '') +
          (c.p ? '<div class="lc-a"><span class="lc-lbl">المحيط / الحجم</span>' + c.p + '</div>' : '') +
          (c.l ? '<div class="lc-a"><span class="lc-lbl">بالكلام</span>' + c.l + '</div>' : '') +
        '</div>').join('') + '</div>';
      case 'table': return '<div class="law-tbl-wrap"><table class="law-tbl"><thead><tr>' +
        b.head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' +
        b.rows.map(r => '<tr>' + r.map(c => '<td>' + (typeof c === 'string' ? c : lawCell(c.eq)) + '</td>').join('') + '</tr>').join('') +
        '</tbody></table></div>';
    }
    return '';
  }
  function renderLaws() {
    const box = $('#lawsBody');
    box.innerHTML = LAWS.map(s =>
      '<section class="card law-sec" id="law-' + s.id + '">' +
        '<div class="law-sec-head"><span class="law-ico">' + s.ico + '</span><h3>' + s.t + '</h3></div>' +
        s.blocks.map(lawBlock).join('') +
      '</section>').join('');

    const chips = $('#lawChips');
    chips.innerHTML = LAWS.map((s, i) => '<button class="chip' + (i === 0 ? ' on' : '') + '" data-go="' + s.id + '">' + s.ico + ' ' + s.t + '</button>').join('');
    chips.onclick = e => {
      const b = e.target.closest('.chip'); if (!b) return;
      $$('.chip', chips).forEach(c => c.classList.toggle('on', c === b));
      const sec = $('#law-' + b.dataset.go);
      if (sec) window.scrollTo({ top: sec.getBoundingClientRect().top + window.scrollY - 74, behavior: 'smooth' });
    };

    $('#lawSearch').oninput = e => {
      const q = norm(e.target.value);
      let shown = 0;
      $$('.law-sec', box).forEach(sec => {
        let any = false;
        [...sec.children].forEach((el, i) => {
          if (i === 0) return;
          const hit = !q || norm(el.textContent).includes(q);
          el.hidden = !hit;
          if (hit) any = true;
        });
        sec.hidden = !any;
        if (any) shown++;
      });
      $('#lawEmpty').hidden = shown > 0;
    };
  }

  /* ---------- track opens ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-open]');
    if (!a) return;
    pushRecent({ t: a.dataset.t, d: a.dataset.d || '', u: a.getAttribute('href'), e: '📄' });
  });

  /* ---------- home search ---------- */
  $('#homeSearch').oninput = e => {
    const q = e.target.value.trim();
    const box = $('#homeSearchResults');
    if (!q) { box.innerHTML = ''; return; }
    const hits = [];
    SUBJECTS.forEach(s => s.books.forEach(b => {
      if ((s.name + ' ' + b.t + ' ' + s.tag).includes(q)) hits.push({ t: b.t, d: s.name, u: CDN + b.f, e: s.emoji });
    }));
    [...PDF_LOCAL, ...PDF_MADE].forEach(f => { if ((f.t + ' ' + f.d).includes(q)) hits.push({ t: f.t, d: f.d, u: f.f, e: f.emoji }); });
    if (norm('قوانين الرياضيات الجبر الهندسة المثلثات فيثاغورس').includes(norm(q)))
      hits.unshift({ t: 'قوانين الرياضيات', d: 'صفحة القوانين بالحروف العربي', u: '#laws', e: '📐', inApp: 1 });
    box.innerHTML = hits.length ? hits.slice(0, 8).map(h => `<a class="row" href="${h.u}"${h.inApp ? '' : ' target="_blank" rel="noopener"'}
        ${h.inApp ? '' : 'data-open="s"'} data-t="${h.t}" data-d="${h.d}">
        <div class="row-ico" style="--c1:#5b8cff;--c2:#3ddc97">${h.e}</div>
        <div class="row-body"><h4>${h.t}</h4><p>${h.d}</p></div><span class="row-go">افتح</span></a>`).join('')
      : '<p class="empty">مفيش حاجة بالاسم ده</p>';
  };

  /* ---------- greeting / stats / tip ---------- */
  const h = new Date().getHours();
  const greet = h < 5 ? 'لسه صاحي؟' : h < 12 ? 'صباح الخير 👋' : h < 17 ? 'نهارك سعيد 👋' : h < 22 ? 'مساء الخير 👋' : 'سهرة مذاكرة؟';
  $('#greetPill').textContent = greet;
  $('#greetTitle').textContent = h < 12 ? 'ابدأ يومك بمذاكرة قصيرة' : h < 22 ? 'جاهز نخلّص حاجة؟' : 'متسيبش المذاكرة للصبح';
  const totalBooks = SUBJECTS.reduce((n, s) => n + s.books.length, 0);
  $('#stSubjects').textContent = ar(SUBJECTS.length);
  $('#stBooks').textContent = ar(totalBooks);
  $('#stFiles').textContent = ar(PDF_LOCAL.length + PDF_MADE.length);
  $('#stGames').textContent = ar(GAMES.length);
  const day = Math.floor(Date.now() / 86400000);
  $('#tipText').textContent = TIPS[day % TIPS.length];

  /* ---------- pomodoro ---------- */
  const POMO = 25 * 60;
  let left = store.get('pomoLeft', POMO), running = false, timer = null;
  const ringFg = $('#ringFg');
  function paint() {
    const m = Math.floor(left / 60), s = left % 60;
    $('#pomoTime').textContent = `${ar(String(m).padStart(2, '0'))}:${ar(String(s).padStart(2, '0'))}`;
    const frac = left / POMO;
    ringFg.style.strokeDashoffset = String(327 * (1 - frac));
  }
  function tick() {
    left--; store.set('pomoLeft', left); paint();
    if (left <= 0) {
      clearInterval(timer); running = false; $('#pomoStart').textContent = 'ابدأ';
      toast('خلصت ٢٥ دقيقة! خد ٥ دقايق راحة 🎉');
      left = POMO; store.set('pomoLeft', POMO); paint();
    }
  }
  $('#pomoStart').onclick = () => {
    if (running) { clearInterval(timer); running = false; $('#pomoStart').textContent = 'كمّل'; }
    else { running = true; $('#pomoStart').textContent = 'وقّف'; timer = setInterval(tick, 1000); }
  };
  $('#pomoReset').onclick = () => { clearInterval(timer); running = false; left = POMO; store.set('pomoLeft', POMO); $('#pomoStart').textContent = 'ابدأ'; paint(); };
  paint();

  /* ---------- install ---------- */
  let deferred = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; $('#installBtn').hidden = false; });
  $('#installBtn').onclick = async () => {
    if (deferred) { deferred.prompt(); deferred = null; $('#installBtn').hidden = true; return; }
    toast('من كروم: ⋮ ثم «إضافة إلى الشاشة الرئيسية»');
  };

  /* ---------- service worker ---------- */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }

  /* ---------- boot ---------- */
  renderBooks(); renderLaws(); renderRecent(); route();
})();
