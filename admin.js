/* iParts.pe — panel de administrador. Solo se descarga al entrar con #admin. */
(() => {
const { $, $$, esc, copia, ss, ls, num, si, slug, API_URL, DEF } = IP;
const SECC = ["config", "precios", "productos", "faq"];
let busca = "", token = ss.get("ip_token") || "", tab = ss.get("ip_tab") || "productos", falla = 0, base = null, abiertos = new Set(), forzar = false;

/* ---------- estructura ---------- */
document.body.insertAdjacentHTML("beforeend", `
<dialog id="login" aria-labelledby="lgT"><form id="lgF"><h2 id="lgT">Acceso de administrador</h2>
  <p>${API_URL ? "Ingresa la contraseña para editar la web." : "Vista previa: escribe cualquier contraseña para probar el panel. Los cambios no se guardan."}</p>
  <input type="password" id="lgC" aria-label="Contraseña" autocomplete="current-password" required><div class="err" id="lgE" role="alert"></div>
  <button class="btn" id="lgB">Entrar</button><button type="button" class="btn sec" id="lgX">Cancelar</button></form></dialog>
<aside id="adm" aria-label="Panel de administrador">
  <div class="top"><b>Editar web</b><button id="verWeb">Ver web</button><button id="salir">Salir</button></div>
  ${API_URL ? "" : `<div class="aviso">Vista previa: nada se guarda hasta conectar Apps Script (API_URL en app.js).</div>`}
  <label class="pagina">Página<select id="irPag"><option value="index.html">Inicio</option><option value="cotizador.html">Cotizador</option><option value="tienda.html">Catálogo</option><option value="contacto.html">Contacto</option><option value="" hidden>Producto</option></select></label>
  <div class="tip">Toca cualquier texto con línea punteada y escribe encima. Toca un producto para editarlo.</div>
  <div class="tabs" id="tabs"></div><div class="cuerpo" id="cuerpo"></div>
  <div class="pie-adm"><span class="est" id="est" role="status"></span><button class="g" id="guardar" disabled>Guardar cambios</button></div>
</aside>`);
const api = async b => (await fetch(API_URL, { method: "POST", body: JSON.stringify(b) })).json();
const quitarHash = () => { if (location.hash === "#admin") history.replaceState(null, "", location.pathname + location.search); };

/* ---------- entrar y salir ---------- */
function pedir(msg) {
  if (document.body.classList.contains("adm") && !msg) return;
  if (token && !msg) return abrir();
  $("lgE").textContent = msg || ""; $("lgC").value = ""; if (!$("login").open) $("login").showModal();
}
$("lgX").onclick = () => { $("login").close(); quitarHash(); };
$("lgF").onsubmit = async e => {
  e.preventDefault(); $("lgB").disabled = true; $("lgE").textContent = "";
  try {
    if (API_URL) { const r = await api({ accion: "login", clave: $("lgC").value }); if (!r.ok) throw new Error(r.error); token = r.token; } else token = "demo";
    ss.set("ip_token", token); $("login").close(); quitarHash(); await abrir();
  } catch (x) { $("lgE").textContent = /fetch|JSON/i.test(x.message) ? "No se pudo conectar con Apps Script. Revisa tu internet y la URL." : x.message; }
  $("lgB").disabled = false;
};
async function abrir() {
  if (document.body.classList.contains("adm")) { marcar(); return; }
  document.body.classList.add("adm"); ss.set("ip_adm", "1");
  $("cuerpo").innerHTML = "Cargando la última versión…";
  const b = ss.get("ip_borrador");
  if (b) { const x = JSON.parse(b); IP.D = x.D; base = x.base; IP.versiones = x.versiones; }
  else {
    if (API_URL) { const d = await IP.traer(); if (!d) { $("cuerpo").innerHTML = `<p>No se pudo leer la hoja. Recarga la página para intentarlo otra vez.</p>`; return; } IP.poner(d); }
    base = foto();
  }
  IP.pintar(); tabs(); cuerpo(); marcar(); directo();
}
/* ---------- edición directa sobre la página ---------- */
let solto = false;
function directo() {
  $$("[data-t]").forEach(el => { try { el.contentEditable = "plaintext-only"; } catch (e) { el.contentEditable = "true"; } });
  $("irPag").value = { inicio: "index.html", cotizador: "cotizador.html", tienda: "tienda.html", contacto: "contacto.html" }[IP.PAG] || "";
  if (solto) return; solto = true;
  const campoT = e => document.body.classList.contains("adm") && e.target.closest && e.target.closest("[data-t]");
  const escribe = v => document.execCommand("insertText", false, v);
  document.addEventListener("click", e => {
    if (!document.body.classList.contains("adm") || e.target.closest("#adm,dialog")) return;
    const t = campoT(e), p = e.target.closest("[data-prod]");
    if (t) { if (t.closest("a,button,summary")) { e.preventDefault(); e.stopPropagation(); t.focus(); } }
    else if (p && !e.target.closest("[data-foto],[data-agregar]")) { e.preventDefault(); e.stopPropagation(); editarProducto(p.dataset.prod); }
  }, true);
  document.addEventListener("input", e => {
    const t = campoT(e); if (!t) return;
    const k = t.dataset.t, v = t.textContent.replace(/\s+/g, " "); IP.D.config[k] = v;
    $$(`[data-t="${k}"]`).forEach(x => { if (x !== t) x.textContent = v; }); $$(`#adm [data-c="${k}"]`).forEach(x => x.value = v); marcar();
  });
  document.addEventListener("keydown", e => {
    const t = campoT(e); if (!t) return;
    if (e.key === "Enter" || e.key === "Escape") { e.preventDefault(); t.blur(); }
    else if (e.key === " " && t.closest("button")) { e.preventDefault(); escribe(" "); }
  }, true);
  document.addEventListener("paste", e => { if (campoT(e)) { e.preventDefault(); escribe(e.clipboardData.getData("text/plain").replace(/\s+/g, " ")); } });
  document.addEventListener("focusout", e => { if (campoT(e)) setTimeout(IP.pintar); });
}
function editarProducto(id) {
  if (!IP.D.productos.some(p => p.id === id)) return;
  tab = "productos"; ss.set("ip_tab", tab); busca = ""; abiertos = new Set(["p" + id]); document.body.classList.remove("ver"); $("verWeb").textContent = "Ver web"; tabs(); cuerpo();
  const el = $$("#adm [data-ab]").find(x => x.dataset.ab === "p" + id); if (el) el.scrollIntoView({ block: "start" });
}
$("irPag").onchange = e => { if (e.target.value) location.href = e.target.value; };
let conf = 0;
const seguro = msg => { if (Date.now() - conf < 4000) { conf = 0; return true; } conf = Date.now(); $("est").textContent = msg + " Toca otra vez para confirmar."; return false; };
$("salir").onclick = () => {
  if (cambiadas().length && !seguro("Hay cambios sin guardar.")) return;
  document.body.classList.remove("adm", "ver"); ["ip_adm", "ip_borrador", "ip_token"].forEach(ss.del); token = ""; base = null; $$("[data-t]").forEach(x => x.removeAttribute("contenteditable")); IP.recargar();
};
$("verWeb").onclick = () => $("verWeb").textContent = document.body.classList.toggle("ver") ? "Editar" : "Ver web";

/* ---------- cambios ---------- */
const foto = () => Object.fromEntries(SECC.map(s => [s, JSON.stringify(IP.D[s])]));
const cambiadas = () => base ? SECC.filter(s => JSON.stringify(IP.D[s]) !== base[s]) : [];
function marcar(msg) {
  const c = cambiadas(); $("guardar").disabled = !c.length;
  $("est").textContent = msg || (c.length ? "Cambios sin guardar" : "Todo guardado");
  if (c.length) ss.set("ip_borrador", JSON.stringify({ D: IP.D, base, versiones: IP.versiones })); else ss.del("ip_borrador");
}
const refrescar = () => { const y = $("cuerpo").scrollTop; IP.pintar(); cuerpo(); $("cuerpo").scrollTop = y; marcar(); };
$("guardar").onclick = async () => {
  if (!API_URL) return $("est").textContent = "Vista previa: conecta Apps Script para guardar.";
  // la dirección de un producto nuevo sale de su nombre (mejor para Google) y ya no cambia
  IP.D.productos.forEach(p => { if (/^p[a-z0-9]{8}$/.test(p.id) && p.nombre && p.nombre !== "Nuevo producto") { let n = slug(p.marca + " " + p.nombre).slice(0, 70) || p.id; while (IP.D.productos.some(x => x !== p && x.id === n)) n += "-2"; if (abiertos.delete("p" + p.id)) abiertos.add("p" + n); p.id = n; } });
  const c = cambiadas(), enviado = foto(), datos = Object.fromEntries(c.map(s => [s, IP.D[s]]));
  $("guardar").disabled = true; $("est").textContent = "Guardando…";
  try {
    const r = await api({ accion: "guardar", token, datos, versiones: IP.versiones, forzar });
    forzar = false;
    if (r.sesion === false) { $("guardar").disabled = false; return pedir("Tu sesión venció. Ingresa de nuevo; tus cambios siguen aquí."); }
    if (r.conflicto) { forzar = true; $("guardar").disabled = false; $("est").textContent = "La hoja de Google cambió mientras editabas. Toca Guardar otra vez para reemplazarla, o Salir para traer lo nuevo."; return; }
    if (!r.ok) throw new Error(r.error);
    c.forEach(s => base[s] = enviado[s]); if (tab === "productos") { const y = $("cuerpo").scrollTop; cuerpo(); $("cuerpo").scrollTop = y; IP.pintar(); } IP.versiones = r.versiones; ls.del(IP.CACHE); marcar(cambiadas().length ? "" : "Guardado a las " + new Date().toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" }));
  } catch (x) { $("guardar").disabled = false; $("est").textContent = "No se guardó: " + (/fetch|JSON/i.test(x.message) ? "revisa tu conexión." : x.message); }
};

/* ---------- pestañas ---------- */
const TABS = { productos: "Catálogo", precios: "Reparaciones", textos: "Textos", secciones: "Secciones", faq: "Preguntas", diseno: "Diseño", google: "Google", cuenta: "Cuenta" };
const tabs = () => $("tabs").innerHTML = Object.entries(TABS).map(([k, t]) => `<button class="${k === tab ? "on" : ""}" data-tab="${k}">${t}</button>`).join("");
$("tabs").onclick = e => { const b = e.target.closest("[data-tab]"); if (b) { tab = b.dataset.tab; ss.set("ip_tab", tab); tabs(); cuerpo(); $("cuerpo").scrollTop = 0; } };
const campo = ([k, l, area, nota]) => `<label>${l}${area ? `<textarea data-c="${k}">${esc(IP.D.config[k])}</textarea>` : `<input data-c="${k}" value="${esc(IP.D.config[k])}">`}</label>${nota ? `<p class="nota">${nota}</p>` : ""}`;
const it = (id, t, extra, dentro) => `<details class="it" data-ab="${id}" ${abiertos.has(id) ? "open" : ""}><summary><span>${t}</span>${extra}</summary><div>${dentro}</div></details>`;
const GRUPOS = [
  ["Contacto y redes", [["whatsapp", "WhatsApp (con 51 adelante)", 0, "Ejemplo: 51987654321. Todos los botones de la web usan este número."], ["correo", "Correo", 0, "Los datos vacíos no se muestran."], ["horario", "Horario"], ["distritos", "Distritos a domicilio (separados por coma)", 1], ["instagram", "Enlace de Instagram"], ["facebook", "Enlace de Facebook"], ["tiktok", "Enlace de TikTok"]]],
  ["Inicio", [["portada_titulo", "Título principal", 1], ["portada_texto", "Texto", 1], ["pasos_titulo", "Título de los pasos"], ["p1t", "Paso 1"], ["p1d", "Detalle", 1], ["p2t", "Paso 2"], ["p2d", "Detalle", 1], ["p3t", "Paso 3"], ["p3d", "Detalle", 1], ["zona_titulo", "Título de distritos"], ["zona_texto", "Texto de distritos"], ["cierre_titulo", "Título final"], ["cierre_texto", "Texto final"]]],
  ["Opción de cambio", [["cambio_titulo", "Título"], ["cambio_texto", "Condiciones", 1, "Agrega aquí tus condiciones reales: plazo, empaque, boleta."]]],
  ["Catálogo", [["dest_titulo", "Título en el inicio"], ["dest_texto", "Texto en el inicio", 1], ["tienda_titulo", "Título de la página"], ["tienda_texto", "Texto de la página", 1], ["compra_nota", "Nota de compra en cada producto", 1, "Cuenta cómo se paga y cómo se entrega."], ["rel_titulo", "Título de productos relacionados"]]],
  ["Menú y botones", [["m_inicio", "Inicio"], ["m_cotizador", "Cotizador"], ["m_tienda", "Catálogo"], ["m_contacto", "Contacto"], ["b_cotizar", "Botón para cotizar"], ["b_accesorios", "Botón al catálogo"], ["b_todo", "Botón ver todo"], ["b_agregar", "Botón agregar"], ["b_comprar", "Botón comprar"], ["b_enviar", "Botón enviar"], ["b_wsp", "Botón de WhatsApp"], ["b_cambio", "Botón de cambio"]]],
  ["Cotizador", [["cot_titulo", "Título"], ["cot_texto", "Texto"], ["cot_nota", "Nota bajo el precio", 1], ["modelos_titulo", "Título de la lista de modelos"]]],
  ["Página de contacto", [["contacto_titulo", "Título de contacto"], ["contacto_texto", "Texto de contacto", 1], ["faq_titulo", "Título de preguntas"]]],
  ["Marca y pie de página", [["marca", "Nombre del negocio"], ["pie_texto", "Texto del pie", 1], ["pie_legal", "Aviso legal", 1]]]];
const FUENTES = ["Red Hat Display", "Archivo", "Sora", "Outfit", "Manrope", "Montserrat", "Poppins", "Space Grotesk"];

const V = {
  precios() {
    const { fallas, modelos } = IP.D.precios; if (falla >= fallas.length) falla = 0;
    const f = fallas[falla];
    return `<label class="ck"><input type="checkbox" data-mp ${si(IP.D.config.mostrar_precio) ? "checked" : ""}> Mostrar el precio en la web</label>
      <p class="nota">Si lo apagas, el cliente arma la cotización y recibe el precio por WhatsApp.</p>
      <label>Falla que vas a llenar<select id="selF">${fallas.map((x, i) => `<option value="${i}" ${i === falla ? "selected" : ""}>${esc(x)}</option>`).join("")}</select></label>
      ${f === undefined ? "" : `<div class="c2"><label>Nombre<input id="nomF" value="${esc(f)}"></label><div style="align-self:end;padding-bottom:12px"><button class="m r" data-a="delF">Eliminar falla</button></div></div>`}
      <button class="mas" data-a="addF">Agregar falla</button>
      <h3>${f === undefined ? "Modelos" : `Precio de ${esc(f)} (S/)`}</h3><p class="nota">Casilla vacía = “A consultar”. También puedes escribir una palabra, como Diagnóstico. Con Tab pasas al siguiente modelo.</p>
      ${modelos.map((m, i) => `<div class="fp"><input data-mo="${i}" value="${esc(m.modelo)}" aria-label="Modelo"><input data-pr="${i}" inputmode="decimal" value="${esc(f === undefined ? "" : m.precios[f])}" placeholder="A consultar" aria-label="Precio de ${esc(m.modelo)}" ${f === undefined ? "disabled" : ""}><button class="m r" data-a="delM" data-i="${i}" aria-label="Eliminar ${esc(m.modelo)}">✕</button></div>`).join("")}
      <h3>Agregar modelo</h3><div class="c2"><label>Marca<input id="nMa" list="dlMa" value="${esc(modelos[0] ? modelos[0].marca : "Apple")}"></label><label>Modelo<input id="nMo" placeholder="iPhone 18 Pro"></label></div>
      <datalist id="dlMa">${[...new Set(modelos.map(m => m.marca))].map(x => `<option value="${esc(x)}">`).join("")}</datalist><button class="mas" data-a="addM">Agregar modelo</button>`;
  },
  productos() {
    const L = IP.D.productos, inp = (i, k, l, x = "") => `<label>${l}<input data-p="${i}" data-k="${k}" value="${esc(L[i][k])}" ${x}></label>`, op = k => [...new Set(L.map(p => p[k]).filter(Boolean))].map(x => `<option value="${esc(x)}">`).join("");
    const ver = p => slug(p.marca + " " + p.nombre + " " + p.categoria).includes(slug(busca));
    return `<datalist id="dlC">${op("categoria")}</datalist><datalist id="dlM">${op("marca")}</datalist><button class="mas" data-a="addP">Agregar producto</button>
      ${L.length > 5 ? `<label>Buscar producto<input id="bP" type="search" value="${esc(busca)}"></label>` : ""}` +
      L.map((p, i) => ver(p) ? it("p" + p.id, esc((p.marca ? p.marca + " " : "") + (p.nombre || "Sin nombre")), p.mostrar ? `<em>${p.stock ? "Stock " + p.stock : "Agotado"}</em>` : "<em>Oculto</em>", `
        <label>Stock</label><div class="sk" style="margin:-8px 0 12px"><button class="m" data-a="st" data-i="${i}" data-d="-1" aria-label="Restar uno">−</button><input data-p="${i}" data-k="stock" inputmode="numeric" value="${p.stock}" aria-label="Stock"><button class="m" data-a="st" data-i="${i}" data-d="1" aria-label="Sumar uno">+</button></div>
        <div class="c2">${inp(i, "marca", "Marca", 'list="dlM" placeholder="UGREEN"')}${inp(i, "categoria", "Categoría", 'list="dlC" placeholder="Cargadores"')}</div>${inp(i, "nombre", "Nombre (sin la marca)")}
        <div class="c2">${inp(i, "precio", "Precio (S/)", 'inputmode="decimal" placeholder="Consultar"')}${inp(i, "antes", "Precio antes (S/)", 'inputmode="decimal" placeholder="Sin oferta"')}</div>
        <label>Fotos (la primera es la principal)</label><div class="fts">${IP.fotosDe(p).map((u, j) => `<figure><img src="${esc(IP.urlImg(u, 200))}" alt="" ${j ? `data-a="priI" data-i="${i}" data-j="${j}" title="Usar como principal" style="cursor:pointer"` : ""}><button data-a="delI" data-i="${i}" data-j="${j}" aria-label="Quitar foto">✕</button></figure>`).join("")}</div>
        <label class="sub">Subir fotos<input type="file" accept="image/*" multiple data-sub="${i}"></label>
        <label>Descripción<textarea data-p="${i}" data-k="descripcion">${esc(p.descripcion)}</textarea></label>
        <label>Características (una por línea)<textarea data-p="${i}" data-k="specs" rows="4" placeholder="Potencia máxima: 65 W">${esc(p.specs)}</textarea></label>
        <label>Modelos compatibles (separados por coma)<textarea data-p="${i}" data-k="modelos" placeholder="iPhone 14*, iPhone 15 Pro (el * incluye toda la serie; vacío = todos)">${esc(p.modelos)}</textarea></label>
        <label class="ck"><input type="checkbox" data-p="${i}" data-k="destacado" ${p.destacado ? "checked" : ""}> Destacar en el inicio</label>
        <label class="ck"><input type="checkbox" data-p="${i}" data-k="mostrar" ${p.mostrar ? "checked" : ""}> Mostrar en el catálogo</label>
        <button class="m" data-a="verP" data-i="${i}">Ver su página</button> <button class="m" data-a="dupP" data-i="${i}">Duplicar</button> <button class="m" data-a="up" data-i="${i}">Subir</button> <button class="m r" data-a="delP" data-i="${i}">Eliminar</button>`) : "").join("");
  },
  secciones() {
    const N = { catalogo: "Catálogo destacado", pasos: "Así funciona", distritos: "Distritos a domicilio", cambio: "Opción de cambio", cierre: "Cierre con el personaje" }, S = IP.lista(IP.D.config.secciones);
    return `<h3>Secciones del inicio</h3><p class="nota" style="margin-top:0">Apaga lo que no uses y ordénalas. La portada siempre va primero.</p>` + S.map((x, i) => { const k = x.replace("-", ""); return `<div class="fila"><label class="ck"><input type="checkbox" data-sec-i="${i}" ${x[0] === "-" ? "" : "checked"}> ${N[k] || esc(k)}</label><button class="m" data-a="secA" data-i="${i}" ${i ? "" : "disabled"} aria-label="Subir">↑</button><button class="m" data-a="secB" data-i="${i}" ${i < S.length - 1 ? "" : "disabled"} aria-label="Bajar">↓</button></div>`; }).join("");
  },
  textos: () => GRUPOS.map(([g, fs], i) => it("t" + i, g, "", fs.map(campo).join(""))).join(""),
  faq: () => IP.D.faq.map((f, i) => it("f" + i, esc(f.pregunta || "Nueva pregunta"), "", `<label>Pregunta<input data-q="${i}" data-k="pregunta" value="${esc(f.pregunta)}"></label><label>Respuesta<textarea data-q="${i}" data-k="respuesta">${esc(f.respuesta)}</textarea></label><button class="m r" data-a="delQ" data-i="${i}">Eliminar</button>`)).join("") + `<button class="mas" data-a="addQ">Agregar pregunta</button>`,
  diseno() {
    const c = IP.D.config;
    return `<div class="c2"><label>Color de acento<input type="color" data-c="color_acento" value="${esc(c.color_acento)}"></label><label>Color de fondo<input type="color" data-c="color_fondo" value="${esc(c.color_fondo)}"></label></div>
      <p class="nota">Usa un fondo oscuro: los textos de la web son claros.</p>
      <label>Fuente de títulos<select data-c="fuente">${FUENTES.map(f => `<option ${f === c.fuente ? "selected" : ""}>${f}</option>`).join("")}</select></label>
      <label class="ck"><input type="checkbox" data-an ${si(c.animaciones) ? "checked" : ""}> Mostrar las animaciones siempre, aunque el equipo del cliente tenga apagados los efectos de Windows</label>
      <label class="ck"><input type="checkbox" data-mt ${si(c.moto) ? "checked" : ""}> Moto de delivery en la barra superior</label>
      <label>Velocidad de las transiciones: <output id="oV">${esc(c.velocidad)}</output><input type="range" min="0.5" max="1.5" step="0.1" data-c="velocidad" value="${esc(c.velocidad)}"></label><p class="nota">Menos = más lento. La tuya es 0.8.</p>
      <button class="mas" data-a="resetD">Volver al diseño original</button>`;
  },
  google() {
    const c = IP.D.config;
    return `<div class="snip"><small>${esc(IP.BASE)}</small><b id="sT">${esc(c.seo_t_inicio)}</b><span id="sD">${esc(c.seo_descripcion)}</span></div>
      ${campo(["seo_t_inicio", "Título del inicio"])}${campo(["seo_descripcion", `Descripción en Google (<span id="nD">${c.seo_descripcion.length}</span> de 155 letras)`, 1])}${campo(["ciudad", "Ciudad principal"])}
      ${it("gO", "Otras páginas", "", [["tienda", "Catálogo"], ["cotizador", "Cotizador"], ["contacto", "Contacto"]].map(([k, n]) => campo(["seo_t_" + k, n + ": título"]) + campo(["seo_d_" + k, n + ": descripción", 1])).join(""))}
      <p class="nota" style="margin-top:0">Cada producto y cada modelo crea solo su propio título para Google.</p>
      <h3>Mapa del sitio</h3><p class="nota" style="margin-top:0">Descárgalo y reemplázalo en GitHub cuando agregues productos o modelos, para que Google los encuentre más rápido.</p>
      <button class="mas" data-a="map">Descargar sitemap.xml</button><button class="mas" data-a="rob">Descargar robots.txt</button>`;
  },
  cuenta: () => `<h3>Cambiar contraseña</h3><label>Contraseña actual<input type="password" id="k1" autocomplete="current-password"></label><label>Nueva (mínimo 8 caracteres)<input type="password" id="k2" autocomplete="new-password"></label>
      <button class="g" data-a="clave">Cambiar contraseña</button><p id="kM" role="status" style="margin-top:10px"></p><h3>Cómo entrar</h3><p>Agrega #admin al final de la dirección o toca 3 veces el símbolo © del pie. La sesión dura 6 horas.</p>`
};
const cuerpo = () => $("cuerpo").innerHTML = (V[tab] || V.precios)();

/* ---------- edición en vivo ---------- */
const K = $("cuerpo");
K.addEventListener("toggle", e => { const a = e.target.dataset && e.target.dataset.ab; if (a) e.target.open ? abiertos.add(a) : abiertos.delete(a); }, true);
let tp; const luego = () => { clearTimeout(tp); tp = setTimeout(IP.pintar, 250); marcar(); };
K.addEventListener("input", e => {
  const t = e.target, d = t.dataset, P = IP.D.precios;
  if (d.c) { IP.D.config[d.c] = t.value; if ($("oV")) $("oV").textContent = IP.D.config.velocidad; if (d.c === "seo_descripcion" && $("nD")) { $("nD").textContent = t.value.length; $("sD").textContent = t.value; } if (d.c === "seo_t_inicio" && $("sT")) $("sT").textContent = t.value; }
  else if ("mt" in d) IP.D.config.moto = t.checked ? "SI" : "NO";
  else if ("an" in d) IP.D.config.animaciones = t.checked ? "SI" : "NO";
  else if ("mp" in d) IP.D.config.mostrar_precio = t.checked ? "SI" : "NO";
  else if (d.pr !== undefined) { const v = t.value.trim(), n = num(v); P.modelos[+d.pr].precios[P.fallas[falla]] = v === "" ? "" : n === null ? v : n; t.style.borderColor = v && n === null && !/[a-záéíóúñ]{3}/i.test(v) ? "#c0392b" : ""; }
  else if (d.mo !== undefined) P.modelos[+d.mo].modelo = t.value;
  else if (d.p !== undefined) { const p = IP.D.productos[+d.p]; p[d.k] = t.type === "checkbox" ? t.checked : d.k === "stock" ? Math.max(0, Math.floor(num(t.value) || 0)) : d.k === "precio" || d.k === "antes" ? (num(t.value) ?? t.value.trim()) : t.value; if (d.k === "nombre" || d.k === "marca") t.closest("details").querySelector("summary span").textContent = (p.marca + " " + p.nombre).trim(); }
  else if (d.secI !== undefined) { const S = IP.lista(IP.D.config.secciones); S[+d.secI] = (t.checked ? "" : "-") + S[+d.secI].replace("-", ""); IP.D.config.secciones = S.join(", "); }
  else if (t.id === "bP") { busca = t.value; cuerpo(); const x = $("bP"); if (x) { x.focus(); x.setSelectionRange(busca.length, busca.length); } return; }
  else if (d.q !== undefined) IP.D.faq[+d.q][d.k] = t.value;
  else return;
  luego();
});
K.addEventListener("change", async e => {
  const t = e.target, P = IP.D.precios;
  if (t.id === "selF") { falla = +t.value; return cuerpo(); }
  if (t.id === "nomF") {
    const v = t.value.trim(), a = P.fallas[falla]; if (!v || v === a || P.fallas.includes(v)) return cuerpo();
    P.fallas[falla] = v; P.modelos.forEach(m => { m.precios[v] = m.precios[a] ?? ""; delete m.precios[a]; }); return refrescar();
  }
  if (t.dataset.k === "mostrar" || t.dataset.k === "stock") return refrescar();
  if (t.dataset.sub !== undefined) {
    const p = IP.D.productos[+t.dataset.sub], fs = [...t.files]; let mal = "";
    for (const f of fs) {
      $("est").textContent = "Subiendo " + f.name + "…";
      try {
        const data = await achicar(f); let u = data;
        if (API_URL) { const r = await api({ accion: "subir", token, nombre: slug(p.nombre) || "producto", b64: data.split(",")[1] }); if (r.sesion === false) return pedir("Tu sesión venció. Ingresa de nuevo; tus cambios siguen aquí."); if (!r.ok) throw new Error(r.error); u = r.id; }
        p.imagenes = API_URL ? [...IP.fotosDe(p), u].join(", ") : [...IP.fotosDe(p), u];
      } catch (x) { mal = `No se pudo subir ${f.name}. Usa una foto JPG o PNG.`; }
    }
    refrescar(); if (mal) $("est").textContent = mal;
  }
});
async function achicar(f, max = 1400) {
  const b = await createImageBitmap(f), s = Math.min(1, max / Math.max(b.width, b.height)), c = document.createElement("canvas");
  c.width = Math.round(b.width * s); c.height = Math.round(b.height * s); const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", .84);
}
function bajar(nombre, txt) { const a = document.createElement("a"), u = URL.createObjectURL(new Blob([txt])); a.href = u; a.download = nombre; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 3000); }
K.addEventListener("click", e => {
  const b = e.target.closest("[data-a]"); if (!b) return; e.preventDefault();
  const a = b.dataset.a, i = +b.dataset.i, D = IP.D, P = D.precios;
  const A = {
    addF() { let n = "Nueva falla", k = 2; while (P.fallas.includes(n)) n = "Nueva falla " + k++; P.fallas.push(n); P.modelos.forEach(m => m.precios[n] = ""); falla = P.fallas.length - 1; refrescar(); $("nomF").select(); },
    delF() { if (!seguro(`¿Eliminar “${P.fallas[falla]}” y sus precios?`)) return; const n = P.fallas.splice(falla, 1)[0]; P.modelos.forEach(m => delete m.precios[n]); falla = 0; refrescar(); },
    addM() { const ma = $("nMa").value.trim(), mo = $("nMo").value.trim(); if (!ma || !mo) return $("est").textContent = "Escribe la marca y el modelo."; if (P.modelos.some(m => slug(m.modelo) === slug(mo))) return $("est").textContent = "Ese modelo ya está en la lista."; let j = P.modelos.length; while (j > 0 && P.modelos[j - 1].marca !== ma) j--; P.modelos.splice(j || P.modelos.length, 0, { marca: ma, modelo: mo, mostrar: true, precios: Object.fromEntries(P.fallas.map(f => [f, ""])) }); refrescar(); },
    delM() { if (seguro(`¿Eliminar ${P.modelos[i].modelo}?`)) { P.modelos.splice(i, 1); refrescar(); } },
    addP() { const id = "p" + Date.now().toString(36); busca = ""; D.productos.unshift({ id, marca: "", nombre: "Nuevo producto", categoria: "", modelos: "", precio: "", antes: "", stock: 1, descripcion: "", specs: "", imagenes: "", destacado: false, mostrar: false }); abiertos.add("p" + id); refrescar(); },
    delP() { if (seguro("¿Eliminar este producto?")) { D.productos.splice(i, 1); refrescar(); } },
    dupP() { const n = { ...copia(D.productos[i]), id: "p" + Date.now().toString(36), mostrar: false }; n.nombre += " (copia)"; D.productos.splice(i + 1, 0, n); abiertos.add("p" + n.id); refrescar(); },
    verP() { location.href = IP.enlaceProd(D.productos[i]); },
    priI() { const p = D.productos[i], f = IP.fotosDe(p); f.unshift(f.splice(+b.dataset.j, 1)[0]); p.imagenes = API_URL ? f.join(", ") : f; refrescar(); },
    secA() { const S = IP.lista(D.config.secciones); S.splice(i - 1, 0, S.splice(i, 1)[0]); D.config.secciones = S.join(", "); refrescar(); },
    secB() { const S = IP.lista(D.config.secciones); S.splice(i + 1, 0, S.splice(i, 1)[0]); D.config.secciones = S.join(", "); refrescar(); },
    up() { if (i) { D.productos.splice(i - 1, 0, D.productos.splice(i, 1)[0]); refrescar(); } },
    st() { const p = D.productos[i]; p.stock = Math.max(0, p.stock + +b.dataset.d); refrescar(); },
    delI() { const p = D.productos[i], f = IP.fotosDe(p); f.splice(+b.dataset.j, 1); p.imagenes = API_URL ? f.join(", ") : f; refrescar(); },
    addQ() { D.faq.push({ pregunta: "", respuesta: "" }); abiertos.add("f" + (D.faq.length - 1)); refrescar(); },
    delQ() { if (seguro("¿Eliminar esta pregunta?")) { D.faq.splice(i, 1); abiertos.delete("f" + i); refrescar(); } },
    resetD() { ["color_acento", "color_fondo", "fuente", "velocidad"].forEach(k => D.config[k] = DEF.config[k]); refrescar(); },
    map() { const h = new Date(Date.now() - 18e6).toISOString().slice(0, 10), u = ["", "cotizador.html", "tienda.html", "contacto.html", ...IP.prodVis().map(IP.enlaceProd), ...IP.modelosVis().map(m => "cotizador.html?m=" + slug(m.modelo))]; bajar("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${u.map(x => `  <url><loc>${IP.BASE}${x}</loc><lastmod>${h}</lastmod></url>`).join("\n")}\n</urlset>\n`); },
    rob() { bajar("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${IP.BASE}sitemap.xml\n`); },
    async clave() {
      if (!API_URL) return $("kM").textContent = "Vista previa: conecta Apps Script primero.";
      try { const r = await api({ accion: "clave", token, actual: $("k1").value, nueva: $("k2").value }); if (r.sesion === false) return pedir("Tu sesión venció. Ingresa de nuevo."); $("kM").textContent = r.ok ? "Contraseña cambiada." : r.error; if (r.ok) { token = r.token; ss.set("ip_token", token); $("k1").value = $("k2").value = ""; } } catch (x) { $("kM").textContent = "No se pudo conectar. Intenta otra vez."; }
    }
  };
  A[a] && A[a]();
});
window.IP_PANEL = { pedir };
})();
