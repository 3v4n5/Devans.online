import os,html
import urllib.parse as up
WAB="https://wa.me/573127921501"
def wa(m): return WAB+"?text="+up.quote(m)
WA=wa("Hola Evans, vi tu página devans.online y quiero contarte sobre mi negocio para ver cómo me puedes ayudar.")
MAIL="contacto@devans.online"
U=lambda pid,w=900:f"https://images.unsplash.com/{pid}?auto=format&fit=crop&w={w}&q=75"
IMG={
 'catalogo':('photo-1643142314913-0cf633d9bbb5','Vehículo exhibido en una sala de ventas','Crosby Hinze','crosbyhinze','bC5NNbwuoB0'),
 'menu':('photo-1763867641258-c8ea40860f7c','Carta de restaurante sobre una mesa de madera','Neon Wang','neonwangphotography','j-9yoFAMCnQ'),
 'agenda':('photo-1435527173128-983b87201f4d','Agenda mensual abierta sobre un escritorio','Eric Rothermel','erothermel','FoKO4DpXamQ'),
 'talleres':('photo-1771340012319-0b4fca008b54','Mecánico trabajando en el motor de un vehículo','Dextar Studio','dextarstudio','XP8o9_Arwqg'),
 'complementos':('photo-1770013413878-2530e2c3d82b','Emprendedora revisando pedidos con el celular y el portátil','Rifki Kurniawan','kurniawann','k63Or81F8-M'),
}

