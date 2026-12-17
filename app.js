/* =========================================================
   iParts.pe — lógica de la web (todas las páginas)
   1) Pega aquí la URL de tu Apps Script (termina en /exec).
      Vacía = vista previa con precios y stock de ejemplo.
   ========================================================= */
const API_URL = "https://script.google.com/macros/s/AKfycbzz01lBh4G0fu12EhxTXdc8D9gQgLrz_KJjAt_fHULSgTPIVE_5KRVAPGEDPbJXYO8gvg/exec";

/* Textos iniciales (se usan hasta que guardes otros desde el panel) */
const DEF = {
 "config": {
  "marca": "iParts.pe",
  "whatsapp": "51946526968",
  "correo": "",
  "horario": "",
  "instagram": "",
  "facebook": "",
  "tiktok": "",
  "ciudad": "Lima",
  "distritos": "Surco, La Molina, San Borja, San Miguel, San Isidro, Miraflores",
  "mostrar_precio": "SI",
  "portada_titulo": "Reparamos tu iPhone en tu casa",
  "portada_texto": "Pantallas, baterías y accesorios originales para Apple y gama alta. Elige tu modelo y toca la pieza que falla.",
  "pasos_titulo": "Así funciona",
  "p1t": "Cotizas",
  "p1d": "Eliges tu modelo y la falla. El precio aparece al instante.",
  "p2t": "Agendas",
  "p2d": "Nos envías la cotización por WhatsApp y coordinamos día y hora.",
  "p3t": "Vamos a tu casa",
  "p3d": "Llevamos el repuesto y reparamos el equipo donde estés.",
  "zona_titulo": "Atendemos a domicilio en",
  "zona_texto": "¿Estás en otro distrito? Escríbenos y te decimos si llegamos.",
  "dest_titulo": "Accesorios que sí duran",
  "cambio_titulo": "¿No es el modelo correcto? Lo cambiamos",
  "cambio_texto": "Si el accesorio que compraste no corresponde a tu equipo, escríbenos por WhatsApp y coordinamos el cambio.",
  "cierre_titulo": "¿Qué le pasó a tu celular?",
  "cierre_texto": "Cuéntanos la falla por WhatsApp o cotízala tú mismo.",
  "cot_titulo": "Cotiza tu reparación",
  "cot_texto": "Marca, modelo y falla. Puedes elegir más de una reparación.",
  "cot_nota": "Precio referencial. Lo confirmamos al revisar el equipo, antes de empezar.",
  "tienda_titulo": "Catálogo",
  "tienda_texto": "Accesorios y repuestos de calidad. Elige tu modelo y mira solo lo que es compatible.",
  "contacto_titulo": "Hablemos de tu equipo",
  "contacto_texto": "Déjanos los datos y abrimos WhatsApp con tu mensaje listo para enviar.",
  "faq_titulo": "Preguntas frecuentes",
  "pie_texto": "Reparación de celulares y accesorios premium, con atención a domicilio en Lima.",
  "pie_legal": "Servicio técnico independiente. iPhone y Apple son marcas de Apple Inc.; Galaxy y Samsung, de Samsung Electronics. Las demás marcas pertenecen a sus dueños. No somos un centro autorizado de esas marcas.",
  "seo_descripcion": "Reparación de iPhone y celulares de gama alta a domicilio en Lima: cambio de pantalla y batería, cargadores y accesorios originales. Cotiza al instante.",
  "color_acento": "#f2a33c",
  "color_fondo": "#17191c",
  "fuente": "Red Hat Display",
  "velocidad": "0.8",
  "dest_texto": "Cargadores, cables y baterías externas de marcas confiables, listos para tu modelo.",
  "compra_nota": "Haces tu pedido por WhatsApp y te confirmamos stock, entrega y forma de pago.",
  "m_inicio": "Inicio",
  "m_cotizador": "Cotizador",
  "m_tienda": "Catálogo",
  "m_contacto": "Contacto",
  "b_cotizar": "Cotizar reparación",
  "b_accesorios": "Ver catálogo",
  "b_todo": "Ver todo el catálogo",
  "b_cambio": "Pedir un cambio",
  "b_wsp": "Escribir por WhatsApp",
  "b_enviar": "Enviar por WhatsApp",
  "b_agregar": "Agregar",
  "b_comprar": "Comprar por WhatsApp",
  "modelos_titulo": "Modelos que reparamos",
  "rel_titulo": "También te puede servir",
  "secciones": "catalogo, pasos, distritos, cambio, cierre",
  "seo_t_inicio": "iParts.pe | Reparación de iPhone y gama alta a domicilio en Lima",
  "seo_t_cotizador": "Cotizador de reparación de iPhone y Samsung en Lima | iParts.pe",
  "seo_d_cotizador": "Cotiza al instante el cambio de pantalla, batería, cámara o puerto de carga de tu iPhone o Galaxy. Atención a domicilio en Lima y reserva por WhatsApp.",
  "seo_t_tienda": "Cargadores, cables y accesorios para iPhone y Samsung en Lima | iParts.pe",
  "seo_d_tienda": "Catálogo de cargadores rápidos, cables, baterías externas y repuestos para iPhone y Galaxy. Filtra por tu modelo, revisa el stock y pide por WhatsApp.",
  "seo_t_contacto": "Contacto y atención a domicilio en Lima | iParts.pe",
  "seo_d_contacto": "Escríbenos por WhatsApp para reparar tu iPhone o Galaxy a domicilio en Surco, La Molina, San Borja, San Miguel, San Isidro y Miraflores.",
  "moto": "SI",
  "animaciones": "SI"
 },
 "faq": [
  {
   "pregunta": "¿Reparan a domicilio?",
   "respuesta": "Sí. Vamos a Surco, La Molina, San Borja, San Miguel, San Isidro y Miraflores. Si estás en otro distrito, escríbenos para confirmarlo."
  },
  {
   "pregunta": "¿El precio del cotizador es el final?",
   "respuesta": "Es un precio referencial. Revisamos el equipo antes de empezar y te confirmamos el monto. Si hay otra falla, tú decides si seguimos."
  },
  {
   "pregunta": "¿Puedo cambiar un accesorio que compré?",
   "respuesta": "Sí. Si no corresponde a tu modelo, escríbenos por WhatsApp y coordinamos el cambio."
  },
  {
   "pregunta": "¿Qué hago antes de entregar mi celular?",
   "respuesta": "Haz una copia de seguridad de tus fotos y contactos, y ten a la mano tu código de desbloqueo para probar el equipo contigo al terminar."
  },
  {
   "pregunta": "Mi modelo no aparece, ¿lo reparan?",
   "respuesta": "Escríbenos con la marca y el modelo. Te respondemos si conseguimos el repuesto y cuánto costaría."
  }
 ]
};

/* Datos de EJEMPLO: solo se ven mientras API_URL está vacía */
const DEMO = (() => {
  const fallas = ["Pantalla", "Batería", "Puerto de carga", "Cámara", "Tapa trasera", "No enciende"];
  const A = ["iPhone 11", "iPhone 11 Pro", "iPhone 11 Pro Max", "iPhone 12 mini", "iPhone 12", "iPhone 12 Pro", "iPhone 12 Pro Max", "iPhone 13 mini", "iPhone 13", "iPhone 13 Pro", "iPhone 13 Pro Max", "iPhone 14", "iPhone 14 Plus", "iPhone 14 Pro", "iPhone 14 Pro Max", "iPhone 15", "iPhone 15 Plus", "iPhone 15 Pro", "iPhone 15 Pro Max", "iPhone 16e", "iPhone 16", "iPhone 16 Plus", "iPhone 16 Pro", "iPhone 16 Pro Max", "iPhone 17", "iPhone 17 Pro", "iPhone 17 Pro Max"];
  const S = ["Galaxy S22", "Galaxy S22 Ultra", "Galaxy S23", "Galaxy S23 Ultra", "Galaxy S24", "Galaxy S24 Ultra", "Galaxy S25", "Galaxy S25 Ultra"];
  const r = n => Math.round(n / 10) * 10;
  const fila = marca => modelo => {
    const g = +modelo.match(/\d+/)[0] - (marca === "Apple" ? 10 : 20), k = 1 + g * .24 + (/Pro|Ultra/.test(modelo) ? .5 : 0) + (/Max|Plus/.test(modelo) ? .2 : 0);
    return { marca, modelo, mostrar: true, precios: { "Pantalla": r(230 * k), "Batería": r(105 * k), "Puerto de carga": r(95 * k), "Cámara": r(150 * k), "Tapa trasera": r(110 * k), "No enciende": "" } };
  };
  const p = (id, marca, nombre, categoria, modelos, precio, antes, stock, destacado, descripcion, specs) => ({ id, marca, nombre, categoria, modelos, precio, antes, stock, destacado, descripcion, specs, imagenes: "", mostrar: true });
  return {
    precios: { fallas, modelos: [...A.map(fila("Apple")), ...S.map(fila("Samsung"))] },
    productos: [
      p("ugreen-nexode-65w-3-puertos", "UGREEN", "Cargador Nexode 65 W GaN, 3 puertos", "Cargadores", "Todos", 189, 219, 6, true, "Carga el celular, la tablet y la laptop con un solo adaptador. Reparte la potencia entre los equipos que conectes.", "Potencia máxima: 65 W\nPuertos: 2 USB-C y 1 USB-A\nTecnología: GaN\nIncluye: Cargador, sin cable"),
      p("ugreen-magflow-10000-qi2-25w", "UGREEN", "Batería magnética MagFlow 10000 mAh", "Baterías externas", "iPhone 12*, iPhone 13*, iPhone 14*, iPhone 15*, iPhone 16*, iPhone 17*", 299, "", 3, true, "Se pega a la espalda del iPhone y carga sin cable. También trae un cable USB-C integrado que sirve de correa.", "Capacidad: 10000 mAh\nCarga inalámbrica: Qi2, hasta 25 W\nCable integrado: USB-C, hasta 30 W\nEquipos a la vez: 3"),
      p("ugreen-nexode-pro-65w-slim", "UGREEN", "Cargador Nexode Pro 65 W ultradelgado", "Cargadores", "Todos", 229, "", 4, true, "La misma potencia en un cuerpo plano que entra en cualquier bolsillo y no tapa el tomacorriente de al lado.", "Potencia máxima: 65 W\nPuertos: 2 USB-C y 1 USB-A\nGrosor: 14,5 mm\nTecnología: GaN"),
      p("ugreen-cable-usb-c-100w-1m", "UGREEN", "Cable USB-C a USB-C de 100 W, 1 m", "Cables", "iPhone 15*, iPhone 16*, iPhone 16e, iPhone 17*, Galaxy S22*, Galaxy S23*, Galaxy S24*, Galaxy S25*", 49, "", 14, true, "Para carga rápida de celulares, tablets y laptops con puerto USB-C.", "Potencia máxima: 100 W\nLargo: 1 m\nConectores: USB-C a USB-C"),
      p("ugreen-magflow-air-10000", "UGREEN", "Batería magnética MagFlow Air 10000 mAh", "Baterías externas", "iPhone 12*, iPhone 13*, iPhone 14*, iPhone 15*, iPhone 16*, iPhone 17*", 249, "", 2, false, "Más delgada, para llevarla pegada al celular todo el día.", "Capacidad: 10000 mAh\nCarga inalámbrica: Qi2, hasta 15 W\nCable integrado: USB-C, hasta 30 W\nGrosor: 13,9 mm"),
      p("bateria-iphone-13", "", "Batería para iPhone 13", "Repuestos", "iPhone 13", 180, "", 5, false, "Batería de reemplazo con adhesivo incluido. Podemos instalarla en tu casa.", "Incluye: Batería y adhesivo\nInstalación: Opcional, a domicilio"),
      p("pantalla-oled-iphone-14-pro", "", "Pantalla OLED para iPhone 14 Pro", "Repuestos", "iPhone 14 Pro", 690, "", 2, false, "Repuesto de pantalla completo. Podemos instalarlo en tu casa.", "Tipo: OLED\nInstalación: Opcional, a domicilio"),
      p("vidrio-templado-iphone-16", "", "Vidrio templado para iPhone 16", "Protectores", "iPhone 16", 39, "", 0, false, "Protector de pantalla con guía de colocación.", "Incluye: Vidrio y guía de colocación")]
  };
})();

