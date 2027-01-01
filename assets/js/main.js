/* Плавные появления и состояние шапки */

(function () {

  /* Платёжные ссылки (Продамус).
     sum — сумма, d — назначение платежа (предзаполняются на странице оплаты).
     Брендированная страница: https://nadyamaevskaya.payform.ru            */
  var PAY_LINKS = {
    otnosheniya: 'https://nadyamaevskaya.payform.ru/?sum=1990&d=%D0%92%D0%B8%D0%B4%D0%B5%D0%BE%D1%83%D1%80%D0%BE%D0%BA%20%C2%AB%D0%A1%D0%BE%D0%B7%D0%B4%D0%B0%D0%BD%D0%B8%D0%B5%20%D1%81%D1%87%D0%B0%D1%81%D1%82%D0%BB%D0%B8%D0%B2%D1%8B%D1%85%20%D0%BE%D1%82%D0%BD%D0%BE%D1%88%D0%B5%D0%BD%D0%B8%D0%B9%C2%BB'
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
