/* Seyoung Yoon portfolio — nav, reveal, and small dependency-free charts */
(function () {
  // Marks that scripts run, so CSS may hide .reveal blocks until they scroll in
  document.documentElement.classList.add('js');

  // ----- Mobile nav -----
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    var setMenu = function (open) {
      links.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    };
    toggle.addEventListener('click', function () { setMenu(!links.classList.contains('open')); });
    links.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
    document.addEventListener('click', function (e) {
      if (links.classList.contains('open') && !links.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('open')) { setMenu(false); toggle.focus(); }
    });
  }

  // ----- Active section highlight (index only) -----
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  if (navAnchors.length && 'IntersectionObserver' in window) {
    var map = {};
    navAnchors.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var current = null, last = navAnchors[navAnchors.length - 1];
    var mark = function () {
      // The last section is too short to reach mid-screen, so the page bottom counts as it
      var bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      navAnchors.forEach(function (a) { a.classList.toggle('active', a === (bottom ? last : current)); });
    };
    window.addEventListener('scroll', mark, { passive: true });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting && map[en.target.id]) current = map[en.target.id]; });
      mark();
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  // ----- Projects dropdown (실무 / 연구 프로젝트) -----
  var projLink = document.querySelector('.nav-links a[href$="#projects"]');
  if (projLink) {
    var home = projLink.getAttribute('href').replace('#projects', ''); // '' on index, '../index.html' on detail pages
    var dir = home ? '' : 'projects/';
    var groups = [
      { label: '실무 프로젝트', hash: '#projects', items: [
        ['market-intelligence.html', 'SK Hynix Market Intelligence', 'theme-sk'],
        ['dsai-agent.html', '본사 AI Agent 솔루션(DSAI)', ''],
        ['demand-forecast.html', '삼성전자 수요예측 모델', 'theme-samsung'],
        ['store-analytics-platform.html', '스타벅스코리아 마케팅 플래닝 플랫폼', 'theme-starbucks'],
        ['trading-system.html', '시퀀스 레이블러 · 금융 거래 전략 시스템', 'theme-datastudio']
      ] },
      { label: '연구 프로젝트', hash: '#research', items: [
        ['realestate-news.html', '부동산 뉴스 토픽 · 감성 트렌드 분석', 'theme-news'],
        ['apt-anomaly.html', '아파트 매매 거래량 이상탐지', 'theme-anomaly']
      ] }
    ];
    var here = location.pathname.split('/').pop();
    var html = groups.map(function (g) {
      return '<div class="subnav-group"><a class="subnav-head" href="' + home + g.hash + '">' + g.label + '</a>' +
        g.items.map(function (it) {
          return '<a class="subnav-item' + (it[2] ? ' ' + it[2] : '') + (it[0] === here ? ' current' : '') + '" href="' + dir + it[0] + '">' + it[1] + '</a>';
        }).join('') + '</div>';
    }).join('');
    var li = projLink.parentNode;
    li.classList.add('has-sub');
    projLink.setAttribute('aria-haspopup', 'true');
    var sub = document.createElement('div');
    sub.className = 'subnav';
    sub.innerHTML = '<div class="subnav-inner">' + html + '</div>';
    li.appendChild(sub);
    // Escape closes the desktop dropdown until the pointer or focus leaves it
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && (li.matches(':hover') || li.contains(document.activeElement))) {
        if (sub.contains(document.activeElement) && window.innerWidth > 760) projLink.focus();
        li.classList.add('sub-closed');
      }
    });
    li.addEventListener('mouseleave', function () { li.classList.remove('sub-closed'); });
    li.addEventListener('focusout', function (e) { if (!li.contains(e.relatedTarget)) li.classList.remove('sub-closed'); });
  }

  // ----- Reveal on scroll -----
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); ro.unobserve(en.target); } });
    }, { threshold: 0.08 });
    reveals.forEach(function (el) { ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // ----- Collapsible sections on project detail pages (collapsed by default) -----
  var secs = Array.prototype.slice.call(document.querySelectorAll('.p-body section'));
  function setOpen(sec, open) {
    sec.classList.toggle('open', open);
    var btn = sec.querySelector('.sec-toggle');
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    var body = sec.querySelector('.sec-body');
    if (body) { if (open) body.removeAttribute('hidden'); else body.setAttribute('hidden', 'until-found'); }
  }
  secs.forEach(function (sec) {
    var h2 = sec.querySelector('h2');
    if (!h2) return;
    var body = document.createElement('div');
    body.className = 'sec-body';
    body.id = sec.id + '-body';
    while (h2.nextSibling) body.appendChild(h2.nextSibling);
    sec.appendChild(body);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sec-toggle';
    btn.setAttribute('aria-controls', body.id);
    while (h2.firstChild) btn.appendChild(h2.firstChild);
    var chev = document.createElement('span');
    chev.className = 'chev'; chev.setAttribute('aria-hidden', 'true');
    btn.appendChild(chev);
    h2.appendChild(btn);
    btn.addEventListener('click', function () { setOpen(sec, !sec.classList.contains('open')); syncAll(); });
    var end = document.createElement('button');
    end.type = 'button'; end.className = 'sec-end'; end.textContent = '접기 ▴';
    end.setAttribute('aria-label', btn.textContent.trim() + ' 접기');
    end.addEventListener('click', function () { setOpen(sec, false); syncAll(); sec.scrollIntoView(); btn.focus({ preventScroll: true }); });
    body.appendChild(end);
    body.addEventListener('beforematch', function () { setOpen(sec, true); syncAll(); }); // find-in-page hit
    setOpen(sec, false);
  });
  // TOC links open their section; add an expand/collapse-all control
  var toc = document.querySelector('.toc');
  var allBtn = null;
  function syncAll() {
    if (!allBtn) return;
    var allOpen = secs.length && secs.every(function (s) { return s.classList.contains('open'); });
    allBtn.textContent = allOpen ? '모두 접기' : '모두 펼치기';
  }
  if (toc && secs.length) {
    allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'toc-all';
    allBtn.addEventListener('click', function () {
      var open = !secs.every(function (s) { return s.classList.contains('open'); });
      secs.forEach(function (s) { setOpen(s, open); });
      syncAll();
    });
    toc.insertBefore(allBtn, toc.firstChild);
    syncAll();
  }
  // Any in-page link (TOC or body text) and any hash change opens its section
  function openById(id, scroll) {
    var sec = document.getElementById(id);
    if (!sec || secs.indexOf(sec) < 0) return;
    setOpen(sec, true); syncAll();
    if (scroll) sec.scrollIntoView();
  }
  if (secs.length) {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (a) openById(a.getAttribute('href').slice(1), false);
    });
    window.addEventListener('hashchange', function () { openById(location.hash.slice(1), true); });
    if (location.hash) openById(location.hash.slice(1), true);
  }

  // ----- Tables: text tables stack into cards on phones, the rest scroll sideways -----
  document.querySelectorAll('.tbl-wrap').forEach(function (wrap) {
    var t = wrap.querySelector('table');
    var heads = t ? Array.prototype.map.call(t.querySelectorAll('thead th'), function (h) { return h.textContent.trim(); }) : [];
    if (heads.length >= 3 && (t.hasAttribute('data-stack') || !t.querySelector('td.num, [rowspan], [colspan]'))) {
      t.classList.add('stackable');
      t.querySelectorAll('tbody tr').forEach(function (tr) {
        Array.prototype.forEach.call(tr.children, function (td, i) { td.setAttribute('data-label', heads[i] || ''); });
      });
    }
  });

  // ----- Wide tables and diagrams: show a hint and edge shadow only while they overflow -----
  document.querySelectorAll('.tbl-wrap, .arch-wrap').forEach(function (wrap) {
    if (!('ResizeObserver' in window)) return;
    var t = wrap.querySelector('table'), pic = wrap.querySelector('svg');
    var name = t ? '표: ' + Array.prototype.map.call(t.querySelectorAll('thead th'), function (h) { return h.textContent.trim(); }).join(', ')
      : ((pic && pic.getAttribute('aria-label')) || '그림').split(':')[0];
    var sw = document.createElement('div');
    sw.className = 'sw';
    if (wrap.style.marginTop) { sw.style.marginTop = wrap.style.marginTop; wrap.style.marginTop = '0'; }
    wrap.parentNode.insertBefore(sw, wrap);
    var hint = document.createElement('p');
    hint.className = 'sw-hint'; hint.textContent = '옆으로 밀어서 보기 →';
    sw.appendChild(hint); sw.appendChild(wrap);
    var check = function () {
      var over = wrap.scrollWidth > wrap.clientWidth + 1;
      sw.classList.toggle('over', over);
      sw.classList.toggle('end', wrap.scrollLeft + wrap.clientWidth >= wrap.scrollWidth - 2);
      sw.style.setProperty('--sw-h', (wrap.offsetHeight - 2) + 'px');
      if (over) { wrap.tabIndex = 0; wrap.setAttribute('role', 'region'); wrap.setAttribute('aria-label', name); }
      else { wrap.removeAttribute('tabindex'); wrap.removeAttribute('role'); wrap.removeAttribute('aria-label'); }
    };
    new ResizeObserver(check).observe(wrap);
    wrap.addEventListener('scroll', check, { passive: true });
  });

  // ----- App screenshots open full size -----
  document.querySelectorAll('.theme-datastudio figure img').forEach(function (img) {
    var a = document.createElement('a');
    a.className = 'zoom'; a.href = img.getAttribute('src'); a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', img.alt + ' (새 탭에서 크게 보기)');
    img.parentNode.insertBefore(a, img); a.appendChild(img);
  });

  // ----- Skill level dots -----
  document.querySelectorAll('.dots[data-level]').forEach(function (d) {
    var lv = parseInt(d.getAttribute('data-level'), 10) || 0;
    d.setAttribute('role', 'img');
    d.setAttribute('aria-label', '5점 중 ' + lv + '점');
    for (var i = 0; i < 5; i++) { var dot = document.createElement('i'); if (i < lv) dot.className = 'on'; d.appendChild(dot); }
  });

  // ----- Charts -----
  // <div class="chart" data-type="col|hbar|stack" data-title="..."><script type="application/json">{...}</script></div>
  // spec: { labels: [...], series: [{ name, color, values: [...] }], fmt: "int|pct|pct0|dec2|dec4|raw", unit: "" }
  function fmt(v, f, unit) {
    var s;
    switch (f) {
      case 'int': s = Math.round(v).toLocaleString('ko-KR'); break;
      case 'pct': s = (v * 100).toFixed(1) + '%'; break;
      case 'pct0': s = Math.round(v * 100) + '%'; break;
      case 'dec1': s = v.toFixed(1); break;
      case 'dec2': s = v.toFixed(2); break;
      case 'dec4': s = v.toFixed(4); break;
      default: s = String(v);
    }
    return s + (unit || '');
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function legend(spec) {
    if (spec.series.length < 2) return null;
    var lg = el('div', 'legend');
    spec.series.forEach(function (s) {
      var sp = el('span'); var i = el('i'); i.style.background = s.color;
      sp.appendChild(i); sp.appendChild(document.createTextNode(s.name)); lg.appendChild(sp);
    });
    return lg;
  }
  function describe(spec, title) {
    // Accessible text summary of the data
    var parts = spec.labels.map(function (lab, i) {
      return lab + ': ' + spec.series.map(function (s) {
        return (spec.series.length > 1 ? s.name + ' ' : '') + fmt(s.values[i], spec.fmt, spec.unit);
      }).join(', ');
    });
    return (title ? title + '. ' : '') + parts.join('; ');
  }

  function renderCol(box, spec) {
    var max = spec.max || Math.max.apply(null, spec.series.reduce(function (a, s) { return a.concat(s.values); }, []));
    if (spec.min != null) max = max - spec.min;
    var dense = spec.labels.length > 12;
    var plot = el('div', 'vc' + (dense ? ' dense' : ''));
    var labs = el('div', 'vc-labels' + (dense ? ' dense' : ''));
    spec.labels.forEach(function (lab, i) {
      var g = el('div', 'grp');
      spec.series.forEach(function (s) {
        var v = s.values[i];
        var b = el('div', 'bar');
        var h = ((v - (spec.min || 0)) / max) * 100;
        b.style.height = Math.max(h, 1) + '%';
        b.style.background = (spec.highlight != null && spec.highlight === i) ? 'var(--blue)' : s.color;
        b.title = lab + (spec.series.length > 1 ? ' · ' + s.name : '') + ': ' + fmt(v, spec.fmt, spec.unit);
        b.appendChild(el('span', 'val', fmt(v, spec.fmt, spec.unit)));
        g.appendChild(b);
      });
      plot.appendChild(g);
      labs.appendChild(el('div', null, lab));
    });
    box.appendChild(plot); box.appendChild(labs);
  }

  function renderHbar(box, spec) {
    var s = spec.series[0];
    var max = spec.max || Math.max.apply(null, s.values);
    var wrap = el('div', 'hb');
    spec.labels.forEach(function (lab, i) {
      var row = el('div', 'row');
      row.appendChild(el('div', 'lab', lab));
      var tr = el('div', 'track'); var f = el('div', 'fill');
      f.style.width = (s.values[i] / max * 100) + '%';
      f.style.background = (spec.highlight != null && spec.highlight === i) ? 'var(--blue)' : s.color;
      tr.appendChild(f); row.appendChild(tr);
      row.appendChild(el('div', 'val', fmt(s.values[i], spec.fmt, spec.unit)));
      wrap.appendChild(row);
    });
    box.appendChild(wrap);
  }

  function renderStack(box, spec) {
    var wrap = el('div', 'hb stacked');
    spec.labels.forEach(function (lab, i) {
      var row = el('div', 'row');
      row.appendChild(el('div', 'lab', lab));
      var tr = el('div', 'track');
      var total = spec.series.reduce(function (a, s) { return a + s.values[i]; }, 0);
      spec.series.forEach(function (s) {
        var p = s.values[i] / total;
        var f = el('div', 'fill' + (s.light ? ' light' : ''));
        f.style.width = (p * 100) + '%'; f.style.background = s.color;
        f.title = lab + ' · ' + s.name + ': ' + (p * 100).toFixed(1) + '%';
        if (p >= 0.12) f.textContent = (s.values[i]).toFixed(2);
        tr.appendChild(f);
      });
      row.appendChild(tr);
      wrap.appendChild(row);
    });
    box.appendChild(wrap);
  }

  document.querySelectorAll('.chart').forEach(function (box) {
    var src = box.querySelector('script[type="application/json"]');
    if (!src) return;
    var spec;
    try { spec = JSON.parse(src.textContent); } catch (e) { return; }
    var title = box.getAttribute('data-title');
    box.setAttribute('role', 'img');
    box.setAttribute('aria-label', describe(spec, title));
    if (title) box.appendChild(el('div', 'ct', title));
    var lg = legend(spec); if (lg) box.appendChild(lg);
    var type = box.getAttribute('data-type');
    if (type === 'hbar') renderHbar(box, spec);
    else if (type === 'stack') renderStack(box, spec);
    else renderCol(box, spec);
    if (spec.note) box.appendChild(el('div', 'note', spec.note));
  });
})();
