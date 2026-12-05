const cover = document.getElementById('cover');
document.getElementById('openInvitation').addEventListener('click', () => {
  startMusic();
  cover.classList.add('opened');
  cover.addEventListener('animationend', () => cover.remove(), {once:true});
});

const targetDate = new Date('2026-12-22T13:00:00+05:00').getTime();
function updateCountdown() {
  const distance = targetDate - Date.now();
  if (distance <= 0) {
    ['days','hours','minutes','seconds'].forEach(id => document.getElementById(id).textContent = '00');
    return;
  }
  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance % 86400000) / 3600000);
  const minutes = Math.floor((distance % 3600000) / 60000);
  const seconds = Math.floor((distance % 60000) / 1000);
  document.getElementById('days').textContent = String(days);
  document.getElementById('hours').textContent = String(hours).padStart(2,'0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2,'0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

const music = document.getElementById('weddingMusic');
const musicToggle = document.getElementById('musicToggle');
function syncMusicButton() {
  const playing = !music.paused;
  musicToggle.innerHTML = playing ? '♫ <span>Pause</span>' : '♫ <span>Music</span>';
  musicToggle.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
}
async function startMusic() {
  if (!music.getAttribute('src')) return;
  try { await music.play(); }
  catch (error) { console.info('Music autoplay is waiting for a user gesture:', error); }
  syncMusicButton();
}
music.addEventListener('play', syncMusicButton);
music.addEventListener('pause', syncMusicButton);
musicToggle.addEventListener('click', () => {
  if (music.paused) startMusic();
  else music.pause();
});
startMusic();
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold:0.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

