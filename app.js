{
  const $ = id => document.getElementById(id);
  const SEGUNDOS = 3.5; // tiempo que dura cada captura
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const ruta = i => `img/${i.src}.webp`;

  /* ---------- Capturas que rotan ---------- */
  const visor = new IntersectionObserver(es => es.forEach(e => e.target.visible = e.isIntersecting), { threshold: .35 });

  function carrusel(p) {
    const n = p.imagenes.length;
    return `<div class="carrusel ${p.ajuste || ''}" data-n="${n}">
      <div class="laminas">${p.imagenes.map((i, k) =>
        `<img src="${ruta(i)}" alt="${i.alt}" loading="lazy" decoding="async"${k ? '' : ' class="activa"'}${k ? ' aria-hidden="true"' : ''}>`).join('')}</div>
      ${n > 1 ? `<div class="controles">
        <span class="pie">${p.imagenes[0].pie}</span>
        ${p.imagenes.map((i, k) => `<button type="button" class="punto" data-k="${k}" aria-label="Ver captura: ${i.pie}"${k ? '' : ' aria-current="true"'}></button>`).join('')}
        <button type="button" class="pausa" aria-label="Pausar la rotación" aria-pressed="false"></button>
      </div>` : ''}</div>`;
  }

  function activar(c, p) {
    if (p.imagenes.length < 2) return;
    const fotos = [...c.querySelectorAll('img')], puntos = [...c.querySelectorAll('.punto')], pausa = c.querySelector('.pausa');
    let k = 0, encima = false, parado = quieto.matches;
    const ir = d => {
      k = (d + fotos.length) % fotos.length;
      fotos.forEach((f, j) => { f.classList.toggle('activa', j === k); f.toggleAttribute('aria-hidden', false); if (j !== k) f.setAttribute('aria-hidden', 'true'); });
      puntos.forEach((b, j) => j === k ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
      c.querySelector('.pie').textContent = p.imagenes[k].pie;
    };
    const estado = () => { pausa.setAttribute('aria-pressed', parado); pausa.setAttribute('aria-label', parado ? 'Reanudar la rotación' : 'Pausar la rotación'); };
    estado();
    puntos.forEach(b => b.onclick = () => { ir(+b.dataset.k); c.inicio = Date.now(); });
    pausa.onclick = () => { parado = !parado; c.inicio = Date.now(); estado(); };
    c.onmouseenter = () => encima = true;
    c.onmouseleave = () => { encima = false; c.inicio = Date.now(); };
    c.inicio = Date.now() + Math.random() * 1200; // para que no cambien todas a la vez
    c.avanzar = () => {
      if (parado || encima || !c.visible || document.hidden || $('ficha').open || c.querySelector('.punto:focus-visible')) { c.inicio = Date.now(); return; }
      if (Date.now() - c.inicio >= SEGUNDOS * 1000) { ir(k + 1); c.inicio = Date.now(); }
    };
    visor.observe(c);
  }
  setInterval(() => document.querySelectorAll('.carrusel').forEach(c => c.avanzar?.()), 250);

  /* ---------- Tarjetas ---------- */
  const etiquetas = p => `<ul class="etiquetas" aria-label="Tecnologías">${p.etiquetas.map(e => `<li>${e}</li>`).join('')}</ul>`;
  const botones = p => `<div class="acciones">
      <button class="boton" type="button" data-ficha="${PROYECTOS.indexOf(p)}" aria-label="Ver detalles de ${p.titulo}">Ver detalles</button>
      ${p.sitio ? `<a class="boton linea" href="${p.sitio[1]}">${p.sitio[0]}</a>` : ''}</div>`;

  const estrella = PROYECTOS.find(p => p.destacado);
  $('destacado').innerHTML = carrusel(estrella) + `<div class="texto"><h2>${estrella.titulo}</h2><div><p>${estrella.resumen}</p>${etiquetas(estrella)}${botones(estrella)}</div></div>`;
  activar($('destacado').querySelector('.carrusel'), estrella);

  const FILTROS = { todos: 'Todos', software: 'Software', datos: 'Datos e IA', infra: 'Infraestructura' };
  function pintar(tipo) {
    $('filtros').innerHTML = Object.entries(FILTROS).map(([k, v]) => `<button type="button" data-tipo="${k}" aria-pressed="${k === tipo}">${v}</button>`).join('');
    const lista = PROYECTOS.filter(p => !p.destacado && (tipo === 'todos' || p.tipo === tipo));
    visor.disconnect();
    visor.observe($('destacado').querySelector('.carrusel'));
    $('rejilla').innerHTML = lista.map(p => `<article>${carrusel(p)}<div class="texto"><h3>${p.titulo}</h3><p>${p.resumen}</p>${etiquetas(p)}${botones(p)}</div></article>`).join('');
    $('rejilla').querySelectorAll('.carrusel').forEach((c, i) => activar(c, lista[i]));
  }
  pintar('todos');
  $('filtros').onclick = e => { const t = e.target.dataset.tipo; if (t) { pintar(t); $('filtros').querySelector(`[data-tipo=${t}]`).focus(); } };

  /* ---------- Ficha del proyecto ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-ficha]'); if (!b) return;
    const p = PROYECTOS[b.dataset.ficha];
    $('ficha').innerHTML = `<div class="hoja">
      <button class="cerrar" type="button" aria-label="Cerrar">×</button>
      <h2 id="ficha-titulo">${p.titulo}</h2>
      <p><strong>Problema.</strong> ${p.problema}</p>
      <p><strong>Enfoque.</strong> ${p.enfoque}</p>
      ${p.sitio || p.codigo ? `<div class="acciones">${p.sitio ? `<a class="boton" href="${p.sitio[1]}">${p.sitio[0]}</a>` : ''}${p.codigo ? `<a class="boton linea" href="${p.codigo}">Código en GitHub</a>` : ''}</div>` : ''}
      ${[...(p.videos || []), ...p.imagenes].map(i => `<figure>${i.video ? `<video src="${i.video}" controls muted playsinline preload="metadata" aria-label="${i.alt}"></video>` : `<img src="${ruta(i)}" alt="${i.alt}">`}<figcaption>${i.pie}</figcaption></figure>`).join('')}
    </div>`;
    $('ficha').showModal(); $('ficha').scrollTop = 0;
  });
  $('ficha').addEventListener('click', e => { if (e.target === $('ficha') || e.target.closest('.cerrar')) $('ficha').close(); });

  /* ---------- Tema y correo ---------- */
  $('tema').onclick = () => {
    const r = document.documentElement, oscuro = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    r.dataset.theme = oscuro ? 'light' : 'dark';
    try { localStorage.setItem('tema', r.dataset.theme); } catch {}
  };
  $('copiar').onclick = async e => {
    const b = e.target;
    try { await navigator.clipboard.writeText('janierfarid@gmail.com'); b.textContent = 'Correo copiado'; }
    catch { b.textContent = 'Selecciónalo y cópialo'; }
    setTimeout(() => b.textContent = 'Copiar correo', 2500);
  };
}
