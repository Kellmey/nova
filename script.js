// Custom cursor
const cursor = document.getElementById('cursor');
window.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});
document.querySelectorAll('[data-hover],a').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('big'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('big'));
});
// Hide custom cursor on touch devices
if (matchMedia('(pointer:coarse)').matches) {
  cursor.style.display = 'none';
  document.body.style.cursor = 'auto';
}

// Reveal-on-scroll + count-up stats
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) {
    e.target.classList.add('in');
    const c = e.target.querySelector('[data-count]');
    if (c) countUp(c);
    io.unobserve(e.target);
  }
}), { threshold: .2 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

function countUp(el) {
  const target = +el.dataset.count;
  let n = 0;
  const step = Math.ceil(target / 40);
  const iv = setInterval(() => {
    n += step;
    if (n >= target) { n = target; clearInterval(iv); }
    el.textContent = n;
  }, 30);
}