{
/* ---------- utilidades ---------- */
const $ = id => document.getElementById(id);
const $$ = s => [...document.querySelectorAll(s)];
const PAG = document.body.dataset.page;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const copia = o => JSON.parse(JSON.stringify(o));
const slug = s => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\+/g, " plus").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const alm = t => ({ get: k => { try { return t().getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { t().setItem(k, v); } catch (e) {} }, del: k => { try { t().removeItem(k); } catch (e) {} } });
const ss = alm(() => sessionStorage), ls = alm(() => localStorage);
const lista = s => String(s ?? "").split(/[,;\n]+/).map(x => x.trim()).filter(Boolean);
const si = v => !(v === false || /^(no|false|0)$/i.test(String(v ?? "").trim()));
/* Acepta 480, "S/ 480", "1,200", "1.200,50"… Vacío o texto = sin precio */
function num(v) {
  if (typeof v === "number") return isFinite(v) ? v : null;
  let t = String(v ?? "").replace(/s\/\.?/i, "").replace(/\s/g, "");
  if (!/^\d[\d.,]*$/.test(t)) return null;
  const m = t.match(/[.,](\d{1,2})$/);
  t = m ? t.slice(0, -m[0].length).replace(/[.,]/g, "") + "." + m[1] : t.replace(/[.,]/g, "");
  return +t;
}
const soles = n => "S/ " + n.toLocaleString("es-PE", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
/* Animaciones: se ven siempre, aunque Windows o el celular tengan apagados los efectos (se cambia en el panel, Diseño).
   El visitante puede pausarlas con el enlace del pie de página; su elección queda guardada en su equipo */
const reduce = (() => {
  let mov, siempre = "SI";
  try { mov = localStorage.getItem("ip_mov"); siempre = JSON.parse(localStorage.getItem("iparts_datos_v1")).config.animaciones ?? "SI"; } catch (e) {}
  return mov === "no" || mov !== "si" && !/^s/i.test(siempre) && matchMedia("(prefers-reduced-motion: reduce)").matches;
})();
document.documentElement.classList.toggle("quieto", reduce);
const vel = () => Math.min(2, Math.max(.4, +D.config.velocidad || .8));
function fundido(el, cambiar) {           // cambia un bloque con un fundido, sin saltos
  if (!el || !el.animate) return cambiar();
  const a = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180 / vel(), easing: "ease-in", fill: "forwards" });
  a.onfinish = () => { cambiar(); a.cancel(); el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380 / vel(), easing: "ease-out" }); };
}
function urlImg(u, w = 900) {
  u = String(u || "").trim();
  const m = /^[\w-]{25,}$/.test(u) ? [0, u] : u.match(/drive\.google\.com\/.*(?:\/d\/|[?&]id=)([\w-]{25,})/);
  return m ? `https://drive.google.com/thumbnail?id=${m[1]}&sz=w${w}` : /^(https:|data:image\/)/.test(u) ? u : "";
}
const fotosDe = p => (Array.isArray(p.imagenes) ? p.imagenes : /^data:/.test(p.imagenes) ? [p.imagenes] : String(p.imagenes || "").split(/[\s,;]+/)).filter(u => urlImg(u));

/* ---------- mascota: el logo con gestos ---------- */
const N0={k:1,ab:0,l:1,r:1,dx:0,rot:0,y:0,esc:1,g:0,llora:0,bi:-30,bd:-30,cv:0,cg:0,cb:0,rj:1,bl:0,fo:0,fl:0,sc:0,gi:0,rb:0,ap:0};
// cv/cg: carga y nivel, cb: cable, rj: raja, bl: visión doble, fo: enfoque, fl: flash, sc: brillo que repara, gi: giro, rb: raja de atrás, ap: pantalla apagada
let uid=0;
const mix=(a,b,u)=>'rgb('+[0,2,4].map(i=>Math.round(parseInt(a.substr(i+1,2),16)*(1-u)+parseInt(b.substr(i+1,2),16)*u)).join()+')';
function cel(p,t,op={}){
  const v={...N0,...p},id=op.id||'c'+(uid++),noche=t==='noche',g=v.g,T=noche?mix('#fff6e6','#9aa3ad',g):mix('#2b2017','#8a939d',v.ap),n=x=>(+x).toFixed(2);
  const s1=noche?mix('#23282e','#1b1e22',g):mix('#ffc670','#98a1ab',g),s2=noche?mix('#121417','#121417',g):mix('#f2a33c','#7c8590',g);
  const ojo=(cx,o)=>{const x=cx+v.dx;
    if(o<.28)return `<path d="M${n(x-6)} 50.500Q${n(x)} ${g>.5||v.ap>.5?55:43.5} ${n(x+6)} 50.500" fill="none" stroke="${T}" stroke-width="3.200" stroke-linecap="round"/>`;
    const ry=7.4*Math.min(o,1.12),b=noche?'#121417':'#fff';
    return `<ellipse cx="${n(x)}" cy="48.500" rx="5.900" ry="${n(ry)}" fill="${T}"/><circle cx="${n(x-1.9+v.dx*.12)}" cy="${n(48.5-ry*.38)}" r="${n(2.2*Math.min(1,o))}" fill="${b}"/><circle cx="${n(x+2+v.dx*.12)}" cy="${n(48.5+ry*.4)}" r="1.100" fill="${b}" opacity=".85"/>`};
  const cejas=g>.3?`<path d="M${33+v.dx} 40.500 41.500 36.500M${67+v.dx} 40.500 58.500 36.500" stroke="${T}" stroke-width="2.400" stroke-linecap="round" opacity="${n(g)}"/>`:'';
  const c=50+v.dx,boca=v.ab>.15?`<path d="M${n(c-6.5)} 58.500H${n(c+6.5)}Q${n(c+6)} ${n(58.5+10*v.ab)} ${n(c)} ${n(58.5+10*v.ab)}T${n(c-6.5)} 58.500z" fill="${T}" stroke="${T}" stroke-width="1.600" stroke-linejoin="round"/><ellipse cx="${n(c)}" cy="${n(57.6+9*v.ab)}" rx="3.200" ry="${n(2*v.ab)}" fill="#f0776a"/>`
    :`<path d="M${n(c-5.5)} ${n(61-1.8*v.k)}Q${n(c)} ${n(61+6.2*v.k)} ${n(c+5.5)} ${n(61-1.8*v.k)}" fill="none" stroke="${T}" stroke-width="3.200" stroke-linecap="round"/>`;
  const ch=`<g fill="${noche?'#f2a33c':'#ee6f57'}" opacity="${n((noche?.9:.55)*(1-g)*(1-v.ap))}"><ellipse cx="${n(31.8+v.dx*.6)}" cy="59.500" rx="4.300" ry="2.700"/><ellipse cx="${n(68.2+v.dx*.6)}" cy="59.500" rx="4.300" ry="2.700"/></g>`;
  const raja=g*v.rj>.05?`<g opacity="${n(g*v.rj)}" fill="none" stroke="#fff" stroke-linejoin="round"><path d="M74 14 63 24 66 32 55 38M63 24 52 20M66 32 73.500 37M63 24 60 12" stroke-width="1.500"/></g>`:'';
  const gota=v.llora>0?`<path transform="translate(${n(33+v.dx)} ${n(57+9*v.llora)})" d="M0-4C3 0 3 3.500 0 3.500S-3 0 0-4z" fill="#8fd0f5" opacity="${n(1-Math.max(0,v.llora-.6)*2.5)}"/>`:'';
  const M=op.borde||0, met=`<linearGradient id="${id}m" x1="0" x2="1"><stop offset="0" stop-color="#aab2bb"/><stop offset=".18" stop-color="#f4f6f8"/><stop offset=".82" stop-color="#d5dade"/><stop offset="1" stop-color="#8f98a2"/></linearGradient><linearGradient id="${id}s" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></linearGradient><clipPath id="${id}c"><rect x="26.500" y="4.500" width="47" height="95" rx="10.500"/></clipPath>`;
  const brazo=(x,a,d)=>`<g transform="translate(${x} 64) rotate(${n(-d*a)})"><path d="M0 0Q${d*9} 3 ${d*15} 0" fill="none" stroke="#aab2bb" stroke-width="5" stroke-linecap="round"/><circle cx="${d*16}" cy="-.5" r="4.200" fill="#e6eaed"/></g>`;
  const pies=v.brazos?`<g transform="translate(0 ${n(v.y)})"><g fill="#aab2bb"><rect x="35" y="101" width="6" height="10" rx="3"/><rect x="59" y="101" width="6" height="10" rx="3"/></g><g fill="#e6eaed"><rect x="30.500" y="108" width="13" height="6.500" rx="3.200"/><rect x="56.500" y="108" width="13" height="6.500" rx="3.200"/></g></g>`:'';
  const base=v.brazos?114:104;
  const nv=v.cg<.5?mix('#e5484d','#f2a33c',v.cg*2):mix('#f2a33c','#3fbf74',v.cg*2-1),ny=99.5-95*v.cg;
  const carga=v.cv>.02?`<g opacity="${n(v.cv)}"><rect x="26" y="${n(ny)}" width="48" height="100" fill="${nv}"/><path d="M26 ${n(ny)}q12-3 24 0t24 0v3H26z" fill="#fff" opacity=".35"/><path d="M52.500 70 44 81.500h5L47.500 90 56 78.500h-5z" fill="#fff"/></g>`:'';
  const cabl=v.brazos&&v.cb>.02?`<g transform="translate(0 ${n((1-v.cb)*13)})" opacity="${n(Math.min(1,v.cb*1.5))}"><path d="M50 112v3q0 9 12 9H140" fill="none" stroke="#dfe3e7" stroke-width="4" stroke-linecap="round"/><rect x="45" y="104.500" width="10" height="9" rx="2.500" fill="#f2a33c"/>${v.cg>.02&&v.cg<.99?[0,1,2].map(i=>{const q=124-((v.cg*150+i*28)%84);return `<circle cx="${n(Math.max(62,q))}" cy="124" r="2.600" fill="${nv}"/>`}).join(''):''}</g>`:'';
  const brilla=v.sc>.01&&v.sc<.99?`<path transform="translate(0 ${n(-40+150*v.sc)})" d="M20 18 80-4V10L20 32z" fill="#fff" opacity=".85"/><path transform="translate(0 ${n(-40+150*v.sc)})" d="M20 37 80 15V18L20 40z" fill="#fff" opacity=".6"/>`:'';
  const q=n(22-5*v.fo),Q=v.fo>.9?'#3fbf74':'#fff',enf=v.fo>.02?`<g transform="translate(50 53)" fill="none" stroke="${Q}" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" opacity="${n(Math.min(1,v.fo*2))}"><path d="M-${q}-10V-${q}H-10M10-${q}H${q}V-10M${q} 10V${q}H10M-10 ${q}H-${q}V10"/></g>`:'';
  const flash=v.fl>.02?`<g opacity="${n(v.fl)}"><rect x="26.500" y="4.500" width="47" height="95" rx="10.500" fill="#fff" opacity=".9"/><g transform="translate(55.300 11.200) scale(${n(.5+v.fl)})" fill="#fff"><path d="M0-26 3-3 26 0 3 3 0 26-3 3-26 0-3-3z"/><circle r="8"/></g></g>`:'';
  const giro=Math.abs(Math.cos(v.gi*Math.PI)),atras=v.gi>.5?`<linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc670"/><stop offset="1" stop-color="#e08e27"/></linearGradient><rect x="24" y="2.300" width="52" height="99.400" rx="13" fill="url(#${id}b)"/><g clip-path="url(#${id}c)">${v.rb>.03?`<g opacity="${n(v.rb)}" fill="none" stroke="#5a3508" stroke-width="1.500" stroke-linejoin="round"><path d="M28 92 41 80 38 69 52 60 49 48M41 80 55 85 62 97M52 60 66 64 73 58"/></g>`:''}${brilla}</g><rect x="28" y="7" width="25" height="26" rx="7.500" fill="#c87a1c"/><g fill="#14171a" stroke="#f4f6f8" stroke-width="1.200"><circle cx="35" cy="14.500" r="4.300"/><circle cx="35" cy="25.500" r="4.300"/><circle cx="46" cy="20" r="4.300"/></g>`:'';
  return `<defs>${met}</defs>${cabl}${pies}<g transform="translate(50 ${n(base===114?104+v.y:104+v.y)}) rotate(${n(v.rot)}) scale(${n(2-v.esc)} ${n(v.esc)}) translate(-50 -104)">${v.brazos?brazo(23,v.bi,-1)+brazo(77,v.bd,1):''}
  <g transform="translate(50 0) scale(${n(Math.max(.04,giro))} 1) translate(-50 0)"><g fill="#8f98a2"><rect x="19.700" y="25" width="4" height="9" rx="1.500"/><rect x="19.700" y="37" width="4" height="9" rx="1.500"/><rect x="76.300" y="30" width="4" height="14" rx="1.500"/></g>
  <rect x="21.500" y="0" width="57" height="104" rx="15" fill="url(#${id}m)"/><rect x="24" y="2.300" width="52" height="99.400" rx="13" fill="#0c0d0f"/><rect x="26.500" y="4.500" width="47" height="95" rx="10.500" fill="url(#${id}s)"/>
  <g clip-path="url(#${id}c)"><path d="M26 4H52L30 60H26z" fill="#fff" opacity="${noche?.05:.16}"/>${carga}${raja}${v.ap>.02?`<rect x="26" y="4" width="48" height="96" fill="#0d0e10" opacity="${n(v.ap)}"/>`:''}${brilla}</g>
  <rect x="41.500" y="8.500" width="17" height="5.400" rx="2.700" fill="#0c0d0f"/><circle cx="55.300" cy="11.200" r="1.100" fill="#3c4b5c"/><rect x="42" y="94" width="16" height="1.900" rx="1" fill="${noche?'#fff6e6':'#2b2017'}" opacity=".55"/>
  ${v.gi>.5?atras:`${ch}${v.bl>.03?`<g opacity=".5" transform="translate(${n(-4*v.bl)} 0)">${cejas}${ojo(39,v.l)}${ojo(61,v.r)}${boca}</g><g opacity=".5" transform="translate(${n(4*v.bl)} ${n(1.5*v.bl)})">${ojo(39,v.l)}${ojo(61,v.r)}${boca}</g>`:`${cejas}${ojo(39,v.l)}${ojo(61,v.r)}${boca}`}${gota}${enf}${flash}`}</g></g>`;
}

