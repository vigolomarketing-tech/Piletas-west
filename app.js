(() => {
const $ = (s, r = document) => r.querySelector(s);
const KEY = "piletaswest_admin_v1";
const base = JSON.parse(JSON.stringify(CONFIG));
let S = base;
try { const o = JSON.parse(localStorage.getItem(KEY) || "null"); if (o) S = Object.assign({}, base, o); } catch (e) {}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const wa = t => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t)}`;
const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 2400); };
const go = t => window.open(wa(t), "_blank", "noopener");
const money = n => "$ " + Number(n).toLocaleString("es-AR", { maximumFractionDigits: 0 });

/* vista en planta de cada modelo (SVG) */
function plan(m, i) {
  const k = Math.min(56 / m.ancho, 104 / m.largo), w = m.ancho * k, h = m.largo * k, x = (80 - w) / 2, y = (150 - h) / 2 + (m.tipo === "romana" ? 6 : 0), id = "c" + i;
  let f = "";
  if (m.tipo === "playa") f = `<path d="M${x} ${y + h * .2}q${w * .25} -${h * .05} ${w * .5} 0t${w * .5} 0V${y}H${x}Z" fill="#fff" opacity=".4"/><path d="M${x} ${y + h * .27}q${w * .25} -${h * .05} ${w * .5} 0t${w * .5} 0" stroke="#fff" stroke-opacity=".5" fill="none" stroke-width=".8"/>`;
  else if (m.tipo === "abanico") f = [.2, .32, .44].map(r => `<circle cx="${x + w / 2}" cy="${y}" r="${w * r * 1.5}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".9"/>`).join("");
  else if (m.tipo === "rec") f = [.06, .12, .18].map(r => `<path d="M${x} ${y + h * r}H${x + w}" stroke="#fff" stroke-opacity=".55" stroke-width=".9"/>`).join("");
  else if (m.tipo === "mini") f = `<rect x="${x}" y="${y}" width="${w * .42}" height="${h * .32}" fill="#fff" opacity=".4"/>`;
  const arc = m.tipo === "romana" ? `<path d="M${x + w * .2} ${y}a${w * .3} ${w * .3} 0 0 1 ${w * .6} 0Z" fill="#9fe6ff" stroke="#fff" stroke-opacity=".7" stroke-width="1.4"/>` : "";
  return `<svg viewBox="0 0 80 150" aria-hidden="true"><defs><linearGradient id="g${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3fd6f2"/><stop offset="1" stop-color="#0b7cc2"/></linearGradient><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/></clipPath></defs>
  ${arc}<rect x="${x - 2.4}" y="${y - 2.4}" width="${w + 4.8}" height="${h + 4.8}" rx="5" fill="#f4f1ea"/><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#g${i})"/>${f}</g></svg>`;
}

function render() {
  const hi = "¡Hola! Vi su web y quería consultar.";
  ["#navWa", "#waFloat", "#endWa"].forEach(s => $(s).href = wa(hi));
  ["#navIg", "#endIg"].forEach(s => $(s).href = `https://instagram.com/${base.instagram}`);
  $("#endMail").href = `mailto:${base.email}`;
  $("#lema").innerHTML = base.lema.join('<span>|</span>');
  $("#year").textContent = new Date().getFullYear();
  $("#rail").innerHTML = S.modelos.map((m, i) => `<button class="arch" data-t="${esc(m.titulo)} (${esc(m.medidas)} m)"><span class="im">${plan(m, i)}${m.precio ? `<b class="pr">${money(m.precio)}</b>` : ""}</span><span class="lb"><span>${esc(m.titulo)}<small>${esc(m.medidas)} m</small></span><i class="arr">↗</i></span></button>`).join("");
  const n = matchMedia("(max-width:820px)").matches ? 2 : 3, cols = Array.from({ length: n }, () => []);
  S.obras.forEach((o, i) => cols[i % n].push(o));
  $("#cols").innerHTML = cols.map((c, i) => `<div class="col" data-s="${[.06, -.05, .09][i]}">${c.map(o => `<button class="ph" data-t="${esc(o.titulo)}"><img src="${esc(o.img)}" alt="${esc(o.titulo)}" loading="lazy"><i class="arr">↗</i></button>`).join("")}</div>`).join("");
  document.querySelectorAll(".arch").forEach(b => b.onclick = () => go(`¡Hola! Quiero cotizar la pileta ${b.dataset.t}.`));
  document.querySelectorAll(".ph").forEach(b => b.onclick = () => go(`¡Hola! Me interesa algo como esto: ${b.dataset.t}.`));
  $("#ld").textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "Store", name: base.nombre, description: "Fábrica de piletas de fibra de vidrio reforzada con instalación.", image: "img/og.jpg", telephone: "+" + base.whatsapp, email: base.email, sameAs: [`https://instagram.com/${base.instagram}`] });
}

