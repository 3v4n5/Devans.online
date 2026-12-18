(function(){
var d=document;
// ---- Configuración de la pasarela ----
// Cuando exista el enlace de suscripción de cada plan (Mercado Pago, ePayco, etc.), pégalo aquí.
// Clave: plan-ciclo (m = mensual, y = anual). Mientras esté vacío, el formulario confirma por WhatsApp.
var PAY={
 // 'inicio-m':'', 'inicio-y':'', 'negocio-m':'', 'negocio-y':'', 'pro-m':'', 'pro-y':''
};
var WA='573127921501';
var fmt=function(n){return '$'+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.')};
// ---- Toggle mensual / anual (precios.html) ----
var seg=d.querySelectorAll('[data-cycle]');
if(seg.length){
 var apply=function(c){
  seg.forEach(function(b){b.classList.toggle('on',b.getAttribute('data-cycle')===c)});
  d.querySelectorAll('.plan').forEach(function(p){
   var pr=p.querySelector('.price'),m=+pr.dataset.m,y=+pr.dataset.y;
   pr.querySelector('.amt').textContent=fmt(c==='y'?y:m);
   pr.querySelector('.per').textContent=c==='y'?'/año':'/mes';
   p.querySelector('[data-sub]').textContent=c==='y'?'1 mes gratis · luego '+fmt(y)+' al año (equivale a '+fmt(Math.round(y/12))+' al mes)':'1 mes gratis · luego '+fmt(m)+' al mes';
   var a=p.querySelector('[data-plan]');a.href='suscribirme.html?plan='+a.dataset.plan+'&ciclo='+c;
  });
 };
 seg.forEach(function(b){b.addEventListener('click',function(){apply(b.getAttribute('data-cycle'))})});
}
// ---- Formulario (suscribirme.html) ----
var f=d.getElementById('subform');
if(f&&window.PLANS){
 var q=new URLSearchParams(location.search);
 if(q.get('plan')&&PLANS[q.get('plan')])f.plan.value=q.get('plan');
 if(q.get('servicio'))f.servicio.value=q.get('servicio');
 if(q.get('ciclo')==='y')f.ciclo.value='y';
 var sum=function(){
  var p=PLANS[f.plan.value],c=f.ciclo.value;
  d.getElementById('s-plan').textContent='Plan '+p.name+(c==='y'?' · anual':' · mensual');
  d.getElementById('s-after').textContent=c==='y'?fmt(p.y)+' al año':fmt(p.m)+' al mes';
  d.getElementById('s-note').textContent=c==='y'?'Equivale a '+fmt(Math.round(p.y/12))+' al mes: pagas 10 meses en vez de 12.':'Sin permanencia: cancelas cuando quieras.';
 };
 f.addEventListener('change',sum);sum();
 f.addEventListener('submit',function(e){
  e.preventDefault();
  var err=d.getElementById('err'),v=function(n){return (f[n].value||'').trim()};
  var bad='';
  if(!v('nombre')||!v('negocio'))bad='Escribe tu nombre y el de tu negocio.';
  else if(v('whatsapp').replace(/\D/g,'').length<10)bad='Revisa tu número de WhatsApp (10 dígitos).';
  else if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('email')))bad='Revisa tu correo.';
  else if(!f.acepto.checked)bad='Debes aceptar los términos para continuar.';
  if(bad){err.textContent=bad;err.hidden=false;return}
  err.hidden=true;
  var key=f.plan.value+'-'+f.ciclo.value,url=PAY[key];
  if(url){location.href=url+(url.indexOf('?')>-1?'&':'?')+'payer_email='+encodeURIComponent(v('email'));return}
  var p=PLANS[f.plan.value],c=f.ciclo.value==='y'?'anual':'mensual',s=f.servicio.options[f.servicio.selectedIndex].text;
  var m='Hola Evans, quiero iniciar mi mes gratis.\nServicio: '+s+'\nPlan: '+p.name+' ('+c+')\nNegocio: '+v('negocio')+'\nNombre: '+v('nombre')+'\nCiudad: '+v('ciudad')+'\nCorreo: '+v('email')+'\nWhatsApp: '+v('whatsapp');
  location.href='https://wa.me/'+WA+'?text='+encodeURIComponent(m);
 });
}
})();