const TR = { k: -1, g: 1, l: .8, r: .8, llora: .45, bi: -62, bd: -62 };
const POSE = {
  guino: { r: 0, bd: 45 }, normal: {}, cierra: { l: .1, r: .1 }, izq: { dx: -3 }, der: { dx: 3 }, saluda: { r: 0, bd: 20 },
  triste: TR, tristeA: { ...TR, rot: -5 }, tristeB: { ...TR, rot: 4 },
  vacio: { ...TR, rj: 0, llora: 0, cv: 1, cg: .06 }, enchufa: { ...TR, rj: 0, llora: 0, l: 1.05, r: 1.05, cv: 1, cg: .06, cb: 1 },
  mitad: { k: .1, g: .6, rj: 0, cv: 1, cg: .5, cb: 1, bi: -45, bd: -45 }, lleno: { k: 1, g: 0, rj: 0, cv: 1, cg: 1, cb: 1 }, revive: { rj: 0, ab: 1, y: -15, esc: 1.05, l: 1.1, r: 1.1, bi: 55, bd: 55, cv: .5, cg: 1 },
  rota: { ...TR, llora: 0 }, rotaA: { ...TR, llora: .2, rot: -5 }, rotaB: { ...TR, llora: .4, rot: 4 }, barre: { k: .2, g: .35, rj: .15, sc: 1 }, nueva: { k: 1 },
  doble: { k: -.5, rj: 0, g: .25, bl: 1, bi: -50, bd: -50 }, dobleA: { k: -.5, rj: 0, g: .25, bl: .5, dx: -2 }, enfoca: { k: .5, fo: .6, bl: .35 }, nitido: { k: 1, fo: 1, bi: 20, bd: 35 }, flash: { k: 1, fo: 1, fl: 1, ab: .6, bi: 20, bd: 35 },
  lejos: { ...TR, rj: 0, llora: 0, cb: .35 }, choca: { ...TR, rj: 0, llora: 0, cb: .72, rot: 2 }, entra: { k: .3, g: .7, rj: 0, cb: 1, cv: 1, cg: .1 },
  gira: { k: -.6, gi: 1, rb: 1, bi: -50, bd: -50 }, giraA: { gi: 1, rb: 1, rot: -4, bi: -50, bd: -50 }, giraB: { gi: 1, rb: 1, rot: 4, bi: -50, bd: -50 }, pule: { gi: 1, rb: 0, sc: 1 }, pulida: { gi: 1 },
  apagado: { k: 0, l: .1, r: .1, ap: 1, bi: -62, bd: -62, y: 1 }, chispea: { k: 0, l: .5, r: .5, ap: .35, bi: -62, bd: -62 }, prende: { k: .6, ap: 0 },
  baja: { esc: .92, ab: .6, bi: -50, bd: -50 }, salta: { ab: 1, y: -15, esc: 1.05, l: 1.1, r: 1.1, bi: 55, bd: 55 }, feliz: { ab: 1, bi: 30, bd: 30 }
};
const SEC = {   // cada paso: [gesto, duración del cambio, pausa]
  vida: [["guino", 0, 2600], ["normal", 180, 900], ["izq", 260, 500], ["der", 360, 500], ["normal", 260, 700], ["cierra", 90, 40], ["normal", 110, 900], ["guino", 190, 2800]],
  historia: [["guino", 0, 300], ["saluda", 200, 0], ["guino", 200, 0], ["saluda", 200, 0], ["guino", 200, 400], ["normal", 180, 500], ["triste", 320, 150], ["tristeA", 220, 0], ["tristeB", 240, 0], ["tristeA", 240, 0], ["tristeB", 240, 0], ["triste", 220, 900], ["baja", 150, 0], ["salta", 260, 0], ["feliz", 250, 1100], ["cierra", 90, 40], ["normal", 110, 600], ["guino", 190, 600]],
  festeja: [["baja", 120, 0], ["salta", 230, 0], ["feliz", 240, 900], ["guino", 190, 1400]],
  falla: [["triste", 280, 0], ["tristeA", 150, 0], ["tristeB", 180, 0], ["tristeA", 180, 0], ["triste", 150, 900], ["baja", 130, 0], ["salta", 240, 0], ["feliz", 240, 900]],
  carga: [["vacio", 320, 550], ["enchufa", 300, 250], ["mitad", 800, 0], ["lleno", 800, 250], ["revive", 260, 0], ["feliz", 260, 1000], ["guino", 190, 1300]],
  pantalla: [["rota", 240, 200], ["rotaA", 160, 0], ["rotaB", 180, 0], ["rotaA", 180, 0], ["rota", 150, 400], ["barre", 750, 0], ["nueva", 0, 120], ["baja", 130, 0], ["salta", 240, 0], ["feliz", 240, 900], ["guino", 190, 1300]],
  camara: [["doble", 300, 450], ["dobleA", 260, 100], ["doble", 260, 300], ["enfoca", 450, 100], ["nitido", 380, 350], ["flash", 90, 60], ["nitido", 320, 200], ["feliz", 220, 900], ["guino", 190, 1300]],
  puerto: [["lejos", 320, 150], ["choca", 170, 60], ["lejos", 200, 150], ["choca", 170, 60], ["lejos", 200, 350], ["entra", 280, 100], ["lleno", 900, 200], ["revive", 260, 0], ["feliz", 260, 900], ["guino", 190, 1300]],
  tapa: [["gira", 520, 250], ["giraA", 150, 0], ["giraB", 180, 0], ["giraA", 180, 0], ["gira", 140, 250], ["pule", 750, 0], ["pulida", 0, 350], ["normal", 520, 60], ["feliz", 220, 900], ["guino", 190, 1300]],
  enciende: [["apagado", 350, 800], ["chispea", 70, 60], ["apagado", 90, 350], ["chispea", 70, 90], ["apagado", 80, 250], ["prende", 220, 120], ["baja", 130, 0], ["salta", 240, 0], ["feliz", 240, 900], ["guino", 190, 1300]],
  atento: [["normal", 260, 1600], ["cierra", 90, 40], ["normal", 110, 2600], ["izq", 260, 900], ["normal", 260, 1400]],
  saluda: [["normal", 0, 60], ["guino", 190, 60], ["saluda", 190, 0], ["guino", 190, 5000]], apagado: [["triste", 0, 2600], ["cierra", 120, 60], ["triste", 160, 1800]]
};
function mascota(svg) {
  const de = n => ({ ...N0, ...POSE[n] }), brazos = "brazos" in svg.dataset, id = svg.dataset.id + "v";
  let v = de(svg.dataset.pose), turno = 0;
  const pinta = () => svg.innerHTML = cel({ ...v, ...(reduce ? { rot: 0, y: 0, esc: 1 } : {}), brazos }, "ambar", { id });
  const ir = (n, ms, t) => new Promise(ok => {
    const a = v, b = de(n), t0 = performance.now(); if (!ms || reduce) { v = b; pinta(); return ok(); }
    const paso = ahora => {
      if (t !== turno) return ok();
      const u = Math.min(1, Math.max(0, (ahora - t0) / ms)), s = u * u * (3 - 2 * u); v = {}; for (const c in N0) v[c] = a[c] + (b[c] - a[c]) * s;
      pinta(); u < 1 ? requestAnimationFrame(paso) : ok();
    }; requestAnimationFrame(paso);
  });
  return async (sec, sigue) => {        // sigue: secuencia que queda en bucle al terminar
    const t = ++turno; let lista = SEC[sec];
    for (;;) {
      for (const [n, ms, pausa] of lista) { await ir(n, ms / (.5 + vel() * .625), t); if (t !== turno) return; if (pausa) await new Promise(r => setTimeout(r, pausa)); if (t !== turno) return; }
      if (!sigue || reduce) return; lista = SEC[sigue];
    }
  };
}
/* Qué historia cuenta cada falla, según su nombre. Una falla nueva usa la general */
const historiaDe = f => { const s = slug(f); return /pantalla|vidrio|display/.test(s) ? "pantalla" : /bater/.test(s) ? "carga" : /camara|lente/.test(s) ? "camara" : /puerto|pin|carga/.test(s) ? "puerto" : /tapa|trasera|carcasa/.test(s) ? "tapa" : /enciende|prende|placa/.test(s) ? "enciende" : "falla"; };
const mascotas = new Map();
const gesto = (sel, sec, sigue) => $$(sel).forEach(x => { if (!mascotas.has(x)) mascotas.set(x, mascota(x)); mascotas.get(x)(sec, sigue); });

