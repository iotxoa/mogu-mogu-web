import { characters } from './art.js';

export const mealDates = Array.from({ length: 7 }, (_, index) =>
  '2026-12-' + String(index + 7).padStart(2, '0'));

export const sampleReviews = [
  { meal_date: mealDates[0], slot: 2, persona: 'irati', score: 5, note: 'El arroz quedó suelto. La próxima vez, dorar un poco más el tofu.' },
  { meal_date: mealDates[0], slot: 2, persona: 'jurgi', score: 4, note: 'Me gustó el toque de jengibre. Lo repetiría.' },
  { meal_date: mealDates[1], slot: 3, persona: 'irati', score: 4, note: 'La sopa de fideos fue la favorita del día.' },
  { meal_date: mealDates[2], slot: 3, persona: 'jurgi', score: 4, note: 'Los onigiri se deshicieron un poco. Probar a formarlos con el arroz algo más tibio.' }
];

const reviewFields = 'meal_date,slot,persona,score,note';
const replacements = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = (value) => String(value ?? '').replace(/[&<>"']/g, char => replacements[char]);

export function weekReviews(api) {
  return api('plate_reviews?select=' + reviewFields + '&meal_date=gte.' + mealDates[0] +
    '&meal_date=lte.' + mealDates.at(-1));
}

export function reviewCards(reviews) {
  return Object.entries(characters).map(([persona, character]) => {
    const review = reviews.find(row => row.persona === persona);
    const score = review?.score ? '<strong class="plate-score">' + review.score + '<small> / 5</small></strong>' : '';
    const note = review?.note ? '<p class="plate-note">' + escape(review.note) + '</p>' : '';
    return '<div class="plate-review ' + persona + '"><div class="plate-review-heading"><strong>' + character.name +
      '</strong>' + score + '</div>' + (review ? note : '<small>Sin valoración todavía</small>') + '</div>';
  }).join('');
}

function formChoices(values, value, placeholder) {
  return '<option value="">' + placeholder + '</option>' + values.map(([key, label]) =>
    '<option value="' + key + '"' + (String(value) === key ? ' selected' : '') + '>' + label + '</option>').join('');
}

export async function mountPlateReviews(root, day, slot, session) {
  const date = mealDates[day];
  const query = '&meal_date=eq.' + date + '&slot=eq.' + slot;
  const { profile, api, configured } = session;
  const shared = () => api('plate_reviews?select=' + reviewFields + query);
  const samples = configured ? [] : sampleReviews.filter(row => row.meal_date === date && row.slot === slot);
  const readOnly = !profile;
  let busy = false;
  try {
    const [reviews, privateRows] = readOnly ? [samples, []] : await Promise.all([
      shared(),
      profile.persona === 'jurgi' ? api('plate_private_notes?select=feeling,note' + query) : []
    ]);
    if (!root.isConnected) return;
    const mine = reviews.find(row => row.persona === profile?.persona);
    const personal = privateRows[0];
    root.innerHTML = '<header><p class="eyebrow">' +
      (readOnly && !configured ? 'Ejemplo · Datos ficticios' : 'Visible para vuestro hogar') +
      '</p><h3>Valoraciones del plato</h3></header><div class="plate-review-grid" data-review-cards>' +
      reviewCards(reviews) + '</div>' + (readOnly
      ? '<p>' + (configured ? 'Entra con tu cuenta para valorar este plato.' : 'Conecta Supabase para guardar una valoración.') + '</p>'
      : '<form data-review-form="shared"><label for="plate-score">' +
        (profile.persona === 'irati' ? 'Cómo salió el plato' : 'Cuánto me gustó') + '</label>' +
        '<select id="plate-score" name="score">' + formChoices([
          ['1', '1 · No lo repetiría'], ['2', '2 · Mejorable'], ['3', '3 · Bien'],
          ['4', '4 · Muy bueno'], ['5', '5 · Para repetir']
        ], mine?.score, 'Sin puntuación') + '</select>' +
        '<label for="plate-note">Nota culinaria · compartida</label>' +
        '<textarea id="plate-note" name="note" rows="3" maxlength="4000">' + escape(mine?.note) + '</textarea>' +
        '<button class="pill">Guardar valoración</button><p class="review-message" role="status"></p></form>') +
      (profile?.persona === 'jurgi'
        ? '<form data-review-form="private" class="private-plate"><p class="eyebrow">Solo tú</p><h3>Cómo me sentó</h3>' +
          '<label for="plate-feeling">Sensación</label><select id="plate-feeling" name="feeling">' +
          formChoices([['Bien', 'Bien'], ['Regular', 'Regular'], ['Mal', 'Mal']], personal?.feeling, 'Sin registrar') + '</select>' +
          '<label for="plate-private-note">Apunte privado</label><textarea id="plate-private-note" name="note" rows="3" maxlength="4000">' +
          escape(personal?.note) + '</textarea><button class="pill">Guardar apunte privado</button>' +
          '<p class="review-message" role="status"></p></form>' : '');
  } catch {
    if (root.isConnected) root.textContent = 'No se pudieron cargar las valoraciones. Cierra la ficha y vuelve a abrirla.';
    return;
  }
  root.addEventListener('submit', async event => {
    const form = event.target;
    const kind = form.dataset.reviewForm;
    if (!kind) return;
    event.preventDefault();
    if (busy) return;
    const feedback = form.querySelector('[role="status"]');
    const submit = form.querySelector('button');
    const values = new FormData(form);
    const note = String(values.get('note')).trim();
    const score = values.get('score') ? Number(values.get('score')) : null;
    if (kind === 'shared' && !score && !note) {
      feedback.textContent = 'Elige una puntuación o escribe una nota.';
      return;
    }
    busy = true;
    submit.disabled = true;
    feedback.textContent = 'Guardando…';
    const isShared = kind === 'shared';
    try {
      await api(isShared ? 'rpc/save_plate_review' : 'rpc/save_plate_private_note', {
        method: 'POST',
        body: { day: date, meal: slot, new_note: note,
          ...(isShared ? { new_score: score } : { new_feeling: values.get('feeling') }) }
      });
      if (isShared) {
        try {
          const updated = await shared();
          root.querySelector('[data-review-cards]').innerHTML = reviewCards(updated);
          session.onReviewSaved?.(date, slot, updated);
        }
        catch { feedback.textContent = 'Valoración guardada. Reabre la ficha para refrescar las reseñas.'; return; }
      }
      feedback.textContent = isShared ? 'Valoración guardada.' : 'Apunte privado guardado.';
    } catch {
      feedback.textContent = 'No se pudo guardar el cambio. Tu texto sigue en el formulario.';
    } finally {
      busy = false;
      submit.disabled = false;
    }
  });
}
