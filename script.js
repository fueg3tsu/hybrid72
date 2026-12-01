const form = document.getElementById('leadForm');
const statusBox = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

const WORKER_URL = 'https://' + 'hybrid72-leads.fugetsu671.workers.dev';

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const car = document.getElementById('car').value.trim();
  const symptoms = document.getElementById('symptoms').value.trim();
  const errors = document.getElementById('errors').value.trim() || 'Не указаны';
  const phone = document.getElementById('phone').value.trim();

  submitBtn.disabled = true;
  statusBox.className = 'form-status';
  statusBox.textContent = 'Отправляем заявку мастеру...';

  try {
    const response = await fetch(WORKER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        auto: car,
        symptoms: symptoms,
        errors: errors,
        contact: phone
      })
    });

    const result = await response.json();

    if (response.ok && result.ok) {
      statusBox.className = 'form-status success';
      statusBox.textContent = `Заявка №${result.id} принята! Мастер скоро свяжется с вами.`;
      form.reset();
    } else {
      throw new Error(result.error || 'Ошибка сервера');
    }
  } catch (err) {
    statusBox.className = 'form-status error';
    statusBox.textContent = 'Не удалось отправить заявку. Позвоните нам по телефону +7 (909) 180-92-22.';
  } finally {
    submitBtn.disabled = false;
  }
});