/* ---------- moto de delivery: pasea por la barra superior, entre el logo y "Pedido" ---------- */
const dibujoMoto = v => `<g class="m-cuerpo">
  <path d="M30 78C30 62 44 58 60 60H74L84 78H104L114 44" fill="none" stroke="#8a939d" stroke-width="5" stroke-linejoin="round"/>
  <g transform="translate(78 78) rotate(-3) scale(.66) translate(-50 -104)">${cel({ ...v }, "ambar", { id: "mt" })}</g>
  <g transform="translate(78 78) rotate(-3) scale(.66) translate(-50 -104)"><path d="M18.500 17C17-9 33-16 50-16S83-9 81.500 17Z" fill="#f4f6f8" stroke="#8a939d" stroke-width="2"/><path d="M45-16h10V17H45z" fill="#e5484d"/><path d="M17 15H88q3 0 3 3.500T88 22H17z" fill="#3a4048"/></g>
  <path d="M18 80C16 62 30 56 46 58H62Q70 58 72 66L75 76H100L110 50 122 54 116 84Q115 90 108 90H36Q20 92 18 80Z" fill="#f4f6f8"/><path d="M22 80C21 68 32 62 46 64H60Q66 64 67.500 70L70 80Z" fill="#e5484d"/><path d="M75 80H103V86H75z" fill="#aab2bb"/>
  <path d="M112 52 106 34 98 31" fill="none" stroke="#59616b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M92 54Q99 44 101 34" fill="none" stroke="#e6eaed" stroke-width="5.500" stroke-linecap="round"/><circle cx="101.500" cy="33" r="4.600" fill="#fff"/>
  <path d="M116 46q10 1 9 10l-10-2z" fill="#ffd98a"/>
  <g class="m-caja"><rect x="2" y="20" width="46" height="38" rx="6" fill="#f2a33c"/><path d="M2 32h46" stroke="#c87a1c" stroke-width="2.500"/><path d="M27 34 18 47h6l-2 9 9-13h-6z" fill="#fff"/><path d="M12 58h28v4H12z" fill="#59616b"/></g></g>
  <g class="m-rueda" style="transform-origin:34px 90px"><circle cx="34" cy="90" r="12" fill="#0d0e10" stroke="#8a939d" stroke-width="5"/><path d="M34 81v18M25 90h18" stroke="#59616b" stroke-width="2.500"/></g><g class="m-rueda" style="transform-origin:112px 90px"><circle cx="112" cy="90" r="12" fill="#0d0e10" stroke="#8a939d" stroke-width="5"/><path d="M112 81v18M103 90h18" stroke="#59616b" stroke-width="2.500"/></g>`;
function iniciarMoto() {
  const cab = $("cabecera"), esp = ms => new Promise(r => setTimeout(r, ms)), azar = (a, b) => a + Math.random() * (b - a);
  const pista = document.createElement("div"); pista.className = "pista"; pista.setAttribute("aria-hidden", "true");
  pista.innerHTML = `<div class="moto"><span class="m-letrero"></span><svg viewBox="-2 -10 130 114">${dibujoMoto({})}</svg><i class="humo"></i><i class="humo"></i></div>`; cab.append(pista);
  const el = pista.firstChild, svg = el.querySelector("svg"), letrero = el.querySelector(".m-letrero"), ruedas = el.querySelectorAll(".m-rueda"), enlaces = $$("#menu a"), ped = document.querySelector(".pedido-btn");
  let x = 0, mira = 1, giro = 0;
  const chica = () => innerWidth <= 860, ancho = () => svg.getBoundingClientRect().width || 57;
  const fin = e => e.getBoundingClientRect();
  const zona = () => { const L = fin(cab.querySelector(".logo")), P = fin(ped); return chica() ? { a: L.left, b: P.left - ancho() * .2, pedido: P.left + P.width / 2 - ancho() * .8 } : { a: L.right + 12, b: Math.max(L.right + 12, fin(enlaces[0]).left - ancho() - 24), pedido: P.left - ancho() - 4 }; };
  const pon = () => {
    el.style.transform = `translateX(${x.toFixed(1)}px)`; svg.style.transform = `scaleX(${mira})`;
    ruedas.forEach(r => r.style.transform = `rotate(${giro.toFixed(0)}deg)`);
    if (!chica()) enlaces.forEach(a => { const r = a.getBoundingClientRect(); a.classList.toggle("salta", x + ancho() > r.left - 6 && x < r.right + 6); });   // los enlaces se hacen a un lado
  };
  const va = (hasta, v = 120) => new Promise(ok => {
    const de = x, d = hasta - de; if (Math.abs(d) < 4) return ok(); mira = d > 0 ? 1 : -1; el.classList.add("anda");
    const t = Math.max(500, Math.abs(d) / (v * vel() / .8) * 1000), t0 = performance.now();
    const paso = n => { const u = Math.min(1, Math.max(0, (n - t0) / t)), s = u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2, nx = de + d * s; giro += (nx - x) * mira * 5; x = nx; pon(); u < 1 ? requestAnimationFrame(paso) : (el.classList.remove("anda"), ok()); };
    requestAnimationFrame(paso);
  });
  const cara = p => { const g = el.querySelector(".m-cuerpo"); if (g) g.outerHTML = dibujoMoto(p).split('<g class="m-rueda"')[0]; };
  const dice = async (txt, ms) => { letrero.textContent = txt; const z = zona(), cabe = letrero.offsetWidth + 14; if (!chica() && Math.max(x - z.a, z.b - x) < cabe) return; const der = chica() ? x < innerWidth / 2 - 40 : x - z.a < z.b + ancho() - x; letrero.classList.toggle("izq", !der); letrero.classList.add("on"); await esp(ms); letrero.classList.remove("on"); await esp(250); };
  const truco = async () => { el.classList.add("caballito"); await esp(700 / vel()); el.classList.remove("caballito"); await esp(250); };
  const entrega = async () => {
    await va(zona().pedido, 150); mira = 1; pon(); cara({ r: 0 }); const c = el.querySelector(".m-caja").getBoundingClientRect(), P = fin(ped), q = document.createElement("i"); q.className = "paquete"; document.body.append(q);
    const a = [c.left + c.width / 2, c.top + c.height / 2], b = [P.right - 24, P.top + P.height / 2]; el.classList.add("sin-caja");
    await q.animate([{ transform: `translate(${a[0]}px,${a[1]}px)` }, { transform: `translate(${(a[0] + b[0]) / 2}px,${Math.max(4, Math.min(a[1], b[1]) - 22)}px) rotate(120deg)`, easing: "ease-in" }, { transform: `translate(${b[0]}px,${b[1]}px) rotate(220deg) scale(.5)` }], { duration: 620 / vel(), easing: "ease-out" }).finished.catch(() => {});
    q.remove(); ped.animate([{ transform: "scale(1)" }, { transform: "scale(1.09)" }, { transform: "scale(.97)" }, { transform: "scale(1)" }], { duration: 480 / vel() });
    await esp(700); const z = zona(); await va(azar(z.a, (z.a + z.b) / 2), 150); el.classList.remove("sin-caja"); cara({});
  };
  const libre = () => !document.hidden && !document.body.classList.contains("adm") && !$("menu").classList.contains("on") && !document.querySelector("dialog[open]") && si(D.config.moto) && (!chica() || scrollY < 30);
  addEventListener("scroll", () => pista.classList.toggle("fuera", chica() && scrollY > 30), { passive: true });
  addEventListener("resize", () => { const z = zona(); x = Math.min(Math.max(x, z.a), z.b); pon(); });
  x = zona().a; pon(); pista.classList.toggle("no", !si(D.config.moto)); if (reduce) return;
  (async () => {
    let n = 0; x = -80; pon(); await esp(2600);
    for (;;) {
      pista.classList.toggle("no", !si(D.config.moto) || document.body.classList.contains("adm"));
      if (!libre()) { await esp(900); continue; }
      const z = zona(), ds = distritos(), que = n % 4 === 1 ? "entrega" : n % 4 === 3 && Math.random() < .6 ? "truco" : "pasea"; n++;
      if (que === "entrega") await entrega();
      else {
        await va(azar(z.a, z.b)); if (que === "truco") await truco();
        if (Math.random() < .75 || n === 1) await dice(ds.length && n > 1 ? "Delivery a " + ds[Math.floor(Math.random() * ds.length)] : "Delivery a tu casa", 2300);
      }
      await esp(azar(1200, 4200));
    }
  })();
}

/* ---------- datos ---------- */
let D, estado;   // estado: demo | ok | cargando | error
let versiones = {};
const CACHE = "iparts_datos_v1";
const VACIO = () => ({ config: {}, precios: { fallas: [], modelos: [] }, productos: [], faq: copia(DEF.faq) });
function normalizar(d) {
  const n = { ...VACIO(), ...copia(d) };
  n.config = { ...DEF.config, ...n.config };
  // El número de la hoja manda; si está vacío se usa el de la web. Con 9 dígitos se agrega el 51
  const w = String(n.config.whatsapp || "").replace(/\D/g, "") || DEF.config.whatsapp; n.config.whatsapp = /^9\d{8}$/.test(w) ? "51" + w : w;
  n.precios.modelos.forEach(m => m.mostrar = si(m.mostrar));
  const usados = {};
  n.productos.forEach(p => {
    p.mostrar = si(p.mostrar); p.destacado = p.destacado === true || /^(s[ií]|true|1|x)$/i.test(String(p.destacado ?? "").trim()); ["marca", "antes", "specs"].forEach(k => p[k] = p[k] ?? ""); p.stock = Math.max(0, Math.floor(num(p.stock) || 0));
    let id = String(p.id || slug(p.nombre) || "producto"); while (usados[id]) id += "-2"; usados[id] = 1; p.id = id;
  });
  return n;
}
async function traer() {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 15000);
  try {
    const d = await (await fetch(API_URL + "?t=" + Date.now(), { signal: ctl.signal })).json();
    if (d && d.ok) return d;
  } catch (e) { console.warn("No se pudo leer Apps Script:", e); } finally { clearTimeout(t); }
  return null;
}
const poner = d => { versiones = d.versiones || {}; D = normalizar({ config: d.config, precios: d.precios, productos: d.productos, faq: d.faq && d.faq.length ? d.faq : DEF.faq }); estado = "ok"; };
function cargarInicial() {
  if (!API_URL) { D = normalizar({ config: {}, ...DEMO }); estado = "demo"; return; }
  try { poner(JSON.parse(ls.get(CACHE))); } catch (e) { D = normalizar(VACIO()); estado = "cargando"; }
}
async function actualizar() {
  if (!API_URL || document.body.classList.contains("adm")) return;
  const d = await traer();
  if (document.body.classList.contains("adm")) return;
  if (!d) { if (estado === "cargando") { estado = "error"; pintar(); } return; }
  const txt = JSON.stringify(d), igual = estado === "ok" && txt === ls.get(CACHE);
  ls.set(CACHE, txt);
  if (!igual) { poner(d); pintar(); }
}

