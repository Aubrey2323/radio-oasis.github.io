const audio = document.getElementById('audio');
const playBtn = document.getElementById('playBtn');
const progress = document.getElementById('progress');

let isPlaying = false;

playBtn.addEventListener('click', () => {
  if (!isPlaying) {
    audio.play();
    playBtn.textContent = '⏸';
    isPlaying = true;
  } else {
    audio.pause();
    playBtn.textContent = '▶';
    isPlaying = false;
  }
});

// Comme c'est un flux live, la barre de progression est animée en boucle
setInterval(() => {
  if (isPlaying) {
    let currentWidth = parseInt(progress.style.width) || 0;
    currentWidth = (currentWidth + 3) % 100;
    progress.style.width = currentWidth + '%';
  } else {
    progress.style.width = '0%';
  }
}, 300);
