import { days, meals, bases } from './menu.js';
import { foodByDay, foodIllustration } from './food-art.js';
import { openArtwork } from './artwork-viewer.js';
import { icon } from './art.js';
import { mountPlateReviews } from './plate-reviews.js';
import { prepForRecipe, riceCare, riceSource } from './evening-prep.js';

export const mealLabels = [
  'Desayuno de Jurgi · para llevar', 'Desayuno de Irati', 'Comida · 2 raciones', 'Cena · 2 raciones'
];

const dialog = document.querySelector('#recipe');
const printable = document.querySelector('#print-recipe');
const progress = new Map();
let active;
let opener;

const extras = {
  '0-0': ['Sirve las tortitas del táper F1 con el yogur y lleva la mandarina aparte.'],
  '0-2': ['Cuece el arroz siguiendo el envase.', 'Seca el tofu, córtalo en dados y dóralo en la sartén. Añade la soja y el jengibre al gusto.',
    'Calienta el nimono D1 y reparte el arroz, el tofu y las verduras en dos cuencos.'],
  '1-1': ['Corta el plátano y sírvelo con el yogur y los copos de avena.'],
  '2-1': ['Tuesta el pan y cuaja los huevos. Acompaña con la fruta.'],
  '4-1': ['Tuesta el pan, reparte el queso fresco y añade la fruta al servir.'],
  '5-1': ['Tuesta el pan con el queso fresco o sirve el yogur como alternativa.'],
  '6-1': ['Elige entre una tostada con queso fresco o un bol de yogur con avena y fruta de la despensa.']
};

function recipe(day, slot) {
  const key = day + '-' + slot;
  const [first, ...instructions] = meals[day][slot + 4].split(/\. /);
  const flexible = key === '6-1';
  const measured = first.replace(/\.$/, '');
  const ingredients = flexible ? ['Pan y queso fresco', 'O yogur, avena y fruta'] :
    measured.replace(/ y (?=mandarina|fruta|\d+ g de queso fresco|160 g arroz)/g, ', ').split(', ')
      .map(value => value.replace(/\b([A-F])(\d)\b/g, (code, letter) =>
        'Táper ' + code + ' · ' + bases.find(([base]) => base === letter)[1]));
  const letters = [...new Set(measured.match(/\b[A-F](?=\d\b)/g) || [])];
  return {
    key, slot, day, title: meals[day][slot], ingredients,
    steps: extras[key] || instructions.map(step => step.replace(/\.?$/, '.')),
    bases: bases.filter(([letter]) => letters.includes(letter)),
    prep: prepForRecipe(day, slot)
  };
}

export function linkedRecipe() {
  const match = /^#receta-([0-6])-([0-3])$/.exec(location.hash);
  return match ? match.slice(1).map(Number) : undefined;
}

function image(model) {
  return foodIllustration(foodByDay[model.day][model.slot]);
}

function baseNotes(model) {
  return model.bases.map(([code, title, time, instructions, allotment]) =>
    `<section class="base-note"><h3>Base ${code} · ${title}</h3><p>${time}. ${instructions}</p><p>${allotment}</p></section>`
  ).join('');
}

function checkRows(values, section, selected) {
  return values.map((value, index) => {
    const key = section + index;
    return `<li><label class="recipe-check"><input type="checkbox" data-mark="${key}"${selected.has(key) ? ' checked' : ''}>
      <span>${value}</span></label></li>`;
  }).join('');
}

function prepNotes(model) {
  const prep = model.prep;
  return '<p><strong>' + prep.evening + ' por la noche.</strong> ' + prep.task + '</p>' +
    (prep.next ? '<p><strong>Al día siguiente.</strong> ' + prep.next + '</p>' : '') +
    (prep.rice ? '<p>' + riceCare + ' <a href="' + riceSource + '">Guía para guardar el arroz</a></p>' : '');
}

function printLayout(model) {
  return `<header><div><p>Mogu Mogu · Japón · ${days[model.day]}</p><h1>${model.title}</h1>
    <p>${mealLabels[model.slot]}</p></div>${image(model)}</header>
    ${model.prep ? '<h2>La víspera</h2>' + prepNotes(model) : ''}
    <h2>Ingredientes</h2><ul>${model.ingredients.map(value => '<li>' + value + '</li>').join('')}</ul>
    <h2>Preparación</h2><ol>${model.steps.map(value => '<li>' + value + '</li>').join('')}</ol>
    ${baseNotes(model)}`;
}

function updateCounter() {
  const checked = progress.get(active.key);
  const count = active.steps.filter((_, index) => checked.has('step' + index)).length;
  dialog.querySelector('#recipe-counter').textContent = count + ' de ' + active.steps.length + ' pasos';
}

