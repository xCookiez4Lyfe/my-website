// Interactive flip cards: toggle front/back state and update accessible labels
(() => {
  const cards = document.querySelectorAll('.flip-card');

  const updateLabel = (card) => {
    const name = card.getAttribute('data-label') || 'Card';
    const isFlipped = card.classList.contains('flipped');
    const stateText = isFlipped
      ? ': showing the back. Press to see the front.'
      : ': showing the front. Press to see the back.';

    card.setAttribute('aria-label', `${name}${stateText}`);
  };

  cards.forEach((card) => {
    updateLabel(card);
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
      updateLabel(card);
    });
  });
})();