/* ---------- modelos, precios, WhatsApp ---------- */
const modelosVis = () => D.precios.modelos.filter(m => m.mostrar && m.modelo);
const marcas = () => [...new Set(modelosVis().map(m => m.marca))];
const buscarModelo = s => s && modelosVis().find(m => slug(m.modelo) === s);
const verPrecio = () => si(D.config.mostrar_precio);
const distritos = () => lista(D.config.distritos);
/* "iPhone 14*" = toda la serie 14 (Plus, Pro, Pro Max) */
const compatible = (p, modelo) => { const l = lista(p.modelos), s = slug(modelo); return !l.length || l.some(x => /^(todos|universal)/i.test(x) || slug(x) === s || /\*$/.test(x) && s.startsWith(slug(x) + "-")); };
const modelosDe = p => lista(p.modelos).map(x => x.replace(/\s*\*$/, " (toda la serie)"));
const enlaceWsp = t => `https://wa.me/${String(D.config.whatsapp).replace(/\D/g, "")}?text=${encodeURIComponent(t)}`;
function abrirWsp(t) { const a = document.createElement("a"); a.href = enlaceWsp(t); a.target = "_blank"; a.rel = "noopener"; document.body.append(a); a.click(); a.remove(); }
const opcionesModelo = primero => `<option value="">${primero}</option>` + marcas().map(b => `<optgroup label="${esc(b)}">${modelosVis().filter(m => m.marca === b).map(m => `<option value="${slug(m.modelo)}">${esc(m.modelo)}</option>`).join("")}</optgroup>`).join("");
function llenar(sel, html) { if (!sel) return; const v = sel.value; sel.innerHTML = html; sel.value = v; if (sel.selectedIndex < 0) sel.value = ""; }
/* El último modelo elegido se recuerda entre páginas */
const miModelo = { get: () => ss.get("ip_modelo") || "", set: v => v ? ss.set("ip_modelo", v) : ss.del("ip_modelo") };

/* ---------- dibujos para productos sin foto ---------- */
const DIB = {
  pantalla: `<rect x="58" y="16" width="84" height="168" rx="17" fill="#0b0c0e" stroke="#8a939d" stroke-width="2"/><rect x="63" y="21" width="74" height="158" rx="13" fill="#41505f"/><path d="M63 120c24-22 48 22 74-8v54a13 13 0 0 1-13 13H76a13 13 0 0 1-13-13z" fill="var(--acento)"/><rect x="88" y="27" width="24" height="7" rx="3.500" fill="#0b0c0e"/><path d="M100 184v10h26" fill="none" stroke="var(--acento)" stroke-width="5"/>`,
  bateria: `<rect x="62" y="24" width="76" height="152" rx="9" fill="#3a4048" stroke="#8a939d" stroke-width="2"/><path d="M106 62 84 106h16l-7 34 25-46h-16z" fill="var(--acento)"/><path d="M122 24V12h24v14" fill="none" stroke="var(--acento)" stroke-width="6"/>`,
  powerbank: `<rect x="62" y="20" width="84" height="160" rx="20" fill="#2d3238"/><rect x="54" y="20" width="84" height="160" rx="20" fill="#59616b"/><rect x="58" y="24" width="76" height="152" rx="17" fill="#4a515a"/><circle cx="96" cy="78" r="27" fill="none" stroke="#aab2bb" stroke-width="5"/><path d="M96 111v15" stroke="#aab2bb" stroke-width="5" stroke-linecap="round"/><g fill="var(--acento)"><circle cx="78" cy="160" r="3"/><circle cx="88" cy="160" r="3"/><circle cx="98" cy="160" r="3"/></g><path d="M134 164c30 4 34 26 14 28-14 1-18-10-12-18" fill="none" stroke="var(--acento)" stroke-width="6" stroke-linecap="round"/>`,
  cable: `<path d="M50 52c0 70 100 20 100 80s-84 48-84 4 50-40 62-12" fill="none" stroke="#dfe3e7" stroke-width="8" stroke-linecap="round"/><rect x="38" y="20" width="24" height="36" rx="6" fill="#8a939d"/><rect x="43" y="10" width="14" height="14" rx="3" fill="var(--acento)"/><rect x="116" y="114" width="24" height="34" rx="6" fill="#8a939d"/><rect x="121" y="104" width="14" height="13" rx="3" fill="var(--acento)"/>`,
  funda: `<rect x="54" y="14" width="92" height="172" rx="22" fill="#59616b"/><rect x="60" y="20" width="80" height="160" rx="17" fill="#4a515a"/><rect x="67" y="27" width="40" height="44" rx="12" fill="#17191c"/><circle cx="100" cy="116" r="25" fill="none" stroke="var(--acento)" stroke-width="5"/><path d="M100 148v14" stroke="var(--acento)" stroke-width="5" stroke-linecap="round"/>`,
  protector: `<rect x="66" y="30" width="84" height="160" rx="16" fill="#3a4048"/><rect x="48" y="12" width="84" height="160" rx="16" fill="#aab8c4" fill-opacity=".35" stroke="#dfe3e7" stroke-width="2"/><path d="M60 78 102 26M60 106l62-76" stroke="#eceef0" stroke-width="4" stroke-linecap="round"/><rect x="78" y="20" width="24" height="7" rx="3.500" fill="var(--acento)"/>`,
  otro: `<path d="M100 30 40 60v74l60 32 60-32V60z" fill="#3a4048"/><path d="M100 30 40 60l60 30 60-30z" fill="#8a939d"/><path d="M100 90v76" stroke="var(--acento)" stroke-width="5"/>`
};
/* Cargador: dibuja los puertos y la potencia que dice la ficha */
function cargador(p) {
  const t = p.nombre + " " + p.specs, n = re => Math.min(3, +(t.match(re) || [0, 0])[1]), c = n(/(\d+)\s*USB-C/i), a = n(/(\d+)\s*USB-A/i), w = (t.match(/(\d+)\s*W\b/) || [])[1];
  const L = [...Array(c || (a ? 0 : 1)).fill("c"), ...Array(a).fill("a")].slice(0, 4), fino = /slim|delgad/i.test(t), x = fino ? 66 : 50, an = fino ? 60 : 88;
  return `<path d="M${x + an / 2 - 16} 46V22M${x + an / 2 + 16} 46V22" stroke="#aab2bb" stroke-width="8" stroke-linecap="round"/><rect x="${x + 12}" y="42" width="${an}" height="140" rx="20" fill="#2d3238"/><rect x="${x}" y="42" width="${an}" height="140" rx="20" fill="#59616b"/><rect x="${x + 4}" y="46" width="${an - 8}" height="132" rx="17" fill="#4a515a"/>` +
    L.map((k, i) => `<rect x="${x + an / 2 - 16}" y="${62 + i * 25}" width="32" height="${k === "c" ? 12 : 15}" rx="${k === "c" ? 6 : 2.5}" fill="#0e1012" stroke="#8a939d" stroke-width="2"/>${k === "c" ? "" : `<rect x="${x + an / 2 - 11}" y="${70 + i * 25}" width="22" height="4" fill="#8a939d"/>`}`).join("") +
    (w ? `<text x="${x + an / 2}" y="166" text-anchor="middle" font-family="Red Hat Display,sans-serif" font-weight="700" font-size="19" fill="var(--acento)">${w} W</text>` : "");
}
function dibujo(p) {
  const t = slug(p.categoria + " " + p.nombre);
  const k = /pantalla|oled|lcd/.test(t) && !/protector|templado/.test(t) ? "pantalla" : /externa|power-?bank|magnetica/.test(t) ? "powerbank" : /bater/.test(t) ? "bateria" : /cargador|adaptador/.test(t) ? "cargador" : /cable/.test(t) ? "cable" : /funda|case|carcasa/.test(t) ? "funda" : /protector|vidrio|templado|mica/.test(t) ? "protector" : "otro";
  return `<svg viewBox="0 0 200 200" role="img" aria-label="Dibujo de ${esc(p.categoria || "accesorio")}">${k === "cargador" ? cargador(p) : DIB[k]}</svg>`;
}
const foto = (p, i = 0, w = 700) => { const f = fotosDe(p); return f[i] ? `<img src="${esc(urlImg(f[i], w))}" alt="${esc(p.nombre)}" loading="lazy" decoding="async">` : dibujo(p); };

/* ---------- pedido ---------- */
let pedido = {}; try { pedido = JSON.parse(ls.get("ip_pedido")) || {}; } catch (e) {}
const prodVis = () => D.productos.filter(p => p.mostrar && p.nombre);
const lineas = () => Object.entries(pedido).map(([id, n]) => ({ p: prodVis().find(x => x.id === id), n })).filter(l => l.p && l.p.stock > 0).map(l => ({ ...l, n: Math.min(l.n, l.p.stock) }));
function cambiarPedido(id, d) {
  const p = prodVis().find(x => x.id === id); if (!p) return;
  const n = Math.min(p.stock, Math.max(0, (pedido[id] || 0) + d));
  if (n) pedido[id] = n; else delete pedido[id];
  ls.set("ip_pedido", JSON.stringify(pedido)); pintarPedido();
}
function pintarPedido() {
  const L = lineas(), n = L.reduce((s, l) => s + l.n, 0);
  $$("[data-n-pedido]").forEach(b => { b.textContent = n; b.parentElement.classList.toggle("hay", n > 0); });
  const tot = L.reduce((s, l) => s + (num(l.p.precio) || 0) * l.n, 0), falta = L.some(l => num(l.p.precio) === null), d0 = $("pDistrito") ? $("pDistrito").value : ss.get("ip_distrito") || "";
  $("pedidoLista").innerHTML = L.length ? L.map(({ p, n }) => `<div class="linea"><div><strong>${p.marca ? esc(p.marca) + " " : ""}${junto(p.nombre)}</strong><span class="stock">${num(p.precio) === null ? "Precio por confirmar" : soles(num(p.precio)) + " c/u"}</span></div>
      <div class="cant"><button type="button" data-mas="${esc(p.id)}" data-d="-1" aria-label="Quitar uno de ${esc(p.nombre)}">−</button><b>${n}</b><button type="button" data-mas="${esc(p.id)}" data-d="1" ${n >= p.stock ? "disabled" : ""} aria-label="Agregar uno de ${esc(p.nombre)}">+</button></div></div>`).join("") +
      `<div class="suma"><span>Total</span><span>${tot ? soles(tot) : ""}${falta ? (tot ? " + por confirmar" : "Por confirmar") : ""}</span></div>
      <label>Distrito de entrega<select id="pDistrito">${opDistritos()}</select></label><button type="button" class="btn" data-enviar-pedido>Pedir por WhatsApp</button>`
    : `<div class="vacio"><p>Todavía no agregaste accesorios.</p><a class="btn sec" href="tienda.html">Ir a la tienda</a></div>`;
  if ($("pDistrito")) { $("pDistrito").value = d0; if ($("pDistrito").selectedIndex < 0) $("pDistrito").value = ""; }
}
const opDistritos = () => `<option value="">Elige tu distrito</option>` + distritos().map(d => `<option>${esc(d)}</option>`).join("") + `<option>Otro distrito</option>`;
function enviarPedido() {
  const L = lineas(), tot = L.reduce((s, l) => s + (num(l.p.precio) || 0) * l.n, 0), falta = L.some(l => num(l.p.precio) === null);
  abrirWsp(`Hola ${D.config.marca}, quiero pedir:\n` + L.map(l => `- ${l.n} x ${(l.p.marca + " " + l.p.nombre).trim()}${num(l.p.precio) !== null ? ` (${soles(num(l.p.precio) * l.n)})` : ""}`).join("\n") +
    `\nTotal: ${tot ? soles(tot) : ""}${falta ? (tot ? " + por confirmar" : "por confirmar") : ""}\nDistrito: ${$("pDistrito").value || "por definir"}`);
}
function tostar(t) { $$(".tostada").forEach(x => x.remove()); const e = document.createElement("div"); e.className = "tostada"; e.setAttribute("role", "status"); e.textContent = t; document.body.append(e); setTimeout(() => e.remove(), 2600); }

