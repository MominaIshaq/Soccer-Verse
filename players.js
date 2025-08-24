const cards = document.querySelectorAll('#playersGrid .card');
cards.forEach((card, i) => {
  card.style.setProperty('--delay', `${i * 0.15}s`);
  card.style.opacity = '1';
  card.style.transform = 'translateY(0)';
});
