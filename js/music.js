
document.addEventListener('DOMContentLoaded', () => {
  const audio = document.getElementById('backgroundMusic');
  const btn = document.getElementById('musicToggle');
  const vol = document.getElementById('musicVolume');

  if (!audio || !btn) return;

  audio.volume = 0.35;
  audio.loop = true;

  // Update button automatically
  audio.addEventListener('play', () => {
    btn.textContent = 'Ⅱ';
  });

  audio.addEventListener('pause', () => {
    btn.textContent = '▶';
  });

  // Try automatic playback
  audio.play().catch(error => {
    console.log('Browser requires a user click to start music.');
  });

  // Play / Pause button
  btn.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().catch(error => {
        console.error('Audio error:', error);
      });
    } else {
      audio.pause();
    }
  });

  // Volume control
  vol?.addEventListener('input', () => {
    audio.volume = Number(vol.value);
  });
});
