// =========================================================
//   Pintar: barra, lista y detalle (incluye las fotos del equipo)
//   Lee el estado (cat, item, itemBtns) que vive en app.js. Inicio va en home.js y los planes en plans.js
// =========================================================

// La sección abierta se marca como página actual: el lector de pantalla la anuncia así
function renderCats() {
  catBtns.forEach((btn, i) => {
    btn.classList.toggle('on', i === cat);
    if (i === cat) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });
  list.setAttribute('aria-label', CATS[cat].label);
}

function renderList() {
  itemBtns = CATS[cat].items.map((it, i) => {
    const btn = el('button', 'item');
    btn.type = 'button';
    btn.style.setProperty('--i', i); // orden de llegada en la cascada
    fillRow(btn, it);
    btn.addEventListener('click', () => selectItem(i));
    return btn;
  });
  list.replaceChildren(...itemBtns);
  markItem();
}

// Contenido de una fila: punto y textos, o foto si es un integrante del equipo
function fillRow(btn, it) {
  const view = it.github ? friendView(it) : it;
  const text = el('span', 'itx');
  text.append(el('span', 'it-t', view.title), el('span', 'it-s', view.sub));
  btn.classList.toggle('friend', Boolean(it.github));
  btn.replaceChildren(it.github ? avatar(view) : el('span', 'dot'), text);
}

function avatar(view) {
  const box = el('span', 'avatar');
  const img = el('img');
  img.alt = '';
  img.loading = 'lazy';
  img.addEventListener('error', () => img.remove()); // sin foto: queda el recuadro gris
  img.src = view.avatar;
  box.append(img);
  return box;
}

// El ítem elegido se marca como actual ("actual" en el lector de pantalla, no "botón presionado")
function markItem() {
  itemBtns.forEach((btn, i) => {
    btn.classList.toggle('on', i === item);
    if (i === item) btn.setAttribute('aria-current', 'true');
    else btn.removeAttribute('aria-current');
  });
}

function renderDetail() {
  const it = CATS[cat].items[item];
  const view = it.github ? friendView(it) : it;
  renderAvatar(view);
  dSub.textContent = it.github ? view.detailSub : view.sub;
  dTitle.textContent = view.title;
  // Un integrante sin descripción muestra solo foto, nombre y enlace
  const paragraphs = view.body ? view.body.split('\n\n') : [];
  dBody.replaceChildren(...paragraphs.map((text) => el('p', '', text)));
  dBody.hidden = paragraphs.length === 0;
  renderService(it);

  const points = view.points || [];
  dPoints.replaceChildren(...points.map((x) => el('li', '', x)));
  dPoints.hidden = points.length === 0;

  dCta.replaceChildren();
  if (view.cta) dCta.append(renderCta(view.cta));
}

// Ficha del servicio: qué incluye (nombre y para qué sirve) y cómo se paga
function renderService(it) {
  const features = it.features || [];
  detail.classList.toggle('service', features.length > 0);
  dFeatures.hidden = features.length === 0;
  dFeatures.replaceChildren(...features.map((f) => {
    const row = el('li');
    row.append(el('span', 'f-name', f.name), el('span', 'f-desc', f.desc));
    return row;
  }));

  dPay.hidden = !it.pay;
  if (it.pay) dPay.replaceChildren(el('span', 'pay-label', 'Cómo se paga'), el('span', 'pay-value', it.pay));
}

// Foto grande del integrante; en los demás ítems no se muestra
function renderAvatar(view) {
  const show = Boolean(view.avatar);
  detail.classList.toggle('person', show);
  dAvatar.hidden = !show;
  if (!show) return;
  const img = dAvatar.querySelector('img');
  if (img.getAttribute('src') !== view.avatar) {
    img.style.visibility = '';
    img.src = view.avatar;
  }
}

// Si la foto no existe se oculta y queda el recuadro gris
dAvatar.querySelector('img').addEventListener('error', (e) => {
  e.target.style.visibility = 'hidden';
});

// Botón de una sección: abre un enlace (WhatsApp, correo) o lleva a otra sección.
// className cambia su aspecto: 'cta' es el botón blanco, 'cta cta-ghost' el de borde, 'reason-link' un enlace
function renderCta(cta, className = 'cta') {
  if (cta.href) {
    const link = el('a', className, cta.label);
    link.href = cta.href;
    if (cta.href.startsWith('http')) {
      link.target = '_blank';
      link.rel = 'noopener';
    }
    return link;
  }
  const btn = el('button', className, cta.label);
  btn.type = 'button';
  // Con item, abre directo ese plan o ítem: "Ver precio" de Página web cae en Página web
  btn.addEventListener('click', () => selectCat(catIndex(cta.section), cta.item ? itemIndex(cta.section, cta.item) : undefined));
  return btn;
}

// En celular y tablet el detalle va justo debajo del ítem activo (Inicio, Planes y Contacto no tienen lista ni detalle)
function placeDetail() {
  if (currentView() !== 'list') return;
  if (compact.matches) itemBtns[item].after(detail);
  else if (detail.parentNode !== stage) stage.append(detail);
}
