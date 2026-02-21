// technology.js
// Tab-switching logic for the Technology page.
// Mirrors crew.js pattern using astro:page-load.

document.addEventListener('astro:page-load', () => {
  const tabButtons = /** @type {NodeListOf<HTMLButtonElement>} */ (
    document.querySelectorAll('[role="tab"][data-target]')
  );
  const techCards = /** @type {NodeListOf<HTMLElement>} */ (
    document.querySelectorAll('[data-tech]')
  );
  const imagePanels = /** @type {NodeListOf<HTMLElement>} */ (
    document.querySelectorAll('[data-tech-image]')
  );

  if (!tabButtons.length) return;

  function switchTech(targetSlug) {
    // Update tab aria-selected
    tabButtons.forEach((btn) => {
      btn.setAttribute('aria-selected', btn.dataset.target === targetSlug ? 'true' : 'false');
    });

    // Show/hide tech text cards
    techCards.forEach((card) => {
      const isMatch = card.dataset.tech === targetSlug;
      card.style.display = isMatch ? 'block' : 'none';
      card.setAttribute('aria-hidden', isMatch ? 'false' : 'true');
    });

    // Show/hide tech images
    imagePanels.forEach((panel) => {
      const isMatch = panel.dataset.techImage === targetSlug;
      panel.style.display = isMatch ? 'flex' : 'none';
    });
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetSlug = btn.dataset.target;
      if (targetSlug) switchTech(targetSlug);
    });
  });

  // Arrow key navigation (WCAG 2.1)
  // Support both horizontal (ArrowLeft/Right) and vertical (ArrowUp/Down) navigation
  tabButtons.forEach((btn, index) => {
    btn.addEventListener('keydown', (e) => {
      let newIndex = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        newIndex = (index + 1) % tabButtons.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        newIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      }

      if (newIndex !== null) {
        e.preventDefault();
        const targetBtn = tabButtons[newIndex];
        targetBtn.focus();
        switchTech(targetBtn.dataset.target);
      }
    });
  });
});
