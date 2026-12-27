// Tap or press Enter on a post image to see it large.
const dialog = document.createElement('dialog');
dialog.className = 'zoom';
const large = document.createElement('img');
dialog.append(large);
document.body.append(dialog);
dialog.addEventListener('click', () => dialog.close());

for (const image of document.querySelectorAll('article img')) {
  if (image.closest('a')) continue;
  image.tabIndex = 0;
  image.setAttribute('role', 'button');
  const open = () => {
    large.src = image.src;
    large.alt = image.alt;
    const narrow = window.innerWidth < 640;
    const limit = narrow ? 900 : Math.min(window.innerWidth * 0.94, window.innerHeight * 0.92 * image.naturalWidth / image.naturalHeight);
    large.style.width = Math.min(image.naturalWidth, limit) + 'px';
    dialog.showModal();
  };
  image.addEventListener('click', open);
  image.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      open();
    }
  });
}
