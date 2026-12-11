/* Корзина, избранное и сохранение состояния в localStorage. */
(() => {
  const CART_KEY = 'shop-cart';

  const readCart = () => {
    try {
      const value = JSON.parse(localStorage.getItem(CART_KEY) || '{}');
      return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    } catch (error) {
      return {};
    }
  };

  const writeCart = (cart) => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      // При запрете хранилища корзина продолжает работать до перезагрузки страницы.
    }
    updateCartCount();
  };

  const updateCartCount = () => {
    const cart = readCart();
    const count = Object.values(cart).reduce((sum, quantity) => sum + Number(quantity || 0), 0);
    document.querySelectorAll('[data-cart-count]').forEach((element) => {
      element.textContent = String(count);
    });
  };

  const addToCart = (id) => {
    const product = typeof products !== 'undefined' ? products.find((item) => item.id === id) : null;
    if (!product || !product.isAvailable) return;
    const cart = readCart();
    cart[id] = (Number(cart[id]) || 0) + 1;
    writeCart(cart);
    showCartMessage(`${product.title} добавлен в корзину.`);
  };

  const showCartMessage = (message) => {
    let status = document.querySelector('#cart-live-status');
    if (!status) {
      status = document.createElement('p');
      status.id = 'cart-live-status';
      status.className = 'visually-hidden';
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');
      document.body.append(status);
    }
    status.textContent = message;
  };

  const renderCart = () => {
    const container = document.querySelector('#cart-items');
    if (!container || typeof products === 'undefined') return;

    const cart = readCart();
    const entries = Object.entries(cart)
      .map(([id, quantity]) => ({ product: products.find((item) => item.id === Number(id)), quantity: Number(quantity) }))
      .filter((entry) => entry.product && entry.quantity > 0);

    container.replaceChildren();
    const empty = document.querySelector('#cart-empty');
    const summary = document.querySelector('#cart-summary');
    if (empty) empty.hidden = entries.length > 0;
    if (summary) summary.hidden = entries.length === 0;

    entries.forEach(({ product, quantity }) => {
      const row = document.createElement('article');
      row.className = 'cart-item';
      const image = document.createElement('img');
      image.src = product.image;
      image.alt = product.title;
      image.width = 120;
      image.height = 90;
      const info = document.createElement('div');
      info.className = 'cart-item__info';
      const title = document.createElement('h3');
      title.textContent = product.title;
      const price = document.createElement('p');
      price.className = 'price';
      price.textContent = formatPrice(product.price);
      const controls = document.createElement('div');
      controls.className = 'quantity-controls';
      const decrease = document.createElement('button');
      decrease.type = 'button';
      decrease.className = 'button button--secondary';
      decrease.textContent = '−';
      decrease.setAttribute('aria-label', `Уменьшить количество: ${product.title}`);
      decrease.dataset.cartAction = 'decrease';
      decrease.dataset.productId = String(product.id);
      const quantityText = document.createElement('span');
      quantityText.textContent = String(quantity);
      quantityText.setAttribute('aria-label', 'Количество');
      const increase = document.createElement('button');
      increase.type = 'button';
      increase.className = 'button button--secondary';
      increase.textContent = '+';
      increase.setAttribute('aria-label', `Увеличить количество: ${product.title}`);
      increase.dataset.cartAction = 'increase';
      increase.dataset.productId = String(product.id);
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'text-link cart-remove';
      remove.textContent = 'Удалить';
      remove.dataset.cartAction = 'remove';
      remove.dataset.productId = String(product.id);
      controls.append(decrease, quantityText, increase, remove);
      info.append(title, price, controls);
      const lineTotal = document.createElement('strong');
      lineTotal.className = 'cart-item__total';
      lineTotal.textContent = formatPrice(product.price * quantity);
      row.append(image, info, lineTotal);
      container.append(row);
    });

    const subtotal = entries.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
    const promoInput = document.querySelector('#promo-code');
    const promo = (promoInput?.value || '').trim().toUpperCase();
    const discount = promo === 'WELCOME10' ? Math.round(subtotal * 0.1) : 0;
    const subtotalElement = document.querySelector('#cart-subtotal');
    const discountElement = document.querySelector('#cart-discount');
    const totalElement = document.querySelector('#cart-total');
    if (subtotalElement) subtotalElement.textContent = formatPrice(subtotal);
    if (discountElement) discountElement.textContent = `− ${formatPrice(discount)}`;
    if (totalElement) totalElement.textContent = formatPrice(subtotal - discount);
  };

  document.addEventListener('click', (event) => {
    const addButton = event.target.closest('[data-action="add-to-cart"]');
    if (addButton) {
      addToCart(Number(addButton.dataset.productId));
      addButton.textContent = 'Добавлено';
      window.setTimeout(() => {
        if (document.body.contains(addButton)) addButton.textContent = 'В корзину';
      }, 1200);
      return;
    }

    const cartButton = event.target.closest('[data-cart-action]');
    if (!cartButton) return;
    const id = Number(cartButton.dataset.productId);
    const cart = readCart();
    const current = Number(cart[id]) || 0;
    if (cartButton.dataset.cartAction === 'increase') cart[id] = current + 1;
    if (cartButton.dataset.cartAction === 'decrease') {
      if (current <= 1) delete cart[id];
      else cart[id] = current - 1;
    }
    if (cartButton.dataset.cartAction === 'remove') delete cart[id];
    writeCart(cart);
    renderCart();
  });

  document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    renderCart();
    document.querySelector('#apply-promo')?.addEventListener('click', () => {
      const message = document.querySelector('#promo-message');
      const code = (document.querySelector('#promo-code')?.value || '').trim().toUpperCase();
      if (message) message.textContent = code === 'WELCOME10'
        ? 'Промокод применён: скидка 10%.'
        : 'Промокод не найден. Проверьте написание.';
      renderCart();
    });
    document.querySelector('#checkout-button')?.addEventListener('click', () => {
      window.location.href = 'order.html?topic=cart';
    });
  });

  window.ShopCart = { addToCart, readCart, updateCartCount };
})();
