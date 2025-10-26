// Small enhancements & client-side guard
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const form = document.getElementById('applyForm');
  const errorEl = document.getElementById('formError');

  if (form) {
    form.addEventListener('submit', (e) => {
      // Simple human check
      const human = Number(document.getElementById('human').value || '0');
      const website = document.getElementById('website').value;
      const consent = document.getElementById('consent').checked;

      if (website.trim() !== '') {
        e.preventDefault();
        errorEl.hidden = false;
        errorEl.textContent = 'Submission blocked (spam detected).';
        return;
      }
      if (human !== 7) {
        e.preventDefault();
        errorEl.hidden = false;
        errorEl.textContent = 'Please answer the human check correctly (3 + 4).';
        return;
      }
      if (!consent) {
        e.preventDefault();
        errorEl.hidden = false;
        errorEl.textContent = 'Please tick the consent box.';
        return;
      }
      // Allow normal submit to Formspree or Netlify
    });
  }
});
