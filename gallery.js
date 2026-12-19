const gallery = document.querySelector('.gallery-nav');
const screenImage = document.querySelector('figure img');
gallery.hidden = false;
for (const tab of gallery.querySelectorAll('button')) {
  tab.addEventListener('click', () => {
    gallery.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
    tab.setAttribute('aria-pressed', 'true');
    screenImage.src = tab.dataset.src;
    screenImage.alt = tab.dataset.alt;
  });
}
