// =========================================================
//   Inicio: la propuesta y las razones para elegirnos, a la vista de una vez
//   El visitante no tiene que hacer clic en cada ítem para entender qué hacemos.
//   El primer ítem de Inicio en content.js es la propuesta; los demás, las razones
// =========================================================

function renderHome() {
  const [pitch, ...reasons] = CATS[cat].items;

  const hero = el('div', 'home-hero');
  hero.append(el('p', 'home-eyebrow', pitch.sub), el('h1', 'home-title', pitch.title), el('p', 'home-body', pitch.body));
  const actions = el('div', 'home-actions');
  if (pitch.cta) actions.append(renderCta(pitch.cta));
  if (pitch.cta2) actions.append(renderCta(pitch.cta2, 'cta cta-ghost'));
  hero.append(actions);

  const grid = el('div', 'home-reasons');
  grid.append(...reasons.map((it, i) => {
    const card = el('article', 'reason');
    card.style.setProperty('--i', i); // orden de llegada en la cascada
    card.append(el('p', 'reason-sub', it.sub), el('h2', 'reason-title', it.title), el('p', 'reason-body', it.body));
    if (it.cta) card.append(renderCta(it.cta, 'reason-link'));
    return card;
  }));

  homeBox.replaceChildren(hero, grid);
}
