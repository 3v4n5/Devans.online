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

  /* ---------- 1. Menú digital (celular) ---------- */
  var F = { bandeja: '1702827495434-629df15aa136', sancocho: '1627880872609-f7ddd76616c2', pechuga: '1675984491214-609854c3ab8d', jugo: '1657101455328-6821c90b0ad3', limonada: '1535922964111-cf1f1e862dcc', tres: '1570781148825-b9c37b9531e7' };
  var AV = { a: '1618077360395-f3068be8e001', b: '1650381473833-3e2c74a40fbf', c: '1625241152315-4a698f74ceb7' };
  function biz(mark, name, sub, av, who, role) {
    return '<div class="biz"><span class="mk">' + mark + '</span><span class="bn"><b>' + name + '</b><small>' + sub + '</small></span>' +
      (av ? '<span class="adv"><span class="advp">' + im(av, 64, 64) + '<i class="on"></i></span><span class="advt"><b>' + who + '</b><small>' + role + '</small></span></span>' : '') + '</div>';
  }
  function menuDemo(slot) {
    var cats = {
      'Del día': [['Bandeja paisa', 28000, 'Frijoles, arroz, chicharrón y huevo', F.bandeja], ['Sancocho de gallina', 22000, 'Con yuca, plátano y mazorca', F.sancocho], ['Pechuga a la plancha', 24000, 'Con ensalada y papa criolla', F.pechuga]],
      'Bebidas': [['Jugo natural', 7000, 'Mora, lulo o maracuyá', F.jugo], ['Limonada de coco', 9000, 'Cremosa y bien fría', F.limonada]],
      'Postres': [['Tres leches', 10000, 'Porción individual', F.tres]]
    };
    var names = Object.keys(cats), cat, cart, view, tm = [];
    slot.innerHTML = phone(
      '<div class="cover"><span class="mk lg">SC</span>' + im(F.bandeja, 560, 240, 'cimg') + '<div class="cov"><b>Sabor Caleño</b><span><i class="dot"></i>Abierto hasta 9 pm · Domicilios</span></div></div>' +
      '<div class="ph-tabs"></div><div class="ph-list"></div><div class="ph-foot"></div><div class="ph-over" hidden></div>');
    var tabs = $('.ph-tabs', slot), list = $('.ph-list', slot), foot = $('.ph-foot', slot), over = $('.ph-over', slot);
    function total() { var t = 0; Object.keys(cart).forEach(function (k) { t += cart[k].q * cart[k].p; }); return t; }
    function count() { var c = 0; Object.keys(cart).forEach(function (k) { c += cart[k].q; }); return c; }
    function render() {
      tabs.innerHTML = names.map(function (n) { return '<button type="button" class="chipb' + (n === cat ? ' on' : '') + '" data-cat="' + n + '">' + n + '</button>'; }).join('');
      list.innerHTML = cats[cat].map(function (it) {
        var q = cart[it[0]] ? cart[it[0]].q : 0;
        return '<div class="row item">' + im(it[3], 112, 112, 'thumb') + '<span class="meta"><b>' + it[0] + '</b><span class="fine d">' + it[2] + '</span><span class="pz">' + money(it[1]) + '</span></span>' +
          '<span class="qty">' + (q ? '<i>' + q + '</i>' : '') + '<button type="button" class="plus" aria-label="Agregar ' + it[0] + '" data-add="' + it[0] + '" data-p="' + it[1] + '">+</button></span></div>';
      }).join('');
      var c = count();
      foot.innerHTML = c ? '<button type="button" class="dbtn cartbar">Ver pedido (' + c + ') · ' + money(total()) + '</button>' : '<div class="fine" style="text-align:center">Toca + para armar tu pedido</div>';
    }
    function lines() { return Object.keys(cart).map(function (k) { return cart[k].q + '× ' + k; }).join('<br>'); }
    function showOver() {
      over.hidden = false;
      tm.forEach(clearTimeout); tm = [];
      $('.phone', slot).classList.toggle('wa', view === 'sent');
      if (view === 'summary') {
        over.innerHTML = '<b class="ot">Tu pedido</b>' + Object.keys(cart).map(function (k) { return '<div class="row"><span>' + cart[k].q + '× ' + k + '</span><span class="fine">' + money(cart[k].q * cart[k].p) + '</span></div>'; }).join('') +
          '<div class="row" style="margin-top:4px"><b>Total</b><b>' + money(total()) + '</b></div><button type="button" class="dbtn sendwa">Enviar pedido por WhatsApp</button><button type="button" class="dlink backm">Seguir pidiendo</button>';
      } else {
        over.innerHTML = '<div class="wa-h"><span class="wa-av">' + im(AV.a, 72, 72) + '</span><span><b>Cliente · pedido web</b><small>escribiendo…</small></span></div>' +
          '<div class="wa-body"><div class="bubble in typing"><i></i><i></i><i></i></div></div><button type="button" class="dlink backm">Hacer otro pedido</button>';
        var wb = $('.wa-body', over), sm = $('.wa-h small', over);
        tm.push(setTimeout(function () {
          wb.innerHTML = '<div class="bubble in"><b>Nuevo pedido</b><br>' + lines() + '<br><b>Total ' + money(total()) + '</b><span class="hr">9:41</span></div>';
          sm.textContent = 'en línea';
        }, 1100));
        tm.push(setTimeout(function () {
          wb.insertAdjacentHTML('beforeend', '<div class="bubble out">Recibido. Tu pedido llega en 30 min.<span class="hr">9:42 ✓✓</span></div>');
        }, 2300));
      }
    }
    slot.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !slot.contains(b)) return;
      if (b.dataset.cat) { cat = b.dataset.cat; render(); }
      else if (b.dataset.add) { var n = b.dataset.add; cart[n] = cart[n] || { q: 0, p: +b.dataset.p }; cart[n].q++; render(); }
      else if (b.classList.contains('cartbar')) { view = 'summary'; showOver(); }
      else if (b.classList.contains('sendwa')) { view = 'sent'; showOver(); }
      else if (b.classList.contains('backm')) { if (view === 'sent') { cart = {}; } tm.forEach(clearTimeout); over.hidden = true; view = 'menu'; $('.phone', slot).classList.remove('wa'); render(); }
    });
    function reset() { tm.forEach(clearTimeout); cat = names[0]; cart = {}; view = 'menu'; over.hidden = true; $('.phone', slot).classList.remove('wa'); render(); }
    reset();
    return {
      reset: reset,
      steps: [
        { q: function () { return $('[data-add="Bandeja paisa"]', slot); }, w: 700 },
        { q: function () { return $('[data-add="Bandeja paisa"]', slot); }, w: 600 },
        { q: function () { return $('[data-cat="Bebidas"]', slot); }, w: 800 },
        { q: function () { return $('[data-add="Limonada de coco"]', slot); }, w: 900 },
        { q: function () { return $('.cartbar', slot); }, w: 1400 },
        { q: function () { return $('.sendwa', slot); }, w: 4200 }
      ]
    };
  }

  /* ---------- 2. Agenda (celular) ---------- */
  function agendaDemo(slot) {
    var services = [['Corte clásico', 25000, '30 min'], ['Corte + barba', 40000, '50 min'], ['Barba', 18000, '20 min']];
    var slots = ['9:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];
    var taken = { '11:00': ['Andrés R.', AV.a], '15:00': ['Camila T.', AV.b] };
    var wd = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    var days = [];
    for (var i = 1; days.length < 5; i++) { var d = new Date(); d.setDate(d.getDate() + i); if (d.getDay() !== 0) days.push({ l: wd[d.getDay()], n: d.getDate() }); }
    var tab, sv, dy, hr, done;
    slot.innerHTML = phone(
      '<div class="cover sm"><span class="mk lg">DC</span>' + im('1792735207154-5af8a6e4d1a9', 560, 200, 'cimg') + '<div class="cov"><b>Barbería Don Corte</b><span><i class="dot"></i>Con Andrés · reserva en 20 segundos</span></div></div>' +
      '<div class="seg2 wide"><button type="button" class="chipb" data-tab="c">Cliente</button><button type="button" class="chipb" data-tab="n">Negocio</button></div>' +
      '<div class="ph-body"></div><div class="ph-foot"></div><div class="ph-over" hidden></div>');
    var body = $('.ph-body', slot), foot = $('.ph-foot', slot), over = $('.ph-over', slot);
    function avatar(id) { return '<span class="av">' + im(id, 64, 64) + '</span>'; }
    function render() {
      $$('[data-tab]', slot).forEach(function (b) { b.classList.toggle('on', b.dataset.tab === tab); });
      over.hidden = true; foot.hidden = false;
      if (tab === 'c') {
        body.innerHTML = '<b class="ot">Reserva tu cita</b>' +
          services.map(function (s, i) { return '<button type="button" class="row opt' + (sv === i ? ' on' : '') + '" data-sv="' + i + '"><span><b>' + s[0] + '</b><br><span class="fine">' + s[2] + '</span></span><span class="fine">' + money(s[1]) + '</span></button>'; }).join('') +
          '<div class="days">' + days.map(function (d, i) { return '<button type="button" class="chipb day' + (dy === i ? ' on' : '') + '" data-dy="' + i + '"><small>' + d.l + '</small><b>' + d.n + '</b></button>'; }).join('') + '</div>' +
          '<div class="slots">' + slots.map(function (h) {
            var t = taken[h]; return '<button type="button" class="chipb sl' + (hr === h ? ' on' : '') + '" data-hr="' + h + '"' + (t ? ' disabled' : '') + '>' + h + '</button>';
          }).join('') + '</div>';
        var ok = sv != null && dy != null && hr;
        foot.innerHTML = '<button type="button" class="dbtn conf"' + (ok ? '' : ' disabled') + '>Confirmar cita</button>';
        if (done) {
          over.hidden = false;
          over.innerHTML = '<div class="check"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div><b class="ot" style="text-align:center">¡Cita confirmada!</b><div class="row" style="justify-content:center;text-align:center">' + services[sv][0] + '<br>' + days[dy].l + ' ' + days[dy].n + ' · ' + hr + '</div><div class="bubble in" style="align-self:stretch;max-width:none">Hola, te recordamos tu cita de mañana a las ' + hr + '. Responde 1 para confirmar.<span class="hr">8:00</span></div><button type="button" class="dlink again">Reservar otra</button>';
        }
      } else {
        foot.innerHTML = ''; foot.hidden = true;
        var when = done ? days[dy].l + ' ' + days[dy].n : days[0].l + ' ' + days[0].n;
        body.innerHTML = '<b class="ot">Agenda · ' + when + '</b>' + slots.map(function (h) {
          var who = taken[h], me = done && hr === h;
          var inner = me ? avatar(AV.c) + '<span><b>Cliente nuevo</b> · ' + services[sv][0] + '</span>' : (who ? avatar(who[1]) + '<span>' + who[0] + ' · reservado</span>' : '<span class="av empty"></span><span class="fine">Libre</span>');
          return '<div class="row slotr' + (me ? ' hl' : '') + '"><span class="fine tm">' + h + '</span><span class="who">' + inner + '</span></div>';
        }).join('');
      }
    }
    slot.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.tab) { tab = b.dataset.tab; render(); }
      else if (b.dataset.sv) { sv = +b.dataset.sv; render(); }
      else if (b.dataset.dy) { dy = +b.dataset.dy; render(); }
      else if (b.dataset.hr) { hr = b.dataset.hr; render(); }
      else if (b.classList.contains('conf')) { done = true; render(); }
      else if (b.classList.contains('again')) { sv = dy = hr = null; done = false; render(); }
    });
    function reset() { tab = 'c'; sv = dy = hr = null; done = false; render(); }
    reset();
    return {
      reset: reset,
      steps: [
        { q: function () { return $('[data-sv="1"]', slot); }, w: 700 },
        { q: function () { return $('[data-dy="1"]', slot); }, w: 700 },
        { q: function () { return $('[data-hr="10:00"]', slot); }, w: 800 },
        { q: function () { return $('.conf', slot); }, w: 2200 },
        { q: function () { return $('[data-tab="n"]', slot); }, w: 3000 }
      ]
    };
  }

  /* ---------- 3. Taller (navegador) ---------- */
  var MOTO = ['1636761358757-0a616eb9e17e', '1636761358772-798789548d25', '1636761358760-101cabeeb699'];
  function tallerDemo(slot) {
    var stages = ['Recibido', 'Diagnóstico', 'Cotizado', 'En reparación', 'Listo'];
    var actions = ['Registrar diagnóstico', 'Enviar cotización por WhatsApp', 'Simular aprobación del cliente', 'Marcar como listo', 'Cliente avisado'];
    var chat = [
      { t: 'note', m: 'Diagnóstico registrado con 3 fotos del ingreso.' },
      { t: 'out', m: 'Hola, tu cotización está lista: revisión $40.000 + repuestos $145.000 = $185.000. ¿La aprobamos?', h: '10:12 ✓✓' },
      { t: 'in', m: 'Aprobada, adelante.', h: '10:19' },
      { t: 'out', m: 'Tu moto está lista para recoger. ¡Gracias!', h: '16:40 ✓✓' }
    ];
    var stg, tab;
    slot.innerHTML = browser('tu-taller.devans.online',
      biz('MR', 'Motos El Rayo', 'Taller de motos · Cali', AV.a, 'Jhon M.', 'Jefe de taller') + '<div class="seg2 wide"><button type="button" class="chipb" data-tab="p">Panel del taller</button><button type="button" class="chipb" data-tab="c">Lo que ve el cliente</button></div><div class="tbody"></div>');
    var tb = $('.tbody', slot);
    function stepper(n) {
      return '<div class="stp">' + stages.map(function (s, i) { return '<div class="st' + (i < n ? ' d' : '') + (i === n ? ' c' : '') + '"><i>' + (i < n ? '✓' : i + 1) + '</i><span>' + s + '</span></div>'; }).join('') + '</div>';
    }
    function render() {
      $$('[data-tab]', slot).forEach(function (b) { b.classList.toggle('on', b.dataset.tab === tab); });
      if (tab === 'p') {
        var log = chat.slice(0, stg).map(function (c) { return '<div class="bubble ' + c.t + '">' + c.m + (c.h ? '<span class="hr">' + c.h + '</span>' : '') + '</div>'; }).join('');
        tb.innerHTML = '<div class="row item">' + im(MOTO[0], 120, 120, 'thumb') + '<span class="meta"><b>Orden #001 · Moto 200 cc</b><span class="fine d">Placa ABC12D · ingresó hoy 8:40</span></span><span class="tag ok">' + stages[stg] + '</span></div>' + stepper(stg) +
          '<button type="button" class="dbtn act"' + (stg === 4 ? ' disabled' : '') + '>' + actions[stg] + '</button>' +
          '<div class="shots"><span class="fine">Fotos del ingreso</span>' + MOTO.map(function (m) { return im(m, 200, 130, 'sh'); }).join('') + '</div>' +
          '<div class="chatbox">' + (log || '<span class="fine">Los mensajes con tu cliente aparecen aquí.</span>') + '</div>' +
          '<div class="row mini"><span>#002 · Celular · Pantalla</span><span class="tag dr">Diagnóstico</span></div><div class="row mini"><span>#003 · Portátil · No enciende</span><span class="tag dr">Recibido</span></div>';
        var cb = $('.chatbox', slot); cb.scrollTop = cb.scrollHeight;
      } else {
        tb.innerHTML = '<div class="dhero">' + im(MOTO[1], 900, 360, 'himg') + '<div class="cov"><b>Tu moto · Orden #001</b><span>Motos El Rayo · actualizado hoy</span></div></div>' + stepper(stg) +
          '<div class="bubble in" style="align-self:stretch;max-width:none">' + (stg === 4 ? 'Tu moto está lista para recoger.' : (stg === 3 ? 'Estamos reparando tu moto.' : (stg === 2 ? 'Tienes una cotización por aprobar en WhatsApp.' : 'Recibimos tu moto, ya la estamos revisando.'))) + '</div>' +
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
    var cars = [
      { n: 'Sedán compacto', t: 'Sedán', y: 2021, km: 38000, p: 62900000, c: '#4E9BE0', f: '1758179128122-6079c9cb3e4e', tr: 'Automático', fu: 'Gasolina' },
      { n: 'SUV familiar', t: 'SUV', y: 2019, km: 61000, p: 78500000, c: '#E0734E', tall: 1, f: '1658988297153-e173ba9c490d', tr: 'Automático', fu: 'Gasolina' },
      { n: 'Camioneta 4x4', t: 'Camioneta', y: 2018, km: 84000, p: 96000000, c: '#6C7A89', tall: 1, f: '1551830820-330a71b99659', tr: 'Mecánico', fu: 'Diésel' },
      { n: 'Sedán ejecutivo', t: 'Sedán', y: 2022, km: 21000, p: 74000000, c: '#2F3E4E', f: '1773635193752-aa8b5dccd3e6', tr: 'Automático', fu: 'Híbrido' },
      { n: 'SUV compacta', t: 'SUV', y: 2022, km: 18000, p: 89900000, c: '#3FB89B', tall: 1, f: '1748214547306-360d11024747', tr: 'Automático', fu: 'Gasolina' },
      { n: 'Camioneta doble cabina', t: 'Camioneta', y: 2020, km: 47000, p: 112000000, c: '#C9A24E', tall: 1, f: '1605504835488-e8c6d37beb43', tr: 'Mecánico', fu: 'Diésel' }
    ];
    var types = ['Todos', 'Sedán', 'SUV', 'Camioneta'];
    var ft, so, open;
    function num(n) { return n.toLocaleString('es-CO'); }
    slot.innerHTML = browser('tu-catalogo.devans.online', biz('AM', 'AutoMax Cali', 'Usados certificados', AV.b, 'Laura Gómez', 'Asesora comercial') + '<div class="cbody"></div><div class="toast" hidden></div>');
    var body = $('.cbody', slot), toast = $('.toast', slot);
    function bg(c) { return 'background:linear-gradient(135deg,' + c.c + '22,' + c.c + '44)'; }
    function render() {
      toast.hidden = true;
      if (open != null) {
        var c = cars[open];
        body.innerHTML = '<button type="button" class="dlink back">← Volver al catálogo</button><div class="big" style="' + bg(c) + '">' + carSvg(c.c, c.tall) + im(c.f, 960, 540, 'pimg') + '</div>' +
          '<div class="thumbs">' + ['20% 60%', '75% 45%', '50% 90%'].map(function (o) { return '<span class="th" style="' + bg(c) + '">' + im(c.f, 360, 220, 'pimg', 'transform-origin:' + o) + '</span>'; }).join('') + '</div>' +
          '<div class="row"><b>' + c.n + '</b><b>' + money(c.p) + '</b></div><div class="chipsr"><span class="tag dr">' + c.y + '</span><span class="tag dr">' + num(c.km) + ' km</span><span class="tag dr">' + c.tr + '</span><span class="tag dr">' + c.fu + '</span></div>' +
          '<button type="button" class="dbtn interest">Me interesa → WhatsApp</button>';
        return;
      }
      var items = cars.map(function (c, i) { c.i = i; return c; }).filter(function (c) { return ft === 'Todos' || c.t === ft; });
      if (so === 'p') items.sort(function (a, b) { return a.p - b.p; });
      if (so === 'y') items.sort(function (a, b) { return b.y - a.y; });
      body.innerHTML = '<div class="chipsr">' + types.map(function (t) { return '<button type="button" class="chipb' + (ft === t ? ' on' : '') + '" data-ft="' + t + '">' + t + '</button>'; }).join('') + '</div>' +
        '<div class="chipsr"><span class="fine">Ordenar:</span><button type="button" class="chipb' + (so === 'p' ? ' on' : '') + '" data-so="p">Menor precio</button><button type="button" class="chipb' + (so === 'y' ? ' on' : '') + '" data-so="y">Más nuevos</button></div>' +
        '<div class="cgrid">' + items.map(function (c) {
          return '<button type="button" class="ccard" data-open="' + c.i + '"><span class="pic" style="' + bg(c) + '">' + carSvg(c.c, c.tall) + im(c.f, 520, 325, 'pimg') + '</span><b>' + c.n + '</b><span class="fine">' + c.y + ' · ' + num(c.km) + ' km</span><span class="pr">' + money(c.p) + '</span></button>';
        }).join('') + '</div>';
    }
    slot.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.ft) { ft = b.dataset.ft; render(); }
      else if (b.dataset.so) { so = so === b.dataset.so ? null : b.dataset.so; render(); }
      else if (b.dataset.open) { open = +b.dataset.open; render(); }
      else if (b.classList.contains('back')) { open = null; render(); }
      else if (b.classList.contains('interest')) { toast.hidden = false; toast.textContent = 'Se abre WhatsApp con Laura, tu asesora, y este vehículo ya mencionado.'; }
    });
    function reset() { ft = 'Todos'; so = null; open = null; render(); }
    reset();
    return {
      reset: reset,
      steps: [
        { q: function () { return $('[data-ft="SUV"]', slot); }, w: 1000 },
        { q: function () { return $('[data-so="p"]', slot); }, w: 1000 },
        { q: function () { return $('[data-open]', slot); }, w: 1600 },
        { q: function () { return $('.interest', slot); }, w: 2200 },
        { q: function () { return $('.back', slot); }, w: 1200 }
      ]
    };
  }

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
