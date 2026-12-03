// =========================================================
//   Contacto: WhatsApp primero (es donde el cliente ya está), el correo como segunda opción
//   y en grande para copiarlo, qué contarnos para empezar y la ubicación.
//   Sin número de WhatsApp, el correo pasa a ser el botón principal.
//   Los textos salen de la sección Contacto en content.js
// =========================================================

function renderContact() {
  const section = CATS[cat];
  const byKey = (key) => section.items.find((it) => it.key === key);
  const waItem = byKey('whatsapp');
  const mailItem = byKey('correo');
  const place = byKey('ubicacion');
  const withWhatsApp = hasWhatsApp();

  // Columna principal: invitación, botones y el correo para copiar
  const main = el('div', 'contact-main');
  main.append(el('h2', 'contact-heading', section.heading), el('p', 'contact-intro', section.intro));

  const actions = el('div', 'contact-actions');
  if (withWhatsApp) actions.append(renderCta(waItem.cta));
  actions.append(renderCta(mailItem.cta, withWhatsApp ? 'cta cta-ghost' : 'cta'));
  main.append(actions);
  if (withWhatsApp) main.append(el('p', 'contact-note', waItem.body));

  main.append(el('p', 'contact-eyebrow contact-or', 'O escríbanos al correo'), emailBox(mailItem.sub), el('p', 'contact-note', mailItem.body));

  // Columna lateral: qué contarnos, el número para quien está en el computador y dónde estamos
  const side = el('aside', 'contact-side');
  const topics = el('ul', 'contact-topics');
  topics.append(...section.topics.map((t) => el('li', '', t)));
  side.append(el('p', 'contact-eyebrow', 'Para empezar, cuéntenos'), topics);
  if (withWhatsApp) side.append(sideBlock(waItem.title, waItem.sub, 'Escríbanos desde su celular.'));
  side.append(sideBlock(place.title, place.sub, place.body));

  contactBox.replaceChildren(main, side);
}

function sideBlock(title, name, note) {
  const block = el('div', 'contact-place');
  block.append(el('p', 'contact-eyebrow', title), el('p', 'contact-place-name', name), el('p', 'contact-place-note', note));
  return block;
}

// La dirección se puede leer, seleccionar y copiar: "Escribir correo" no abre nada
// en equipos sin programa de correo (por ejemplo, quien usa Gmail en el navegador)
function emailBox(address) {
  const box = el('div', 'contact-email');
  const text = el('span', 'ce-address', address);
  const copy = el('button', 'ce-copy', 'Copiar');
  copy.type = 'button';
  copy.addEventListener('click', () => copyAddress(address, text, copy));
  box.append(text, copy);
  return box;
}

function copyAddress(address, text, button) {
  const say = (label) => {
    button.textContent = label;
    clearTimeout(button.resetTimer);
    button.resetTimer = setTimeout(() => (button.textContent = 'Copiar'), 2200);
  };
  // Si el navegador no deja copiar, se selecciona la dirección para copiarla a mano
  const selectIt = () => {
    const range = document.createRange();
    range.selectNodeContents(text);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    say('Selecciónela y cópiela');
  };
  if (!navigator.clipboard) return selectIt();
  navigator.clipboard.writeText(address).then(() => say('Copiado'), selectIt);
}