/* ---------- tarjetas ---------- */
const txtStock = p => p.stock === 0 ? `<span class="stock">Agotado</span>` : p.stock <= 2 ? `<span class="stock poco">${p.stock === 1 ? "Queda 1" : "Quedan " + p.stock}</span>` : `<span class="stock">En stock</span>`;
const txtModelos = p => {
  const l = modelosDe(p), m = (PAG === "tienda" ? buscarModelo(fModelo) : PAG === "producto" && buscarModelo(miModelo.get()));
  if (!l.length || /^(todos|universal)/i.test(l[0])) return "Para todos los modelos";
  if (PAG === "producto" && m && !compatible(p, m.modelo)) return "Revisa los modelos compatibles";
  return m ? "Compatible con tu " + m.modelo : "Para " + (l.length > 3 ? l.slice(0, 2).join(", ").replace(/ \(toda la serie\)/g, "") + ` y ${l.length - 2} más` : l.join(", ").replace(/ \(toda la serie\)/g, ""));
};
const botonProd = p => p.stock ? `<button type="button" class="btn" data-agregar="${esc(p.id)}">${esc(D.config.b_agregar)}</button>` : `<a class="btn sec" target="_blank" rel="noopener" href="${esc(enlaceWsp(`Hola ${D.config.marca}, avísenme cuando llegue: ${(p.marca + " " + p.nombre).trim()}`))}">Avísame</a>`;
const oferta = p => { const a = num(p.antes), b = num(p.precio); return a && b && a > b ? { antes: a, baja: Math.round((1 - b / a) * 100) } : null; };
const precioProd = p => { const o = oferta(p); return num(p.precio) === null ? "Consultar" : `${soles(num(p.precio))}${o ? ` <s>${soles(o.antes)}</s>` : ""}`; };
const enlaceProd = p => "producto.html?p=" + encodeURIComponent(p.id);
const tarjeta = p => { const o = oferta(p); return `<article class="prod${p.stock ? "" : " agotado"}" data-prod="${esc(p.id)}"><a class="prod-foto" href="${enlaceProd(p)}" tabindex="-1" aria-hidden="true">${foto(p)}${o ? `<span class="baja">-${o.baja}%</span>` : ""}</a>
  <div><h3><a href="${enlaceProd(p)}">${p.marca ? `<span class="de">${esc(p.marca)}</span> ` : ""}${junto(p.nombre)}</a></h3><p class="compat">${esc(txtModelos(p))}</p></div>
  <div class="prod-pie"><div class="precio">${precioProd(p)}${txtStock(p)}</div>${botonProd(p)}</div></article>`; };
/* Evita cortes feos: USB-C y "65 W" quedan siempre juntos */
const junto = s => esc(s).replace(/USB-([AC])/g, "USB\u2011$1").replace(/(\d) (W|mAh|m|mm)\b/g, "$1\u00a0$2");
const marcasProd = () => [...new Set(prodVis().map(p => p.marca).filter(Boolean))];

