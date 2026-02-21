// crew.js
// Tab-switching logic for the Crew page.
// Mirrors destination.js pattern.

document.addEventListener('astro:page-load', () => {
  const tabButtons = /** @type {NodeListOf<HTMLButtonElement>} */ (
    document.querySelectorAll('[role="tab"][data-target]')
  );
  const crewCards = /** @type {NodeListOf<HTMLElement>} */ (
    document.querySelectorAll('[data-crew]')
  );
  const imagePanels = /** @type {NodeListOf<HTMLElement>} */ (
    document.querySelectorAll('[data-crew-image]')
  );

  if (!tabButtons.length) return;

  function switchCrew(targetSlug) {
    // Update tab aria-selected
    tabButtons.forEach((btn) => {
      btn.setAttribute('aria-selected', btn.dataset.target === targetSlug ? 'true' : 'false');
    });

    // Show/hide crew text cards
    crewCards.forEach((card) => {
      const isMatch = card.dataset.crew === targetSlug;
      card.style.display = isMatch ? 'block' : 'none';
      card.setAttribute('aria-hidden', isMatch ? 'false' : 'true');
    });

    // Show/hide crew images
    imagePanels.forEach((panel) => {
      const isMatch = panel.dataset.crewImage === targetSlug;
      panel.style.display = isMatch ? 'flex' : 'none';
    });
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetSlug = btn.dataset.target;
      if (targetSlug) switchCrew(targetSlug);
    });
  });

  // Arrow key navigation (WCAG 2.1)
  tabButtons.forEach((btn, index) => {
    btn.addEventListener('keydown', (e) => {
      let newIndex = null;
      if (e.key === 'ArrowRight') newIndex = (index + 1) % tabButtons.length;
      else if (e.key === 'ArrowLeft') newIndex = (index - 1 + tabButtons.length) % tabButtons.length;

      if (newIndex !== null) {
        e.preventDefault();
        const targetBtn = tabButtons[newIndex];
        targetBtn.focus();
        switchCrew(targetBtn.dataset.target);
      }
    });
  });
});
