// Contact form: Bootstrap validation + success toast. Static site, so nothing is sent anywhere.

(function () {
  const form = document.getElementById('contactForm');
  const message = document.getElementById('message');
  const count = document.getElementById('msgCount');

  // Text handed over from the footer "Máte dotaz?" box.
  const prefill = new URLSearchParams(location.search).get('zprava');
  if (prefill) message.value = prefill.slice(0, 1000);

  const updateCount = () => { count.textContent = `${message.value.length} / 1000`; };
  message.addEventListener('input', updateCount);
  updateCount();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      form.querySelector(':invalid').focus();
      return;
    }
    const name = document.getElementById('firstName').value.trim();
    document.getElementById('savedToastText').textContent = `Děkujeme, ${name}! Formulář byl uložen.`;
    bootstrap.Toast.getOrCreateInstance(document.getElementById('savedToast')).show();
    form.reset();
    form.classList.remove('was-validated');
    updateCount();
  });

  form.addEventListener('reset', () => {
    form.classList.remove('was-validated');
    setTimeout(() => { updateCount(); });
  });
})();
