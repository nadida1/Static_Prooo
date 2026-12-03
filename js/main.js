// Простой скрипт для личного сайта

document.addEventListener('DOMContentLoaded', function () {

  // Подсветка текущей страницы в меню
  var page = location.pathname.split('/').pop() || 'index.html';
  var links = document.querySelectorAll('.nav-links a');

  links.forEach(function (link) {
    if (link.getAttribute('href') === page) {
      link.classList.add('active');
    }
  });

  // Обработка формы на странице контактов
  var form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Форма работает как пример.\nЗамените её на свою почту или Telegram.');
      form.reset();
    });
  }

});