export function openRecipe(day, slot, source, reviewSession = {}, jumpToReviews = false) {
  active = recipe(day, slot);
  opener = source;
  if (!progress.has(active.key)) progress.set(active.key, new Set());
  const selected = progress.get(active.key);
  history.replaceState(null, '', '#receta-' + active.key);
  dialog.innerHTML = `
    <header class="recipe-toolbar">
      <span>Japón · ${days[day]}</span>
      <button type="button" class="pill" data-recipe-action="close" autofocus>Cerrar</button>
    </header>
    <div class="recipe-spread">
      <div class="recipe-art">${image(active)}</div>
      <div class="recipe-heading">
        <p class="eyebrow">${mealLabels[slot]}</p>
        <h2 id="recipe-title">${active.title}</h2>
        <div class="actions">
          <button type="button" class="pill icon-button" data-recipe-action="print" aria-label="Imprimir o guardar como PDF" title="Imprimir o guardar como PDF">${icon('print')}</button>
          <button type="button" class="pill icon-button" data-recipe-action="share" aria-label="Compartir receta" title="Compartir receta">${icon('share')}</button>
          <button type="button" class="pill icon-button" data-recipe-action="art" aria-label="Ver ilustración" title="Ver ilustración">${icon('photo')}</button>
          <button type="button" class="pill" data-recipe-action="reviews">Valoraciones</button>
        </div>
        <p id="recipe-feedback" role="status"></p>
      </div>
    </div>
    <div class="recipe-content">
      ${active.prep ? '<details class="recipe-section recipe-vigil" open><summary>La víspera</summary>' + prepNotes(active) + '</details>' : ''}
      <details class="recipe-section" open><summary>Ingredientes</summary>
        <ul>${checkRows(active.ingredients, 'item', selected)}</ul>
      </details>
      <details class="recipe-section" open><summary>Preparación <small id="recipe-counter" aria-live="polite"></small></summary>
        <ol>${checkRows(active.steps, 'step', selected)}</ol>
      </details>
      ${active.bases.length ? '<details class="recipe-section recipe-bases"><summary>Bases del domingo</summary>' + baseNotes(active) + '</details>' : ''}
    </div>
    <section class="recipe-reviews" aria-label="Valoraciones del plato">Cargando valoraciones…</section>`;
  printable.innerHTML = printLayout(active);
  updateCounter();
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add('recipe-open');
  const reviews = dialog.querySelector('.recipe-reviews');
  void mountPlateReviews(reviews, day, slot, reviewSession);
  if (jumpToReviews) focusReviews(reviews);
}

function focusReviews(reviews) {
  reviews.tabIndex = -1;
  reviews.scrollIntoView?.({ block: 'start' });
  reviews.focus({ preventScroll: true });
}

export function closeRecipe() {
  if (dialog.open) dialog.close();
}

dialog.addEventListener('close', () => {
  document.body.classList.remove('recipe-open');
  if (linkedRecipe()) history.replaceState(null, '', location.pathname + location.search);
  if (opener?.isConnected) opener.focus({ preventScroll: true });
  else document.querySelector('#view').focus();
});

dialog.addEventListener('change', event => {
  const key = event.target.dataset.mark;
  if (!key) return;
  const selected = progress.get(active.key);
  if (event.target.checked) selected.add(key);
  else selected.delete(key);
  updateCounter();
});

async function shareRecipe() {
  const feedback = dialog.querySelector('#recipe-feedback');
  if (['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
    const text = [
      active.title, 'Mogu Mogu · Japón · ' + days[active.day], '', 'Ingredientes',
      ...active.ingredients.map(value => '• ' + value),
      ...(active.prep ? ['', 'La víspera · ' + active.prep.evening, active.prep.task,
        active.prep.next, ...(active.prep.rice ? [riceCare] : [])].filter(Boolean) : []),
      '', 'Preparación', ...active.steps.map((value, index) => (index + 1) + '. ' + value),
      ...active.bases.flatMap(([code, title, time, instructions, allotment]) =>
        ['', 'Base ' + code + ' · ' + title, time + '. ' + instructions, allotment])
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      feedback.textContent = 'Receta copiada. Puedes pegarla en un mensaje o enviarla como PDF.';
    } catch {
      feedback.textContent = 'Puedes guardar esta ficha como PDF para enviarla al móvil.';
      prompt('Copia la receta para enviarla en un mensaje', text);
    }
    return;
  }
  const title = active.title;
  const url = location.href;
  try {
    if (navigator.share) await navigator.share({ title, url });
    else {
      await navigator.clipboard.writeText(url);
      feedback.textContent = 'Enlace directo copiado.';
    }
  } catch (error) {
    if (error.name !== 'AbortError') prompt('Copia el enlace de la receta', url);
  }
}

dialog.addEventListener('click', event => {
  const control = event.target.closest('button');
  const action = control?.dataset.recipeAction;
  if (action === 'close') closeRecipe();
  if (action === 'print') window.print();
  if (action === 'share') void shareRecipe();
  if (action === 'reviews') focusReviews(dialog.querySelector('.recipe-reviews'));
  if (action === 'art') {
    openArtwork([{ src: dialog.querySelector('.recipe-art img').src, title: active.title }], 0, control);
  }
});
