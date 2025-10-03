// Бургер
const burger = document.getElementById('burger');
const nav = document.getElementById('nav-list');
if (burger && nav) {
  burger.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', opened ? 'true' : 'false');
  });
}

// Модалка видео
const modal = document.getElementById('video-modal');
const frame = document.getElementById('video-frame');

document.addEventListener('click', (e) => {
  const btn = e.target.closest('.play');
  if (btn) {
    const url = btn.dataset.video;
    if (url) {
      frame.src = url.replace('watch?v=', 'embed/'); // youtube watch→embed
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  }
  if (e.target.matches('[data-close]') || e.target.closest('.modal-close')) {
    frame.src = '';
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
});
