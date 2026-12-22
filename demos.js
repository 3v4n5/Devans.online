/* Demos interactivas con datos de ejemplo. JS propio + GSAP (opcional, solo para mover el cursor). */
(function () {
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function money(n) { return '$' + n.toLocaleString('es-CO'); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function px(id, w, h) { return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&crop=entropy&w=' + w + '&h=' + h + '&q=72'; }
  function im(id, w, h, cls, st) { return '<img class="' + (cls || '') + '" src="' + px(id, w, h) + '" width="' + w + '" height="' + h + '" alt="" loading="lazy" decoding="async"' + (st ? ' style="' + st + '"' : '') + ' onerror="this.style.display=\'none\'">'; }
  var SB = '<div class="sbar"><b>9:41</b><span class="sico"><svg viewBox="0 0 17 11" width="16" height="11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx=".6"/><rect x="4.7" y="5" width="3" height="6" rx=".6"/><rect x="9.4" y="2.5" width="3" height="8.5" rx=".6"/><rect x="14" y="0" width="3" height="11" rx=".6"/></svg><svg viewBox="0 0 25 12" width="24" height="12"><rect x=".5" y=".5" width="21" height="11" rx="3" fill="none" stroke="currentColor" opacity=".5"/><rect x="2" y="2" width="16" height="8" rx="1.8" fill="currentColor"/><rect x="23" y="4" width="2" height="4" rx="1" fill="currentColor" opacity=".5"/></svg></span></div>';
  function phone(inner) { return '<div class="phone"><div class="notch"></div>' + SB + '<div class="screen">' + inner + '</div></div>'; }
  function browser(url, inner) {
    return '<div class="mock dm"><div class="bar"><span class="dots"><i></i><i></i><i></i></span><span>' + url + '</span><span></span></div><div class="bx">' + inner + '</div></div>';
  }
  var CURSOR = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 2l15 9-6.5 1.6L9.5 19z" fill="#fff" stroke="#0A0E13" stroke-width="1.6" stroke-linejoin="round"/></svg>';

  /* ---------- reproductor del cursor ---------- */
  function Player(stage, cur, demo) {
    var id = 0, hasG = !!window.gsap;
    if (!hasG) cur.classList.add('nogsap');
    function place(x, y, instant) {
      if (hasG) { gsap.set(cur, { x: x, y: y }); } else { cur.style.transform = 'translate(' + x + 'px,' + y + 'px)'; }
    }
    function pos(t) {
      var s = stage.getBoundingClientRect(), r = t.getBoundingClientRect();
      return { x: r.left - s.left + r.width / 2 - 5, y: r.top - s.top + r.height / 2 - 3 };
    }
    function move(t) {
      var p = pos(t);
      return new Promise(function (res) {
        var du = 0.75 + Math.random() * 0.35;
        if (hasG) { gsap.to(cur, { y: p.y, duration: du, ease: 'sine.inOut' }); gsap.to(cur, { x: p.x, duration: du, ease: 'power2.inOut', onComplete: res }); }
        else { cur.style.transform = 'translate(' + p.x + 'px,' + p.y + 'px)'; setTimeout(res, 850); }
      });
    }
    function tap() { cur.classList.remove('tap'); void cur.offsetWidth; cur.classList.add('tap'); }
    function stop() { id++; cur.classList.remove('on'); }
    async function play() {
      var my = ++id;
      demo.reset();
      var s = stage.getBoundingClientRect();
      place(s.width - 60, s.height - 80);
      cur.classList.add('on');
      await wait(700);
      for (var i = 0; i < demo.steps.length; i++) {
        if (my !== id) return;
        var st = demo.steps[i], t = st.q();
        if (!t) continue;
        await move(t);
        if (my !== id) return;
        t.classList.add('hov');
        await wait(220);
        tap();
        t.classList.remove('hov');
        t.click();
        await wait(st.w || 1000);
      }
      if (my === id) cur.classList.remove('on');
    }
    stage.addEventListener('pointerdown', stop);
    stage.addEventListener('keydown', stop);
    return { play: play, stop: stop };
  }

  /* ---------- 1. Menú digital (celular) · igual a la app real: carta, pedido, ticket y cocina ---------- */
  var F = { bandeja: '1736451179746-daec547771e5', chile: '1628394029760-0d7b0e083f90', tacos: '1582234372722-50d7ccc30ebd', picada: '1702827495434-629df15aa136', jugo: '1657101455328-6821c90b0ad3', limonada: '1535922964111-cf1f1e862dcc' };
  var AV = { a: '1618077360395-f3068be8e001', b: '1650381473833-3e2c74a40fbf', c: '1625241152315-4a698f74ceb7' };
  function biz(mark, name, sub, av, who, role) {
    return '<div class="biz"><span class="mk">' + mark + '</span><span class="bn"><b>' + name + '</b><small>' + sub + '</small></span>' +
      (av ? '<span class="adv"><span class="advp">' + im(av, 64, 64) + '<i class="on"></i></span><span class="advt"><b>' + who + '</b><small>' + role + '</small></span></span>' : '') + '</div>';
  }
  function menuDemo(slot) {
    var cats = {
      'Platos fuertes': [['Bandeja paisa', 32000, 'Fríjoles, chicharrón, chorizo y huevo', F.bandeja, 'Popular'], ['Chile relleno', 28000, 'Con arroz y ensalada', F.chile, 'Recomendado']],
      'Para compartir': [['Tacos de pulpo', 26000, 'Tres tacos con salsa de la casa', F.tacos, 'Picante'], ['Picada familiar', 58000, 'Carnes, papa criolla y maduro', F.picada, '']],
      'Bebidas': [['Limonada de coco', 9000, 'Happy hour 5 a 7 pm', F.limonada, ''], ['Jugo natural', 6000, 'Mora, lulo o maracuyá', F.jugo, '']]
    };
    var names = Object.keys(cats), tab, cat, cart, view, tipo, pago, est, tm = [];
    slot.innerHTML = phone(
      '<div class="cover sm"><span class="mk lg">LF</span>' + im(F.picada, 560, 200, 'cimg') + '<div class="cov"><b>La Fonda</b><span><i class="dot"></i>Mesa 4 · pide desde tu celular</span></div></div>' +
      '<div class="seg2 wide"><button type="button" class="chipb" data-tab="c">Cliente</button><button type="button" class="chipb" data-tab="n">Cocina</button></div>' +
      '<div class="ph-tabs"></div><div class="ph-list"></div><div class="ph-foot"></div><div class="ph-over" hidden></div>');
    var tabs = $('.ph-tabs', slot), list = $('.ph-list', slot), foot = $('.ph-foot', slot), over = $('.ph-over', slot);
    function total() { var t = 0; Object.keys(cart).forEach(function (k) { t += cart[k].q * cart[k].p; }); return t; }
    function count() { var c = 0; Object.keys(cart).forEach(function (k) { c += cart[k].q; }); return c; }
    function clear() { tm.forEach(clearTimeout); tm = []; }
    var EST = ['Recibido', 'En preparación', '¡Listo!'];
    function board() {
      var mio = est >= 0 ? { c: 'A-024', w: tipo === 'llevar' ? 'Para llevar' : 'Mesa 4', i: count() + ' productos', p: (pago === 'linea' ? 'Pagado en línea' : 'Paga en caja'), me: 1 } : null;
      var cols = [['Nuevos', [{ c: 'A-023', w: 'Mesa 2', i: '2 productos', p: 'Paga en caja' }]], ['En preparación', [{ c: 'A-021', w: 'Para llevar', i: '3 productos', p: 'Pagado en línea' }]], ['Listos', [{ c: 'A-020', w: 'Mesa 6', i: '1 producto', p: 'Pagado' }]]];
      if (mio) cols[Math.min(est, 2)][1].unshift(mio);
      return '<div class="mn-kpi"><span><b>24</b><small>pedidos hoy</small></span><span><b>$612.000</b><small>ventas hoy</small></span></div>' +
        cols.map(function (col) {
          return '<div class="mn-col"><b class="mn-ch">' + col[0] + ' <i>' + col[1].length + '</i></b>' + col[1].map(function (o) {
            return '<div class="mn-tk' + (o.me ? ' hl' : '') + '"><span><b>' + o.c + '</b> · ' + o.w + '</span><small>' + o.i + ' · ' + o.p + '</small></div>';
          }).join('') + '</div>';
        }).join('');
    }
    function render() {
      $$('[data-tab]', slot).forEach(function (b) { b.classList.toggle('on', b.dataset.tab === tab); });
      if (tab === 'n') {
        tabs.innerHTML = ''; foot.innerHTML = ''; over.hidden = true;
        list.innerHTML = board();
        return;
      }
      tabs.innerHTML = names.map(function (n) { return '<button type="button" class="chipb' + (n === cat ? ' on' : '') + '" data-cat="' + n + '">' + n + '</button>'; }).join('');
      list.innerHTML = cats[cat].map(function (it) {
        var q = cart[it[0]] ? cart[it[0]].q : 0;
        return '<div class="row item">' + im(it[3], 112, 112, 'thumb') + '<span class="meta"><b>' + it[0] + '</b><span class="fine d">' + it[2] + '</span>' + (it[4] ? '<span class="mn-tag">' + it[4] + '</span>' : '') + '<span class="pz">' + money(it[1]) + '</span></span>' +
          '<span class="qty">' + (q ? '<i>' + q + '</i>' : '') + '<button type="button" class="plus" aria-label="Agregar ' + it[0] + '" data-add="' + it[0] + '" data-p="' + it[1] + '">+</button></span></div>';
      }).join('');
      var c = count();
      foot.innerHTML = c ? '<button type="button" class="dbtn cartbar">Ver pedido (' + c + ') · ' + money(total()) + '</button>' : '<div class="fine" style="text-align:center">Toca + para armar tu pedido</div>';
      if (view === 'menu') { over.hidden = true; return; }
      over.hidden = false;
      if (view === 'checkout') {
        over.innerHTML = '<b class="ot">Tu pedido</b>' + Object.keys(cart).map(function (k) { return '<div class="row"><span>' + cart[k].q + '× ' + k + '</span><span class="fine">' + money(cart[k].q * cart[k].p) + '</span></div>'; }).join('') +
          '<div class="row" style="margin-top:2px"><b>Total</b><b>' + money(total()) + '</b></div>' +
          '<span class="fine">¿Cómo lo quieres?</span><div class="seg2 wide"><button type="button" class="chipb' + (tipo === 'mesa' ? ' on' : '') + '" data-tipo="mesa">En la mesa 4</button><button type="button" class="chipb' + (tipo === 'llevar' ? ' on' : '') + '" data-tipo="llevar">Para llevar</button></div>' +
          '<span class="fine">Pago</span><div class="seg2 wide"><button type="button" class="chipb' + (pago === 'caja' ? ' on' : '') + '" data-pago="caja">En caja</button><button type="button" class="chipb' + (pago === 'linea' ? ' on' : '') + '" data-pago="linea">En línea</button></div>' +
          '<button type="button" class="dbtn confirm">Confirmar pedido</button><button type="button" class="dlink backm">Seguir pidiendo</button>';
      } else {
        over.innerHTML = '<span class="fine" style="text-align:center">Tu ticket</span><b class="mn-code">A-024</b>' +
          '<div class="mn-steps">' + EST.map(function (e, i) { return '<span class="' + (i < est ? 'ok' : i === est ? 'now' : '') + '"><i></i>' + e + '</span>'; }).join('') + '</div>' +
          (est >= 2 ? '<div class="bubble out mn-ready">🔔 ¡Tu pedido está listo! Acércate a la barra.</div>' : '<div class="fine" style="text-align:center">Te avisamos con sonido cuando esté listo</div>') +
          '<div class="row"><span>' + (tipo === 'llevar' ? 'Para llevar' : 'Mesa 4') + '</span><b>' + money(total()) + '</b></div>' +
          '<div class="row"><span class="fine">' + (pago === 'linea' ? 'Pagado en línea' : 'Pagas en caja') + '</span><span class="mn-tag ' + (pago === 'linea' ? 'ok' : '') + '">' + (pago === 'linea' ? 'Pagado ✓' : 'Por pagar') + '</span></div>' +
          '<button type="button" class="dlink newo">Hacer otro pedido</button>';
      }
    }
    function advance() {
      clear();
      tm.push(setTimeout(function () { est = 1; render(); }, 1300));
      tm.push(setTimeout(function () { est = 2; render(); }, 2800));
    }
    slot.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !slot.contains(b)) return;
      if (b.dataset.tab) { tab = b.dataset.tab; render(); }
      else if (b.dataset.cat) { cat = b.dataset.cat; render(); }
      else if (b.dataset.add) { var n = b.dataset.add; cart[n] = cart[n] || { q: 0, p: +b.dataset.p }; cart[n].q++; render(); }
      else if (b.dataset.tipo) { tipo = b.dataset.tipo; render(); }
      else if (b.dataset.pago) { pago = b.dataset.pago; render(); }
      else if (b.classList.contains('cartbar')) { view = 'checkout'; render(); }
      else if (b.classList.contains('confirm')) { view = 'ticket'; est = 0; render(); advance(); }
      else if (b.classList.contains('backm')) { view = 'menu'; render(); }
      else if (b.classList.contains('newo')) { clear(); cart = {}; view = 'menu'; est = -1; render(); }
    });
    function reset() { clear(); tab = 'c'; cat = names[0]; cart = {}; view = 'menu'; tipo = 'mesa'; pago = 'caja'; est = -1; render(); }
    reset();
    return {
      reset: reset,
      steps: [
        { q: function () { return $('[data-add="Bandeja paisa"]', slot); }, w: 700 },
        { q: function () { return $('[data-cat="Bebidas"]', slot); }, w: 800 },
        { q: function () { return $('[data-add="Limonada de coco"]', slot); }, w: 800 },
        { q: function () { return $('.cartbar', slot); }, w: 1100 },
        { q: function () { return $('[data-pago="linea"]', slot); }, w: 800 },
        { q: function () { return $('.confirm', slot); }, w: 3600 },
        { q: function () { return $('[data-tab="n"]', slot); }, w: 3000 }
      ]
    };
  }

  /* ---------- 2. Agenda (celular) · igual a la app real: servicio, barbero con foto, día y hora ---------- */
  function agendaDemo(slot) {
    var services = [['Corte clásico', 25000, '30 min', '1735150949646-f998a2061b82'], ['Corte + barba', 40000, '1 h', '1673265871836-71ccdd4eabbe'], ['Arreglo de barba', 18000, '30 min', '1559453252-1634e4c59f20'], ['Corte infantil', 20000, '30 min', '1758851604809-55716adef5e8']];
    var pros = [['Juan Pablo', '1595152772835-219674b2a8a6'], ['Sebastián', '1607990281513-2c110a25bd8c'], ['Valentina', '1677331402102-60c7e54d58c2']];
    var slots = ['9:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];
    var taken = { '11:00': ['Carlos M.', 0], '15:00': ['Mateo S.', 2] };
    var wd = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    var days = [];
    for (var i = 1; days.length < 5; i++) { var d = new Date(); d.setDate(d.getDate() + i); if (d.getDay() !== 0) days.push({ l: wd[d.getDay()], n: d.getDate() }); }
    var tab, sv, pr, dy, hr, done;
    slot.innerHTML = phone(
      '<div class="cover sm"><span class="mk lg">BC</span>' + im('1593702275687-f8b402bf1fb5', 560, 200, 'cimg') + '<div class="cov"><b>Barbería Central</b><span><i class="dot"></i>Reserva en 20 segundos, 24/7</span></div></div>' +
      '<div class="seg2 wide"><button type="button" class="chipb" data-tab="c">Cliente</button><button type="button" class="chipb" data-tab="n">Negocio</button></div>' +
      '<div class="ph-body"></div><div class="ph-foot"></div><div class="ph-over" hidden></div>');
    var body = $('.ph-body', slot), foot = $('.ph-foot', slot), over = $('.ph-over', slot);
    function avatar(id) { return '<span class="av">' + im(id, 64, 64) + '</span>'; }
    function render() {
      $$('[data-tab]', slot).forEach(function (b) { b.classList.toggle('on', b.dataset.tab === tab); });
      over.hidden = true; foot.hidden = false;
      if (tab === 'c') {
        body.innerHTML =
          services.map(function (s, i) { return '<button type="button" class="row opt ag-sv' + (sv === i ? ' on' : '') + '" data-sv="' + i + '">' + im(s[3], 80, 80, 'ag-th') + '<span class="ag-m"><b>' + s[0] + '</b><span class="fine">' + s[2] + '</span></span><span class="fine">' + money(s[1]) + '</span></button>'; }).join('') +
          '<div class="ag-pros">' + pros.map(function (p, i) { return '<button type="button" class="chipb ag-pro' + (pr === i ? ' on' : '') + '" data-pr="' + i + '">' + avatar(p[1]) + p[0] + '</button>'; }).join('') + '</div>' +
          '<div class="days">' + days.map(function (d, i) { return '<button type="button" class="chipb day' + (dy === i ? ' on' : '') + '" data-dy="' + i + '"><small>' + d.l + '</small><b>' + d.n + '</b></button>'; }).join('') + '</div>' +
          '<div class="slots">' + slots.map(function (h) {
            var t = taken[h]; return '<button type="button" class="chipb sl' + (hr === h ? ' on' : '') + '" data-hr="' + h + '"' + (t ? ' disabled' : '') + '>' + h + '</button>';
          }).join('') + '</div>';
        var ok = sv != null && pr != null && dy != null && hr;
        foot.innerHTML = '<button type="button" class="dbtn conf"' + (ok ? '' : ' disabled') + '>Confirmar cita</button>';
        if (done) {
          over.hidden = false;
          over.innerHTML = '<div class="check"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div><b class="ot" style="text-align:center">¡Cita confirmada!</b>' +
            '<div class="row ag-ok">' + avatar(pros[pr][1]) + '<span><b>' + services[sv][0] + '</b><br><span class="fine">Con ' + pros[pr][0] + ' · ' + days[dy].l + ' ' + days[dy].n + ' · ' + hr + '</span></span></div>' +
            '<div class="bubble in" style="align-self:stretch;max-width:none">Te llega la confirmación y un recordatorio antes de tu cita. Si no puedes ir, la cancelas desde el mismo enlace.</div><button type="button" class="dlink again">Reservar otra</button>';
        }
      } else {
        foot.innerHTML = ''; foot.hidden = true;
        var when = done ? days[dy].l + ' ' + days[dy].n : days[0].l + ' ' + days[0].n;
        body.innerHTML = '<b class="ot">Agenda · ' + when + '</b><div class="ag-pros">' + pros.map(function (p) { return '<span class="chipb ag-pro">' + avatar(p[1]) + p[0] + '</span>'; }).join('') + '</div>' + slots.map(function (h) {
          var who = taken[h], me = done && hr === h;
          var inner = me ? avatar(pros[pr][1]) + '<span><b>Cliente nuevo</b> · ' + services[sv][0] + '<br><span class="fine">con ' + pros[pr][0] + '</span></span>' : (who ? avatar(pros[who[1]][1]) + '<span>' + who[0] + '<br><span class="fine">con ' + pros[who[1]][0] + '</span></span>' : '<span class="av empty"></span><span class="fine">Libre</span>');
          return '<div class="row slotr' + (me ? ' hl' : '') + '"><span class="fine tm">' + h + '</span><span class="who">' + inner + '</span></div>';
        }).join('');
      }
    }
    slot.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.tab) { tab = b.dataset.tab; render(); }
      else if (b.dataset.sv) { sv = +b.dataset.sv; render(); }
      else if (b.dataset.pr) { pr = +b.dataset.pr; render(); }
      else if (b.dataset.dy) { dy = +b.dataset.dy; render(); }
      else if (b.dataset.hr) { hr = b.dataset.hr; render(); }
      else if (b.classList.contains('conf')) { done = true; render(); }
      else if (b.classList.contains('again')) { sv = pr = dy = hr = null; done = false; render(); }
    });
    function reset() { tab = 'c'; sv = pr = dy = hr = null; done = false; render(); }
    reset();
    return {
      reset: reset,
      steps: [
        { q: function () { return $('[data-sv="1"]', slot); }, w: 700 },
        { q: function () { return $('[data-pr="1"]', slot); }, w: 700 },
        { q: function () { return $('[data-dy="1"]', slot); }, w: 700 },
        { q: function () { return $('[data-hr="10:00"]', slot); }, w: 800 },
        { q: function () { return $('.conf', slot); }, w: 2400 },
        { q: function () { return $('[data-tab="n"]', slot); }, w: 3000 }
      ]
    };
  }

  /* ---------- 3. Taller (navegador) ---------- */
  var MOTO = ['1486262715619-67b85e0b08d3', '1625047509168-a7026f36de04', '1580273916550-e323be2ae537'];  /* fotos del demo real Motores del Valle */
  function tallerDemo(slot) {
    var stages = ['Recibido', 'Diagnóstico', 'Cotización lista', 'En reparación', 'Listo'];
    var actions = ['Registrar diagnóstico', 'Enviar enlace con la cotización', 'Cliente aprueba desde su celular', 'Marcar como listo y avisar', 'Cliente avisado'];
    var chat = [
      { t: 'note', m: 'Diagnóstico: pastillas delanteras al límite y discos con desgaste. 3 fotos.' },
      { t: 'out', m: 'Hola Pedro, ya está la cotización de HTX482 ($345.000). Revísala y apruébala aquí: talleres…/orden', h: '10:12 ✓✓' },
      { t: 'note', m: '✓ Pedro aprobó la cotización desde su celular · 10:19' },
      { t: 'out', m: 'Hola Pedro, HTX482 está listo para entregar. Puedes pasar por él.', h: '16:40 ✓✓' }
    ];
    var stg, tab;
    slot.innerHTML = browser('tu-taller.devans.online',
      biz('MV', 'Motores del Valle', 'Carros y motos · Cali', AV.a, 'Jhon Fredy', 'Jefe de taller') + '<div class="seg2 wide"><button type="button" class="chipb" data-tab="p">Panel del taller</button><button type="button" class="chipb" data-tab="c">Lo que ve el cliente</button></div><div class="tbody"></div>');
    var tb = $('.tbody', slot);
    function stepper(n) {
      return '<div class="stp">' + stages.map(function (s, i) { return '<div class="st' + (i < n ? ' d' : '') + (i === n ? ' c' : '') + '"><i>' + (i < n ? '✓' : i + 1) + '</i><span>' + s + '</span></div>'; }).join('') + '</div>';
    }
    function render() {
      $$('[data-tab]', slot).forEach(function (b) { b.classList.toggle('on', b.dataset.tab === tab); });
      if (tab === 'p') {
        var log = chat.slice(0, stg).map(function (c) { return '<div class="bubble ' + c.t + '">' + c.m + (c.h ? '<span class="hr">' + c.h + '</span>' : '') + '</div>'; }).join('');
        tb.innerHTML = '<div class="row item">' + im(MOTO[0], 120, 120, 'thumb') + '<span class="meta"><b>OT-0006 · Mazda 3 2019</b><span class="fine d">Placa HTX482 · Pedro Gómez · hoy 8:40</span></span><span class="tag ok">' + stages[stg] + '</span></div>' + stepper(stg) +
          '<button type="button" class="dbtn act"' + (stg === 4 ? ' disabled' : '') + '>' + actions[stg] + '</button>' +
          '<div class="shots"><span class="fine">Fotos del trabajo (el cliente las ve)</span>' + MOTO.map(function (m) { return im(m, 200, 130, 'sh'); }).join('') + '</div>' +
          '<div class="chatbox">' + (log || '<span class="fine">Los mensajes con tu cliente aparecen aquí.</span>') + '</div>' +
          '<div class="row mini"><span>OT-0007 · Yamaha NMAX · No prende</span><span class="tag dr">Diagnóstico</span></div><div class="row mini"><span>OT-0008 · Toyota Hilux · Suspensión</span><span class="tag dr">Recibido</span></div>';
        var cb = $('.chatbox', slot); cb.scrollTop = cb.scrollHeight;
      } else {
        tb.innerHTML = '<div class="dhero">' + im(MOTO[1], 900, 360, 'himg') + '<div class="cov"><b>Mazda 3 · OT-0006</b><span>Motores del Valle · actualizado hoy</span></div></div>' + stepper(stg) +
          '<div class="bubble in" style="align-self:stretch;max-width:none">' + (stg === 4 ? 'Tu vehículo está listo para entregar.' : (stg === 3 ? 'Aprobaste la cotización. Diego está trabajando en tu vehículo.' : (stg === 2 ? 'Cotización: pastillas $185.000 · discos $90.000 · mano de obra $70.000 = <b>$345.000</b><br><span class="dbtn" style="display:inline-block;margin-top:8px">Aprobar $345.000</span>' : 'Recibimos tu vehículo, ya lo estamos revisando.'))) + '</div>' +
          '<div class="hist">' + stages.slice(0, stg + 1).map(function (n, i) { return '<div class="h"><i></i><b>' + n + '</b><span class="fine">' + ['8:40', '10:05', '10:12', '10:19', '16:40'][i] + '</span></div>'; }).reverse().join('') + '</div><div class="fine">Sin llamar al taller: el estado se actualiza solo.</div>';
      }
    }
    slot.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.tab) { tab = b.dataset.tab; render(); }
      else if (b.classList.contains('act')) { if (stg < 4) stg++; render(); }
    });
    function reset() { stg = 0; tab = 'p'; render(); }
    reset();
    var act = function () { return $('.act', slot); };
    return {
      reset: reset,
      steps: [
        { q: act, w: 900 }, { q: act, w: 1300 }, { q: act, w: 1300 }, { q: act, w: 1300 },
        { q: function () { return $('[data-tab="c"]', slot); }, w: 3200 }
      ]
    };
  }

  /* ---------- 4. Catálogo (navegador) ---------- */
  function carSvg(color, tall) {
    var roof = tall ? 'M40 78 L52 40 Q55 34 62 34 L128 34 Q135 34 140 40 L158 70 L172 74 Q178 76 178 84 L178 98 L22 98 L22 86 Q22 80 28 78 Z'
      : 'M36 80 L56 52 Q60 46 68 46 L120 46 Q128 46 134 52 L152 72 L172 76 Q178 78 178 86 L178 98 L22 98 L22 88 Q22 82 28 80 Z';
    return '<svg viewBox="0 0 200 120" class="car" aria-hidden="true"><path d="' + roof + '" fill="' + color + '"/><path d="' + (tall ? 'M62 40 L124 40 L142 68 L56 68 Z' : 'M68 52 L118 52 L140 74 L58 74 Z') + '" fill="rgba(255,255,255,.55)"/><circle cx="58" cy="100" r="14" fill="#10161d"/><circle cx="146" cy="100" r="14" fill="#10161d"/><circle cx="58" cy="100" r="6" fill="#9aa7b5"/><circle cx="146" cy="100" r="6" fill="#9aa7b5"/></svg>';
  }
  function catalogoDemo(slot) {
    /* inventario real del demo AutoMax Cali */
    var ase = { l: ['Laura Gómez', AV.b], a: ['Andrés Ríos', AV.a], c: ['Camila Torres', AV.c] };
    var cars = [
      { n: 'Mazda CX-5 Touring', t: 'SUV', y: 2021, km: 45000, p: 104000000, c: '#4E9BE0', tall: 1, f: '1565043762739-73ca9d0e0c77', tr: 'Automática', fu: 'Gasolina', as: 'a', dest: 1 },
      { n: 'Mazda 3 Grand Touring', t: 'Sedán', y: 2022, km: 31000, p: 89500000, c: '#2F3E4E', f: '1565043666747-69f6646db940', tr: 'Automática', fu: 'Gasolina', as: 'l' },
      { n: 'BMW X3 xDrive30i', t: 'SUV', y: 2020, km: 52000, p: 159000000, c: '#1c2530', tall: 1, f: '1574023240744-64c47c8c0676', tr: 'Automática', fu: 'Gasolina', as: 'l' },
      { n: 'Toyota Fortuner SRV', t: 'SUV', y: 2019, km: 78000, p: 148000000, c: '#C9C9C9', tall: 1, f: '1697652169110-558fd666a520', tr: 'Automática', fu: 'Diésel', as: 'c' },
      { n: 'Kia Sportage Zenith', t: 'SUV', y: 2023, km: 18000, p: 118000000, c: '#6C7A89', tall: 1, f: '1714703394111-a4ef8bfc750f', tr: 'Automática', fu: 'Gasolina', as: 'a' },
      { n: 'Chevrolet Onix Turbo', t: 'Sedán', y: 2022, km: 26000, p: 63500000, c: '#C0392B', f: '1697838081359-8433125b77e9', tr: 'Mecánica', fu: 'Gasolina', as: 'c' },
      { n: 'Renault Duster Intens', t: 'SUV', y: 2021, km: 41000, p: 72000000, c: '#E0734E', tall: 1, f: '1658988297153-e173ba9c490d', tr: 'Mecánica', fu: 'Gasolina', as: 'l', vend: 1 }
    ];
    var types = ['Todos', 'Sedán', 'SUV'];
    var ft, so, open;
    function num(n) { return n.toLocaleString('es-CO'); }
    slot.innerHTML = browser('3v4n5.github.io/catalogo-saas/?n=demo-autos-devans', biz('AM', 'AutoMax Cali', 'Usados certificados · 3 asesores', AV.b, 'Laura Gómez', 'Asesora comercial') + '<div class="cbody"></div><div class="toast" hidden></div>');
    var body = $('.cbody', slot), toast = $('.toast', slot);
    function bg(c) { return 'background:linear-gradient(135deg,' + c.c + '22,' + c.c + '44)'; }
    function render() {
      toast.hidden = true;
      if (open != null) {
        var c = cars[open], A = ase[c.as];
        body.innerHTML = '<button type="button" class="dlink back">← Volver al catálogo</button><div class="big" style="' + bg(c) + '">' + carSvg(c.c, c.tall) + im(c.f, 960, 540, 'pimg') + '</div>' +
          '<div class="thumbs">' + ['20% 60%', '75% 45%', '50% 90%'].map(function (o) { return '<span class="th" style="' + bg(c) + '">' + im(c.f, 360, 220, 'pimg', 'transform-origin:' + o) + '</span>'; }).join('') + '</div>' +
          '<div class="row"><b>' + c.n + '</b><b>' + money(c.p) + '</b></div><div class="chipsr"><span class="tag dr">' + c.y + '</span><span class="tag dr">' + num(c.km) + ' km</span><span class="tag dr">' + c.tr + '</span><span class="tag dr">' + c.fu + '</span></div>' +
          '<div class="row ct-ase"><span class="av">' + im(A[1], 64, 64) + '</span><span><b>' + A[0] + '</b><br><span class="fine">Te atiende este vehículo</span></span></div>' +
          '<button type="button" class="dbtn interest">Escribirle a ' + A[0].split(' ')[0] + ' por WhatsApp</button>';
        return;
      }
      var items = cars.map(function (c, i) { c.i = i; return c; }).filter(function (c) { return ft === 'Todos' || c.t === ft; });
      if (so === 'p') items.sort(function (a, b) { return a.p - b.p; });
      if (so === 'y') items.sort(function (a, b) { return b.y - a.y; });
      items.sort(function (a, b) { return (a.vend || 0) - (b.vend || 0); });
      body.innerHTML = '<div class="chipsr">' + types.map(function (t) { return '<button type="button" class="chipb' + (ft === t ? ' on' : '') + '" data-ft="' + t + '">' + t + '</button>'; }).join('') +
        '<span class="fine" style="margin-left:6px">Ordenar:</span><button type="button" class="chipb' + (so === 'p' ? ' on' : '') + '" data-so="p">Menor precio</button><button type="button" class="chipb' + (so === 'y' ? ' on' : '') + '" data-so="y">Más nuevos</button></div>' +
        '<div class="cgrid">' + items.map(function (c) {
          return '<button type="button" class="ccard' + (c.vend ? ' ct-vend' : '') + '" data-open="' + c.i + '"' + (c.vend ? ' disabled' : '') + '><span class="pic" style="' + bg(c) + '">' + carSvg(c.c, c.tall) + im(c.f, 520, 325, 'pimg') + (c.dest ? '<span class="ct-badge">Destacado</span>' : '') + (c.vend ? '<span class="ct-badge sold">Vendido</span>' : '') + '</span><b>' + c.n + '</b><span class="fine">' + c.y + ' · ' + num(c.km) + ' km</span><span class="pr">' + money(c.p) + '</span></button>';
        }).join('') + '</div>';
    }
    slot.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.ft) { ft = b.dataset.ft; render(); }
      else if (b.dataset.so) { so = so === b.dataset.so ? null : b.dataset.so; render(); }
      else if (b.dataset.open) { open = +b.dataset.open; render(); }
      else if (b.classList.contains('back')) { open = null; render(); }
      else if (b.classList.contains('interest')) { var A = ase[cars[open].as]; toast.hidden = false; toast.textContent = 'Se abre WhatsApp con ' + A[0] + ' y este vehículo ya mencionado en el mensaje.'; }
    });
    function reset() { ft = 'Todos'; so = null; open = null; render(); }
    reset();
    return {
      reset: reset,
      steps: [
        { q: function () { return $('[data-ft="SUV"]', slot); }, w: 1000 },
        { q: function () { return $('[data-so="p"]', slot); }, w: 1000 },
        { q: function () { return $('[data-open]:not([disabled])', slot); }, w: 1600 },
        { q: function () { return $('.interest', slot); }, w: 2200 },
        { q: function () { return $('.back', slot); }, w: 1200 }
      ]
    };
  }

  /* estilos propios de estas demos (no dependen de styles.css) */
  (function () {
    if (document.getElementById('demo-css')) return;
    var st = document.createElement('style'); st.id = 'demo-css';
    st.textContent = [
      '.demo .mn-tag{display:inline-block;width:max-content;font:600 10.5px Inter,sans-serif;padding:2px 7px;border-radius:999px;background:color-mix(in srgb,var(--accent) 16%,transparent);color:var(--accent-text,var(--accent));margin-top:2px}',
      '.demo .mn-tag.ok{background:rgba(52,211,153,.16);color:#34d399}',
      '.demo .mn-code{display:block;text-align:center;font:700 44px "Space Grotesk",sans-serif;letter-spacing:-.02em;line-height:1}',
      '.demo .mn-steps{display:flex;justify-content:space-between;gap:4px;font-size:11px;color:var(--muted)}',
      '.demo .mn-steps span{flex:1;display:flex;flex-direction:column;align-items:center;gap:5px;text-align:center}',
      '.demo .mn-steps i{width:14px;height:14px;border-radius:50%;border:2px solid var(--line2);transition:.3s}',
      '.demo .mn-steps .ok{color:var(--text)}.demo .mn-steps .ok i{background:var(--accent);border-color:var(--accent)}',
      '.demo .mn-steps .now{color:var(--text);font-weight:600}.demo .mn-steps .now i{border-color:var(--accent);box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 25%,transparent);animation:mnp 1s infinite}',
      '@keyframes mnp{50%{box-shadow:0 0 0 7px color-mix(in srgb,var(--accent) 10%,transparent)}}',
      '.demo .mn-ready{align-self:stretch;max-width:none;text-align:center;animation:mnr .5s ease-out}',
      '@keyframes mnr{0%{transform:scale(.9);opacity:0}60%{transform:scale(1.04)}100%{transform:none;opacity:1}}',
      '.demo .mn-kpi{display:grid;grid-template-columns:1fr 1fr;gap:6px}.demo .mn-kpi span{border:1px solid var(--line);border-radius:10px;padding:7px 9px}.demo .mn-kpi b{display:block;font:700 16px "Space Grotesk",sans-serif}.demo .mn-kpi small{font-size:10.5px;color:var(--muted)}',
      '.demo .mn-col{display:flex;flex-direction:column;gap:5px}.demo .mn-ch{font-size:12px}.demo .mn-ch i{font-style:normal;color:var(--muted);font-weight:500}',
      '.demo .mn-tk{border:1px solid var(--line);border-left:3px solid var(--line2);border-radius:9px;padding:6px 9px;font-size:12px;display:flex;flex-direction:column;gap:1px}.demo .mn-tk small{color:var(--muted);font-size:10.5px}',
      '.demo .mn-tk.hl{border-color:var(--accent);border-left-color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,transparent);animation:hl .8s ease-out}',
      '.demo .row.ag-sv{display:flex;align-items:center;gap:9px;padding:6px 9px}.demo .ag-th{width:36px;height:36px;border-radius:8px;object-fit:cover;flex:none}.demo .ag-m{flex:1;display:flex;flex-direction:column;line-height:1.2}',
      '.demo .ag-pros{display:flex;gap:5px;flex-wrap:wrap}.demo .chipb.ag-pro{display:inline-flex;align-items:center;gap:5px;padding:3px 9px 3px 3px}.demo .ag-pro .av{width:22px;height:22px}',
      '.demo .row.ag-ok{display:flex;align-items:center;gap:10px;justify-content:flex-start}',
      '.demo .ct-ase{display:flex;align-items:center;gap:10px;justify-content:flex-start}',
      '.demo .pic{position:relative}.demo .ct-badge{position:absolute;left:6px;top:6px;z-index:2;font:600 10px Inter,sans-serif;padding:2px 7px;border-radius:999px;background:var(--accent);color:var(--accent-ink)}',
      '.demo .ct-badge.sold{background:#0A0E13;color:#fff}.demo .ccard.ct-vend{opacity:.55;cursor:default}'
    ].join('\n');
    document.head.appendChild(st);
  })();

  var BUILD = { menu: menuDemo, agenda: agendaDemo, talleres: tallerDemo, catalogo: catalogoDemo };

  function init(root) {
    var k = root.getAttribute('data-demo'), b = BUILD[k];
    if (!b) return;
    root.classList.add('live');
    root.innerHTML = '<div class="demo-top"><span class="tag ok">Demo interactiva</span><span class="fine">Datos de ejemplo · fotos de Unsplash</span><button type="button" class="replay">↻ Ver de nuevo</button></div>' +
      '<div class="stage"><div class="slot"></div><div class="cur" aria-hidden="true">' + CURSOR + '</div></div>';
    root.setAttribute('role', 'group');
    root.setAttribute('aria-label', 'Demostración interactiva con datos de ejemplo');
    var stage = $('.stage', root), slot = $('.slot', root), cur = $('.cur', root);
    var demo = b(slot), pl = Player(stage, cur, demo), started = false;
    root._st = function () { return started; }; root._go = function () { started = true; pl.play(); };
    var rp = $('.replay', root);
    if (reduce) { rp.hidden = true; return; }
    rp.addEventListener('click', function () { pl.play(); });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting && !started) { started = true; io.disconnect(); pl.play(); } });
      }, { threshold: 0.55 });
      io.observe(stage);
    }
  }

  function hero() {
    var box = document.querySelector('.hdemo'); if (!box) return;
    var tabs = $$('.hd-tabs button', box), panels = $$('.demo', box);
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        var k = t.dataset.k, shown;
        tabs.forEach(function (x) { var on = x === t; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
        panels.forEach(function (p) { var on = p.getAttribute('data-demo') === k; p.hidden = !on; if (on) shown = p; });
        if (shown && shown._st && shown._st() && !reduce) setTimeout(shown._go, 120);
      });
    });
  }
  function boot() { $$('.demo[data-demo]').forEach(init); hero(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
