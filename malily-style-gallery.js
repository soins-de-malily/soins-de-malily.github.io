const viewer = document.querySelector('.album-dialog');
const preview = viewer.querySelector('img');
const photos = [...document.querySelectorAll('.album-photo')];
const previous = viewer.querySelector('[data-previous]');
const next = viewer.querySelector('[data-next]');
let group = [];
let current = 0;

function showPhoto() {
  const photo = group[current];
  preview.src = photo.href;
  preview.alt = photo.querySelector('img').alt;
  previous.disabled = current === 0;
  next.disabled = current === group.length - 1;
}

function step(direction) {
  const requested = current + direction;
  if (requested < 0 || requested >= group.length) return;
  current = requested;
  showPhoto();
}

if (typeof viewer.showModal === 'function') {
  for (const photo of photos) {
    photo.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      group = [...photo.closest('.album-grid').querySelectorAll('.album-photo')];
      current = group.indexOf(photo);
      showPhoto();
      viewer.showModal();
    });
  }
  viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());
  previous.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) {
      const box = viewer.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
        viewer.close();
      }
    }
  });
}
