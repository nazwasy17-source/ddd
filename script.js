document.addEventListener('DOMContentLoaded', () => {

  // Flip behavior for the photocard stan cards
  const stanCards = document.querySelectorAll('.stan-card');
  stanCards.forEach((card) => {
    card.addEventListener('click', () => {
      const isFlipped = card.getAttribute('aria-pressed') === 'true';
      card.setAttribute('aria-pressed', String(!isFlipped));
    });
  });

  // Toggle behavior for the AROHA / TEUME bias-info accordion buttons
  const badgeButtons = document.querySelectorAll('.badge[aria-controls]');
  badgeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      if (!panel) return;

      const isOpen = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!isOpen));
      panel.classList.toggle('open', !isOpen);
    });
  });

});