/* parallax suave del collage */
let tick = false;
function par() {
  tick = false;
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const sec = $("#obras"), r = sec.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
  const d = r.top + r.height / 2 - innerHeight / 2;
  document.querySelectorAll(".col").forEach(c => c.style.transform = `translateY(${d * c.dataset.s}px)`);
}
addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(par); } }, { passive: true });

/* panel de administración (demo: guarda en este navegador; en producción va con Supabase) */
const fileToData = f => new Promise(res => {
  const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => {
    const k = Math.min(1, 1000 / Math.max(im.width, im.height)), c = document.createElement("canvas");
    c.width = im.width * k; c.height = im.height * k; c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", .8));
  }; im.src = r.result; }; r.readAsDataURL(f);
});
function adminUI() {
  const d = JSON.parse(JSON.stringify(S)), b = $("#adminBody");
  b.innerHTML = `<h2>Panel de Piletas West</h2><p class="small">Cambiá precios, medidas y fotos. Los cambios se guardan en este navegador (demo).</p>
  <h3>WhatsApp de contacto</h3><input id="aw" value="${esc(d.whatsapp)}" inputmode="numeric" placeholder="5491122334455">
  <h3>Modelos y precios</h3>${d.modelos.map((m, i) => `<div class="mrow"><input data-m="${i}" data-k="titulo" value="${esc(m.titulo)}" aria-label="Nombre"><input data-m="${i}" data-k="medidas" value="${esc(m.medidas)}" aria-label="Medidas"><input data-m="${i}" data-k="precio" value="${m.precio ?? ""}" inputmode="numeric" placeholder="Precio (opcional)" aria-label="Precio"></div>`).join("")}
  <h3>Galería</h3><div class="agal">${d.obras.map((o, i) => `<div><img src="${esc(o.img)}" alt=""><button data-del="${i}" aria-label="Quitar">✕</button></div>`).join("")}</div>
  <p><label class="small">Agregar foto <input type="file" accept="image/*" id="addObra"></label></p>
  <div class="bar2"><button class="btn" id="asave">Guardar</button><button class="btn btn-line" id="areset">Restaurar original</button></div>`;
  const keep = () => { S = Object.assign({}, S, d); adminUI(); };
  b.oninput = e => { const t = e.target; if (t.dataset.m !== undefined) { const v = t.value; d.modelos[t.dataset.m][t.dataset.k] = t.dataset.k === "precio" ? (parseInt(v.replace(/\D/g, ""), 10) || null) : v; } };
  b.onchange = async e => { const t = e.target;
    if (t.id === "addObra" && t.files[0]) { d.obras.unshift({ img: await fileToData(t.files[0]), titulo: "Obra nueva" }); keep(); } };
  b.onclick = e => { const t = e.target;
    if (t.dataset.del !== undefined) { d.obras.splice(t.dataset.del, 1); keep(); }
    if (t.id === "asave") { d.whatsapp = $("#aw").value.replace(/\D/g, "") || d.whatsapp;
      try { localStorage.setItem(KEY, JSON.stringify({ whatsapp: d.whatsapp, modelos: d.modelos, obras: d.obras })); S = Object.assign({}, base, d); render(); toast("Cambios guardados"); } catch (er) { toast("Las fotos pesan demasiado para este navegador"); } }
    if (t.id === "areset") { localStorage.removeItem(KEY); location.reload(); } };
}
$("#openAdmin").onclick = () => {
  $("#admin").showModal();
  $("#adminBody").innerHTML = `<h2>Ingresar al panel</h2><p class="small">PIN de la demo: ${esc(base.pin)}</p><form id="pf"><input id="pi" type="password" inputmode="numeric" placeholder="PIN" aria-label="PIN"><br><br><button class="btn" type="submit">Entrar</button></form>`;
  $("#pf").onsubmit = e => { e.preventDefault(); $("#pi").value === base.pin ? adminUI() : toast("PIN incorrecto"); };
};
render();
})();
