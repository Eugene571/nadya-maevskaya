/* Плавные появления и состояние шапки */

(function () {

  /* Платёжные ссылки (Продамус).
     Оригинальная ссылка продукта с фиксированной суммой 1 990 ₽
     (редиректит на брендированную страницу nadyamaevskaya.payform.ru). */
  var PAY_LINKS = {
    otnosheniya: 'https://payform.ru/frdlViG/'
  };

  // Подставляем платёжные ссылки во все кнопки с data-pay
  document.querySelectorAll('[data-pay]').forEach(function (a) {
    var link = PAY_LINKS[a.getAttribute('data-pay')];
    if (link) {
      a.setAttribute('href', link);
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener');
    }
  });
  var header = document.querySelector('.site-head');

  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 24);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var reveals = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('in'); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  reveals.forEach(function (el) { io.observe(el); });

  // Мгновенный переход по якорю при загрузке страницы (#section в URL)
  window.addEventListener('load', function () {
    if (location.hash) {
      var target = document.querySelector(location.hash);
      if (target) target.scrollIntoView(true);
    }
  });
})();
