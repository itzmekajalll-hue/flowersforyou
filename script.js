/* FIREFLIES */
const fireflies = document.querySelector('.fireflies');
for (let i = 0; i < 22; i++) {
  const f = document.createElement('span');
  f.style.left = Math.random() * 100 + 'vw';
  f.style.top = 60 + Math.random() * 40 + 'vh';
  f.style.animationDelay = Math.random() * 6 + 's';
  fireflies.appendChild(f);
}

/* PINK PETAL RAIN */
const rain = document.querySelector('.petal-rain');
setInterval(() => {
  const p = document.createElement('div');
  p.className = 'petal';
  p.style.left = Math.random() * 100 + 'vw';
  p.style.animationDuration = 5 + Math.random() * 5 + 's';
  rain.appendChild(p);
  setTimeout(() => p.remove(), 10000);
}, 260);
