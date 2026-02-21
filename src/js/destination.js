// destination.js
// Tab-switching logic for the Destination page.
// Toggles active tab, visible card, and visible planet image.

document.addEventListener('DOMContentLoaded', () => {
  const tabButtons = /** @type {NodeListOf<HTMLButtonElement>} */ (
    document.querySelectorAll('[role="tab"]')
  );
  const destinationCards = /** @type {NodeListOf<HTMLElement>} */ (
    document.querySelectorAll('[data-destination]')
  );
  const destinationImages = /** @type {NodeListOf<HTMLElement>} */ (
    document.querySelectorAll('[data-destination-image]')
  );

  // Guard: only run on destination page
  if (!tabButtons.length) return;

  tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const targetSlug = button.dataset.target;

      // Update tab aria-selected
      tabButtons.forEach((btn) => {
        btn.setAttribute('aria-selected', btn === button ? 'true' : 'false');
      });

      // Show matching card, hide others
      destinationCards.forEach((card) => {
        const isMatch = card.dataset.destination === targetSlug;
        card.style.display = isMatch ? 'block' : 'none';
        card.setAttribute('aria-hidden', isMatch ? 'false' : 'true');
      });

      // Show matching planet image, hide others
      destinationImages.forEach((picture) => {
        const isMatch = picture.dataset.destinationImage === targetSlug;
        if (isMatch) {
          picture.classList.add('is-active');
          picture.style.display = '';
        } else {
          picture.classList.remove('is-active');
          picture.style.display = 'none';
        }
      });
    });
  });
});
