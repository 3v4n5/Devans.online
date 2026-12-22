/* Devans · Mi cuenta: servicios contratados, pagos y (para super admins) todos los clientes.
   Usa la misma cuenta de Supabase que los paneles. La clave anon es pública por diseño. */
(() => {
  const URL_SB = 'https://yuhygastwphvacjbxquh.supabase.co';
  const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl1aHlnYXN0d3BodmFjamJ4cXVoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc2MDE2NjEsImV4cCI6MjExMzE3NzY2MX0.lVPjliswujw0jeJfOCjM6a1AoyaMKTdXsZuZQjofG1c';
  const APPS = 'https://3v4n5.github.io/';
  /* íconos de línea por servicio (trazos estilo Lucide, licencia ISC) */
  const SVG = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    catalogo: SVG('<path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.65 5H8.4a2 2 0 0 0-1.9 1.26L5 10 3 8"/><rect width="18" height="8" x="3" y="10" rx="2"/><path d="M7 14h.01M17 14h.01M5 18v2M19 18v2"/>'),
    agenda: SVG('<path d="M8 2v4M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>'),
    menu: SVG('<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>'),
    talleres: SVG('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'),
  };
  /* Unsplash sirve cada foto en el ancho que se pida: se arma un srcset para que cada pantalla baje la nitidez que necesita */
  const ANCHOS = [480, 800, 1200, 1600, 2400];
  const fuentes = url => {
    if (!/^https:\/\//.test(url || '')) return null;
    if (!/^https:\/\/images\.unsplash\.com\//.test(url)) return { src: url, srcset: '' };
    const b = url.split('?')[0], u = w => `${b}?auto=format&fit=crop&q=80&w=${w}`;
    return { src: u(1200), srcset: ANCHOS.map(w => u(w) + ' ' + w + 'w').join(', ') };
  };
  const PROD = {
    catalogo: { n: 'Catálogo de vehículos', ic: '🚗', repo: 'catalogo-saas', demo: 'demo-autos-devans', img: 'https://images.unsplash.com/photo-1574023240744-64c47c8c0676', uso: 'vehículos', pag: 'servicio-catalogo.html', txt: 'Tu inventario con fotos, fichas y asesores, listo para compartir por WhatsApp.' },
    agenda: { n: 'Agenda de citas', ic: '📅', repo: 'agenda-saas', demo: 'demo-barberia-devans', img: 'https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5', uso: 'citas (30 días)', pag: 'servicio-agenda.html', txt: 'Reservas en línea 24/7, profesionales, horarios y recordatorios.' },
    menu: { n: 'Menú digital', ic: '🍽️', repo: 'menu-saas', demo: 'demo-restaurante-devans', img: 'https://images.unsplash.com/photo-1702827495434-629df15aa136', uso: 'platos', pag: 'servicio-menu.html', txt: 'Carta con QR, pedidos con ticket, cuentas por mesa y pago en línea.' },
    talleres: { n: 'Órdenes para talleres', ic: '🔧', repo: 'talleres-saas', demo: 'demo-taller-devans', img: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04', uso: 'órdenes (30 días)', pag: 'servicio-talleres.html', txt: 'Órdenes de servicio, cotizaciones que el cliente aprueba y seguimiento por WhatsApp.' },
  };
  const NIV = { esencial: { n: 'Esencial', m: 49000 }, negocio: { n: 'Negocio', m: 89000 }, pro: { n: 'Pro', m: 149000 } };
  const KS = 'devans-cuenta-sesion';
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pesos = n => '$' + Math.round(n).toLocaleString('es-CO');
  const fecha = f => new Date(f).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' });
  const dias = f => Math.ceil((new Date(f) - Date.now()) / 864e5);
  /* portada de la tarjeta: la foto del negocio si tiene, si no una de referencia del servicio, siempre en alta resolución */
  const portada = (url, P, prod) => {
    const f = fuentes(url) || fuentes(P.img), d = fuentes(P.img);
    return `<div class="cx-img"><img src="${esc(f.src)}"${f.srcset ? ` srcset="${esc(f.srcset)}" sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 400px"` : ''} alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.removeAttribute('srcset');this.src='${d.src}'"><span class="ic">${ICON[prod]}</span></div>`;
  };
  const sinFin = f => new Date(f).getFullYear() >= 2090;

  let ses = null; try { ses = JSON.parse(localStorage.getItem(KS)); } catch {}
  const guardar = s => { ses = s; s ? localStorage.setItem(KS, JSON.stringify(s)) : localStorage.removeItem(KS); };
  const JH = { apikey: KEY, 'Content-Type': 'application/json' };

  async function refrescar() {
    if (!ses || !ses.refresh_token) { guardar(null); return false; }
    const r = await fetch(URL_SB + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: JH, body: JSON.stringify({ refresh_token: ses.refresh_token }) });
    if (!r.ok) { guardar(null); return false; }
    guardar(await r.json()); return true;
  }
  async function vigente() {
    if (!ses) return false;
    if (ses.expires_at && ses.expires_at * 1000 < Date.now() + 60000) return refrescar();
    return true;
  }
  async function rpc(fn, body = {}) {
    if (!(await vigente())) throw Object.assign(new Error('Tu sesión terminó. Vuelve a entrar.'), { salir: true });
    let r = await fetch(URL_SB + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { ...JH, Authorization: 'Bearer ' + ses.access_token }, body: JSON.stringify(body) });
    if (r.status === 401 && await refrescar()) r = await fetch(URL_SB + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { ...JH, Authorization: 'Bearer ' + ses.access_token }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => null);
    if (!r.ok) throw Object.assign(new Error((j && (j.message || j.msg)) || 'No se pudo cargar tu cuenta.'), { salir: r.status === 401 });
    return j;
  }

  /* Abre un panel con la sesión de aquí: solo pasa el token de acceso (dura ~1 h).
     El portal se queda con su propia renovación, así nunca comparten el mismo token de refresco. */
  async function abrir(prod, ruta = 'panel.html') {
    const base = APPS + PROD[prod].repo + '/' + ruta;
    if (!(await vigente())) return (location.href = base);
    const h = new URLSearchParams({ access_token: ses.access_token, expires_at: String(ses.expires_at || Math.floor(Date.now() / 1000) + 3000), token_type: 'bearer', type: 'magiclink', sso: '1' });
    location.href = base + '#' + h.toString();
  }

  function estado(s) {
    if (sinFin(s.activo_hasta) && s.vigente) return ['Sin vencimiento', 'b-ok'];
    if (!s.vigente) return ['Vencido el ' + fecha(s.activo_hasta), 'b-mal'];
    const d = dias(s.activo_hasta);
    if (s.plan === 'prueba') return ['Prueba gratis · ' + (d === 1 ? 'queda 1 día' : 'quedan ' + d + ' días'), d <= 5 ? 'b-aviso' : 'b-prueba'];
    if (s.plan === 'pausado') return ['Pausado', 'b-mal'];
    return ['Activo hasta ' + fecha(s.activo_hasta), d <= 5 ? 'b-aviso' : 'b-ok'];
  }

  let datos = null;
  function pintar() {
    const d = datos, mios = d.servicios;
    const primer = (d.nombre || '').split(/\s+/)[0];
    $('hola').textContent = 'Hola, ' + (primer || (d.email ? d.email.split('@')[0] : ''));
    $('fNombre').hidden = !!d.nombre;
    $('sub').textContent = mios.length ? 'Tienes ' + mios.length + (mios.length === 1 ? ' servicio' : ' servicios') + ' con esta cuenta (' + d.email + ').' : 'Aún no tienes servicios con ' + d.email + '. Empieza uno gratis abajo.';
    $('bAdmin').hidden = !d.admin;
    $('lista').innerHTML = mios.length ? mios.map((s, i) => {
      const P = PROD[s.producto], [et, cl] = estado(s), dueno = s.rol === 'dueno';
      const nv = NIV[s.efectivo] ? NIV[s.efectivo].n : s.efectivo;
      const pagar = dueno && !sinFin(s.activo_hasta);
      return `<article class="cx-card cx-svc">${portada(s.imagen, P, s.producto)}
        <div class="pr"><span class="mini">${ICON[s.producto]}</span>${esc(P.n)}</div>
        <h3>${esc(s.nombre || 'Sin nombre todavía')}</h3>
        <div class="est"><span class="cx-badge ${cl}">${esc(et)}</span><span class="cx-badge">Plan ${esc(nv)}</span>${dueno ? '' : '<span class="cx-badge">Equipo</span>'}${s.publicado ? '' : '<span class="cx-badge b-aviso">Sin publicar</span>'}${d.admin && sinFin(s.activo_hasta) ? '<span class="cx-badge cx-admin">Demo</span>' : ''}</div>
        <p class="det">${dueno ? 'Eres el dueño de este negocio.' : 'Entras como parte del equipo de este negocio.'}</p>
        <div class="bt"><button class="btn btn-primary" data-abrir="${i}" type="button">Abrir panel</button>${s.slug ? `<a class="btn btn-ghost" href="${APPS + P.repo}/?n=${encodeURIComponent(s.slug)}" target="_blank" rel="noopener">Ver página</a>` : ''}${pagar ? `<button class="btn btn-ghost" data-pagar="${i}" type="button">${s.vigente && s.plan === 'activo' ? 'Renovar o cambiar plan' : 'Activar plan'}</button>` : ''}</div>
      </article>`;
    }).join('') : '<p class="cx-mini">Todavía no hay servicios en esta cuenta.</p>';

    const tengo = new Set(mios.filter(s => s.rol === 'dueno').map(s => s.producto));
    const faltan = Object.keys(PROD).filter(p => !tengo.has(p));
    $('secMas').hidden = !faltan.length;
    $('mas').innerHTML = faltan.map(p => `<article class="cx-card cx-svc nuevo">${portada('', PROD[p], p)}
      <div class="pr"><span class="mini">${ICON[p]}</span>${esc(PROD[p].n)}</div>
      <p class="det">${esc(PROD[p].txt)}</p>
      <p class="det">Desde ${pesos(NIV.esencial.m)} al mes · 30 días gratis</p>
      <div class="bt"><button class="btn btn-primary" data-nuevo="${p}" type="button">Empezar prueba</button><a class="btn btn-ghost" href="${APPS + PROD[p].repo}/?n=${PROD[p].demo}" target="_blank" rel="noopener">Ver demo</a><a class="btn btn-ghost" href="${PROD[p].pag}">Detalles</a></div>
    </article>`).join('');

    $('secPagos').hidden = !d.pagos.length;
    $('pagos').innerHTML = d.pagos.map(p => `<tr><td>${fecha(p.fecha)}</td><td>${esc(PROD[p.producto] ? PROD[p.producto].n : p.producto)}</td><td>${esc(NIV[p.nivel] ? NIV[p.nivel].n : p.nivel)} · ${p.periodo === 'a' ? 'anual' : 'mensual'}</td><td>${p.monto ? pesos(p.monto) : '—'}</td><td>${p.estado === 'APPROVED' ? '<span class="cx-badge b-ok">Aprobado</span>' : `<span class="cx-badge ${/DECLINED|ERROR|VOIDED/.test(p.estado) ? 'b-mal' : 'b-aviso'}">${esc({ DECLINED: 'Rechazado', ERROR: 'Error', VOIDED: 'Anulado', PENDING: 'Pendiente' }[p.estado] || p.estado || 'Pendiente')}</span>`}</td></tr>`).join('');

    $('secAdmin').hidden = !d.admin;
    if (d.admin) cargarAdmin();
  }

  let clientes = [];
  async function cargarAdmin() {
    try { clientes = await rpc('saas_admin_clientes'); } catch (e) { $('clientes').innerHTML = `<tr><td colspan="6">${esc(e.message)}</td></tr>`; return; }
    const reales = clientes.filter(c => !c.demo), vig = c => new Date(c.activo_hasta) > Date.now();
    const act = reales.filter(c => c.plan === 'activo' && vig(c)), pru = reales.filter(c => c.plan === 'prueba' && vig(c)), ven = reales.filter(c => !vig(c));
    const mrr = act.reduce((t, c) => t + (NIV[c.nivel] ? NIV[c.nivel].m : 0), 0);
    $('kpis').innerHTML = [[reales.length, 'Negocios (sin demos)'], [act.length, 'Pagando'], [pru.length, 'En prueba'], [ven.length, 'Vencidos'], [pesos(mrr), 'Ingreso mensual aprox.']]
      .map(([v, t]) => `<div class="cx-kpi"><b>${v}</b><span>${t}</span></div>`).join('');
    filtrar();
  }
  function filtrar() {
    const q = $('fBuscar').value.trim().toLowerCase(), pr = $('fProd').value, es = $('fEstado').value;
    const fil = clientes.filter(c => {
      const vig = new Date(c.activo_hasta) > Date.now();
      if (pr && c.producto !== pr) return false;
      if (es === 'demo' && !c.demo) return false;
      if (es === 'activo' && !(c.plan === 'activo' && vig && !c.demo)) return false;
      if (es === 'prueba' && !(c.plan === 'prueba' && vig)) return false;
      if (es === 'vencido' && vig) return false;
      return !q || (c.nombre + ' ' + c.email + ' ' + (c.dueno || '') + ' ' + c.slug).toLowerCase().includes(q);
    });
    $('clientes').innerHTML = fil.length ? fil.map(c => {
      const vig = new Date(c.activo_hasta) > Date.now(), d = dias(c.activo_hasta);
      const ven = c.demo || sinFin(c.activo_hasta) ? '<span class="cx-badge cx-admin">Demo</span>' : vig ? `${fecha(c.activo_hasta)} <small>(${d} d)</small>` : `<span class="cx-badge b-mal">Vencido ${fecha(c.activo_hasta)}</span>`;
      const pl = c.plan === 'prueba' ? '<span class="cx-badge b-prueba">Prueba</span>' : `<span class="cx-badge ${c.plan === 'activo' ? 'b-ok' : 'b-mal'}">${esc(NIV[c.nivel] ? NIV[c.nivel].n : c.nivel)}</span>`;
      return `<tr><td><a href="${APPS + PROD[c.producto].repo}/?n=${encodeURIComponent(c.slug)}" target="_blank" rel="noopener">${esc(c.nombre || c.slug)}</a></td><td><span class="cx-tico">${ICON[c.producto]}</span>${esc(PROD[c.producto].n)}</td><td>${c.dueno ? esc(c.dueno) + '<br><small>' + esc(c.email || '') + '</small>' : esc(c.email || '—')}</td><td>${pl}</td><td>${ven}</td><td>${c.cantidad} <small>${esc(PROD[c.producto].uso)}</small></td></tr>`;
    }).join('') : '<tr><td colspan="6">Sin resultados.</td></tr>';
  }
  ['fBuscar', 'fProd', 'fEstado'].forEach(id => $(id).addEventListener('input', filtrar));

  /* Renovar / cambiar plan: la función de Supabase pone el precio y firma; aquí solo se abre Wompi */
  let aPagar = null;
  function abrirPago(s) {
    aPagar = s;
    $('pTit').textContent = (s.plan === 'activo' && s.vigente ? 'Renovar o cambiar plan · ' : 'Activar plan · ') + PROD[s.producto].n;
    $('pSub').textContent = s.nombre + (s.vigente ? ' · los días que te quedan se suman al nuevo periodo.' : '');
    const sel = NIV[s.nivel] && s.plan === 'activo' ? s.nivel : 'negocio';
    $('pNiv').innerHTML = '<legend class="cx-mini">Elige el plan</legend>' + Object.entries(NIV).map(([k, v]) => `<label><span><input type="radio" name="niv" value="${k}" ${k === sel ? 'checked' : ''}> ${v.n}</span><small>${pesos(v.m)}/mes</small></label>`).join('');
    $('pErr').textContent = ''; total(); $('dPagar').showModal();
  }
  function total() {
    const n = (document.querySelector('[name=niv]:checked') || {}).value, p = (document.querySelector('[name=per]:checked') || {}).value;
    if (!NIV[n]) return; $('pTotal').textContent = p === 'a' ? pesos(NIV[n].m * 10) + ' por 12 meses' : pesos(NIV[n].m) + ' por 1 mes';
  }
  $('fPagar').addEventListener('change', total);
  $('pBtn').addEventListener('click', async e => {
    e.preventDefault(); if (!aPagar) return;
    const nivel = document.querySelector('[name=niv]:checked').value, periodo = document.querySelector('[name=per]:checked').value;
    $('pBtn').disabled = true; $('pErr').textContent = '';
    try {
      const r = await fetch(URL_SB + '/functions/v1/wompi-firma', { method: 'POST', headers: { ...JH, Authorization: 'Bearer ' + KEY }, body: JSON.stringify({ producto: aPagar.producto, slug: aPagar.slug, nivel, periodo }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.signature) throw new Error(j.error || 'No se pudo iniciar el pago. Inténtalo de nuevo.');
      const q = [['public-key', j.publicKey], ['currency', j.currency], ['amount-in-cents', String(j.amountInCents)], ['reference', j.reference], ['signature:integrity', j.signature], ['redirect-url', location.origin + location.pathname + '?pago=1']];
      location.href = 'https://checkout.wompi.co/p/?' + q.map(([k, v]) => k + '=' + encodeURIComponent(v)).join('&');
    } catch (err) { $('pErr').textContent = err.message; $('pBtn').disabled = false; }
  });

  $('lista').addEventListener('click', e => {
    const a = e.target.closest('[data-abrir]'), p = e.target.closest('[data-pagar]');
    if (a) abrir(datos.servicios[+a.dataset.abrir].producto);
    if (p) abrirPago(datos.servicios[+p.dataset.pagar]);
  });
  $('mas').addEventListener('click', e => { const n = e.target.closest('[data-nuevo]'); if (n) abrir(n.dataset.nuevo); });


  /* Mis datos: nombre y celular quedan en el perfil de la cuenta (sirven en las tres apps) */
  async function guardarPerfil(cambios) {
    if (!(await vigente())) throw new Error('Tu sesión terminó. Vuelve a entrar.');
    const r = await fetch(URL_SB + '/auth/v1/user', { method: 'PUT', headers: { ...JH, Authorization: 'Bearer ' + ses.access_token }, body: JSON.stringify({ data: cambios }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.msg || j.message || 'No se pudo guardar. Inténtalo de nuevo.');
    if (ses) guardar({ ...ses, user: j });
    Object.assign(datos, { nombre: j.user_metadata?.nombre || cambios.nombre || datos.nombre, telefono: j.user_metadata?.telefono ?? datos.telefono });
    pintar();
  }
  const limpioNombre = v => v.replace(/\s+/g, ' ').trim().slice(0, 60).split(' ').map(w => w ? w[0].toLocaleUpperCase('es') + w.slice(1) : w).join(' ');
  $('fNombre').addEventListener('submit', async e => {
    e.preventDefault(); const n = limpioNombre($('nNombre').value); $('nErr').textContent = '';
    if (n.length < 2) return ($('nErr').textContent = 'Escribe tu nombre.');
    try { await guardarPerfil({ nombre: n }); } catch (err) { $('nErr').textContent = err.message; }
  });
  $('bDatos').addEventListener('click', () => {
    $('dNombre').value = datos.nombre || ''; $('dTel').value = datos.telefono || ''; $('dMail').value = datos.email || ''; $('dErr').textContent = '';
    $('dDatos').showModal();
  });
  $('dBtn').addEventListener('click', async e => {
    e.preventDefault(); const n = limpioNombre($('dNombre').value), t = $('dTel').value.replace(/[^\d+ ]/g, '').trim();
    if (n.length < 2) return ($('dErr').textContent = 'Escribe tu nombre.');
    $('dBtn').disabled = true;
    try { await guardarPerfil({ nombre: n, telefono: t }); $('dDatos').close(); } catch (err) { $('dErr').textContent = err.message; }
    $('dBtn').disabled = false;
  });
  $('dClave').addEventListener('click', async () => {
    const r = await fetch(URL_SB + '/auth/v1/recover?redirect_to=' + encodeURIComponent(APPS + 'menu-saas/panel.html'), { method: 'POST', headers: JH, body: JSON.stringify({ email: datos.email }) });
    $('dErr').innerHTML = r.ok ? '<span class="cx-ok">Te enviamos un correo para crear una contraseña nueva.</span>' : 'No se pudo enviar el correo. Inténtalo en unos minutos.';
  });

  function vista(v) { $('cargando').hidden = true; $('vEntrar').hidden = v !== 'entrar'; $('vCuenta').hidden = v !== 'cuenta'; }
  async function cargar() {
    try { datos = await rpc('saas_mis_servicios'); pintar(); vista('cuenta'); }
    catch (e) { if (e.salir) { guardar(null); vista('entrar'); $('lErr').textContent = e.message; } else { vista('cuenta'); $('lista').innerHTML = `<p class="cx-err">${esc(e.message)}</p>`; } }
  }

  $('fEntrar').addEventListener('submit', async e => {
    e.preventDefault(); $('lErr').textContent = ''; $('lBtn').disabled = true;
    try {
      const r = await fetch(URL_SB + '/auth/v1/token?grant_type=password', { method: 'POST', headers: JH, body: JSON.stringify({ email: $('lMail').value.trim(), password: $('lPass').value }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error({ 'Invalid login credentials': 'Correo o contraseña incorrectos.', 'Email not confirmed': 'Falta confirmar tu correo. Revisa tu bandeja de entrada.' }[j.msg || j.error_description || j.message] || j.msg || j.error_description || 'No se pudo entrar.');
      guardar(j); $('lPass').value = ''; $('cargando').hidden = false; $('vEntrar').hidden = true; await cargar();
    } catch (err) { $('lErr').textContent = err.message; }
    $('lBtn').disabled = false;
  });
  $('lOlvido').addEventListener('click', async () => {
    const email = $('lMail').value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { $('lErr').textContent = 'Escribe tu correo arriba y vuelve a pulsar «Olvidé mi contraseña».'; return; }
    /* el enlace del correo abre un panel (ya autorizado en Supabase) donde se elige la nueva clave; sirve para todas las apps */
    const r = await fetch(URL_SB + '/auth/v1/recover?redirect_to=' + encodeURIComponent(APPS + 'menu-saas/panel.html'), { method: 'POST', headers: JH, body: JSON.stringify({ email }) });
    $('lErr').innerHTML = r.ok ? '<span class="cx-ok">Si ese correo tiene cuenta, te llegó un enlace para crear una nueva contraseña. Después vuelve aquí.</span>' : 'No se pudo enviar el correo. Inténtalo en unos minutos.';
  });
  $('bSalir').addEventListener('click', async () => {
    if (ses) fetch(URL_SB + '/auth/v1/logout', { method: 'POST', headers: { ...JH, Authorization: 'Bearer ' + ses.access_token } }).catch(() => {});
    guardar(null); datos = null; vista('entrar');
  });

  if (new URLSearchParams(location.search).get('pago')) {
    history.replaceState(null, '', location.pathname);
    const av = $('aviso'); av.hidden = false; av.textContent = 'Gracias. Estamos confirmando tu pago con Wompi: tu plan se actualiza solo en unos segundos.';
    setTimeout(() => { if (ses) cargar(); }, 6000);
  }
  ses ? cargar() : vista('entrar');
})();
