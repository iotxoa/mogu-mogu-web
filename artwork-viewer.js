const dialog = document.querySelector('#artwork-viewer');
let collection = [];
let current = 0;
let returnFocus;

function showImage() {
  const { src, title } = collection[current];
  const picture = dialog.querySelector('img');
  picture.src = src;
  picture.alt = title;
  dialog.querySelector('#artwork-title').textContent = title;
  dialog.querySelector('.artwork-count').textContent = collection.length > 1
    ? ' · ' + (current + 1) + ' / ' + collection.length : '';
  dialog.querySelector('.artwork-stage').classList.remove('zoomed');
  dialog.querySelector('[data-art-action="zoom"]').setAttribute('aria-pressed', 'false');
}

function move(by) {
  current = (current + by + collection.length) % collection.length;
  showImage();
}

export function openArtwork(items, index, opener) {
  collection = items;
  current = index;
  returnFocus = opener;
  const multiple = items.length > 1;
  dialog.querySelector('[data-art-action="previous"]').hidden = !multiple;
  dialog.querySelector('[data-art-action="next"]').hidden = !multiple;
  showImage();
  dialog.showModal();
  document.body.classList.add('artwork-open');
}

dialog.addEventListener('close', () => {
  document.body.classList.remove('artwork-open');
  if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
});

dialog.addEventListener('click', event => {
  const control = event.target.closest('[data-art-action]');
  if (!control) return;
  const action = control.dataset.artAction;
  if (action === 'close') dialog.close();
  if (action === 'previous') move(-1);
  if (action === 'next') move(1);
  if (action === 'zoom') {
    const zoomed = dialog.querySelector('.artwork-stage').classList.toggle('zoomed');
    control.setAttribute('aria-pressed', String(zoomed));
  }
});

dialog.addEventListener('keydown', event => {
  if (collection.length < 2) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
