// 🔙 Back navigation
function goBack() {
  window.history.back();
}

// 🧊 Collapse glass back button on scroll
const backBtn = document.querySelector('.glass-back-btn');

if (backBtn) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      backBtn.classList.add('collapsed');
    } else {
      backBtn.classList.remove('collapsed');
    }
  });
}

// 💖 Reveal + staggered animation
document.querySelectorAll('.future-card').forEach((card, index) => {

  // ✅ Prevent duplicate Reveal buttons
  if (!card.querySelector('.reveal-btn')) {
    const btn = document.createElement('div');
    btn.className = 'reveal-btn';
    btn.textContent = 'Reveal 💖';
    btn.style.textAlign = 'center';
    card.appendChild(btn);

    btn.addEventListener('click', () => {
      const img = card.querySelector('.future-img');
      const caption = card.querySelector('.future-caption');

      if (img) img.style.filter = 'blur(0)';
      if (caption) caption.style.display = 'block';

      btn.style.display = 'none';
    });
  }

  // ✨ Staggered fade-in
  setTimeout(() => {
    card.style.opacity = '1';
    card.style.transform = 'translateY(0)';
  }, index * 150);
});