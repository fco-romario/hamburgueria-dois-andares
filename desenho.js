// Desenha cada hambúrguer com os ingredientes que ele realmente leva.
const CAMADAS = {
  base: [24, (y) => `<path d="M24 ${y}h172v8a16 16 0 0 1-16 16H40a16 16 0 0 1-16-16z" fill="#e9973e"/>`],
  carne: [25, (y) => `<rect x="18" y="${y}" width="184" height="25" rx="11" fill="#6d2c1d"/><path d="M40 ${y + 9}h22M88 ${y + 15}h30M146 ${y + 8}h24" stroke="#8d4530" stroke-width="4" stroke-linecap="round"/>`],
  vegetal: [25, (y) => `<rect x="18" y="${y}" width="184" height="25" rx="11" fill="#b8792f"/><g fill="#6f9a37"><circle cx="52" cy="${y + 10}" r="3.5"/><circle cx="104" cy="${y + 16}" r="3.5"/><circle cx="160" cy="${y + 9}" r="3.5"/></g>`],
  frango: [28, (y) => `<path d="M20 ${y + 14}q-4-14 14-12q12-6 26 0q14-5 28 0q16-6 30 0q14-5 28 0q16-5 28 0q20-3 28 6q4 18-14 18q-80 6-160 0q-10 0-8-12z" fill="#dd9128"/>`],
  queijo: [7, (y) => `<path d="M16 ${y}h188v7h-26l-20 17-20-17H78l-15 12-15-12H16z" fill="#ffc02e"/>`],
  bacon: [12, (y) => `<path d="M14 ${y + 7}q16-10 32 0t32 0 32 0 32 0 32 0 32 0" fill="none" stroke="#b7261b" stroke-width="10"/><path d="M14 ${y + 7}q16-10 32 0t32 0 32 0 32 0 32 0 32 0" fill="none" stroke="#ffc9b0" stroke-width="3"/>`],
  alface: [13, (y) => `<path d="M10 ${y + 4}q0-4 8-4h184q8 0 8 4q-4 12-16 6q-10 10-22 0q-12 10-24 0q-12 10-24 0q-12 10-24 0q-12 10-24 0q-12 10-24 0q-12 10-24 0q-14 6-18-6z" fill="#5da639"/>`],
  tomate: [11, (y) => `<rect x="26" y="${y}" width="80" height="11" rx="5" fill="#d92f1c"/><rect x="114" y="${y}" width="80" height="11" rx="5" fill="#d92f1c"/>`],
  cebola: [8, (y) => `<g fill="#f6e6f3" stroke="#a5438e" stroke-width="2.5"><rect x="30" y="${y + 1}" width="50" height="6" rx="3"/><rect x="86" y="${y + 1}" width="50" height="6" rx="3"/><rect x="142" y="${y + 1}" width="48" height="6" rx="3"/></g>`],
  picles: [8, (y) => `<g fill="#8fae2f"><rect x="36" y="${y}" width="40" height="8" rx="4"/><rect x="92" y="${y}" width="40" height="8" rx="4"/><rect x="148" y="${y}" width="36" height="8" rx="4"/></g>`],
  ovo: [16, (y) => `<path d="M16 ${y + 12}q4-10 34-9h118q30-1 36 9q-2 8-18 5q-10 8-22 1q-60 3-110 0q-16 7-26-1q-12 2-12-5z" fill="#fff"/><path d="M82 ${y + 5}a28 15 0 0 1 56 0z" fill="#ffb01f"/>`],
  molho: [7, (y) => `<path d="M22 ${y}h176v5q-6 9-13 0h-30q-7 16-14 0H84q-6 10-12 0H40q-8 12-14 0h-4z" fill="#ffdf9a"/>`],
  topo: [58, (y) => `<path d="M22 ${y + 58}q-2-58 88-58t88 58z" fill="#e9973e"/><g fill="#fff0d2"><ellipse cx="72" cy="${y + 24}" rx="5" ry="3"/><ellipse cx="104" cy="${y + 13}" rx="5" ry="3"/><ellipse cx="138" cy="${y + 20}" rx="5" ry="3"/><ellipse cx="116" cy="${y + 32}" rx="5" ry="3"/><ellipse cx="164" cy="${y + 36}" rx="5" ry="3"/><ellipse cx="50" cy="${y + 42}" rx="5" ry="3"/></g>`],
};

function desenharBurger(recheio, alturaMinima) {
  const pilha = ["base"].concat(recheio, "topo");
  const total = pilha.reduce((s, c) => s + CAMADAS[c][0], 0);
  const altura = Math.max(total + 8, alturaMinima || 0);
  let y = altura - 4;
  const partes = pilha.map((c, i) => {
    y -= CAMADAS[c][0];
    return `<g class="camada" style="--i:${i}">${CAMADAS[c][1](y)}</g>`;
  });
  return `<svg viewBox="0 0 220 ${altura}">${partes.join("")}</svg>`;
}
