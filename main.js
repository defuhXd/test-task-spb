$(document).ready(function () {
  $('.btn-mobile').on('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
    const $menu = $('.mobile-nav')
    $menu.toggleClass('show')

  })

  $('.btn-color').on('click', function (e) {
    e.preventDefault();
    e.stopPropagation();

    const $block = $(this).closest('.materials-block');
    const $menu = $(this).siblings('.materials-block__color');

    $('.materials-block__color').not($menu).removeClass('show');
    $('.materials-block').not($block).removeClass('dimmed');

    $menu.toggleClass('show');
    $('.materials-block').not($block).toggleClass('dimmed', $menu.hasClass('show'));
  });

  $(document).on('click', function () {
    $('.materials-block__color').removeClass('show');
    $('.materials-block').removeClass('dimmed');
  });

  const rates = {RUB: 1, UAH: 29, USD: 70, EUR: 75};
  const symbols = {RUB: '₽', UAH: '₴', USD: '$', EUR: '€'};
  const fmt = new Intl.NumberFormat('ru-RU', {maximumFractionDigits: 0});

  document.querySelector('.plans')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.currency');
    if (!btn) return;

    const currency = btn.dataset.currency || 'RUB';
    const rate = rates[currency] || 1;
    const block = btn.closest('.plans-block');
    if (!block) return;

    const baseNew = Number(block.dataset.priceNew);
    const baseOld = Number(block.dataset.priceOld);

    const render = (selector, base) => {
      const el = block.querySelector(selector);
      if (el && Number.isFinite(base)) el.textContent = `${fmt.format(base / rate)} ${symbols[currency]}`;
    };

    render('.price-text--new', baseNew);
    render('.price-text--old', baseOld);

    block.querySelectorAll('.currency').forEach((b) => b.classList.toggle('active', b === btn));
  });


  $('.questions').on('click', '.questions-block__btn', function (e) {
    e.preventDefault();
    $(this).closest('.questions-block').toggleClass('is-open');
  })
})