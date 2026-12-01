// Shared on every page: tooltips/popovers, footer quick message.

(function () {
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(function (el) { new bootstrap.Tooltip(el); });
  document.querySelectorAll('[data-bs-toggle="popover"]').forEach(function (el) { new bootstrap.Popover(el); });

  // Footer "Máte dotaz?" – static site, so hand the text over to the contact form.
  const footerForm = document.getElementById('footerMsgForm');
  if (footerForm) {
    footerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const text = footerForm.querySelector('textarea').value.trim();
      if (!text) return;
      window.location.href = 'kontakt.html?zprava=' + encodeURIComponent(text);
    });
  }
})();
