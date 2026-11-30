const form = document.getElementById('leadForm');
const statusBox = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const car = document.getElementById('car').value.trim();
    const symptoms = document.getElementById('symptoms').value.trim();
    const errors = document.getElementById('errors').value.trim() || 'Не указаны';
    const phone = document.getElementById('phone').value.trim();

    const message = [
        'Заявка с сайта HYBRID 72:',
        `Авто: ${car}`,
        `Симптомы: ${symptoms}`,
        `Ошибки: ${errors}`,
        `Контакт для связи: ${phone}`
    ].join('\n');

    const tgUrl = `https://t.me/RUS16066?text=${encodeURIComponent(message)}`;

    statusBox.className = 'form-status success';
    statusBox.innerHTML = `Заявка сформирована! Если окно Telegram не открылось автоматически, <a href="${tgUrl}" target="_blank" rel="noopener" style="color: inherit; text-decoration: underline; font-weight: 600;">нажмите сюда для отправки мастеру</a>.`;

    window.open(tgUrl, '_blank', 'noopener');
    form.reset();
});
