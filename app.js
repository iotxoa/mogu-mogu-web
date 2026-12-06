import { days, meals, shop, bases, tasks, thaw } from './menu.js';
import { themes, characters, destination, mascots, portrait, icon } from './art.js';
import { foodByDay, foodIllustration } from './food-art.js';
import { mealLabels as labels, linkedRecipe, openRecipe, closeRecipe } from './recipe.js';
import { openArtwork } from './artwork-viewer.js';

let backend;
const view = document.querySelector('#view');
const nav = document.querySelector('#nav');
const status = document.querySelector('#status');
const account = document.querySelector('#account');
const pages = { inicio: 'Inicio', menu: 'Menú', compra: 'Compra', cocina: 'Cocina', despensa: 'Despensa', diario: 'Diario' };
const dates = days.map((_, i) => '2026-12-' + String(i + 7).padStart(2, '0'));
const demoKey = 'mogu-mogu.demo';
const euro = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });
const symbols = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = (value) => String(value ?? '').replace(/[&<>"']/g, char => symbols[char]);
let page = 'inicio';
let week = 'japon';
let day = 0;
let guideStep = 0;
const defaultPreferences = { start_page: 'menu', menu_overview: false };
const shortcuts = { menu: 'Abrir el menú de Japón', compra: 'Abrir la compra de Japón', cocina: 'Abrir Cocina de Japón' };
let guideDraft = { ...defaultPreferences };
let signInPersona;
let shownPersona = 'jurgi';
let signedIn = false;
let profile;
let items = {};
let journal = {};
let busy = false;

function card(title, body) {
  return '<article><h3>' + title + '</h3>' + body + '</article>';
}

function button(label, action, value = '') {
  return '<button type="button" class="pill" data-' + action + '="' + value + '">' + label + '</button>';
}

function photoButton(label, artwork) {
  return '<button type="button" class="pill icon-button" data-artwork="' + artwork +
    '" aria-label="' + label + '" title="' + label + '">' + icon('photo') + '</button>';
}

function checklist(key, label, price = '') {
  return '<label class="check"><input type="checkbox" data-item="' + key + '"' +
    (items[key] ? ' checked' : '') + '><span>' + label + '</span><small>' + price + '</small></label>';
}

function loadDemo() {
  try {
    const saved = JSON.parse(localStorage.getItem(demoKey) || '{}');
    items = saved.items || {};
    const persona = ['jurgi', 'irati'].includes(saved.persona) ? saved.persona : undefined;
    if (persona) profile = demoProfile(saved, persona);
  } catch {
    items = {};
  }
}

function demoProfile(saved, persona) {
  const savedPrefs = saved.preferences?.[persona];
  return {
    persona, onboarded: Boolean(saved.guides?.[persona]),
    start_page: Object.hasOwn(shortcuts, savedPrefs?.start_page) ? savedPrefs.start_page : 'menu',
    menu_overview: savedPrefs?.menu_overview === true
  };
}

function saveDemo() {
  const saved = JSON.parse(localStorage.getItem(demoKey) || '{}') || {};
  saved.items = items;
  if (profile) {
    saved.persona = profile.persona;
    saved.guides = { ...saved.guides, [profile.persona]: profile.onboarded };
    saved.preferences = { ...saved.preferences, [profile.persona]: {
      start_page: profile.start_page, menu_overview: profile.menu_overview
    }};
  }
  localStorage.setItem(demoKey, JSON.stringify(saved));
}

async function loadProfile() {
  [profile] = await backend.api('members?select=user_id,household_id,persona,onboarded,start_page,menu_overview');
  if (profile) {
    guideDraft = {
      start_page: profile.start_page || defaultPreferences.start_page,
      menu_overview: profile.menu_overview === true
    };
    await loadItems();
  }
}

async function loadItems() {
  const rows = await backend.api('household_items?select=item_key,value&week=eq.japon&household_id=eq.' + profile.household_id);
  items = Object.fromEntries(rows.map(row => [row.item_key, row.value]));
}

async function loadJournal() {
  const rows = await backend.api('journal?select=entry_date,rating,feeling,note&entry_date=gte.2026-12-07&entry_date=lte.2026-12-13');
  journal = Object.fromEntries(rows.map(row => [row.entry_date, row]));
}

function home() {
  const shortcut = shortcuts[profile?.start_page] || shortcuts.menu;
  return '<section class="landing-hero" aria-labelledby="landing-title"><div class="landing-image">' + mascots() +
    '</div><div class="landing-copy"><p class="eyebrow">Mesa para dos</p><h1 id="landing-title">mogu<br> mogu<span>.</span></h1>' +
    '<p class="lede">Dos bichos, cuatro destinos y muchas cosas ricas.</p><div class="actions">' +
    button(shortcut, 'shortcut') + button('Explorar semanas', 'jump', 'editions') +
    '</div></div><div class="landing-tools">' + photoButton('Ver ilustración de bienvenida', 'duo') + '</div></section>' +
    '<section class="landing-section" id="editions" tabindex="-1" aria-labelledby="editions-title">' +
    '<div class="landing-section-head"><h2 id="editions-title">Elige una semana</h2>' +
    photoButton('Ver las portadas', 'japon') + '</div><div class="destinations">' + themes.map(theme =>
      '<button class="destination ' + theme.id + '" data-week="' + theme.id + '">' + destination(theme.id) +
      '<span><strong>' + theme.name + '</strong><small>' + theme.detail + '</small></span></button>').join('') + '</div></section>' +
    '<section class="landing-section" aria-labelledby="crew"><div class="landing-section-head"><h2 id="crew">En esta cocina</h2>' +
    photoButton('Ver los retratos', 'jurgi') + '</div><div class="crew">' +
    Object.entries(characters).map(([id, character]) =>
      '<article class="character ' + id + '">' + portrait(id) + '<div><p class="eyebrow">' +
      character.species + '</p><h3>' + character.name + '</h3><p>' + character.prop + '</p>' +
      button('Ver perfil de ' + character.name, 'profile', id) + '</div></article>'
    ).join('') + '</div></section>';
}

function characterProfile() {
  const character = characters[shownPersona];
  const current = shownPersona === profile?.persona;
  return '<section class="entry-layout character-profile ' + shownPersona + '"><div class="entry-art">' +
    portrait(shownPersona) + photoButton('Ver retrato de ' + character.name, shownPersona) +
    '</div><div class="entry-content"><p class="eyebrow">' + character.species + '</p><h1>' +
    character.name + '.</h1><p class="lede">' + character.prop + '</p><p>' + character.greeting +
    '</p><div class="actions">' + button('Ver su desayuno en Japón', 'breakfast', shownPersona) +
    (current ? button('Mis preferencias', 'page', 'guia') : '') + '</div></div></section>';
}

function guide() {
  const persona = profile?.persona || 'irati';
  const character = characters[persona];
  const isJurgi = persona === 'jurgi';
  const steps = [
    { title: 'Hola, ' + character.name + '.', lead: character.greeting, copy: isJurgi
      ? 'Abre Menú para encontrar tu desayuno para llevar. En Despensa verás qué táper toca sacar la noche anterior.'
      : 'En Menú tienes tu desayuno y las comidas para dos. Abre cualquier plato para ver la receta y marcar los pasos.' },
    { title: '¿Por dónde empiezas?', lead: 'Elige el acceso principal que verás en portada.',
      question: choices('start_page', 'Acceso de portada', [
        ['menu', 'Menú', 'Los platos y las recetas de cada día.'],
        ['compra', 'Compra', 'La lista para ir al súper.'],
        ['cocina', 'Cocina', 'Las bases y tu parte del batch cooking.']
      ], guideDraft.start_page) },
    { title: '¿Cómo miras el menú?', lead: 'Podrás usar ambas vistas cuando quieras.',
      question: choices('menu_overview', 'Vista inicial del menú', [
        ['false', 'Día a día', 'Cuatro fichas ilustradas y el índice semanal plegado.'],
        ['true', 'Semana de un vistazo', 'El índice semanal abierto al entrar en Menú.']
      ], String(guideDraft.menu_overview)) }
  ];
  const step = steps[guideStep];
  return '<section class="entry-layout guide-layout ' + persona + '"><div class="entry-art">' +
    portrait(persona) + photoButton('Ver retrato', persona) + '</div><div class="entry-content">' +
    '<div class="guide-exit">' + button('Salir', 'page', 'inicio') + '</div>' +
    '<p class="eyebrow">Guía de ' + character.name + ' · Paso ' + (guideStep + 1) + ' de ' + steps.length + '</p>' +
    '<ol class="guide-progress" aria-label="Pasos de la guía">' +
    steps.map((_, index) => '<li' + (index === guideStep ? ' aria-current="step"' : '') + '>' +
      '<button data-guide-step="' + index + '" aria-label="Ir al paso ' + (index + 1) + '">' + (index + 1) + '</button></li>').join('') +
    '</ol><h1 tabindex="-1">' + step.title + '</h1><p class="lede">' +
    step.lead + '</p>' + (step.question || '<p>' + step.copy + '</p>') + '<div class="actions entry-actions">' +
    (guideStep > 0 ? button('Atrás', 'guide-step', String(guideStep - 1)) : '') +
    (guideStep < steps.length - 1 ? button('Continuar', 'guide-step', String(guideStep + 1)) :
      button('Guardar y entrar', 'onboard')) + '</div></div></section>';
}

function choices(name, legend, options, selected) {
  return '<fieldset class="welcome-choices"><legend class="sr-only">' + legend + '</legend>' +
    options.map(([value, title, description]) => '<label><input type="radio" name="' + name +
      '" value="' + value + '"' + (selected === value ? ' checked' : '') +
      '><span><strong>' + title + '</strong><small>' + description + '</small></span></label>').join('') + '</fieldset>';
}

function menu() {
  const overview = '<details class="weekly-index"' + (profile?.menu_overview ? ' open' : '') +
    '><summary>Ver todas las recetas de la semana</summary><div class="weekly-days">' +
    days.map((label, index) => '<section><h3>' + label + '</h3><ul>' + labels.map((meal, slot) =>
      '<li><button type="button" data-recipe="' + index + '-' + slot + '"><small>' + meal +
      '</small><span>' + meals[index][slot] + '</span></button></li>').join('') + '</ul></section>').join('') +
    '</div></details>';
  return (profile?.menu_overview ? overview : '') +
    '<div class="menu-index"><div class="tabs days" aria-label="Días de la semana">' + days.map((label, index) =>
    '<button data-day="' + index + '" aria-pressed="' + (index === day) + '">' + label + '</button>').join('') +
    '</div></div><h2 class="day-heading">' + days[day] + '</h2><div class="recipes">' +
    labels.map((label, slot) => '<article class="dish"><button type="button" class="dish-link" data-recipe="' + day + '-' + slot + '">' +
      foodIllustration(foodByDay[day][slot]) + '<span class="dish-copy"><span class="eyebrow">' + label +
      '</span><strong>' + meals[day][slot] + '</strong><span class="dish-open">Abrir receta</span></span></button></article>'
    ).join('') + '</div>' +
    (profile?.menu_overview ? '' : overview) + '<details class="weekly-index"><summary>Pesos y desayunos para llevar</summary>' +
    '<p>Pesa arroz, fideos y avena en seco. Lleva los desayunos perecederos en una bolsa térmica con acumulador y refrigéralos al llegar.</p></details>';
}

function shopping() {
  let total = 0;
  let pending = 0;
  const groups = shop.map(([name, products], group) => card(name, products.map(([product, qty, price], index) => {
    const key = 's' + group + '_' + index;
    total += Math.round(price * 100);
    if (!items[key]) pending += Math.round(price * 100);
    return checklist(key, product + ' · ' + qty, euro.format(price));
  }).join(''))).join('');
  return '<div class="totals"><div><small>Compra completa</small><strong>' + euro.format(total / 100) +
    '</strong></div><div><small>Pendiente</small><strong>' + euro.format(pending / 100) +
    '</strong></div></div><p>Estimación del plan original. Incluye la compra de los condimentos opcionales.</p>' +
    button('Copiar compra pendiente', 'copy') + '<div class="groups">' + groups + '</div>';
}

function kitchen() {
  const complete = tasks.reduce((sum, _, i) => sum + Number(Boolean(items['t' + i + 'a'])) +
    Number(Boolean(items['t' + i + 'b'])), 0);
  return '<p>Domingo · 120–150 min · dos personas · sin horno</p><div class="groups">' +
    bases.map(([code, title, time, instructions, allotment]) =>
      card(title, '<p class="eyebrow">' + code + ' · ' + time + '</p><p>' + instructions + '</p><p><strong>' + allotment + '</strong></p>')).join('') +
    '</div><h2>Reparto de tareas</h2><p>' + complete + ' de ' + tasks.length * 2 + ' completadas</p>' +
    tasks.map(([time, irati, jurgi], i) => card(time + ' min', checklist('t' + i + 'a', 'Irati · ' + irati) +
      checklist('t' + i + 'b', 'Jurgi · ' + jurgi))).join('') +
    '<p class="notice">Enfría cada preparación en recipientes poco profundos y guárdala en frío dentro de las dos horas siguientes a la cocción. Etiqueta los táperes al repartirlos.</p>';
}

function pantry() {
  return '<div class="groups">' +
    card('Ya tenemos', '<p>250 g de fideos, 500 g de avena, 1,2 kg de pan, aceite, sal, perejil y canela.</p>') +
    card('Nevera', '<p>B1, D1 y F1. Guarda A1 en el congelador y pásalo a la nevera el lunes por la noche.</p>') +
    card('Congelador', '<p>A1–A4, B2, C1–C2, D2–D3, E1–E3 y F2–F3. Si el tofu se vende en paquetes grandes, congela las porciones de final de semana siguiendo el envase.</p>') +
    card('Sobrantes previstos', '<p>140 g de arroz, 850 g de harina, 200 g de lentejas, 170 g de avena, 320 g de pan, 400 g de patatas, 50 g de zanahorias y 1 huevo. Antes de desayunos libres y meriendas.</p>') +
    '</div><h2>La noche anterior</h2><article>' +
    thaw.map(([when, what], index) => checklist('d' + index, when + ' · ' + (index === 1 ? 'A1; ' : '') + what)).join('') +
    '</article><p class="notice">Descongela en la nevera. Para el chahan, cuece el arroz ese mismo día y saltéalo al terminar. Recalienta solo lo que vayáis a comer, hasta que esté bien caliente.</p>' +
    '<form data-form="inventory"><label for="inventory">Inventario de fin de semana · compartido</label>' +
    '<textarea id="inventory" name="inventory" maxlength="4000" rows="4">' + escape(items.inventory) + '</textarea>' +
    '<button class="pill">Guardar inventario</button></form>';
}

function options(name, label, values, selected) {
  return '<label for="' + name + '">' + label + '</label><select name="' + name + '" id="' + name + '">' +
    values.map(value => '<option value="' + value + '"' + (value === selected ? ' selected' : '') + '>' +
      (value || 'Sin registrar') + '</option>').join('') + '</select>';
}

const exampleJournal = {
  '2026-12-07': { rating: 'Repetir', feeling: 'Bien', note: 'El donburi quedó muy bien con un toque de jengibre. La próxima vez, dorar un poco más el tofu.' },
  '2026-12-08': { rating: 'Repetir', feeling: 'Bien', note: 'La sopa de fideos fue la favorita del día. Reservar un poco de caldo para otra cena.' },
  '2026-12-09': { rating: 'Mejorable', feeling: 'Regular', note: 'Los onigiri se deshicieron un poco. Probar a formarlos cuando el arroz esté algo más tibio.' }
};

function diary() {
  const preview = !signedIn;
  const entries = preview ? exampleJournal : journal;
  const current = entries[dates[day]] || {};
  const datesList = '<div class="tabs journal-days" aria-label="Fechas del diario">' +
    days.map((label, i) => '<button data-day="' + i + '" aria-pressed="' + (i === day) + '"' +
      (entries[dates[i]] ? ' data-filled aria-label="' + label + ', con entrada"' : '') + '>' + label + '</button>').join('') +
    '</div>';
  const banner = '<header class="journal-banner"><div><p class="eyebrow">' +
    (preview ? 'Vista previa · Entradas ficticias' : 'Cuaderno personal · Japón') +
    '</p><h1>Diario</h1><p>' + (preview
      ? 'Así se verá tu diario. ' + (backend.configured ? 'Entra con tu cuenta para escribir.' : 'Conecta Supabase para guardar tu diario privado.')
      : 'Solo tú puedes consultar y editar tus entradas.') + '</p></div>' +
    (preview && backend.configured ? button('Entrar', 'page', 'cuenta')
      : !preview && Object.keys(journal).length ? button('Exportar mi diario', 'export') : '') + '</header>';
  const title = '<h2>' + days[day] + '</h2>';
  const pageContent = preview
    ? '<article class="journal-sheet">' + title + (current.note
      ? '<dl class="journal-facts"><div><dt>Valoración</dt><dd>' + escape(current.rating) +
        '</dd></div><div><dt>Cómo me sentó</dt><dd>' + escape(current.feeling) +
        '</dd></div></dl><h3>Notas personales</h3><div class="journal-example">' + escape(current.note) + '</div>'
      : '<p>Este día todavía no tiene una entrada de ejemplo.</p>') + '</article>'
    : '<form class="journal-sheet" data-form="journal">' + title + '<div class="journal-facts">' +
      '<div>' + options('rating', 'Valoración', ['', 'Repetir', 'Mejorable', 'Descartar'], current.rating || '') + '</div>' +
      '<div>' + options('feeling', 'Cómo me sentó', ['', 'Bien', 'Regular', 'Mal'], current.feeling || '') + '</div></div>' +
      '<label for="note">Notas personales</label><textarea id="note" name="note" maxlength="4000" rows="5">' +
      escape(current.note) + '</textarea><div class="actions"><button class="pill">Guardar entrada</button>' +
      (entries[dates[day]] ? button('Borrar entrada', 'delete') : '') + '</div></form>';
  return banner + datesList + '<div class="journal-spread">' + pageContent +
    '<aside class="journal-art">' + foodIllustration(foodByDay[day][2]) + '<p>' + meals[day][2] + '</p></aside></div>';
}

function loginView() {
  const persona = signedIn ? profile?.persona : signInPersona;
  const character = characters[persona];
  const art = character ? portrait(persona) : mascots();
  let content;
  if (signedIn) {
    content = '<h1>Mi cuenta.</h1><p>' + (character ? 'Has entrado como ' + character.name + '.'
      : 'Tu cuenta todavía necesita que la vinculen a un hogar.') + '</p><div class="actions">' +
      (profile ? button('Mis preferencias', 'page', 'guia') : '') + button('Cerrar sesión', 'logout') + '</div>';
  } else if (backend.configured) {
    content = '<h1>Entra en tu cocina.</h1><p>Abre las listas de tu hogar y tu diario privado.</p>' +
      '<form data-form="login"><label for="email">Correo</label>' +
      '<input id="email" name="email" type="email" autocomplete="username" required>' +
      '<label for="password">Contraseña</label><input id="password" name="password" type="password" autocomplete="current-password" required>' +
      '<button class="pill">Iniciar sesión</button></form>';
  } else {
    content = '<h1>Entra en la cocina.</h1><p>Elige tu personaje para probar su recorrido. Las cuentas se activan al conectar Supabase.</p>' +
      '<div class="actions choose-persona">' + Object.entries(characters).map(([id, value]) => button('Soy ' + value.name, 'persona', id)).join('') + '</div>';
  }
  return '<section class="entry-layout ' + (persona || 'duo') + '"><div class="entry-art">' +
    art + photoButton('Ver ilustración', persona || 'duo') + '</div><div class="entry-content">' + content + '</div></section>';
}

function render() {
  const theme = themes.find(value => value.id === week);
  const isWeek = Object.hasOwn(pages, page) && page !== 'inicio';
  document.body.dataset.theme = isWeek ? week : 'casa';
  document.body.dataset.page = page;
  const displayName = profile?.persona === 'jurgi' ? 'Jurgi' : 'Irati';
  account.innerHTML = page === 'guia' ? button('Salir', 'page', 'inicio') : backend.configured
    ? button(signedIn && profile ? displayName : signedIn ? 'Mi cuenta' : 'Entrar', 'page', 'cuenta')
    : button(page === 'cuenta' ? 'Inicio' : 'Probar entrada', 'page', page === 'cuenta' ? 'inicio' : 'cuenta');
  nav.hidden = page === 'guia' || (page === 'cuenta' && !signedIn);
  nav.innerHTML = Object.entries(pages).map(([id, name]) =>
    '<button data-page="' + id + '" aria-label="' + name + '"' + (id === page ? ' aria-current="page"' : '') + '>' + icon(id) +
    '<span aria-hidden="true">' + name + '</span></button>').join('');
  if (page === 'inicio') view.innerHTML = home();
  else if (page === 'guia') view.innerHTML = guide();
  else if (page === 'cuenta') view.innerHTML = loginView();
  else if (page === 'perfil') view.innerHTML = characterProfile();
  else if (page === 'diario') view.innerHTML = diary();
  else {
    const cover = destination(theme.id);
    const coverClass = page === 'menu' ? ' edition-front' : '';
    const title = page === 'menu' ? (week === 'japon' ? 'Japón doméstico' : theme.name) : pages[page];
    view.innerHTML = '<header class="week-head ' + theme.id + coverClass + '"><div><p class="eyebrow">' + theme.name +
      ' · ' + theme.detail + '</p><h1>' + title +
      '</h1>' + (page === 'menu' ? photoButton('Ver portada de ' + theme.name, theme.id) : '') +
      '</div><div class="cover-art">' + cover + '</div></header>';
    if (week !== 'japon' && page !== 'diario') {
      view.innerHTML += '<p class="notice">Esta semana todavía está por preparar.</p>' + button('Elegir otra semana', 'page', 'inicio');
    } else if (['compra', 'cocina', 'despensa'].includes(page) && backend.configured && !profile) {
      view.innerHTML += '<p class="notice">Entra con una cuenta vinculada al hogar para usar las listas compartidas.</p>' +
        button(signedIn ? 'Mi cuenta' : 'Entrar', 'page', 'cuenta');
    } else {
      const content = { menu, compra: shopping, cocina: kitchen, despensa: pantry, diario: diary };
      if (backend.configured && profile && ['compra', 'cocina', 'despensa'].includes(page)) {
        view.innerHTML += button('Actualizar desde el hogar', 'sync');
      }
      view.innerHTML += content[page]();
    }
  }
}

async function go(next) {
  if (next === 'guia') {
    guideStep = 0;
    guideDraft = {
      start_page: profile?.start_page || defaultPreferences.start_page,
      menu_overview: profile?.menu_overview || defaultPreferences.menu_overview
    };
  }
  if (next === 'diario') {
    week = 'japon';
    day = 0;
    if (signedIn) await loadJournal();
  }
  if (profile && backend.configured && week === 'japon' && ['compra', 'cocina', 'despensa'].includes(next)) {
    await loadItems();
  }
  page = next;
  render();
  animateIn(view);
  view.focus();
  window.scrollTo(0, 0);
}

function animateIn(element) {
  if (!element?.animate || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  element.animate(
    [{ opacity: 0.66, transform: 'translateY(7px)' }, { opacity: 1, transform: 'translateY(0)' }],
    { duration: 230, easing: 'cubic-bezier(.2,.7,.25,1)' }
  );
}

function showArtwork(id, opener) {
  if (id === 'duo') {
    openArtwork([{ src: './artwork/jurgi-irati-airbrush.webp', title: 'Jurgi e Irati en Mogu Mogu' }], 0, opener);
    return;
  }
  const covers = themes.some(theme => theme.id === id);
  const items = covers
    ? themes.map(theme => ({ id: theme.id, src: './artwork/cover-' + theme.id + '.webp', title: theme.name }))
    : Object.entries(characters).map(([name, character]) => ({
      id: name, src: './artwork/portrait-' + name + '.webp', title: character.name + ' · ' + character.species
    }));
  openArtwork(items, items.findIndex(item => item.id === id), opener);
}

if (window.matchMedia) {
  const texturedPointer = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let pendingFrame = 0;
  view.addEventListener('pointermove', event => {
    if (!texturedPointer.matches || pendingFrame) return;
    const poster = event.target.closest('.landing-hero');
    if (!poster) return;
    pendingFrame = requestAnimationFrame(() => {
      pendingFrame = 0;
      const bounds = poster.getBoundingClientRect();
      poster.style.setProperty('--pointer-x', (event.clientX - bounds.left) + 'px');
      poster.style.setProperty('--pointer-y', (event.clientY - bounds.top) + 'px');
    });
  });
  view.addEventListener('pointerout', event => {
    const poster = event.target.closest('.landing-hero');
    if (poster && !poster.contains(event.relatedTarget)) {
      cancelAnimationFrame(pendingFrame);
      pendingFrame = 0;
      poster.style.removeProperty('--pointer-x');
      poster.style.removeProperty('--pointer-y');
    }
  });
}

async function updateItem(key, value) {
  if (backend.configured) {
    await backend.api('rpc/save_item', { method: 'POST', body: {
      target: profile.household_id, week_id: 'japon', key, new_value: value
    }});
    items[key] = value;
  } else {
    const before = items;
    items = { ...items, [key]: value };
    try { saveDemo(); } catch (error) { items = before; throw error; }
  }
}

async function run(action, fallback, onError) {
  if (busy) {
    onError?.();
    return;
  }
  busy = true;
  status.textContent = '';
  try {
    await action();
  } catch (error) {
    onError?.();
    if (error.status === 401 && signedIn) {
      backend.forget();
      signedIn = false;
      profile = undefined;
      items = {};
      journal = {};
      page = 'cuenta';
      render();
      status.textContent = 'La sesión ha caducado. Vuelve a entrar.';
    } else {
      status.textContent = fallback || 'No se pudo completar el cambio. Inténtalo de nuevo.';
    }
  } finally {
    busy = false;
  }
}

document.addEventListener('change', event => {
  const input = event.target;
  if (input.matches('.welcome-choices input[type="radio"]')) {
    if (input.name === 'start_page') guideDraft.start_page = input.value;
    if (input.name === 'menu_overview') guideDraft.menu_overview = input.value === 'true';
    return;
  }
  const key = input.dataset.item;
  if (!key) return;
  const value = input.checked;
  input.disabled = true;
  run(async () => {
    await updateItem(key, value);
    render();
    view.querySelector('[data-item="' + key + '"]')?.focus({ preventScroll: true });
    status.textContent = 'Lista guardada.';
  }, 'No se pudo guardar la casilla.', () => {
    input.checked = Boolean(items[key]);
    input.disabled = false;
  });
});

document.addEventListener('submit', event => {
  const kind = event.target.dataset.form;
  if (!kind) return;
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  run(async () => {
    if (kind === 'login') {
      await backend.login(data.email.trim(), data.password);
      signedIn = true;
      event.target.reset();
      try {
        await loadProfile();
      } catch (error) {
        backend.forget();
        signedIn = false;
        profile = undefined;
        throw error;
      }
      await go(profile ? (profile.onboarded ? 'inicio' : 'guia') : 'cuenta');
    } else if (kind === 'inventory') {
      await updateItem('inventory', data.inventory);
      status.textContent = 'Inventario guardado.';
    } else {
      const date = dates[day];
      await backend.api('rpc/save_journal', { method: 'POST', body: {
        day: date, new_rating: data.rating, new_feeling: data.feeling, new_note: data.note
      }});
      journal[date] = data;
      render();
      status.textContent = 'Entrada guardada.';
    }
  }, kind === 'login' ? 'No se pudo entrar. Comprueba tus datos y la conexión.' : 'No se pudo guardar. Se conserva el formulario.');
});

document.addEventListener('click', event => {
  const control = event.target.closest('button');
  if (control?.closest('#recipe, #artwork-viewer')) return;
  const controls = control?.dataset;
  if (!controls || !Object.keys(controls).length) return;
  run(async () => {
    if ('recipe' in controls) {
      const [recipeDay, slot] = controls.recipe.split('-').map(Number);
      openRecipe(recipeDay, slot, control);
    } else if ('artwork' in controls) {
      showArtwork(controls.artwork, control);
    } else if ('profile' in controls) {
      shownPersona = controls.profile;
      await go('perfil');
    } else if ('breakfast' in controls) {
      week = 'japon';
      day = 0;
      await go('menu');
      const slot = controls.breakfast === 'jurgi' ? 0 : 1;
      openRecipe(day, slot, view.querySelector('.recipes [data-recipe="0-' + slot + '"]'));
    } else if ('shortcut' in controls) {
      week = 'japon';
      day = 0;
      await go(profile?.start_page || 'menu');
    } else if ('jump' in controls) {
      const section = document.getElementById(controls.jump);
      section.focus({ preventScroll: true });
      section.scrollIntoView({ behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    } else if ('page' in controls) {
      if (controls.page === 'cuenta') signInPersona = undefined;
      await go(controls.page);
    }
    else if ('week' in controls) {
      week = controls.week;
      day = 0;
      await go('menu');
    } else if ('day' in controls) {
      const form = view.querySelector('[data-form="journal"]');
      if (form && [...form.elements].some(field => 'defaultValue' in field
        ? field.value !== field.defaultValue : field.tagName === 'SELECT' &&
          field.value !== [...field.options].find(option => option.defaultSelected)?.value) &&
        !confirm('¿Cambiar de día sin guardar la entrada?')) return;
      const strip = view.querySelector('.days');
      const scroll = strip?.scrollLeft;
      day = Number(controls.day);
      render();
      if (strip) view.querySelector('.days').scrollLeft = scroll;
      animateIn(view.querySelector('.recipes'));
      view.querySelector('[data-day="' + day + '"]')?.focus({ preventScroll: true });
    } else if ('persona' in controls) {
      if (backend.configured) {
        signInPersona = controls.persona;
        await go('cuenta');
        return;
      }
      const previous = profile;
      try {
        const saved = JSON.parse(localStorage.getItem(demoKey) || '{}');
        profile = demoProfile(saved || {}, controls.persona);
        saveDemo();
      } catch (error) { profile = previous; throw error; }
      shownPersona = profile.persona;
      await go(profile.onboarded ? 'perfil' : 'guia');
    } else if ('guideStep' in controls) {
      guideStep = Number(controls.guideStep);
      render();
      animateIn(view.querySelector('.entry-content'));
      view.querySelector('h1')?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    } else if ('onboard' in controls) {
      const settings = { ...guideDraft, onboarded: true };
      if (backend.configured) {
        const [saved] = await backend.api('members?user_id=eq.' + encodeURIComponent(profile.user_id), {
          method: 'PATCH', representation: true, body: settings
        });
        if (!saved || saved.user_id !== profile.user_id) throw new Error('No se actualizó el perfil.');
      }
      const previous = profile;
      profile = { ...profile, ...settings };
      if (!backend.configured) {
        try { saveDemo(); } catch (error) { profile = previous; throw error; }
      }
      await go('inicio');
    } else if ('sync' in controls) {
      const inventory = view.querySelector('#inventory');
      if (inventory && inventory.value !== inventory.defaultValue && !confirm('¿Actualizar sin guardar el inventario?')) return;
      await loadItems();
      render();
      status.textContent = 'Datos del hogar actualizados.';
    } else if ('copy' in controls) {
      const text = shop.flatMap(([, products], g) => products.flatMap(([label, amount], i) =>
        items['s' + g + '_' + i] ? [] : [label + ' · ' + amount])).join('\n');
      if (!text) status.textContent = 'La compra está completa.';
      else {
        try {
          await navigator.clipboard.writeText(text);
          status.textContent = 'Compra pendiente copiada.';
        } catch {
          prompt('Copia la lista de compra', text);
        }
      }
    } else if ('delete' in controls) {
      if (!confirm('¿Borrar la entrada de este día?')) return;
      await backend.api('journal?entry_date=eq.' + dates[day], { method: 'DELETE', minimal: true });
      delete journal[dates[day]];
      render();
      status.textContent = 'Entrada borrada.';
    } else if ('export' in controls) {
      const url = URL.createObjectURL(new Blob([JSON.stringify(journal, null, 2)], { type: 'application/json' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'mi-diario-mogu-mogu.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } else if ('logout' in controls) {
      signedIn = false;
      profile = undefined;
      items = {};
      journal = {};
      const closing = backend.logout();
      await go('inicio');
      await closing;
    }
  }, 'onboard' in controls ? 'No se pudieron guardar tus preferencias. Tus selecciones siguen aquí. Inténtalo de nuevo.' : undefined);
});

function openLinkedRecipe() {
  const linked = linkedRecipe();
  if (!linked) {
    closeRecipe();
    return;
  }
  [day] = linked;
  week = 'japon';
  page = 'menu';
  render();
  openRecipe(...linked);
}

try {
  backend = await import('./backend.js');
  if (!backend.configured) loadDemo();
  else if (await backend.restore()) {
    signedIn = true;
    try {
      await loadProfile();
      page = !profile ? 'cuenta' : profile.onboarded ? 'inicio' : 'guia';
    } catch (error) {
      if (error.status === 401) {
        backend.forget();
        signedIn = false;
        page = 'cuenta';
      }
      status.textContent = 'No se pudo cargar el hogar. Revisa la conexión y vuelve a entrar.';
    }
  }
  render();
  if (linkedRecipe()) openLinkedRecipe();
  else if (new URLSearchParams(location.search).get('vista') === 'diario') await run(() => go('diario'));
  window.addEventListener('hashchange', openLinkedRecipe);
} catch {
  view.textContent = 'Mogu Mogu no pudo arrancar. Revisa la configuración local de Supabase.';
}
