// =========================================================
//   Equipo
//   Nombre, rol y descripción salen de TEAM en content.js, escritos por nosotros.
//   De GitHub solo se usan la foto (github.com/usuario.png no cuenta en el límite de consultas)
//   y el enlace al perfil: la página no depende de lo que cada quien tenga en su perfil
// =========================================================

// Foto propia si la hay; si no, la de GitHub a 160 px, nítida tanto en la lista como en el detalle
function teamPhoto(it) {
  return it.photo || `https://github.com/${encodeURIComponent(it.github)}.png?size=160`;
}

// Cómo se ve un integrante: en la lista, su rol (o su usuario); en el detalle, foto, usuario y rol
function friendView(it) {
  const login = it.github;
  return {
    title: it.title,
    sub: it.role || `@${login}`,
    detailSub: [`@${login}`, it.role].filter(Boolean).join(' · '),
    body: it.body,
    avatar: teamPhoto(it),
    cta: { label: 'Ver perfil en GitHub', href: `https://github.com/${encodeURIComponent(login)}` }
  };
}
