// Bus d'événements léger : n'importe quel composant peut déclencher une explosion de particules.
export function burst(x, y, color, count = 28) {
  window.dispatchEvent(new CustomEvent('fx:burst', { detail: { x, y, color, count } }));
}

export function burstFromEvent(event, color, count = 14) {
  // detail > 0 : clic souris, on prend la position du pointeur ; sinon (clavier) on centre sur l'élément.
  if (event.detail > 0) return burst(event.clientX, event.clientY, color, count);
  const r = event.currentTarget.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, color, count);
}

export function burstAt(el, color, count = 28) {
  if (!el) return;
  const r = el.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, color, count);
}
