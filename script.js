const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('contact-form');
const hint = document.getElementById('form-hint');
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const email = String(data.get('email')).trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    hint.textContent = 'Проверьте email: укажите адрес в формате name@example.com.';
    return;
  }
  const recipient = 'YOUR_EMAIL@example.com'; // Замените на свой адрес перед публикацией.
  if (recipient.includes('YOUR_EMAIL')) {
    hint.textContent = 'Форма проверена, но сначала укажите свой адрес в script.js и в ссылке email в index.html.';
    return;
  }
  const subject = encodeURIComponent('Сообщение с сайта-портфолио');
  const body = encodeURIComponent(`Имя: ${data.get('name')}\nEmail: ${email}\n\n${data.get('message')}`);
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});