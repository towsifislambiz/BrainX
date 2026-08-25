// Main JavaScript file for ABRANY Brain Trainer UI

document.addEventListener('DOMContentLoaded', () => {
  const brainVideo = document.getElementById('brainVideo');
  const playBtn = document.getElementById('playSphereBtn');
  const playIcon = document.getElementById('playIcon');
  const pauseIcon = document.getElementById('pauseIcon');

  // Video Play/Pause Toggle
  if (playBtn && brainVideo) {
    playBtn.addEventListener('click', () => {
      if (brainVideo.paused) {
        brainVideo.play();
        playIcon.classList.add('hidden');
        pauseIcon.classList.remove('hidden');
      } else {
        brainVideo.pause();
        playIcon.classList.remove('hidden');
        pauseIcon.classList.add('hidden');
      }
    });
  }

  // Animate Gauge Progress Bar on Load
  const gaugeProgress = document.querySelector('.gauge-progress');
  if (gaugeProgress) {
    setTimeout(() => {
      gaugeProgress.style.strokeDashoffset = '55'; // Fill ~75%
    }, 400);
  }

  // Interactive Hover Feedback for Glass Cards
  const glassCards = document.querySelectorAll('.glass-primary');
  glassCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.borderColor = 'rgba(255, 255, 255, 0.55)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.borderColor = 'rgba(255, 255, 255, 0.22)';
    });
  });
});
