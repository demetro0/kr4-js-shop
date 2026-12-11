/* Общая инициализация: мобильная навигация, диалог и тема оформления. */
document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.site-nav');

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      navigation.classList.toggle('is-open', !isOpen);
    });
    navigation.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        menuButton.setAttribute('aria-expanded', 'false');
        navigation.classList.remove('is-open');
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        menuButton.setAttribute('aria-expanded', 'false');
        navigation.classList.remove('is-open');
      }
    });
  }

  const dialog = document.getElementById('order-dialog');
  const dialogProduct = document.getElementById('dialog-product');
  const closeDialog = document.getElementById('close-order-dialog');
  document.querySelectorAll('.product-card__button:not(.add-to-cart)').forEach((button) => {
    button.addEventListener('click', () => {
      const product = button.dataset.product || 'Выбранный товар';
      if (dialog && typeof dialog.showModal === 'function') {
        if (dialogProduct) dialogProduct.textContent = `Товар: ${product}`;
        dialog.showModal();
        const firstField = dialog.querySelector('input:not([type="hidden"]), select, textarea');
        firstField?.focus();
      } else {
        window.location.href = `order.html?product=${encodeURIComponent(product)}`;
      }
    });
  });
  if (closeDialog && dialog) closeDialog.addEventListener('click', () => dialog.close());
  if (dialog) dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  const themeButton = document.querySelector('[data-theme-toggle]');
  let savedTheme = 'light';
  try { savedTheme = localStorage.getItem('shop-theme') || 'light'; } catch (error) { /* storage may be disabled */ }
  if (savedTheme === 'dark') document.documentElement.dataset.theme = 'dark';
  if (themeButton) {
    themeButton.setAttribute('aria-pressed', String(savedTheme === 'dark'));
    themeButton.addEventListener('click', () => {
      const isDark = document.documentElement.dataset.theme !== 'dark';
      if (isDark) document.documentElement.dataset.theme = 'dark';
      else delete document.documentElement.dataset.theme;
      themeButton.setAttribute('aria-pressed', String(isDark));
      themeButton.textContent = isDark ? '☀ Светлая тема' : '◐ Тёмная тема';
      try { localStorage.setItem('shop-theme', isDark ? 'dark' : 'light'); } catch (error) { /* storage may be disabled */ }
    });
    themeButton.textContent = savedTheme === 'dark' ? '☀ Светлая тема' : '◐ Тёмная тема';
  }
});