/* ---------- ficha de producto: producto.html?p=ID ---------- */
const prodActual = () => prodVis().find(p => p.id === params.get("p"));
let fotoN = 0;
function pintarFicha() {
  const p = prodActual();
  if (!p) { $("secRel").hidden = true; $("ficha").innerHTML = aviso("el producto") || `<div class="vacio"><p>Este producto ya no está en el catálogo.</p><a class="btn" href="tienda.html">Ver el catálogo</a></div>`; return; }
  const F = fotosDe(p), l = modelosDe(p), todos = !l.length || /^(todos|universal)/i.test(l[0]); if (fotoN >= F.length) fotoN = 0;
  const specs = String(p.specs).split(/\n+/).map(x => x.trim()).filter(Boolean).map(x => { const i = x.indexOf(":"); return i > 0 ? [x.slice(0, i), x.slice(i + 1).trim()] : ["", x]; });
  $("ficha").innerHTML = `<nav class="miga" aria-label="Ruta"><a href="tienda.html">${esc(D.config.m_tienda)}</a>${p.categoria ? `<span aria-hidden="true">/</span><a href="tienda.html?c=${slug(p.categoria)}">${esc(p.categoria)}</a>` : ""}</nav>
  <div class="ficha-g" data-prod="${esc(p.id)}"><div class="ficha-fotos"><div class="prod-foto" id="fotoG">${foto(p, fotoN, 1400).replace(' loading="lazy"', "")}</div>${F.length > 1 ? `<div class="minis">${F.map((u, i) => `<button type="button" data-foto="${i}" aria-pressed="${i === fotoN}" aria-label="Foto ${i + 1}"><img src="${esc(urlImg(u, 200))}" alt=""></button>`).join("")}</div>` : ""}${F.length ? "" : `<p class="compat">Imagen referencial</p>`}</div>
  <div class="ficha-txt">${p.marca ? `<a class="enlace" href="tienda.html?marca=${slug(p.marca)}">${esc(p.marca)}</a>` : ""}<h1>${junto(p.nombre)}</h1>
    <div class="precio">${precioProd(p)}${txtStock(p)}</div><p class="desc">${esc(p.descripcion)}</p>
    <div class="acciones">${p.stock ? `<button type="button" class="btn" data-agregar="${esc(p.id)}">${esc(D.config.b_agregar)} al pedido</button><a class="btn sec" target="_blank" rel="noopener" href="${esc(enlaceWsp(`Hola ${D.config.marca}, quiero comprar: ${p.marca} ${p.nombre}${num(p.precio) !== null ? ` (${soles(num(p.precio))})` : ""}.`))}">${esc(D.config.b_comprar)}</a>` : botonProd(p)}</div>
    <p class="nota-compra">${esc(D.config.compra_nota)}</p>
    ${specs.length ? `<dl class="datos specs">${specs.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>` : ""}
    <div class="compatibles"><h2>Compatible con</h2><p>${todos ? "Todos los modelos" : esc(l.join(", "))}</p></div></div></div>`;
  const R = prodVis().filter(x => x !== p && x.stock).map(x => [x, (x.categoria === p.categoria ? 2 : 0) + (x.marca && x.marca === p.marca ? 1 : 0) + (x.destacado ? .5 : 0)]).sort((a, b) => b[1] - a[1]).slice(0, 4).map(x => x[0]);
  $("secRel").hidden = !R.length; $("relacionados").innerHTML = R.map(tarjeta).join("");
}
const aviso = que => estado === "cargando" ? `<div class="vacio"><p>Cargando ${que}…</p></div>`
  : estado === "error" ? `<div class="vacio"><p>No pudimos cargar ${que}. Recarga la página o consúltanos directamente.</p><a class="btn" target="_blank" rel="noopener" href="${esc(enlaceWsp("Hola, quisiera hacer una consulta."))}">Escribir por WhatsApp</a></div>` : "";

/* ---------- cotizador ---------- */
const Q = { marca: "", modelo: "", fallas: new Set(), distrito: ss.get("ip_distrito") || "" };
const params = new URLSearchParams(location.search);
let pideModelo = params.get("m") || miModelo.get(), pideFalla = params.get("f") || "";
const precioDe = (m, f) => m ? num(m.precios[f]) : null;
// Si en lugar de un número escribes una palabra (por ejemplo, Diagnóstico), el cliente ve esa palabra
const sinPrecio = (m, f) => { const v = String((m && m.precios[f]) ?? "").trim(); return !/[a-záéíóúñ]{3}/i.test(v) ? "A consultar" : /^diagn[oó]stico$/i.test(v) ? "Diagnóstico" : (v === v.toUpperCase() ? v[0] + v.slice(1).toLowerCase() : v[0].toUpperCase() + v.slice(1)).slice(0, 28); };
function pintarCotizador() {
  if (!modelosVis().length) {
    $("sinPrecios").innerHTML = aviso("los precios") || `<div class="vacio"><p>Estamos actualizando la lista de precios. Escríbenos y te cotizamos al momento.</p></div>`;
    $("barras").hidden = $("fsFalla").hidden = $("modelosSeo").hidden = true;
    $("resumen").innerHTML = `<h2>¿Tienes apuro?</h2><p class="guia">Dinos tu modelo y la falla por WhatsApp.</p><a class="btn" target="_blank" rel="noopener" href="${esc(enlaceWsp("Hola, quiero cotizar una reparación."))}">Escribir por WhatsApp</a>`;
    return;
  }
  $("barras").hidden = $("modelosSeo").hidden = false; $("sinPrecios").innerHTML = "";
  const elegido = buscarModelo(pideModelo || (Q.modelo ? slug(Q.modelo) : ""));
  if (pideModelo) pideModelo = "";
  if (elegido) { Q.marca = elegido.marca; Q.modelo = elegido.modelo; } else Q.modelo = "";
  if (!marcas().includes(Q.marca)) Q.marca = marcas()[0];
  if (pideFalla) { const f = D.precios.fallas.find(x => slug(x) === pideFalla); if (f) Q.fallas.add(f); pideFalla = ""; }
  [...Q.fallas].forEach(f => D.precios.fallas.includes(f) || Q.fallas.delete(f));
  $("cMarca").innerHTML = marcas().map(b => `<option>${esc(b)}</option>`).join(""); $("cMarca").value = Q.marca;
  pintarModelos(); pintarFallas(); pintarResumen();
  $("listaModelos").innerHTML = marcas().map(b => `<h3>${esc(b)}</h3><p>${modelosVis().filter(m => m.marca === b).map(m => `<a href="cotizador.html?m=${slug(m.modelo)}">${esc(m.modelo)}</a>`).join(" ")}</p>`).join("");
}
function pintarModelos() {
  $("cModelo").innerHTML = `<option value="">Elige tu modelo</option>` + modelosVis().filter(m => m.marca === Q.marca).map(m => `<option>${esc(m.modelo)}</option>`).join(""); $("cModelo").value = Q.modelo;
  $("fsFalla").hidden = !Q.modelo;
}
function pintarFallas() {
  const m = modelosVis().find(x => x.modelo === Q.modelo);
  $("cFallas").innerHTML = D.precios.fallas.map(f => { const p = precioDe(m, f); return `<button type="button" class="falla" data-falla="${esc(f)}" aria-pressed="${Q.fallas.has(f)}"><span>${esc(f)}</span>${m ? (verPrecio() && p !== null ? `<b>${soles(p)}</b>` : `<b class="sin">${verPrecio() ? esc(sinPrecio(m, f)) : "A consultar"}</b>`) : ""}</button>`; }).join("");
}
function pintarResumen() {
  const m = modelosVis().find(x => x.modelo === Q.modelo), F = [...Q.fallas], foco = document.activeElement && document.activeElement.id;
  const ps = F.map(f => precioDe(m, f)), tot = ps.reduce((s, p) => s + (p || 0), 0), falta = ps.includes(null), listo = m && F.length;
  const total = !verPrecio() ? `<div class="total txt">Te damos el precio por WhatsApp</div>` : !tot ? `<div class="total txt">Precio a consultar</div>` : `<div class="total">${soles(tot)}</div>${falta ? `<small>Más lo que requiere revisión</small>` : ""}`;
  $("resumen").innerHTML = !listo ? `<h2>${m ? esc(m.modelo) : "Tu cotización"}</h2>${F.length ? `<ul>${F.map(f => `<li><span>${esc(f)}</span></li>`).join("")}</ul>` : ""}<p class="guia">${m ? "Marca una o más fallas para ver el precio." : "Elige tu modelo para ver el precio."}</p><button class="btn" disabled>${esc(D.config.b_enviar)}</button>`
    : `<h2>${esc(m.modelo)}</h2><ul>${F.map((f, i) => `<li><span>${esc(f)}</span><span>${!verPrecio() ? "" : ps[i] === null ? esc(sinPrecio(m, f)) : soles(ps[i])}</span></li>`).join("")}</ul>${total}
      <label>Distrito<select id="qDistrito">${opDistritos()}</select></label>${Q.distrito === "Otro distrito" ? `<small>Te confirmamos por WhatsApp si llegamos a tu zona.</small>` : ""}
      <button type="button" class="btn" id="qEnviar">${esc(D.config.b_enviar)}</button><small>${esc(D.config.cot_nota)}</small>`;
  if ($("qDistrito")) { $("qDistrito").value = Q.distrito; if ($("qDistrito").selectedIndex < 0) $("qDistrito").value = Q.distrito = ""; }
  if (foco && $(foco)) $(foco).focus();
  const animo = !F.length ? "atento" : F.includes(Q.ultima) ? Q.ultima : F[F.length - 1];   // el personaje cuenta la última falla marcada
  if (animo !== Q.animo && !(F.length && !Q.nueva && Q.animo && Q.animo !== "atento")) {
    const s = F.length ? historiaDe(animo) : "atento"; gesto(".mascota", s, "atento");
    if (innerWidth < 860 && F.length) gesto("#cabecera .cara", s, "vida");   // en celular reacciona el del encabezado, que siempre está a la vista
  }
  Q.animo = animo; Q.nueva = false;
}
function enviarCotizacion() {
  gesto(".mascota", "festeja"); Q.animo = "";
  const m = modelosVis().find(x => x.modelo === Q.modelo), F = [...Q.fallas], ps = F.map(f => precioDe(m, f)), tot = ps.reduce((s, p) => s + (p || 0), 0);
  abrirWsp(`Hola ${D.config.marca}, quiero reparar mi ${m.marca} ${m.modelo}.\n` + F.map((f, i) => `- ${f}${verPrecio() && ps[i] !== null ? ": " + soles(ps[i]) : ""}`).join("\n") +
    (verPrecio() && tot ? `\nTotal cotizado en la web: ${soles(tot)}${ps.includes(null) ? " + lo que falta revisar" : ""}` : `\n¿Cuánto costaría?`) + `\nDistrito: ${Q.distrito || "por definir"}`);
}

/* ---------- pintar cada página ---------- */
let cat = "Todo", catUrl = params.get("c") || "", fMarca = params.get("marca") || "", fModelo = params.get("m") ?? miModelo.get();
const P = {
  inicio() {
    llenar($("modeloInicio"), opcionesModelo("Elige tu celular"));
    if (miModelo.get()) { $("modeloInicio").value = miModelo.get(); if ($("modeloInicio").selectedIndex < 0) $("modeloInicio").value = ""; }
    preciosPortada();
    $("distritos").innerHTML = distritos().map(d => `<li>${esc(d)}</li>`).join("");
    const V = prodVis().filter(p => p.stock), L = [...V.filter(p => p.destacado), ...V.filter(p => !p.destacado)].slice(0, 4), M = marcasProd();
    $("destacados").innerHTML = L.map(tarjeta).join("");
    $("marcasInicio").innerHTML = M.length ? `<span>Marcas</span>` + M.map(x => `<a href="tienda.html?marca=${slug(x)}">${esc(x)}</a>`).join("") : "";
    const sec = lista(D.config.secciones), main = $("contenido");   // orden y visibilidad, desde el panel
    const orden = [...sec.map(x => x.replace(/^-/, "")), ...$$("[data-sec]").map(x => x.dataset.sec)].filter((x, i, a) => a.indexOf(x) === i);
    if ($$("[data-sec]").map(x => x.dataset.sec).join() !== orden.filter(x => $$(`[data-sec="${x}"]`).length).join()) orden.forEach(x => { const el = document.querySelector(`[data-sec="${x}"]`); if (el) main.append(el); });
    $$("[data-sec]").forEach(x => x.hidden = sec.includes("-" + x.dataset.sec) || x.id === "secDest" && !L.length);
  },
  cotizador() { pintarCotizador(); },
  tienda() {
    $("fModelo").innerHTML = opcionesModelo("Todos los modelos"); $("fModelo").value = fModelo; if ($("fModelo").selectedIndex < 0) $("fModelo").value = fModelo = "";
    const cs = ["Todo", ...new Set(prodVis().map(p => p.categoria).filter(Boolean))]; if (catUrl) { cat = cs.find(c => slug(c) === catUrl) || cat; if (cs.length > 1) catUrl = ""; } if (!cs.includes(cat)) cat = "Todo";
    $("fMarca").innerHTML = `<option value="">Todas las marcas</option>` + marcasProd().map(x => `<option value="${slug(x)}">${esc(x)}</option>`).join(""); $("fMarca").value = fMarca; if ($("fMarca").selectedIndex < 0) $("fMarca").value = "";
    $("fCats").innerHTML = cs.length > 2 ? cs.map(c => `<button type="button" class="op" data-cat="${esc(c)}" aria-pressed="${c === cat}">${esc(c)}</button>`).join("") : "";
    pintarProductos();
  },
  producto() { pintarFicha(); },
  contacto() {
    llenar($("foModelo"), opcionesModelo("Elige tu celular"));
    const abiertas = $$("#faq details").map(d => d.open);
    $("faq").innerHTML = D.faq.map((f, i) => `<details${abiertas[i] ? " open" : ""}><summary>${esc(f.pregunta)}</summary><p>${esc(f.respuesta)}</p></details>`).join("");
  }
};
function pintarProductos() {
  const m = buscarModelo(fModelo), q = slug($("fBusca").value).split("-").filter(Boolean), o = $("fOrden").value, pr = p => num(p.precio) ?? (o === "mayor" ? -1 : 1e9);
  const L = prodVis().filter(p => (cat === "Todo" || p.categoria === cat) && (!$("fMarca").value || slug(p.marca) === $("fMarca").value) && (!m || compatible(p, m.modelo)) && (!$("fStock").checked || p.stock) && q.every(x => slug([p.marca, p.nombre, p.categoria, p.modelos].join(" ")).includes(x)))
    .sort((a, b) => !a.stock - !b.stock || (o === "menor" ? pr(a) - pr(b) : o === "mayor" ? pr(b) - pr(a) : b.destacado - a.destacado));
  $("conteo").textContent = L.length ? `${L.length} ${L.length === 1 ? "producto" : "productos"}${m ? " para " + m.modelo : ""}` : "";
  $("productos").innerHTML = L.map(tarjeta).join("") || aviso("los accesorios") || `<div class="vacio"><p>${m ? `No tenemos ese producto para ${esc(m.modelo)} en la web. Podemos conseguirlo.` : prodVis().length ? "No encontramos productos con esos filtros. Cuéntanos qué buscas." : "Estamos actualizando el catálogo. Pregúntanos por lo que necesitas."}</p><a class="btn" target="_blank" rel="noopener" href="${esc(enlaceWsp(`Hola ${D.config.marca}, busco un accesorio${m ? " para " + m.modelo : ""}.`))}">Preguntar por WhatsApp</a></div>`;
}
function preciosPortada() {
  const s = $("modeloInicio").value, m = buscarModelo(s);
  $$(".pieza").forEach(a => {
    const f = D.precios.fallas.find(x => slug(x) === slug(a.dataset.f)), p = f ? precioDe(m, f) : null;
    a.querySelector("b").textContent = p !== null && verPrecio() ? soles(p) : "Cotizar";
    a.href = `cotizador.html?${m ? "m=" + s + "&" : ""}f=${slug(a.dataset.f)}`;
  });
  $("irCotizar").href = "cotizador.html" + (m ? "?m=" + s : ""); $("irTienda").href = "tienda.html" + (m ? "?m=" + s : "");
}

/* ---------- diseño, textos, Google ---------- */
let fuenteAct = "Red Hat Display";
function diseno() {
  const c = D.config, r = document.documentElement.style, hex = /^#[0-9a-f]{6}$/i;
  if (hex.test(c.color_acento)) r.setProperty("--acento", c.color_acento);
  if (hex.test(c.color_fondo)) r.setProperty("--fondo", c.color_fondo);
  r.setProperty("--vel", vel());
  if (c.fuente && c.fuente !== fuenteAct && /^[\w ]+$/.test(c.fuente)) {
    fuenteAct = c.fuente; r.setProperty("--ft", `"${c.fuente}"`);
    $("fuentes").href = "https://fonts.googleapis.com/css2?family=" + c.fuente.replace(/ /g, "+") + ":wght@400;500;600;700&family=Red+Hat+Text:wght@400;500;600&display=swap";
  }
}
function textos() {
  const c = D.config;
  $$("[data-t]").forEach(el => { if (c[el.dataset.t] !== undefined && el !== document.activeElement && el.textContent !== c[el.dataset.t]) el.textContent = c[el.dataset.t]; });
  $$("[data-wsp]").forEach(a => a.href = enlaceWsp(a.dataset.wsp || `Hola ${c.marca}, vi su web y quisiera una consulta.`));
  const n = String(c.whatsapp).replace(/\D/g, "");
  $$("[data-wsp-num]").forEach(a => a.textContent = n ? n.replace(/^51(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3") : "Abrir chat");
  $$("[data-correo]").forEach(a => { a.hidden = !c.correo; a.textContent = c.correo; a.href = "mailto:" + c.correo; });
  $$("[data-horario]").forEach(a => { a.hidden = !c.horario; a.textContent = c.horario; });
  $$("[data-fila]").forEach(a => a.hidden = !c[a.dataset.fila]);
  $$("[data-red]").forEach(a => { const u = c[a.dataset.red]; a.hidden = !/^https?:\/\//.test(u); if (!a.hidden) a.href = u; });
  $$("[data-distritos]").forEach(s => llenar(s, opDistritos()));
  $("anio").textContent = new Date().getFullYear();
  $("avisoDemo").hidden = estado !== "demo";
}
const BASE = /^https?:$/.test(location.protocol) && !/^(localhost|127\.)/.test(location.hostname) ? location.origin + location.pathname.replace(/[^/]*$/, "") : "https://iparts-pe.github.io/";
function seo() {
  if (PAG === "404") return;
  const c = D.config, meta = (s, v) => { const m = document.querySelector(s); if (m) m.content = v; };
  const m = PAG === "cotizador" && buscarModelo(params.get("m"));
  let ruta = PAG === "inicio" ? "" : PAG + ".html", desc = document.querySelector('meta[name="description"]').content;
  desc = PAG === "inicio" ? c.seo_descripcion : c["seo_d_" + PAG] || desc;
  if (c["seo_t_" + PAG]) document.title = c["seo_t_" + PAG];
  const pr = PAG === "producto" && prodActual();
  if (pr) {   // cada producto tiene su propia página en Google, con precio y stock
    const nom = `${pr.marca} ${pr.nombre}`.trim(), f = urlImg(fotosDe(pr)[0], 1200);
    ruta += "?p=" + encodeURIComponent(pr.id); document.title = `${nom} en ${c.ciudad} | ${c.marca}`;
    desc = `${nom}${num(pr.precio) !== null ? " a " + soles(num(pr.precio)) : ""}. ${pr.descripcion} Pide por WhatsApp en ${c.ciudad}.`.slice(0, 300);
    const ld = $("ld-prod") || Object.assign(document.createElement("script"), { type: "application/ld+json", id: "ld-prod" });
    ld.textContent = JSON.stringify([{ "@context": "https://schema.org", "@type": "Product", name: nom, description: pr.descripcion, sku: pr.id, category: pr.categoria || undefined, image: /^https/.test(f) ? f : undefined, brand: pr.marca ? { "@type": "Brand", name: pr.marca } : undefined,
      offers: num(pr.precio) !== null ? { "@type": "Offer", url: BASE + ruta, priceCurrency: "PEN", price: num(pr.precio), availability: "https://schema.org/" + (pr.stock ? "InStock" : "OutOfStock"), itemCondition: "https://schema.org/NewCondition", seller: { "@id": BASE + "#negocio" } } : undefined },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: c.m_tienda, item: BASE + "tienda.html" }, { "@type": "ListItem", position: 2, name: nom, item: BASE + ruta }] }]);
    document.head.append(ld);
  } else if (PAG === "producto" && estado !== "cargando") meta('meta[name="robots"]', "noindex");
  meta('meta[property="og:title"]', document.title);
  if (m) {   // cada modelo tiene su propio título y enlace en Google
    ruta += "?m=" + slug(m.modelo); desc = `Cambio de pantalla, batería y más para ${m.modelo} en ${c.ciudad}. Cotiza al instante y agenda la reparación a domicilio por WhatsApp.`;
    document.title = `Reparación de ${m.modelo} en ${c.ciudad}: pantalla y batería | ${c.marca}`;
    meta('meta[property="og:title"]', document.title);
  }
  meta('meta[name="description"]', desc); meta('meta[property="og:description"]', desc); meta('meta[property="og:url"]', BASE + ruta); meta('meta[property="og:image"]', BASE + "og.png");
  document.querySelector('link[rel="canonical"]').href = BASE + ruta;
  const n = String(c.whatsapp).replace(/\D/g, "");
  $("ld-negocio").textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "MobilePhoneStore", "@id": BASE + "#negocio", name: c.marca, description: c.seo_descripcion, url: BASE, image: BASE + "og.png",
    telephone: n ? "+" + n : undefined, email: c.correo || undefined, address: { "@type": "PostalAddress", addressLocality: c.ciudad, addressRegion: "Lima", addressCountry: "PE" },
    areaServed: distritos().map(d => `${d}, ${c.ciudad}`), sameAs: [c.instagram, c.facebook, c.tiktok].filter(u => /^https?:\/\//.test(u)) });
  if ($("ld-faq")) $("ld-faq").textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: D.faq.map(f => ({ "@type": "Question", name: f.pregunta, acceptedAnswer: { "@type": "Answer", text: f.respuesta } })) });
}
function pintar() { diseno(); textos(); (P[PAG] || (() => {}))(); pintarPedido(); seo(); }

/* ---------- acciones ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("button,a"); if (!b || b.closest("#adm")) return;
  const d = b.dataset;
  if (d.agregar) {
    const p = prodVis().find(x => x.id === d.agregar), antes = pedido[p.id] || 0; cambiarPedido(p.id, 1);
    if (antes < p.stock) gesto("#cabecera .cara", "festeja", "vida");
    tostar(antes >= p.stock ? `Solo hay ${p.stock} en stock` : "Agregado a tu pedido");
  }
  else if (d.foto) { fotoN = +d.foto; $$("[data-foto]").forEach(x => x.setAttribute("aria-pressed", x === b)); fundido($("fotoG"), () => $("fotoG").innerHTML = foto(prodActual(), fotoN, 1400).replace(' loading="lazy"', "")); }
  else if (d.mas) cambiarPedido(d.mas, +d.d);
  else if ("abrirPedido" in d) { pintarPedido(); $("pedido").showModal(); }
  else if ("enviarPedido" in d) enviarPedido();
  else if ("cerrar" in d) b.closest("dialog").close();
  else if (d.cat) { cat = d.cat; urlFiltros(); $$("[data-cat]").forEach(x => x.setAttribute("aria-pressed", x === b)); fundido($("productos"), pintarProductos); }
  else if (d.falla) { if (Q.fallas.has(d.falla)) Q.fallas.delete(d.falla); else { Q.fallas.add(d.falla); Q.ultima = d.falla; Q.nueva = true; Q.animo = ""; } b.setAttribute("aria-pressed", Q.fallas.has(d.falla)); pintarResumen(); }
  else if (b.id === "qEnviar") enviarCotizacion();
});
$$("dialog").forEach(x => x.addEventListener("click", e => { if (e.target === x) x.close(); }));
document.addEventListener("change", e => {
  const t = e.target;
  if (t.id === "modeloInicio") { miModelo.set(t.value); preciosPortada(); $$(".pieza b").forEach(b => b.animate && b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420 / vel(), easing: "ease-out" })); }
  if (t.id === "fModelo") { fModelo = t.value; miModelo.set(t.value); urlFiltros(); fundido($("productos"), pintarProductos); }
  if (t.id === "fMarca") { fMarca = t.value; urlFiltros(); fundido($("productos"), pintarProductos); }
  if (t.id === "fStock" || t.id === "fOrden") fundido($("productos"), pintarProductos);
  if (t.id === "qDistrito" || t.id === "pDistrito") { Q.distrito = t.value; ss.set("ip_distrito", t.value); if (t.id === "qDistrito") pintarResumen(); }
});
const urlFiltros = () => { const u = new URLSearchParams(); if (fModelo) u.set("m", fModelo); if (fMarca) u.set("marca", fMarca); if (cat !== "Todo") u.set("c", slug(cat)); history.replaceState(null, "", location.pathname + (u.size ? "?" + u : "")); };
if ($("cMarca")) {
  $("cMarca").onchange = e => { Q.marca = e.target.value; Q.modelo = ""; pintarModelos(); pintarResumen(); };
  $("cModelo").onchange = e => {
    const antes = Q.modelo; Q.modelo = e.target.value; miModelo.set(slug(Q.modelo));
    if (!antes || !Q.modelo) { pintarModelos(); pintarFallas(); if (Q.modelo) $("fsFalla").animate([{ opacity: 0 }, { opacity: 1 }], { duration: 480 / vel(), easing: "ease-out" }); } else fundido($("cFallas"), pintarFallas);
    pintarResumen();
  };
}
if ($("fBusca")) $("fBusca").oninput = pintarProductos;
let desde = 0;
$$(".pieza").forEach(a => {
  const on = () => { if ($("despiece").dataset.activa !== a.dataset.ver) desde = Date.now(); $("despiece").dataset.activa = a.dataset.ver; }, off = () => delete $("despiece").dataset.activa;
  a.onmouseenter = a.onfocus = on; a.onmouseleave = a.onblur = off;
  // La pieza termina su animación antes de pasar al cotizador
  a.onclick = e => {
    if (reduce || e.metaKey || e.ctrlKey || e.shiftKey || document.body.classList.contains("adm")) return;
    on(); const falta = 1150 / (vel() / .8) - (Date.now() - desde); if (falta > 60) { e.preventDefault(); setTimeout(() => irA(a.href), falta); }
  };
});
if ($("formu")) $("formu").onsubmit = e => {
  e.preventDefault(); const v = Object.fromEntries(new FormData(e.target)), m = buscarModelo(v.modelo);
  abrirWsp(`Hola ${D.config.marca}, soy ${v.nombre}.\nEquipo: ${m ? m.modelo : "no especificado"}\nDistrito: ${v.distrito || "por definir"}\n${v.mensaje}`);
};
const menu = on => { $("menu").classList.toggle("on", on); $("menuBtn").setAttribute("aria-expanded", on); $("menuBtn").textContent = on ? "Cerrar" : "Menú"; };
$("menuBtn").onclick = () => menu(!$("menu").classList.contains("on"));
document.addEventListener("keydown", e => { if (e.key === "Escape") menu(false); });

/* ---------- transición entre páginas: fundido lento ---------- */
document.addEventListener("click", e => {
  const a = e.target.closest("a[href]");
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
  const u = new URL(a.href, location.href);
  if (u.origin !== location.origin && location.protocol !== "file:" || !/^(https?|file):$/.test(u.protocol)) return;
  if (u.pathname === location.pathname && u.search === location.search) { if (!u.hash) { e.preventDefault(); menu(false); scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); } return; }
  e.preventDefault(); menu(false);
  irA(u.href);
});
function irA(href) { $("telon").classList.add("cubre"); gesto("#telon .cara", "saluda"); setTimeout(() => location.href = href, 640 / vel()); }
addEventListener("pageshow", e => { if (e.persisted) $("telon").classList.remove("cubre"); });

/* ---------- panel de administrador: pagina.html#admin o 3 toques en el © ---------- */
let panel;
function abrirPanel() {
  if (window.IP_PANEL) return window.IP_PANEL.pedir();
  if (panel) return;
  panel = document.createElement("script"); panel.src = "admin.js?v=4"; panel.onload = () => window.IP_PANEL.pedir(); panel.onerror = () => { panel.remove(); panel = null; }; document.body.append(panel);
}
window.IP = { API_URL, DEF, $, $$, esc, copia, slug, ss, ls, num, si, lista, urlImg, fotosDe, CACHE, BASE, PAG, traer, poner, normalizar, pintar, modelosVis,
  get D() { return D; }, set D(v) { D = v; }, get versiones() { return versiones; }, set versiones(v) { versiones = v; }, get estado() { return estado; }, enlaceProd, prodVis, recargar() { cargarInicial(); pintar(); actualizar(); } };
/* En celular el globo de WhatsApp no tapa los precios del celular desarmado */
if ($("despiece") && "IntersectionObserver" in window) new IntersectionObserver(e => document.body.classList.toggle("sin-globo", e[0].isIntersecting), { threshold: .15 }).observe($("despiece"));
$("movBtn").textContent = reduce ? "Activar animaciones" : "Pausar animaciones";
$("movBtn").onclick = () => { ls.set("ip_mov", reduce ? "si" : "no"); location.reload(); };
let toques = 0, tt;
$("secreto").onclick = () => { toques++; clearTimeout(tt); tt = setTimeout(() => toques = 0, 900); if (toques === 3) { toques = 0; abrirPanel(); } };
addEventListener("hashchange", () => { if (location.hash === "#admin") abrirPanel(); });

/* ---------- inicio ---------- */
cargarInicial(); pintar();
if ($("despiece") && !ss.get("ip_adm")) $("despiece").classList.add("anima");
if ("IntersectionObserver" in window) {
  const o = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("ya"); o.unobserve(x.target); } }), { rootMargin: "0px 0px -8% 0px" });
  $$("main>section:not(:first-child):not(.cotizador):not(.tienda):not(#secRel)").forEach(s => { s.classList.add("aparece"); o.observe(s); });
}
gesto("#cabecera .cara", "vida", "vida"); gesto(".historia", "historia", "historia"); gesto(".apagado", "apagado", "apagado");
$$(".logo").forEach(a => a.addEventListener("pointerenter", () => { const c = a.querySelector(".cara"); c.closest("#cabecera") ? gesto("#cabecera .cara", "festeja", "vida") : gesto("footer .cara", "festeja"); }));
if (location.hash === "#admin" || ss.get("ip_adm")) abrirPanel();
actualizar();
iniciarMoto();
}