SITE="https://devans.online"
PERSON={"@type":"Person","@id":SITE+"/#evans","name":"Evans R. Mondragon","jobTitle":"Ingeniero de software","url":"https://perfil.devans.online","image":"https://perfil.devans.online/foto-perfil-400.png","address":{"@type":"PostalAddress","addressLocality":"Cali","addressRegion":"Valle del Cauca","addressCountry":"CO"},"sameAs":["https://github.com/3v4n5","https://www.linkedin.com/in/evans-ricardo-mondragon-perez-7ba05b208","https://perfil.devans.online"]}
ORG={"@type":"ProfessionalService","@id":SITE+"/#org","name":"Devans","url":SITE+"/","logo":SITE+"/logo.png","image":SITE+"/og-image.png","description":"Software a la medida para pequeños negocios: catálogo, menú digital, agenda y órdenes de servicio con panel de autogestión.","email":"contacto@devans.online","founder":{"@id":SITE+"/#evans"},"areaServed":[{"@type":"City","name":"Cali"},{"@type":"Country","name":"Colombia"}],"address":{"@type":"PostalAddress","addressLocality":"Cali","addressRegion":"Valle del Cauca","addressCountry":"CO"},"availableLanguage":"es","knowsAbout":["Software para pymes","Catálogo digital","Menú digital con QR","Agenda en línea","Órdenes de servicio"]}
SVC_NAMES={'catalogo':('Catálogo con panel de gestión','servicio-catalogo.html'),'menu':('Menú digital y pedidos por WhatsApp','servicio-menu.html'),'agenda':('Agenda con autogestión y reservas en línea','servicio-agenda.html'),'talleres':('Órdenes de servicio y cotizaciones para talleres','servicio-talleres.html'),'complementos':('Complementos: asistente de IA, fidelización y reseñas','servicio-complementos.html')}
def crumbs(name,path): return {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":SITE+"/"},{"@type":"ListItem","position":2,"name":name,"item":SITE+"/"+path}]}
def ld_index(): return {"@context":"https://schema.org","@graph":[{"@type":"WebSite","@id":SITE+"/#web","url":SITE+"/","name":"Devans","inLanguage":"es-CO","publisher":{"@id":SITE+"/#org"}},ORG,PERSON,{"@type":"OfferCatalog","name":"Servicios para pequeños negocios","itemListElement":[{"@type":"Offer","itemOffered":{"@type":"Service","name":v[0],"url":SITE+"/"+v[1]}} for v in SVC_NAMES.values()]}]}
def ld_service(k,desc): n,p=SVC_NAMES[k]; return {"@context":"https://schema.org","@graph":[{"@type":"Service","name":n,"description":trunc(desc,300),"url":SITE+"/"+p,"serviceType":n,"provider":{"@id":SITE+"/#org"},"areaServed":[{"@type":"City","name":"Cali"},{"@type":"Country","name":"Colombia"}],"inLanguage":"es-CO"},ORG,PERSON,crumbs(n,p)]}
SUN='<svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
MOON='<svg class="moon" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
BURG='<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
CLOSE='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'
LINKS=[('Servicios','index.html#servicios'),('Precios','precios.html'),('Blog','blog.html'),('Plataforma','index.html#plataforma'),('Proceso','index.html#proceso'),('Perfil','https://perfil.devans.online')]
import json
SITE="https://devans.online"
def trunc(t,n=158):
    t=' '.join(t.split()); return t if len(t)<=n else t[:n-1].rsplit(' ',1)[0]+'…'
def head(title,desc,path='',ld=None,robots='index,follow,max-image-preview:large',ogimg=None):
    ogimg=ogimg or SITE+'/og-image.png'
    desc=html.escape(trunc(desc),quote=True); url=SITE+'/'+path
    ldt=f'<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False,separators=(",",":"))}</script>' if ld else ''
    return f'''<!DOCTYPE html>
<html lang="es" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<meta name="robots" content="{robots}">
<meta name="theme-color" content="#0A0E13">
<meta name="author" content="Evans R. Mondragon">
<meta property="og:type" content="website"><meta property="og:locale" content="es_CO"><meta property="og:site_name" content="Devans">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{url}">
<meta property="og:image" content="{ogimg}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{title}"><meta name="twitter:description" content="{desc}"><meta name="twitter:image" content="{ogimg}">
<link rel="icon" type="image/png" href="favicon.png"><link rel="apple-touch-icon" href="logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="preconnect" href="https://images.unsplash.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
<script>try{{var t=localStorage.getItem('devans-theme');if(!t)t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.setAttribute('data-theme',t);}}catch(e){{}}</script>
<link rel="stylesheet" href="styles.css?v=8">
{ldt}
</head>
<body>
<a class="skip" href="#main">Saltar al contenido</a>
'''
def header(active=''):
    nav=''.join(f'<a class="l" href="{h}">{n}</a>' for n,h in LINKS)
    dr=''.join(f'<a class="l" href="{h}" data-close>{n}</a>' for n,h in LINKS)
    return f'''<header class="hdr"><div class="wrap">
<a class="brand" href="index.html"><img src="logo.svg" alt="" width="34" height="34"><span>Devans</span></a>
<nav class="nav" aria-label="Principal">{nav}</nav>
<div class="tools">
<button class="iconbtn" data-theme-toggle aria-label="Cambiar entre modo claro y oscuro" title="Modo claro / oscuro">{SUN}{MOON}</button>
<a class="btn btn-primary hide-m" href="#contacto">Hablemos</a>
<button class="iconbtn burger" id="burger" aria-label="Abrir menú" aria-expanded="false" aria-controls="drawer">{BURG}</button>
</div></div></header>
<div class="drawer-bg" data-close></div>
<aside class="drawer" id="drawer" aria-label="Menú">
<div class="top"><a class="brand" href="index.html"><img src="logo.svg" alt="" width="32" height="32"><span>Devans</span></a><button class="iconbtn" data-close aria-label="Cerrar menú">{CLOSE}</button></div>
{dr}
<a class="btn btn-primary" href="#contacto" data-close>Hablemos</a>
<div class="foot">Cali, Colombia</div>
</aside>
'''
def footer():
    return f'''<footer class="foot"><div class="wrap"><span>© 2026 Devans · Evans R. Mondragon · Cali, Valle del Cauca</span><span class="ln"><a href="precios.html">Precios</a><a href="terminos.html">Términos</a><a href="https://perfil.devans.online">Perfil</a><a href="https://github.com/3v4n5">GitHub</a><a href="https://www.linkedin.com/in/evans-ricardo-mondragon-perez-7ba05b208">LinkedIn</a></span></div></footer>
<script src="app.js"></script>
</body></html>'''
def contact(h2,p,msg=None):
    link=wa(msg) if msg else WA
    return f'''<section class="wrap" id="contacto" style="padding-top:12px"><div class="band reveal"><div><h2>{h2}</h2><p>{p}</p></div><div class="acts"><a class="btn btn-primary" href="{link}">Escríbeme por WhatsApp</a><a class="mail" href="mailto:{MAIL}">{MAIL}</a></div></div></section>'''

# ---------- INDEX ----------
CARDS=[
 ('catalogo','01','Disponible','ok','Catálogo con panel de gestión','Para asesores y comercios que venden productos únicos: vehículos, inmuebles, ropa, repuestos. Filtros, fichas con galería y contacto directo por WhatsApp.',['Actualiza lo que vendes cada día','Filtros por precio, marca y año','Compartir cada ficha en un toque'],'servicio-catalogo.html'),
 ('menu','02','Disponible','ok','Menú digital y pedidos','Para restaurantes y cafeterías: una carta con código QR que cambia en segundos y envía los pedidos directo a tu WhatsApp, sin comisiones por pedido.',['Agotado en un toque y carta imprimible','Pedidos para llevar, en mesa y domicilio','Tu logo, tus colores, tu enlace'],'servicio-menu.html'),
 ('agenda','03','En desarrollo','dr','Agenda con autogestión','Para barberías, consultorios y profesionales independientes: tus clientes reservan solos y tú administras horarios, servicios y recordatorios.',['Reservas en línea, a toda hora','Recordatorios por WhatsApp','Agenda por profesional'],'servicio-agenda.html'),
 ('talleres','04','Próximamente','dr','Órdenes de servicio y cotizaciones','Para talleres mecánicos, reparación de celulares y técnicos: cada equipo con su orden, su cotización por WhatsApp y su estado visible para el cliente.',['Orden de trabajo con fotos del ingreso','Cotización que se aprueba por WhatsApp','Enlace para que el cliente vea el avance'],'servicio-talleres.html'),
 ('complementos','05','Complementos','dr','Piezas que se suman a cualquier servicio','Asistente de IA para WhatsApp, fidelización con sellos digitales, reseñas en Google y una versión liviana para conjuntos residenciales.',['Asistente de IA entrenado con tu negocio','Sellos digitales sin app','Más reseñas y tarjeta digital'],'servicio-complementos.html'),
]
def card(c):
    k,n,st,cl,t,p,ul,href=c
    return f'''<a class="card reveal" href="{href}"><div class="ph"><img src="{U(IMG[k][0],700)}" alt="{IMG[k][1]}" width="700" height="438" loading="lazy" decoding="async"></div><div class="in"><div class="meta"><span class="num">{n}</span><span class="tag {cl}">{st}</span></div><h3>{t}</h3><p>{p}</p><ul>{''.join(f'<li>{x}</li>' for x in ul)}</ul><span class="more">Ver detalle →</span></div></a>'''
def card_extra():
    return f'''<div class="card reveal" style="justify-content:center"><div class="in" style="align-items:flex-start;justify-content:center;flex:1"><span class="eyebrow">¿Otra idea?</span><h3>Si tu negocio necesita algo distinto, lo conversamos.</h3><p>La base es la misma: tu marca, tus permisos y WhatsApp como canal principal.</p><a class="btn btn-ghost" href="#contacto">Cuéntame tu caso</a></div></div>'''
IFAQ=[('¿Para qué tipo de negocios es?','Para pequeños negocios que hoy venden o atienden por WhatsApp, libretas o redes: restaurantes, barberías y salones, talleres, vendedores de vehículos y tiendas de productos únicos. Si tu caso es distinto, lo conversamos.'),
('¿Cuánto cuesta y cómo se paga?','Hay planes mensuales desde $49.000 con el primer mes gratis y sin permanencia. Si no te gusta en la prueba, no pagas nada. Los detalles están en la página de precios.'),
('¿Cuánto tarda en estar listo?','Depende del servicio y de qué tan listo tengas tu contenido (logo, fotos, precios). Te doy un tiempo estimado después del diagnóstico, antes de empezar.'),
('¿Puedo editar yo mismo mi plataforma?','Sí. Tienes un panel para cambiar logo, imagen principal, textos, productos y precios desde el celular, sin escribir código y sin depender de mí para cada cambio.'),
('¿Qué pasa con mis datos si cancelo?','Tus datos son tuyos. Puedes pedirlos exportados cuando quieras, y cancelar no tiene permanencia ni penalización.'),
('¿Puedo usar mi propio dominio?','Sí. Si ya tienes uno, lo conectamos. Si prefieres que lo compremos por ti, el precio depende del dominio y su extensión; te cotizo el valor exacto antes de comprarlo y lo pagas aparte.'),
('¿Cómo recibo soporte?','Por WhatsApp y correo. Los planes incluyen ajustes y soporte continuo; lo que va más allá del plan se cotiza antes de empezar.'),
('¿Trabajas solo en Cali?','Estoy en Cali, pero trabajo con negocios de toda Colombia, de forma remota.')]
IFAQ_HTML=''.join(f'<details class="qa reveal"><summary>{html.escape(q)}</summary><p>{html.escape(a)}</p></details>' for q,a in IFAQ)
_ldi=ld_index(); _ldi["@graph"].append({"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in IFAQ]})
index=head('Devans · Software a la medida para pequeños negocios en Cali','Plataformas web para pequeños negocios en Cali y Colombia: catálogo, menú digital con QR, agenda en línea y órdenes de servicio, con panel de autogestión.','',_ldi)+header()+f'''
<main id="main">
<section class="hero"><div class="wrap">
<div><span class="eyebrow">Ingeniería de software · Cali, Colombia</span>
<h1>Software a la medida para pequeños negocios, con <em>rigor de ingeniería</em>.</h1>
<p class="lede">Soy Evans R. Mondragon. Diseño plataformas que cada negocio administra por su cuenta: su catálogo, su agenda o su menú, con su logo, sus imágenes y sus propios permisos.</p>
<div class="cta"><a class="btn btn-primary" href="#contacto">Cuéntame tu negocio</a><a class="btn btn-ghost" href="#servicios">Ver servicios</a></div>
<div class="chips"><span class="chip">Next.js</span><span class="chip">TypeScript</span><span class="chip">PostgreSQL</span><span class="chip">WhatsApp</span></div></div>
<div class="hdemo reveal"><div class="hd-tabs" role="tablist" aria-label="Elige un ejemplo"><button type="button" role="tab" class="chipb on" data-k="catalogo" aria-selected="true">Catálogo</button><button type="button" role="tab" class="chipb" data-k="menu" aria-selected="false">Menú</button><button type="button" role="tab" class="chipb" data-k="agenda" aria-selected="false">Agenda</button><button type="button" role="tab" class="chipb" data-k="talleres" aria-selected="false">Taller</button></div>
<div class="demo" data-demo="catalogo"></div><div class="demo" data-demo="menu" hidden></div><div class="demo" data-demo="agenda" hidden></div><div class="demo" data-demo="talleres" hidden></div></div>
</div></section>

<section class="sec" id="servicios"><div class="wrap">
<div class="head"><span class="eyebrow">Servicios</span><h2>Una misma base, varios productos.</h2><p class="lede">Tres servicios ya definidos, uno para talleres y técnicos, y complementos que se suman a cualquiera. Todos los gestiona el dueño del negocio, sin depender de un desarrollador para cada cambio.</p></div>
<div class="cards">{''.join(card(c) for c in CARDS)}{card_extra()}</div></div></section>

<section class="sec alt" id="plataforma"><div class="wrap">
<div class="head"><span class="eyebrow">Plataforma</span><h2>Una plataforma. Cada cliente, su propio espacio.</h2></div>
<div class="feat">
<div class="f reveal"><div class="ic">01</div><h3>Permisos por rol</h3><p>Propietario, equipo y administrador. Cada usuario entra con su correo y ve únicamente lo suyo.</p></div>
<div class="f reveal"><div class="ic">02</div><h3>Panel de autogestión</h3><p>Cambia logo, imagen principal, textos y publicaciones desde el celular, sin escribir una línea de código.</p></div>
<div class="f reveal"><div class="ic">03</div><h3>Tu marca, tu dirección</h3><p>Un subdominio propio desde el primer día y tu dominio cuando lo quieras. Con tus colores y tu identidad.</p></div>
<div class="f reveal"><div class="ic">04</div><h3>WhatsApp primero</h3><p>Tus clientes ya te escriben por ahí. Cada ficha, menú o cita lleva directo a esa conversación.</p></div>
</div></div></section>

<section class="sec" id="proceso"><div class="wrap">
<div class="head"><span class="eyebrow">Proceso</span><h2>De la conversación a tu negocio en línea.</h2></div>
<div class="steps reveal">
<div class="s"><span class="n">1</span><h3>Diagnóstico</h3><p>Entiendo cómo vendes hoy y qué te quita tiempo.</p></div>
<div class="s"><span class="n">2</span><h3>Prototipo</h3><p>Ves tu plataforma con tu marca antes de lanzarla.</p></div>
<div class="s"><span class="n">3</span><h3>Lanzamiento</h3><p>Publicamos, capacitamos y cargamos tu primer contenido.</p></div>
<div class="s"><span class="n">4</span><h3>Soporte continuo</h3><p>Mejoras, respaldo y ajustes mes a mes.</p></div>
</div></div></section>
<section class="sec alt" id="preguntas"><div class="wrap"><div class="head"><span class="eyebrow">Preguntas frecuentes</span><h2>Lo que suelen preguntarme.</h2></div><div class="faq">{IFAQ_HTML}</div></div></section>
{contact('¿Tienes un negocio que merece vender mejor en línea?','Cuéntame qué vendes y cómo te escriben tus clientes. Te respondo con una propuesta clara.')}
</main>
'''+footer().replace('<script src="app.js"></script>','<script src="app.js"></script><script src="gsap.min.js" defer></script><script src="demos.js?v=7" defer></script>')
open('index.html','w').write(index)

# ---------- SERVICE PAGES ----------
def mock(inner,url):
    return f'<div class="mock reveal"><div class="bar"><span class="dots"><i></i><i></i><i></i></span><span>{url}</span><span></span></div><div class="body">{inner}</div></div>'
def row(a,b=''):return f'<div class="row"><span>{a}</span>{b}</div>'
MOCKS={
'catalogo':mock('<div style="display:flex;gap:8px;flex-wrap:wrap"><span class="tag ok">Todas</span><span class="tag dr">Menor precio</span><span class="tag dr">Más nuevos</span><span class="tag dr">Marca A–Z</span></div>'+row('<b>Producto destacado</b><br><span class="fine">[Precio] · [Año]</span>','<span class="tag ok">Me interesa →</span>')+row('<b>Otro producto</b><br><span class="fine">[Precio] · [Año]</span>','<span class="tag ok">Me interesa →</span>'),'tu-negocio.devans.online'),
'menu':mock('<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-family:Space Grotesk,sans-serif;font-size:18px">Mi restaurante</b><span class="tag ok">Abierto</span></div><div style="display:flex;gap:8px"><span class="tag ok">Del día</span><span class="tag dr">Bebidas</span><span class="tag dr">Postres</span></div>'+row('Plato 01','<span class="fine">[Precio]</span>')+row('Plato 02','<span class="fine">[Precio]</span>')+row('Plato 03','<span class="fine">[Precio]</span>')+'<div class="btn btn-primary" style="justify-content:center">Pedir por WhatsApp</div>','tu-restaurante.devans.online'),
'agenda':mock('<b style="font-family:Space Grotesk,sans-serif;font-size:18px">Reserva tu cita</b><div class="fine">Servicio: [Nombre del servicio]</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">'+''.join(f'<div class="row" style="justify-content:center;padding:10px">{h}</div>' for h in ['9:00','10:00','11:00','12:00','14:00','15:00'])+'</div><div class="btn btn-primary" style="justify-content:center">Confirmar cita</div><div class="fine">Recibes y envías un recordatorio por WhatsApp antes de la cita.</div>','tu-agenda.devans.online'),
'talleres':mock('<div style="display:flex;justify-content:space-between"><b style="font-family:Space Grotesk,sans-serif;font-size:18px">Orden #001</b><span class="tag ok">En reparación</span></div><div class="fine">Equipo: [Placa o modelo]</div><div style="display:flex;gap:6px;flex-wrap:wrap">'+''.join(f'<span class="tag {c}">{t}</span>' for t,c in [('Recibido','ok'),('Diagnóstico','ok'),('Cotizado','ok'),('En reparación','ok'),('Listo','dr')])+'</div>'+row('Revisión general','<span class="fine">[Valor]</span>')+row('Repuesto','<span class="fine">[Valor]</span>')+'<div class="row" style="background:color-mix(in srgb,var(--accent) 12%,transparent)">Hola, tu cotización está lista. ¿La aprobamos?</div>','tu-taller.devans.online'),
}
MOCKS={k:f'<div class="demo" data-demo="{k}">{v}</div>' for k,v in MOCKS.items()}
MSG={'catalogo':'Hola Evans, vi tu página devans.online y me interesa el catálogo para mi negocio. ¿Podemos conversar?','menu':'Hola Evans, vi tu página devans.online y me interesa el menú digital con pedidos por WhatsApp para mi restaurante. ¿Podemos conversar?','agenda':'Hola Evans, vi tu página devans.online y me interesa la agenda con reservas en línea para mi negocio. ¿Podemos conversar?','talleres':'Hola Evans, vi tu página devans.online y me interesa el sistema de órdenes de servicio y cotizaciones para mi taller. ¿Podemos conversar?'}
SERV={
'catalogo':dict(t='Catálogo para tu negocio',badge=('Disponible',''),h1='Un catálogo que actualizas tú, cada día.',lede='Para asesores y comercios que venden productos únicos: vehículos, inmuebles, ropa o repuestos. Tus clientes filtran, ven la ficha completa y te escriben por WhatsApp.',cta='Quiero mi catálogo',inc=[('Filtros y orden','Por precio, año, marca o tipo, para que el cliente encuentre rápido lo que busca.'),('Ficha con galería','Fotos, descripción y datos clave de cada producto en una sola vista.'),('WhatsApp directo','Un botón por ficha que abre la conversación con el producto ya mencionado.'),('Compartir','Cada ficha tiene su enlace para compartirla en redes y mensajes.')],close=('Tú publicas, tú actualizas.','Agrega un vehículo, cambia un precio o marca algo como vendido desde tu celular, sin esperar a nadie.')),
'menu':dict(t='Menú digital y pedidos',badge=('Disponible',''),h1='Tu carta en el celular, con pedidos a tu WhatsApp.',lede='Para restaurantes, cafeterías y negocios de comida en Cali. Cambias platos y precios en segundos, marcas lo agotado y recibes los pedidos armados en tu WhatsApp, sin pagar comisión por ninguno.',cta='Quiero mi menú',demo=('https://3v4n5.github.io/menu-saas/','Ver un menú de ejemplo','https://3v4n5.github.io/menu-saas/panel.html?demo=1','Probar el panel'),inc=[('QR fijo y carta para imprimir','El QR no cambia aunque cambies la carta. Y una carta en PDF con precios y QR, para tenerlos a la vista del cliente.'),('Agotado en un toque','Se acabó la bandeja: un toque y el cliente ya no la puede pedir.'),('Pedidos a WhatsApp, sin comisión','El cliente arma su pedido y te llega listo a tu chat, con total, forma de pago y notas.'),('Pedido desde la mesa','Un QR por mesa: el pedido te llega con el número de la mesa.'),('Domicilios','Costo de envío y pedido mínimo; la dirección llega en el mensaje.'),('Opciones y adicionales','Término de la carne, bebida incluida o + huevo, + queso, con su precio sumado solo.'),('Desayunos y almuerzos por horario','Cada categoría se puede pedir solo en su horario.'),('Happy hour y carta en inglés','Precios especiales por horas y botón ES/EN para turistas.')],planes=[('Platos','80','300','Sin límite'),('Fotos, etiquetas, agotado, QR y carta imprimible','✓','✓','✓'),('Pedidos por WhatsApp para llevar','✓','✓','✓'),('Opciones y adicionales con precio','—','✓','✓'),('Pedido en mesa con QR por mesa','—','✓','✓'),('Domicilios con costo y pedido mínimo','—','✓','✓'),('Categorías por horario','—','✓','✓'),('Estadísticas: visitas, pedidos y platos más pedidos','—','✓','✓'),('Promociones y happy hour','—','—','✓'),('Carta en inglés (ES/EN)','—','—','✓'),('Exportar pedidos a Excel','—','—','✓')],close=('Pruébalo 30 días gratis.','Te dejo tu carta montada con tus platos, tu logo y tus colores. Si no te sirve, no pagas nada.')),
'agenda':dict(t='Agenda con autogestión',badge=('En desarrollo','mute'),h1='Una agenda que se llena sola.',lede='Para barberías, consultorios y profesionales independientes. Tus clientes reservan a cualquier hora y tú controlas horarios, servicios y recordatorios desde un solo panel.',cta='Quiero ser piloto',inc=[('Reservas en línea','Tus clientes eligen servicio y horario a cualquier hora, sin escribirte.'),('Agenda por profesional','Cada persona del equipo ve y administra únicamente su propia agenda.'),('Recordatorios','Avisos por WhatsApp para reducir las citas a las que no llegan.'),('Servicios y horarios','Define duración, precio y días de atención, y cámbialos cuando quieras.')],close=('Empiezo con un solo tipo de negocio.','Prefiero hacerla bien para barberías o consultorios que una agenda genérica para todos. Cuéntame cuál es el tuyo.')),
'talleres':dict(t='Órdenes de servicio y cotizaciones',badge=('Próximamente','mute'),h1='Cada equipo que entra, con su orden y su estado.',lede='Para talleres mecánicos, reparación de celulares y técnicos independientes. Registra el equipo, cotiza por WhatsApp y avisa al cliente cuando esté listo, sin libretas ni llamadas.',cta='Quiero ser piloto',note='Solo el 9 % de los talleres encuestados en Colombia usa algún software de gestión, según un estudio citado por Autocosmos.',inc=[('Orden de trabajo','Datos del cliente, equipo, fallas y fotos del ingreso en un solo registro.'),('Cotización por WhatsApp','Envías el detalle y el cliente aprueba desde el mismo chat.'),('Estado para el cliente','Un enlace donde ve en qué paso va su equipo, sin llamarte.'),('Técnicos y permisos','Cada técnico ve las órdenes que le asignaste y el dueño ve todo.')],close=('Busco un taller para construirlo juntos.','Lo adapto a cómo recibes y entregas los equipos. Primero lo probamos con un solo taller.')),
}
def banner(k):
    pid,alt,name,user,ph=IMG[k]
    return f'<div class="banner reveal"><img src="{U(pid,1600)}" alt="{alt}" width="1600" height="600" fetchpriority="high" decoding="async"><span class="credit">Foto: <a href="https://unsplash.com/@{user}?utm_source=devans&utm_medium=referral">{name}</a> en <a href="https://unsplash.com/photos/{ph}?utm_source=devans&utm_medium=referral">Unsplash</a></span></div>'
for k,s in SERV.items():
    note=f'<p class="fine" style="margin-top:22px;max-width:520px;border-left:2px solid var(--accent);padding-left:14px">{s["note"]}</p>' if s.get('note') else ''
    inc=''.join(f'<div class="f reveal"><h3>{a}</h3><p>{b}</p></div>' for a,b in s['inc'])
    demo=(f'<a class="btn btn-ghost" href="{s["demo"][0]}" target="_blank" rel="noopener">{s["demo"][1]} ↗</a><a class="btn btn-ghost" href="{s["demo"][2]}" target="_blank" rel="noopener">{s["demo"][3]} ↗</a>' if s.get('demo') else '<a class="btn btn-ghost" href="index.html#plataforma">Ver la plataforma</a>')
    tabla=(f'<div class="head" style="margin-top:64px"><span class="eyebrow">Qué trae cada plan</span><h2>Sin comisión por pedido, en todos.</h2></div><div class="ptwrap reveal"><table class="ptab"><thead><tr><th></th><th>Esencial<br><small>$49.000/mes</small></th><th>Negocio<br><small>$89.000/mes</small></th><th>Pro<br><small>$149.000/mes</small></th></tr></thead><tbody>'+''.join('<tr>'+''.join(f'<td>{c}</td>' for c in r)+'</tr>' for r in s['planes'])+'</tbody></table></div><p class="fine" style="margin-top:12px">Primer mes gratis con todas las funciones. Pago mensual o anual (pagas 10 meses). <a href="precios.html">Ver todos los planes</a>.</p>') if s.get('planes') else ''
    page=head(f'{s["t"]} en Cali · Devans',s['lede'],SVC_NAMES[k][1],ld_service(k,s['lede']))+header()+f'''<main id="main">
<section class="sh hero"><div class="wrap"><div>
<a class="crumb" href="index.html#servicios">← Todos los servicios</a><br>
<span class="badge {s['badge'][1]}">{s['badge'][0]}</span>
<h1>{s['h1']}</h1><p class="lede">{s['lede']}</p>{note}
<div class="cta"><a class="btn btn-primary" href="#contacto">{s['cta']}</a>{demo}</div></div>
{MOCKS[k]}</div></section>
<section class="sec" style="padding-bottom:0"><div class="wrap">{banner(k)}
<div class="head"><span class="eyebrow">Qué incluye</span><h2>Lo esencial, bien resuelto.</h2></div>
<div class="inc">{inc}</div>{tabla}</div></section>
<div style="height:84px"></div>
{contact(*s['close'],msg=MSG[k])}
</main>'''+footer().replace('<script src="app.js"></script>','<script src="app.js"></script><script src="gsap.min.js" defer></script><script src="demos.js?v=7" defer></script>')
    open(f'servicio-{k}.html','w').write(page)

# complementos
OPT=[('Por proyecto','mute','Asistente de IA para WhatsApp','Responde preguntas frecuentes, toma pedidos y agenda citas a cualquier hora, y pasa la conversación a una persona cuando hace falta. Lo entreno con la información real de tu negocio.',['Configuración, entrenamiento y pruebas','Reglas claras de cuándo escala a una persona','Ajustes con las conversaciones reales']),
('Próximamente','mute','Fidelización con sellos digitales','La tarjeta de “el décimo es gratis”, pero en el celular del cliente: sin app, sin cartón que se pierda y con tus clientes más frecuentes a la vista.',['Sellos o puntos por compra o visita','El cliente se registra con su número','Aviso por WhatsApp cuando gana su premio']),
('Próximamente','mute','Presencia local','Más reseñas en Google y una tarjeta digital con tu contacto. Un QR para que tus clientes dejen su opinión al salir, y una tarjeta que compartes con un toque.',['QR y enlace directo para pedir reseñas','Borradores de respuesta con IA para que apruebes','Tarjeta digital con WhatsApp, mapa y redes']),
('Próximamente','mute','Conjuntos residenciales','Para administraciones pequeñas: reservas de zonas comunes, PQRS y cartelera digital, con cada residente viendo solo lo suyo.',['Reserva de salón social, cancha o terraza','Peticiones y reclamos con seguimiento','Comunicados a todos los residentes'])]
opt=''.join(f'<div class="card reveal"><div class="in"><span class="badge {c}" style="align-self:flex-start">{b}</span><h3>{t}</h3><p>{p}</p><ul>{"".join(f"<li>{x}</li>" for x in ul)}</ul></div></div>' for b,c,t,p,ul in OPT)
_d='Piezas que se suman a cualquier servicio: asistente de IA para WhatsApp, fidelización con sellos digitales, reseñas en Google y conjuntos residenciales.'
page=head('Complementos para tu negocio · Devans',_d,'servicio-complementos.html',ld_service('complementos',_d))+header()+f'''<main id="main">
<section class="hero"><div class="wrap" style="grid-template-columns:1fr;padding-top:72px;padding-bottom:56px"><div>
<a class="crumb" href="index.html#servicios">← Todos los servicios</a><br><span class="badge mute">Complementos</span>
<h1 style="font-size:clamp(34px,4.6vw,56px);margin:16px 0 20px">Piezas que se suman a cualquier servicio.</h1>
<p class="lede">Se agregan a tu catálogo, menú o agenda, o se contratan por separado. Todas giran en torno a lo mismo: que tus clientes te encuentren, te escriban y vuelvan.</p></div></div></section>
<section class="sec" style="padding-bottom:0"><div class="wrap">{banner('complementos')}<div class="opt">{opt}</div></div></section>
<div style="height:84px"></div>
{contact('¿Cuál le sirve a tu negocio?','Cuéntame cómo trabajas y te digo por dónde empezar. Sin comprar lo que no necesitas.',msg='Hola Evans, vi tu página devans.online y quiero saber cuál de los complementos le sirve a mi negocio.')}
</main>'''+footer()
open('servicio-complementos.html','w').write(page)
print('built')

# ---------- PÁGINAS POR SERVICIO Y CIUDAD ----------
CITY=[
 dict(slug='menu-digital-restaurantes-cali',k='menu',title='Menú digital con pedidos por WhatsApp para restaurantes en Cali',
  h1='Menú digital para restaurantes en Cali, con pedidos a tu WhatsApp.',
  lede='Una carta con código QR que cambias desde el celular y que envía los pedidos directo a tu WhatsApp, sin comisión por cada pedido. Pensada para restaurantes, cafeterías y negocios de comida de Cali.',
  who=('Restaurantes y corrientazos','Cafeterías y panaderías','Comidas rápidas y food trucks','Negocios con domicilios propios'),
  why=[('Cambias el menú sin reimprimir','Si sube un precio o se acaba un plato, lo actualizas en segundos y el QR de la mesa ya muestra el cambio.'),('Los pedidos llegan a tu WhatsApp','El cliente arma su pedido y te lo envía por el canal que ya usas. Sin intermediarios ni comisión por pedido.'),('Tu marca, no la de una plataforma','Tu logo, tus colores y tu propio enlace, para que el cliente te recuerde a ti.')],
  steps=[('Conversamos','Me cuentas cómo vendes hoy: carta, domicilios, horarios y cómo recibes los pedidos.'),('Armamos tu carta','Cargamos tus platos, precios y fotos y dejamos listo el QR para imprimir.'),('Pruebas y ajustes','Lo usas unos días con clientes reales y afinamos lo que haga falta.')],
  faq=[('¿Cuánto cuesta un menú digital?','Desde $49.000 al mes en el plan Esencial, con el primer mes gratis. Negocio ($89.000) suma pedidos en mesa, domicilios, opciones y estadísticas; Pro ($149.000) suma promociones, carta en inglés y exportar pedidos.'),('¿Cobran comisión por cada pedido?','No. Los pedidos llegan directo a tu WhatsApp; no hay intermediario entre tú y tu cliente.'),('¿Puedo cambiar el menú yo mismo?','Sí. Está pensado para que edites platos, precios y el menú del día desde el celular, sin llamarme.'),('¿Ya está disponible?','Sí. Puedes ver un menú de ejemplo y probar el panel de demostración desde la página del servicio, y empezar con 30 días gratis.')]),
 dict(slug='agenda-online-barberias-cali',k='agenda',title='Agenda online con reservas para barberías y consultorios en Cali',
  h1='Agenda online para barberías y consultorios en Cali.',
  lede='Tus clientes reservan solos a cualquier hora y tú administras horarios, servicios y recordatorios desde un solo panel. Para barberías, salones, consultorios y profesionales independientes de Cali.',
  who=('Barberías y peluquerías','Salones de belleza y uñas','Consultorios y terapeutas','Entrenadores y profesores independientes'),
  why=[('Menos mensajes para agendar','El cliente elige servicio y horario sin escribirte, incluso de noche o en domingo.'),('Recordatorios por WhatsApp','Un aviso antes de la cita ayuda a que menos clientes olviden asistir.'),('Una agenda por profesional','Cada persona del equipo ve y maneja solo su propia agenda, y tú ves el total.')],
  steps=[('Conversamos','Me cuentas tus servicios, duraciones, horarios y cuántas personas atienden.'),('Configuramos tu agenda','Dejamos listos servicios, profesionales y el enlace para compartir en redes y WhatsApp.'),('Pruebas y ajustes','Agendas tus primeras citas reales y corregimos lo que no encaje con tu forma de trabajar.')],
  faq=[('¿Mis clientes tienen que descargar una app?','No. Reservan desde un enlace en el navegador del celular, sin instalar nada.'),('¿Puedo manejar varios profesionales?','Sí. Cada profesional tiene su agenda y sus servicios, y tú ves todo en un panel.'),('¿Cuánto cuesta?','Depende del tamaño de tu equipo y de los servicios. Escríbeme por WhatsApp y te doy un precio claro antes de empezar.'),('¿Ya está disponible?','Está en desarrollo y busco negocios piloto en Cali. Si te interesa, escríbeme y lo construimos con tu forma de trabajar.')]),
 dict(slug='software-talleres-cali',k='talleres',title='Órdenes de servicio y cotizaciones para talleres en Cali',
  h1='Software de órdenes de servicio para talleres en Cali.',
  lede='Registra cada equipo que entra, cotiza por WhatsApp y deja que el cliente vea el avance con un enlace. Para talleres mecánicos, de motos, reparación de celulares y técnicos de Cali.',
  who=('Talleres mecánicos y de motos','Reparación de celulares y computadores','Técnicos de electrodomésticos','Latonería y pintura'),
  why=[('Cada equipo con su orden','Ingreso con fotos, falla reportada y estado, sin libretas ni papeles que se pierden.'),('Cotización que se aprueba por WhatsApp','Envías el valor y el cliente aprueba con un toque, con registro de lo acordado.'),('El cliente ve el avance','Un enlace le muestra si su equipo está en diagnóstico, en reparación o listo, y te ahorras las llamadas.')],
  steps=[('Conversamos','Me cuentas cómo recibes hoy los equipos, qué anotas y cómo cotizas.'),('Armamos tus órdenes','Definimos los estados, los datos de ingreso y el formato de cotización de tu taller.'),('Pruebas y ajustes','Lo usas con equipos reales y lo ajustamos hasta que te ahorre tiempo.')],
  faq=[('¿Sirve para un taller pequeño?','Sí. Está pensado para talleres de una a pocas personas que hoy llevan todo en libretas o chats.'),('¿El cliente tiene que registrarse?','No. Recibe un enlace por WhatsApp para ver el estado de su orden.'),('¿Cuánto cuesta?','Depende de lo que necesites. Escríbeme por WhatsApp y te doy un precio claro antes de empezar.'),('¿Ya está disponible?','Es un servicio próximo y busco talleres piloto en Cali para construirlo con ellos.')]),
 dict(slug='catalogo-vehiculos-concesionarios-cali',k='catalogo',title='Catálogo de vehículos con panel de gestión para asesores en Cali',
  h1='Catálogo de vehículos para asesores y concesionarios en Cali.',
  lede='Un catálogo propio que actualizas tú cada día: filtros por precio, marca y año, fichas con galería y contacto directo por WhatsApp. Para asesores comerciales y vitrinas de vehículos de Cali.',
  who=('Asesores comerciales de vehículos','Vitrinas y compraventas','Talleres que venden repuestos','Inmobiliarias y comercios de productos únicos'),
  why=[('Tu inventario siempre al día','Agregas, editas o marcas como vendido desde un panel, sin pedirle cambios a nadie.'),('Filtros que el cliente usa','Precio, marca, año y tipo, para que encuentre rápido lo que busca.'),('Cada ficha se comparte con un toque','Un enlace por vehículo para WhatsApp y redes, con galería y datos clave.')],
  steps=[('Conversamos','Me cuentas qué vendes, cuántas unidades manejas y qué datos muestras de cada una.'),('Cargamos tu inventario','Armamos las fichas y los filtros y dejamos listo el panel para que lo manejes.'),('Publicamos y ajustamos','Compartes el enlace con clientes reales y afinamos según cómo lo uses.')],
  faq=[('¿Puedo actualizar el catálogo yo mismo?','Sí. Tiene un panel para agregar, editar y marcar como vendidas las unidades.'),('¿Sirve para otros productos además de vehículos?','Sí. Funciona con cualquier producto único: inmuebles, ropa, repuestos y más.'),('¿Cuánto cuesta?','Depende de la cantidad de fichas y funciones. Escríbeme por WhatsApp y te doy un precio claro antes de empezar.'),('¿Ya está disponible?','Sí, es el servicio más avanzado. Cuéntame tu caso y te muestro cómo quedaría.')]),
]
def ld_city(c):
    n=c['title']; p=c['slug']+'.html'
    return {"@context":"https://schema.org","@graph":[{"@type":"Service","name":n,"description":trunc(c['lede'],300),"url":SITE+"/"+p,"serviceType":SVC_NAMES[c['k']][0],"provider":{"@id":SITE+"/#org"},"areaServed":{"@type":"City","name":"Cali","containedInPlace":{"@type":"Country","name":"Colombia"}},"inLanguage":"es-CO"},
     {"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in c['faq']]},
     {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":SITE+"/"},{"@type":"ListItem","position":2,"name":SVC_NAMES[c['k']][0],"item":SITE+"/"+SVC_NAMES[c['k']][1]},{"@type":"ListItem","position":3,"name":n,"item":SITE+"/"+p}]},ORG,PERSON]}
for c in CITY:
    k=c['k']; s=SERV[k]
    who=''.join(f'<li>{x}</li>' for x in c['who'])
    why=''.join(f'<div class="f reveal"><h3>{a}</h3><p>{b}</p></div>' for a,b in c['why'])
    steps=''.join(f'<div class="f reveal"><span class="eyebrow">Paso {i+1}</span><h3>{a}</h3><p>{b}</p></div>' for i,(a,b) in enumerate(c['steps']))
    faq=''.join(f'<details class="qa reveal"><summary>{html.escape(q)}</summary><p>{html.escape(a)}</p></details>' for q,a in c['faq'])
    others=''.join(f'<a class="btn btn-ghost" href="{x["slug"]}.html">{x["k"].capitalize() if False else SVC_NAMES[x["k"]][0]}</a>' for x in CITY if x['slug']!=c['slug'])
    msg=f'Hola Evans, vi tu página sobre {SVC_NAMES[k][0].lower()} en Cali y quiero contarte sobre mi negocio.'
    page=head(c['title']+' · Devans',c['lede'],c['slug']+'.html',ld_city(c))+header()+f'''<main id="main">
<section class="sh hero"><div class="wrap"><div>
<a class="crumb" href="{SVC_NAMES[k][1]}">← {SVC_NAMES[k][0]}</a><br>
<span class="badge {s['badge'][1]}">{s['badge'][0]}</span>
<h1>{c['h1']}</h1><p class="lede">{c['lede']}</p>
<div class="cta"><a class="btn btn-primary" href="{wa(msg)}">Escríbeme por WhatsApp</a><a class="btn btn-ghost" href="#preguntas">Preguntas frecuentes</a></div></div>
{MOCKS[k]}</div></section>
<section class="sec" style="padding-bottom:0"><div class="wrap">{banner(k)}
<div class="head"><span class="eyebrow">Para quién es</span><h2>Hecho para negocios como el tuyo.</h2></div>
<ul class="who reveal">{who}</ul>
<div class="head" style="margin-top:56px"><span class="eyebrow">Por qué</span><h2>Lo que cambia en tu día a día.</h2></div>
<div class="inc">{why}</div>
<div class="head" style="margin-top:56px"><span class="eyebrow">Cómo empezamos</span><h2>Tres pasos, sin enredos.</h2></div>
<div class="inc">{steps}</div>
<div class="head" style="margin-top:56px" id="preguntas"><span class="eyebrow">Preguntas frecuentes</span><h2>Lo que suelen preguntarme.</h2></div>
<div class="faq">{faq}</div>
<div class="head" style="margin-top:56px"><span class="eyebrow">Otros servicios</span><h2>También para negocios en Cali.</h2></div>
<div class="cta" style="flex-wrap:wrap">{others}</div></div></section>
<div style="height:84px"></div>
{contact('Hablemos de tu negocio en Cali.','Cuéntame cómo trabajas y te digo si te sirve, qué tendría que construir y cuánto costaría, sin compromiso.',msg=msg)}
</main>'''+footer().replace('<script src="app.js"></script>','<script src="app.js"></script><script src="gsap.min.js" defer></script><script src="demos.js?v=7" defer></script>')
    open(c['slug']+'.html','w').write(page)
print('cities built')

# ---------- PRECIOS, SUSCRIPCIÓN Y TÉRMINOS ----------
PLANS=[
 dict(id='inicio',name='Esencial',m=49000,y=490000,tag='Para arrancar',feat=['1 servicio completo a tu elección','Montaje y configuración inicial incluidos','Carga de tu información inicial (hasta 50 productos, platos o servicios)','Tu logo, colores y fotos configurados','Panel para editar tú mismo, desde el celular','Enlace propio y código QR listo para imprimir','Hasta 1 usuario']),
 dict(id='negocio',name='Negocio',m=89000,y=890000,tag='El más elegido',rec=True,feat=['Todo lo del plan Esencial','Si traes tu propio dominio, lo conectamos (el dominio lo compras tú)','Carga de hasta 300 productos, platos o servicios','Hasta 3 usuarios o profesionales','Recordatorios y mensajes automáticos por WhatsApp','Estadísticas de visitas y pedidos o citas','2 ajustes de diseño o contenido al mes']),
 dict(id='pro',name='Pro',m=149000,y=1490000,tag='Para crecer',feat=['Todo lo del plan Negocio','2 servicios combinados en un solo panel (el segundo va incluido)','Sin límite de productos, platos o servicios','Hasta 10 usuarios o profesionales','Capacitación para tu equipo','Informe mensual con recomendaciones','Soporte prioritario','Descuento del 15 % en mejoras']),
]
ALL=['Sin costo de instalación','Hosting seguro con HTTPS y copias de seguridad','Actualizaciones y mejoras generales del servicio','Soporte por WhatsApp en horario laboral','Sin permanencia: cancelas cuando quieras']
ADDONS=[('Usuario o profesional adicional','+ $9.000 / mes'),('Sede o sucursal adicional','+ $29.000 / mes'),('Servicio adicional (catálogo, menú, agenda u órdenes). En el plan Pro, el segundo ya va incluido','+ $59.000 / mes'),('Fidelización con sellos digitales','+ $29.000 / mes'),('Reseñas en Google y tarjeta digital','+ $19.000 / mes'),('Asistente de IA para WhatsApp','Desde $99.000 / mes'),('Carga masiva de inventario o catálogo desde tu Excel','$49.000 único'),('Ajuste extra de diseño o contenido (fuera de los incluidos)','$25.000 c/u'),('Función nueva a la medida o integración (facturación electrónica, contabilidad)','Se cotiza antes de empezar')]
def cop(n): return '$'+f'{n:,}'.replace(',','.')
def ld_precios():
    return {"@context":"https://schema.org","@graph":[{"@type":"Service","name":"Software para pequeños negocios por suscripción","provider":{"@id":SITE+"/#org"},"areaServed":{"@type":"Country","name":"Colombia"},"url":SITE+"/precios.html","offers":[{"@type":"Offer","name":"Plan "+p['name'],"price":str(p['m']),"priceCurrency":"COP","url":SITE+"/precios.html","priceSpecification":{"@type":"UnitPriceSpecification","price":str(p['m']),"priceCurrency":"COP","unitCode":"MON"}} for p in PLANS]},ORG,PERSON,{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":SITE+"/"},{"@type":"ListItem","position":2,"name":"Precios","item":SITE+"/precios.html"}]}]}
PFAQ=[('¿De verdad no pago nada si no me gusta?','Así es. El primer mes es gratis y no se cobra nada durante la prueba. Si cancelas antes de que termine, no pagas ni un peso. Te aviso por WhatsApp y por correo 3 días antes del primer cobro.'),
('¿Por qué piden un medio de pago si es gratis?','Para que, si decides quedarte, el servicio siga sin interrupciones y no tengas que hacer nada más. Puedes cancelar cuando quieras durante la prueba desde el mismo enlace o escribiéndome por WhatsApp.'),
('¿Cuándo empieza a contar el mes gratis?','Cuando tu servicio esté funcionando y lo puedas usar con tus clientes, no cuando te registras. Si tu servicio aún está en desarrollo, quedas en lista de pilotos y no se cobra nada hasta entonces.'),
('¿Qué diferencia hay entre pagar mensual o anual?','El plan anual equivale a 10 meses por el precio de 12: pagas 2 meses menos. Si prefieres no pagar todo junto, el mensual no tiene permanencia.'),
('¿Hay permanencia o costos ocultos?','No hay permanencia ni costo de instalación. El precio que ves es el que pagas. Dominio propio: si ya tienes uno, lo conectamos sin costo. Si prefieres que lo compremos por ti, el precio depende del dominio y de su extensión (algunos cuestan mucho más que otros), así que te cotizo el valor exacto antes de comprarlo y lo pagas aparte, al costo del registrador.'),
('¿Qué cuesta aparte?','Solo lo que va más allá de tu plan: usuarios, sedes o servicios extra, complementos como el asistente de IA o la fidelización, y funciones a la medida. Todo está en la tabla de mejoras y te doy el valor exacto antes de empezar.'),
('¿Qué es el precio fundador?','Los primeros 10 negocios que se suscriban mantienen su precio mientras sigan siendo clientes, aunque los precios suban después.'),
('¿Con qué medios puedo pagar?','Tarjeta de crédito o débito mediante una pasarela de pago segura. Tus datos de tarjeta los ingresas en la pasarela, nunca en esta página.')]
def planhtml(p):
    feats=''.join(f'<li>{x}</li>' for x in p['feat'])
    rec=' rec' if p.get('rec') else ''
    star='<span class="badge" style="align-self:flex-start">Más elegido</span>' if p.get('rec') else f'<span class="badge mute" style="align-self:flex-start">{p["tag"]}</span>'
    return f'''<div class="plan{rec} reveal">{star}<h3>{p['name']}</h3>
<div class="price" data-m="{p['m']}" data-y="{p['y']}"><span class="amt">{cop(p['m'])}</span><span class="per">/mes</span></div>
<p class="sub" data-sub>1 mes gratis · luego {cop(p['m'])} al mes</p>
<ul>{feats}</ul>
<a class="btn {'btn-primary' if p.get('rec') else 'btn-ghost'}" href="suscribirme.html?plan={p['id']}" data-plan="{p['id']}">Empezar mi mes gratis</a></div>'''
_d='Planes desde $49.000 al mes con el primer mes gratis. Sin permanencia: si no te gusta en la prueba, no pagas nada. Pagas mensual o anual.'
page=head('Precios y planes con un mes gratis · Devans',_d,'precios.html',ld_precios())+header()+f'''<main id="main">
<section class="sh hero"><div class="wrap" style="grid-template-columns:1fr"><div style="max-width:760px">
<span class="badge">Primer mes gratis</span>
<h1>Pruébalo un mes. Si no te gusta, no pagas nada.</h1>
<p class="lede">Elige tu plan, activa tu prueba y úsalo 30 días con tus clientes reales. Cancelas cuando quieras durante la prueba y no se te cobra ni un peso. Sin permanencia ni costo de instalación.</p>
<div class="seg" role="group" aria-label="Frecuencia de pago"><button type="button" class="on" data-cycle="m">Mensual</button><button type="button" data-cycle="y">Anual <em>2 meses gratis</em></button></div>
</div></div></section>
<section class="sec" style="padding-top:0"><div class="wrap">
<div class="plans">{''.join(planhtml(p) for p in PLANS)}</div>
<div class="all reveal"><h3>Incluido en todos los planes</h3><ul>{''.join(f'<li>{x}</li>' for x in ALL)}</ul></div>
<p class="fine" style="text-align:center;margin-top:22px">Precios en pesos colombianos (COP). Precio fundador para los primeros 10 negocios: se mantiene mientras sigas siendo cliente.</p>
<div class="head" style="margin-top:64px"><span class="eyebrow">Cómo funciona la prueba</span><h2>Tres pasos y cero riesgo.</h2></div>
<div class="inc" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
<div class="f reveal"><span class="eyebrow">Paso 1</span><h3>Eliges tu plan y activamos tu prueba</h3><p>Me escribes y lo dejamos listo. Dejas tu medio de pago en un enlace seguro para que el servicio no se corte si te quedas; hoy no se cobra nada.</p></div>
<div class="f reveal"><span class="eyebrow">Paso 2</span><h3>Lo usas 30 días</h3><p>Montamos tu servicio y lo pruebas con clientes reales. Te escribo 3 días antes de que termine para recordarte.</p></div>
<div class="f reveal"><span class="eyebrow">Paso 3</span><h3>Te quedas o cancelas</h3><p>Si te gusta, el cobro empieza solo. Si no, cancelas con un mensaje y no pagas nada.</p></div></div>
<div class="head" style="margin-top:64px" id="mejoras"><span class="eyebrow">Mejoras y personalizaciones</span><h2>Lo básico ya viene incluido. Lo específico, aparte.</h2></div>
<p class="lede" style="margin-bottom:20px">Si más adelante necesitas algo extra, lo sumas cuando lo necesites y solo pagas por eso. Siempre te doy el valor antes de empezar.</p>
<div class="addons reveal">{''.join(f'<div class="ad"><span>{a}</span><b>{b}</b></div>' for a,b in ADDONS)}</div>
<div class="head" style="margin-top:64px" id="preguntas"><span class="eyebrow">Preguntas frecuentes</span><h2>Antes de decidir.</h2></div>
<div class="faq">{''.join(f'<details class="qa reveal"><summary>{html.escape(q)}</summary><p>{html.escape(a)}</p></details>' for q,a in PFAQ)}</div>
</div></section>
<div style="height:84px"></div>
{contact('¿No sabes qué plan te conviene?','Cuéntame cómo trabajas y te recomiendo el plan justo, sin que pagues de más.',msg='Hola Evans, vi tus planes en devans.online y quiero que me recomiendes cuál le conviene a mi negocio.')}
</main>'''+footer().replace('<script src="app.js"></script>','<script src="app.js"></script><script src="pricing.js"></script>')
open('precios.html','w').write(page)

# --- suscribirme
opts=''.join(f'<option value="{p["id"]}">{p["name"]}</option>' for p in PLANS)
svc=''.join(f'<option value="{k}">{v[0]}</option>' for k,v in SVC_NAMES.items() if k!='complementos')
plans_js=json.dumps({p['id']:{'name':p['name'],'m':p['m'],'y':p['y']} for p in PLANS},ensure_ascii=False)
page=head('Iniciar mi mes gratis · Devans','Elige tu plan y empieza tu mes gratis. No se cobra nada durante la prueba.','suscribirme.html',None,robots='noindex,follow')+header()+f'''<main id="main">
<section class="sh hero"><div class="wrap" style="grid-template-columns:1fr"><div style="max-width:640px">
<a class="crumb" href="precios.html">← Ver planes</a><br>
<h1 style="font-size:clamp(32px,4.4vw,52px)">Empieza tu mes gratis.</h1>
<p class="lede">Completa tus datos. Hoy no se cobra nada: si no te gusta en la prueba, cancelas y no pagas.</p></div></div></section>
<section class="sec" style="padding-top:0"><div class="wrap sub-grid">
<form id="subform" class="form" novalidate>
<div class="g2"><label>Servicio<select name="servicio" required>{svc}</select></label>
<label>Plan<select name="plan" required>{opts}</select></label></div>
<fieldset class="cyc"><legend>Frecuencia de pago</legend>
<label><input type="radio" name="ciclo" value="m" checked> Mensual</label>
<label><input type="radio" name="ciclo" value="y"> Anual <em>2 meses gratis</em></label></fieldset>
<div class="g2"><label>Tu nombre<input name="nombre" autocomplete="name" required></label>
<label>Nombre del negocio<input name="negocio" autocomplete="organization" required></label></div>
<div class="g2"><label>WhatsApp<input name="whatsapp" inputmode="tel" autocomplete="tel" placeholder="3XX XXX XXXX" required></label>
<label>Correo<input name="email" type="email" autocomplete="email" required></label></div>
<label>Ciudad<input name="ciudad" value="Cali" autocomplete="address-level2" required></label>
<label class="chk"><input type="checkbox" name="acepto" required> Acepto los <a href="terminos.html" target="_blank" rel="noopener">términos y la política de datos</a> y entiendo que no se cobra nada durante el mes de prueba.</label>
<p class="err" id="err" role="alert" hidden></p>
<button class="btn btn-primary" type="submit" style="width:100%;justify-content:center">Iniciar mi mes gratis</button>
<p class="fine" style="margin:0">Tus datos de tarjeta los ingresas en la pasarela de pago segura, nunca en esta página.</p>
</form>
<aside class="sum" aria-live="polite"><h3>Tu resumen</h3>
<div class="row"><span>Plan</span><b id="s-plan">Negocio</b></div>
<div class="row"><span>Hoy pagas</span><b>$0</b></div>
<div class="row"><span>Después de 30 días</span><b id="s-after"></b></div>
<p class="fine" id="s-note"></p>
<ul class="tick"><li>Cancelas cuando quieras</li><li>Sin permanencia</li><li>Aviso 3 días antes del primer cobro</li></ul></aside>
</div></section>
</main>'''+footer().replace('<script src="app.js"></script>',f'<script>window.PLANS={plans_js};</script><script src="app.js"></script><script src="pricing.js"></script>')
open('suscribirme.html','w').write(page)

# --- términos
T=[('Prueba gratuita','El primer mes es gratuito. Para servicios en desarrollo, el mes gratuito comienza cuando el servicio esté funcionando y disponible para uso del cliente. Durante la prueba no se realiza ningún cobro.'),
('Cobro y renovación','Terminada la prueba, si el cliente no ha cancelado, se cobra el plan elegido (mensual o anual) al medio de pago registrado y se renueva automáticamente en cada periodo. El cliente recibe un aviso por WhatsApp o correo al menos 3 días antes del primer cobro.'),
('Cancelación','El cliente puede cancelar en cualquier momento escribiendo a contacto@devans.online o por WhatsApp. Cancelando durante la prueba no se genera cobro alguno. Cancelando después, el servicio sigue activo hasta el final del periodo ya pagado.'),
('Reembolsos','Si por un error se cobra una renovación que el cliente había cancelado a tiempo, se devuelve el valor completo. En planes anuales, si el cliente cancela dentro de los primeros 15 días tras el primer cobro, se devuelve el valor pagado.'),
('Precios','Los precios están en pesos colombianos (COP). El precio fundador se mantiene mientras la suscripción permanezca activa. Cualquier cambio de precio se avisa con al menos 30 días de anticipación.'),
('Medios de pago','Los pagos se procesan en una pasarela de pago de terceros. Devans no recibe ni almacena números de tarjeta.'),
('Datos personales','Los datos que dejas en el formulario (nombre, negocio, WhatsApp, correo y ciudad) se usan únicamente para contactarte, prestar el servicio y gestionar tu suscripción, conforme a la Ley 1581 de 2012. Puedes consultarlos, corregirlos o pedir su eliminación escribiendo a contacto@devans.online. Responsable: Evans R. Mondragon, Cali, Valle del Cauca.'),
('Alcance del servicio','Devans presta software y soporte para pequeños negocios. El detalle de cada plan es el publicado en la página de precios al momento de la contratación.')]
tx=''.join(f'<div class="f"><h3>{a}</h3><p>{b}</p></div>' for a,b in T)
page=head('Términos de la prueba gratuita y suscripción · Devans','Condiciones de la prueba gratuita, cobro, cancelación, reembolsos y tratamiento de datos personales de los servicios de Devans.','terminos.html',None)+header()+f'''<main id="main">
<section class="sh hero"><div class="wrap" style="grid-template-columns:1fr"><div style="max-width:700px"><a class="crumb" href="precios.html">← Precios</a><br><h1 style="font-size:clamp(32px,4.4vw,52px)">Términos y condiciones.</h1><p class="lede">En lenguaje claro: qué pasa con la prueba, el cobro, la cancelación y tus datos.</p><p class="fine">Última actualización: 17 de diciembre de 2026.</p></div></div></section>
<section class="sec" style="padding-top:0"><div class="wrap"><div class="inc" style="grid-template-columns:1fr;max-width:820px">{tx}</div></div></section>
</main>'''+footer()
open('terminos.html','w').write(page)
print('pricing built')

# ---------- BLOG ----------
P=lambda *x:('p',' '.join(x))
L=lambda *x:('ul',list(x))
POSTS=[
dict(slug='menu-digital-qr-restaurante',k='menu',cat='Restaurantes',min=5,
 title='Cómo crear un menú digital con QR para tu restaurante',
 desc='Guía práctica para pasar tu carta al celular con código QR: qué debe tener, cómo mantenerla al día y los errores que más se repiten.',
 lede='Un menú digital con código QR permite que tus clientes vean la carta desde el celular y que tú la cambies sin reimprimir. Esto es lo que necesitas para hacerlo bien.',
 body=[('h2','Qué es un menú digital con QR'),P('Es una carta que vive en una página web. En cada mesa, en la vitrina o en tus redes pones un código QR: el cliente lo escanea con la cámara del celular y ve tus platos, precios y fotos al instante, sin descargar ninguna aplicación.'),
 ('h2','Qué debe tener para que funcione'),L('Carga rápida en el celular: muchos clientes la abrirán con datos móviles.','Platos agrupados por categorías (del día, entradas, fuertes, bebidas, postres).','Precios claros y actualizados.','Fotos solo de los platos que más vendes, livianas para no demorar la carga.','Botón de WhatsApp para pedir o reservar.','Tu logo y tus colores, para que se sienta como tu restaurante.'),
 ('h2','Cómo mantenerlo al día'),P('El gran beneficio frente a la carta impresa es poder cambiar un precio o marcar un plato como agotado en segundos. Para eso, el menú debe tener un panel de edición simple que puedas usar desde el celular, sin depender de un diseñador cada vez.'),
 ('h2','Errores comunes'),L('Subir la carta como un PDF o una imagen enorme: se ve mal en el celular y no se puede editar.','Usar un QR que apunta a un enlace que cambia: si cambia el enlace, el QR impreso deja de servir. Conviene un enlace propio y estable.','Olvidar el menú del día: si cambias de plato cada jornada, debe poder editarse rápido.','No probarlo en un celular de gama baja ni con señal débil.'),
 ('h2','Siguiente paso'),P('Si quieres un menú digital con tu marca, edición desde el celular y pedidos directos a tu WhatsApp, puedes ver un menú de ejemplo, probar el panel y empezar con 30 días gratis.')]),
dict(slug='recibir-pedidos-whatsapp-restaurante',k='menu',cat='Restaurantes',min=5,
 title='Cómo recibir pedidos por WhatsApp sin perder ninguno',
 desc='Ordena los pedidos que te llegan por WhatsApp: plantilla de mensaje, datos que debes pedir siempre y cuándo conviene automatizar.',
 lede='Muchos restaurantes y negocios de comida ya venden por WhatsApp, pero los pedidos se pierden entre audios, fotos y mensajes sueltos. Estos pasos ayudan a ordenarlos.',
 body=[('h2','El problema: pedidos desordenados'),P('Cuando cada cliente escribe a su manera, faltan datos: no dicen la dirección, olvidan la forma de pago o cambian el pedido tres veces. Perder un pedido por un mensaje que se hundió en el chat cuesta plata y deja mal sabor.'),
 ('h2','Datos que debes pedir siempre'),L('Nombre y teléfono de contacto.','Qué pidió, con cantidades y observaciones.','Dirección completa y una referencia, o si recoge en el local.','Forma de pago y con cuánto paga, si es en efectivo.','Hora a la que lo necesita.'),
 ('h2','Una plantilla de mensaje'),P('Deja un mensaje automático o guardado que el cliente pueda copiar y llenar: Nombre, Pedido, Dirección, Forma de pago, Hora. Con eso, la mayoría de las dudas se resuelve antes de empezar a preparar.'),
 ('h2','Confirma siempre por escrito'),P('Antes de preparar, responde con el resumen del pedido, el valor total y el tiempo estimado. Si el cliente confirma, queda registrado y evitas discusiones.'),
 ('h2','Cuándo automatizar'),P('Si recibes más de unos pocos pedidos al día, conviene que el cliente arme el pedido en un menú digital y te llegue ya ordenado al WhatsApp, con todos los datos. Así tú solo confirmas y preparas.')]),
dict(slug='agenda-online-barberia',k='agenda',cat='Barberías y consultorios',min=5,
 title='Agenda online para barberías: cómo reducir citas perdidas',
 desc='Cómo una agenda con reservas en línea y recordatorios por WhatsApp ayuda a barberías, salones y consultorios a llenar su día y perder menos citas.',
 lede='Atender el celular entre corte y corte para agendar citas quita tiempo y se pierden clientes. Una agenda en línea ordena el día y reduce las citas que se olvidan.',
 body=[('h2','Por qué se pierden citas'),L('El cliente escribe cuando estás ocupado y la respuesta llega tarde.','Las citas se anotan en un cuaderno o en la memoria.','Nadie le recuerda al cliente que tiene cita.','Dos personas agendan la misma hora.'),
 ('h2','Qué ofrece una agenda con autogestión'),P('El cliente elige el servicio y la hora libre desde un enlace, a cualquier hora, sin escribirte. La agenda bloquea la hora ocupada, de modo que no hay cruces. Tú ves el día completo desde el celular.'),
 ('h2','Recordatorios'),P('Un mensaje por WhatsApp antes de la cita reduce los olvidos. Lo ideal es que salga solo, con el nombre del servicio, la hora y la opción de reprogramar.'),
 ('h2','Si trabajas con un equipo'),P('Cada profesional debe tener su propia agenda y sus servicios, y tú, una vista general. Así nadie ve lo que no le corresponde y se evitan confusiones al cobrar o repartir.'),
 ('h2','Cómo empezar sin complicarte'),L('Lista tus servicios con su duración y precio.','Define tus horarios y los descansos.','Comparte el enlace de reservas en tu WhatsApp, Instagram y en un QR en el local.','Revisa durante la primera semana qué horas se llenan más.'),
 ('h2','Siguiente paso'),P('Estoy construyendo una agenda con reservas en línea y recordatorios por WhatsApp pensada para negocios pequeños de Cali. Si quieres probarla como piloto, escríbeme.')]),
dict(slug='orden-de-servicio-taller',k='talleres',cat='Talleres',min=5,
 title='Orden de servicio para talleres: qué datos debe llevar',
 desc='Qué debe incluir una orden de servicio en un taller mecánico o de reparación de celulares, y cómo evitar reclamos con la cotización y el estado.',
 lede='Una buena orden de servicio protege al taller y al cliente. Estos son los datos que no pueden faltar y cómo evitar discusiones por el estado del equipo y el precio.',
 body=[('h2','Para qué sirve la orden de servicio'),P('Es el registro de lo que entra al taller: quién lo trajo, en qué estado llegó y qué se acordó hacer. Sirve para trabajar con orden y para respaldarte si el cliente reclama algo después.'),
 ('h2','Datos mínimos'),L('Nombre, teléfono y documento del cliente.','Equipo o vehículo: marca, modelo, placa o serial.','Falla reportada por el cliente, en sus palabras.','Estado de ingreso, con fotos: rayones, golpes, accesorios que deja.','Fecha y hora de ingreso.','Diagnóstico y trabajos a realizar.','Cotización aprobada y su valor.'),
 ('h2','La cotización, siempre aprobada'),P('Antes de empezar un trabajo, envía el valor al cliente y pide que lo apruebe por escrito, por ejemplo respondiendo en WhatsApp. Si durante la reparación aparece algo adicional, repite el proceso con el nuevo valor.'),
 ('h2','Avisa el avance'),P('Una de las llamadas más repetidas en un taller es la de “¿ya está listo?”. Mantener estados claros (recibido, en diagnóstico, cotizado, en reparación, listo) y dejar que el cliente los consulte con un enlace ahorra tiempo.'),
 ('h2','Papel o digital'),P('Puedes empezar con una hoja impresa, pero a medida que crece el taller se vuelve difícil buscar una orden vieja o saber qué está pendiente. Un sistema digital permite buscar por placa, ver pendientes y guardar las fotos de ingreso.')]),
dict(slug='vender-vehiculos-catalogo-online',k='catalogo',cat='Vehículos y comercios',min=5,
 title='Cómo vender vehículos por internet con un catálogo propio',
 desc='Qué debe tener el catálogo de un asesor o vitrina de vehículos: filtros, fichas con fotos, enlace por unidad y contacto directo por WhatsApp.',
 lede='Si vendes vehículos o productos únicos, depender solo de publicaciones sueltas te hace perder orden y clientes. Un catálogo propio concentra todo en un solo lugar.',
 body=[('h2','El problema de las publicaciones sueltas'),P('Cuando tu inventario vive en grupos y estados, cada cliente tiene que pedirte la información otra vez, y es difícil saber qué unidades siguen disponibles. Un catálogo propio muestra lo que tienes hoy.'),
 ('h2','Qué debe tener cada ficha'),L('Marca, línea, modelo, año, kilometraje y precio.','Galería de fotos de buena calidad: exterior, interior y detalles.','Descripción honesta, con lo bueno y lo que se debe revisar.','Un botón para escribirte por WhatsApp con el vehículo ya mencionado.'),
 ('h2','Filtros que ayudan a vender'),P('Poder filtrar por precio, marca, año o tipo hace que el cliente llegue rápido al vehículo que le interesa. Mientras más fácil sea explorar, más consultas serias recibes.'),
 ('h2','Un enlace por vehículo'),P('Cada unidad debe tener su propio enlace para compartir por WhatsApp o redes. Así el cliente ve la ficha completa y no solo una foto.'),
 ('h2','Mantenerlo al día'),P('Un catálogo desactualizado hace más daño que ayuda. Necesitas un panel donde agregues, edites y marques como vendida cada unidad en pocos toques.'),
 ('h2','Más allá de vehículos'),P('La misma idea sirve para inmuebles, ropa, repuestos o cualquier producto donde cada unidad es distinta.')]),
dict(slug='que-debe-tener-pagina-negocio-cali',k='catalogo',cat='Negocios en Cali',min=6,
 title='7 cosas que debe tener la página de tu negocio en Cali',
 desc='Lista de verificación para que tu negocio se encuentre en Google y convierta visitas en clientes: contacto, ubicación, WhatsApp y más.',
 lede='No necesitas una página enorme para que tu negocio en Cali se vea profesional y aparezca cuando alguien lo busca. Estas siete cosas son la base.',
 body=[('h2','1. Qué haces y para quién, en la primera línea'),P('Quien llega debe entender en segundos qué ofreces y en qué ciudad. “Barbería en el sur de Cali” dice más que “Bienvenidos a nuestra página”.'),
 ('h2','2. Botón de WhatsApp visible'),P('Es el canal que más usan tus clientes. Pon el botón arriba y con un mensaje ya escrito para que solo tengan que enviarlo.'),
 ('h2','3. Dirección y horario'),P('Escríbelos en texto, no solo en una imagen, para que Google los lea. Incluye barrio y referencias.'),
 ('h2','4. Perfil de negocio en Google'),P('Crea y completa tu ficha en Google Business Profile: fotos, horario, servicios y teléfono. Es gratis y ayuda a que te encuentren en el mapa.'),
 ('h2','5. Que cargue rápido en el celular'),P('Imágenes livianas, poco texto de relleno y un diseño que se lea bien en pantalla pequeña.'),
 ('h2','6. Precios o rangos claros'),P('No tienes que publicar todo, pero un rango o “desde” evita consultas de personas que no pueden pagar y atrae a quienes sí.'),
 ('h2','7. Pruebas reales de que existes'),P('Fotos de tu trabajo y de tu local, y reseñas reales de tus clientes. No uses reseñas inventadas: pierdes la confianza en cuanto alguien lo nota.'),
 ('h2','Siguiente paso'),P('Si quieres que construya esa base para tu negocio, con panel para que la edites tú mismo, estos son los planes y la prueba de un mes gratis.')]),
dict(slug='software-por-suscripcion-pequeno-negocio',k='catalogo',cat='Precios',min=5,
 title='Software por suscripción para pymes: qué incluye y cuánto debería costar',
 desc='Cómo comparar un software por suscripción para tu negocio: qué debe incluir, qué cobros extra evitar y por qué conviene probarlo antes de pagar.',
 lede='Pagar una mensualidad por software puede ser más sensato que desarrollar algo desde cero, siempre que sepas qué incluye y qué se cobra aparte.',
 body=[('h2','Suscripción frente a desarrollo a la medida'),P('Un desarrollo a la medida suele implicar un pago grande al inicio y costos de mantenimiento después. Una suscripción reparte el costo en cuotas y suele incluir hosting, actualizaciones y soporte.'),
 ('h2','Qué debería incluir la mensualidad'),L('Montaje y configuración inicial.','Hosting seguro, con HTTPS y copias de seguridad.','Actualizaciones y corrección de errores.','Soporte por un canal que sí uses, como WhatsApp.','Poder editar tu contenido tú mismo.'),
 ('h2','Qué es razonable que se cobre aparte'),P('Lo específico de tu negocio: usuarios o sedes adicionales, integraciones, complementos y funciones nuevas a la medida. Si lo básico viene incluido, lo extra no debería sentirse como un cobro escondido.'),
 ('h2','Preguntas para hacer antes de contratar'),L('¿Hay permanencia o costo de instalación?','¿Puedo cancelar cuando quiera?','¿Quién es dueño de mis datos y puedo exportarlos?','¿Hay un periodo de prueba sin cobro?','¿Qué pasa si quiero una función nueva?'),
 ('h2','La prueba gratis como filtro'),P('Un servicio que te deja usarlo un mes con tus clientes reales antes de pagar muestra confianza en lo que ofrece. Si no te sirve, cancelas y no pierdes nada.'),
 ('h2','Siguiente paso'),P('Aquí puedes ver los planes de Devans, lo que incluye cada uno y el listado de mejoras que se cobran aparte.')]),
]

PIMG={
 'menu-digital-qr-restaurante':('photo-1628611225356-badd4521f0cf','Código QR sobre una mesa, listo para escanear con el celular','John Tuesday','john_tuesday','5Csp9BCs1nM'),
 'recibir-pedidos-whatsapp-restaurante':('photo-1587310285959-d768493970b6','Persona sosteniendo un celular con la aplicación de WhatsApp abierta','Anton Be','antonbe21','JyBtwGFOe7g'),
 'agenda-online-barberia':('photo-1503951914875-452162b0f3f1','Barbero arreglando la barba de un cliente en una barbería','Allef Vinicius','seteph','IvQeAVeJULw'),
 'orden-de-servicio-taller':('photo-1702146713858-8e7d1cc29fe8','Mecánico trabajando bajo un vehículo en un taller','Tahamie Farooqui','tami171091','K5624F8cipE'),
 'vender-vehiculos-catalogo-online':('photo-1764013290175-2b76e9a00b2e','Vehículos exhibidos en una sala de ventas','Mubashir Shoukat','mubashir23','A-6ymDPGMbU'),
 'que-debe-tener-pagina-negocio-cali':('photo-1556741533-6e6a62bd8b49','Clienta pagando en el mostrador de una tienda pequeña','Christiann Koepke','christiannkoepke','dQyS2pMYtok'),
 'software-por-suscripcion-pequeno-negocio':('photo-1654119895136-6aad918f412c','Computador portátil abierto sobre una mesa de trabajo','Mike Meyers','mike_meyers','WPQF4r0JUcg'),
}
def pimg_url(pid,w,h=None): return f"https://images.unsplash.com/{pid}?auto=format&fit=crop&w={w}"+(f"&h={h}" if h else "")+"&q=80"
def pfig(slug):
    pid,alt,name,user,ph=PIMG[slug]
    ss=', '.join(f'{pimg_url(pid,w)} {w}w' for w in (640,960,1280,1600,2000))
    return f'''<figure class="pfig reveal"><img src="{pimg_url(pid,1600)}" srcset="{ss}" sizes="(min-width:1100px) 1040px, 100vw" alt="{alt}" width="1600" height="900" fetchpriority="high" decoding="async"><figcaption>Foto: <a href="https://unsplash.com/@{user}?utm_source=devans&utm_medium=referral">{name}</a> en <a href="https://unsplash.com/photos/{ph}?utm_source=devans&utm_medium=referral">Unsplash</a></figcaption></figure>'''
def post_body(items):
    out=''
    for it in items:
        if it[0]=='h2': out+=f'<h2>{it[1]}</h2>'
        elif it[0]=='p': out+=f'<p>{it[1]}</p>'
        else: out+='<ul>'+''.join(f'<li>{x}</li>' for x in it[1])+'</ul>'
    return out
def ld_post(p):
    u=SITE+'/blog-'+p['slug']+'.html'
    return {"@context":"https://schema.org","@graph":[{"@type":"BlogPosting","headline":p['title'],"description":p['desc'],"datePublished":"2026-12-17","dateModified":"2026-12-17","inLanguage":"es-CO","mainEntityOfPage":u,"url":u,"image":pimg_url(PIMG[p['slug']][0],1200,630),"author":{"@id":SITE+"/#evans"},"publisher":{"@id":SITE+"/#org"}},ORG,PERSON,{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Inicio","item":SITE+"/"},{"@type":"ListItem","position":2,"name":"Blog","item":SITE+"/blog.html"},{"@type":"ListItem","position":3,"name":p['title'],"item":u}]}]}
CTA_LINK={'menu':('Ver el menú digital','servicio-menu.html'),'agenda':('Ver la agenda con reservas','servicio-agenda.html'),'talleres':('Ver órdenes de servicio','servicio-talleres.html'),'catalogo':('Ver el catálogo','servicio-catalogo.html')}
for p in POSTS:
    ct,cu=CTA_LINK[p['k']]
    rel=''.join(f'<a class="btn btn-ghost" href="blog-{q["slug"]}.html">{q["title"]}</a>' for q in POSTS if q['slug']!=p['slug'] and q['k']==p['k'] or False)
    more=''.join(f'<a class="rel" href="blog-{q["slug"]}.html"><span>{q["cat"]}</span>{q["title"]}</a>' for q in [x for x in POSTS if x['slug']!=p['slug']][:3])
    msg=f'Hola Evans, leí tu artículo "{p["title"]}" y quiero conversar sobre mi negocio.'
    page=head(p['title']+' · Devans',p['desc'],'blog-'+p['slug']+'.html',ld_post(p),ogimg=pimg_url(PIMG[p['slug']][0],1200,630))+header()+f'''<main id="main"><article>
<section class="sh hero"><div class="wrap" style="grid-template-columns:1fr"><div style="max-width:760px">
<a class="crumb" href="blog.html">← Blog</a><br><span class="badge mute">{p['cat']}</span>
<h1 style="font-size:clamp(32px,4.4vw,52px)">{p['title']}</h1><p class="lede">{p['lede']}</p>
<p class="fine">Por Evans R. Mondragon · 17 de diciembre de 2026 · {p['min']} min de lectura</p></div></div></section>
<section class="sec" style="padding-top:0"><div class="wrap">{pfig(p["slug"])}<div class="post">{post_body(p['body'])}
<div class="postcta"><a class="btn btn-primary" href="{cu}">{ct}</a><a class="btn btn-ghost" href="precios.html">Ver planes y prueba gratis</a><a class="btn btn-ghost" href="{wa(msg)}">Hablemos por WhatsApp</a></div>
<h2 style="margin-top:48px">Sigue leyendo</h2><div class="rels">{more}</div></div></div></section></article>
</main>'''+footer()
    open('blog-'+p['slug']+'.html','w').write(page)
cards=''.join(f'<a class="card reveal" href="blog-{p["slug"]}.html" style="text-decoration:none"><img class="thumb" src="{pimg_url(PIMG[p["slug"]][0],700,467)}" alt="{PIMG[p["slug"]][1]}" width="700" height="467" loading="lazy" decoding="async"><div class="in"><span class="badge mute" style="align-self:flex-start">{p["cat"]}</span><h3>{p["title"]}</h3><p>{p["lede"]}</p><span class="fine">{p["min"]} min de lectura →</span></div></a>' for p in POSTS)
_d='Guías prácticas para pequeños negocios en Cali: menú digital, pedidos por WhatsApp, agendas, órdenes de servicio, catálogos y precios de software.'
ldb={"@context":"https://schema.org","@graph":[{"@type":"Blog","name":"Blog de Devans","url":SITE+"/blog.html","inLanguage":"es-CO","publisher":{"@id":SITE+"/#org"},"blogPost":[{"@type":"BlogPosting","headline":p['title'],"url":SITE+"/blog-"+p['slug']+".html"} for p in POSTS]},ORG,PERSON]}
page=head('Blog para pequeños negocios en Cali · Devans',_d,'blog.html',ldb)+header()+f'''<main id="main">
<section class="sh hero"><div class="wrap" style="grid-template-columns:1fr"><div style="max-width:720px"><span class="badge">Blog</span><h1 style="font-size:clamp(34px,4.6vw,56px)">Guías prácticas para tu negocio.</h1><p class="lede">Menú digital, pedidos por WhatsApp, agendas, órdenes de servicio y más, explicado sin rodeos y pensado para negocios de Cali.</p></div></div></section>
<section class="sec" style="padding-top:0"><div class="wrap"><div class="opt">{cards}</div></div></section>
<div style="height:60px"></div>
{contact('¿Tienes una duda sobre tu negocio?','Cuéntame qué quieres resolver y te respondo con una recomendación concreta.',msg='Hola Evans, vi tu blog en devans.online y tengo una duda sobre mi negocio.')}
</main>'''+footer()
open('blog.html','w').write(page)
print('blog built',len(POSTS))
