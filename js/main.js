document.documentElement.classList.add('js');

// Появление блоков при скролле
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Полоса прогресса и кнопка «Наверх»
const progress = document.querySelector('.progress');
const toTop = document.querySelector('.to-top');
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  toTop.classList.toggle('is-visible', scrollY > innerHeight);
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();
toTop.addEventListener('click', () => scrollTo({ top: 0 }));

// Хронология: переключение эпох
const tabs = document.querySelectorAll('[role="tab"]');
tabs.forEach((tab) => tab.addEventListener('click', () => {
  tabs.forEach((t) => {
    const active = t === tab;
    t.setAttribute('aria-selected', active);
    document.getElementById(t.getAttribute('aria-controls')).hidden = !active;
  });
}));

// Видео: превью из макета, плеер YouTube подгружается только по клику
document.querySelectorAll('.video__player').forEach((box) => {
  box.querySelector('.video__play').addEventListener('click', (e) => {
    e.preventDefault();
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${box.dataset.id}?autoplay=1&rel=0`;
    frame.title = 'Bboy Legende Storm x Hiphop.de';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    box.replaceChildren(frame);
  });
});

// Lightbox: фото на весь экран по клику, закрытие кликом или Esc
const box = document.querySelector('.lightbox');
document.querySelectorAll('.photo img').forEach((img) => img.addEventListener('click', () => {
  box.firstElementChild.src = img.src;
  box.firstElementChild.alt = img.alt;
  box.showModal();
}));
box.addEventListener('click', () => box.close());
