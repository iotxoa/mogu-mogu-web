export const themes = [
  { id: 'japon', name: 'Japón', detail: '7–13 diciembre · 2026' },
  { id: 'italia', name: 'Italia', detail: 'Menú por preparar' },
  { id: 'mediterraneo', name: 'Mediterráneo', detail: 'Menú por preparar' },
  { id: 'india', name: 'India', detail: 'Menú por preparar' }
];

export function destination(edition) {
  return '<img class="edition-art" src="./artwork/cover-' + edition +
    '.webp" width="960" height="720" alt="">';
}

export const characters = {
  jurgi: {
    name: 'Jurgi',
    species: 'Capibara',
    prop: 'El bentō verde',
    greeting: 'Tu desayuno espera en el táper.'
  },
  irati: {
    name: 'Irati',
    species: 'Hurón',
    prop: 'La cuchara de madera',
    greeting: 'Una cocina compartida, a tu ritmo.'
  }
};

export function portrait(persona) {
  return '<img class="portrait" src="./artwork/portrait-' + persona +
    '.webp" width="960" height="720" alt="">';
}

export function mascots() {
  return '<img class="mascots airbrush" src="./artwork/jurgi-irati-airbrush.webp" width="1448" height="1086" alt="Jurgi, la capibara, con su bentō verde e Irati, el hurón, con una cuchara naranja.">';
}

const paths = {
  inicio: 'M3 11 12 3l9 8v9h-6v-6H9v6H3Z',
  menu: 'M3 5h18v15H3zm0 5h18M8 3v4m8-4v4M7 14h3m4 0h3m-10 3h3',
  compra: 'M3 4h3l3 11h10l2-8H7m3 13h.01m8 0h.01',
  cocina: 'M6 17v3h12v-3m-12 0v-4a4 4 0 0 1-1-8 5 5 0 0 1 7-2 5 5 0 0 1 7 2 4 4 0 0 1-1 8v4Zm4-4v4m4-4v4',
  despensa: 'M4 3h16v18H4zM4 12h16M8 8h2m-2 8h2',
  diario: 'M5 9h14v12H5zm3 0V6a4 4 0 0 1 8 0v3m-4 5v3',
  photo: 'M3 5h18v14H3zm0 11 5-5 4 4 3-3 6 6M16 9h.01',
  print: 'M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7zm10-3h.01',
  share: 'M7.8 11l8-5m-8 7 8 5M8 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm13-7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm0 14a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z'
};

export function icon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="' + paths[name] + '"/></svg>';
}
