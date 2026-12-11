/* Генерация каталога, поиск, фильтрация, сортировка и избранное. */
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('#catalog-grid');
  if (!grid || typeof products === 'undefined') return;

  const searchInput = document.querySelector('#product-search');
  const categorySelect = document.querySelector('#category-filter');
  const minPriceInput = document.querySelector('#price-from');
  const maxPriceInput = document.querySelector('#price-to');
  const availableOnly = document.querySelector('#available-only');
  const sortSelect = document.querySelector('#sort-products');
  const countElement = document.querySelector('#results-count');
  const emptyState = document.querySelector('#empty-state');
  const resetButton = document.querySelector('#reset-filters');
  const filtersForm = document.querySelector('#filters-form');

  const getStoredIds = (key) => {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  };

  const saveFavorites = (ids) => {
    try {
      localStorage.setItem('shop-favorites', JSON.stringify(ids));
    } catch (error) {
      // Каталог остаётся доступным, даже если браузер запрещает localStorage.
    }
  };

  let favorites = getStoredIds('shop-favorites');

  const createElement = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.classList.add(...className.split(' '));
    if (text !== undefined) element.textContent = text;
    return element;
  };

  const createProductCard = (product) => {
    const card = createElement('article', 'product-card');
    card.dataset.productId = String(product.id);

    const imageLink = createElement('a', 'product-card__image');
    imageLink.href = `product.html?id=${product.id}`;
    const image = document.createElement('img');
    image.src = product.image;
    image.alt = `Фотография: ${product.title}`;
    image.loading = 'lazy';
    image.width = 960;
    image.height = 640;
    imageLink.append(image);

    const content = createElement('div', 'product-card__content');
    const badge = createElement('span', 'eyebrow', product.badge);
    const title = createElement('h3');
    const titleLink = createElement('a', '', product.title);
    titleLink.href = `product.html?id=${product.id}`;
    title.append(titleLink);
    const description = createElement('p', '', product.description);
    const category = createElement('span', 'product-category', categoryNames[product.category] || 'Другое');
    const rating = createElement('span', 'product-rating', `★ ${product.rating.toFixed(1)}`);
    const meta = createElement('div', 'product-meta');
    meta.append(category, rating);

    const bottom = createElement('div', 'product-card__bottom');
    const price = createElement('strong', 'price', formatPrice(product.price));
    const actions = createElement('div', 'product-actions');
    const cartButton = createElement('button', 'button add-to-cart', product.isAvailable ? 'В корзину' : 'Нет в наличии');
    cartButton.type = 'button';
    cartButton.dataset.action = 'add-to-cart';
    cartButton.dataset.productId = String(product.id);
    cartButton.disabled = !product.isAvailable;

    const favoriteButton = createElement('button', 'button button--secondary favorite-button', favorites.includes(product.id) ? '♥ В избранном' : '♡ В избранное');
    favoriteButton.type = 'button';
    favoriteButton.dataset.action = 'toggle-favorite';
    favoriteButton.dataset.productId = String(product.id);
    favoriteButton.setAttribute('aria-pressed', String(favorites.includes(product.id)));

    actions.append(cartButton, favoriteButton);
    bottom.append(price, actions);
    content.append(badge, title, description, meta, bottom);
    card.append(imageLink, content);
    return card;
  };

  const getFilteredProducts = () => {
    const query = (searchInput?.value || '').trim().toLocaleLowerCase('ru-RU');
    const category = categorySelect?.value || 'all';
    const min = minPriceInput?.value === '' ? 0 : Number(minPriceInput.value);
    const max = maxPriceInput?.value === '' ? Infinity : Number(maxPriceInput.value);
    const onlyAvailable = Boolean(availableOnly?.checked);

    let result = products.filter((product) => {
      const matchesName = product.title.toLocaleLowerCase('ru-RU').includes(query);
      const matchesCategory = category === 'all' || product.category === category;
      const matchesPrice = product.price >= min && product.price <= max;
      const matchesAvailability = !onlyAvailable || product.isAvailable;
      return matchesName && matchesCategory && matchesPrice && matchesAvailability;
    });

    const sortMode = sortSelect?.value || 'default';
    result = [...result];
    if (sortMode === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (sortMode === 'price-desc') result.sort((a, b) => b.price - a.price);
    if (sortMode === 'title-asc') result.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
    return result;
  };

  const renderCatalog = () => {
    const visibleProducts = getFilteredProducts();
    grid.replaceChildren();
    visibleProducts.forEach((product) => grid.append(createProductCard(product)));
    if (countElement) countElement.textContent = `Найдено товаров: ${visibleProducts.length} из ${products.length}`;
    if (emptyState) emptyState.hidden = visibleProducts.length !== 0;
    if (grid) grid.hidden = visibleProducts.length === 0;
  };

  searchInput?.addEventListener('input', renderCatalog);
  categorySelect?.addEventListener('change', renderCatalog);
  sortSelect?.addEventListener('change', renderCatalog);
  minPriceInput?.addEventListener('input', renderCatalog);
  maxPriceInput?.addEventListener('input', renderCatalog);
  availableOnly?.addEventListener('change', renderCatalog);

  filtersForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    renderCatalog();
  });

  filtersForm?.addEventListener('reset', () => {
    window.setTimeout(renderCatalog, 0);
  });

  document.querySelector('#empty-reset')?.addEventListener('click', () => {
    filtersForm?.reset();
    if (searchInput) searchInput.value = '';
    if (categorySelect) categorySelect.value = 'all';
    if (availableOnly) availableOnly.checked = false;
    if (sortSelect) sortSelect.value = 'default';
    renderCatalog();
  });

  resetButton?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    if (categorySelect) categorySelect.value = 'all';
    if (availableOnly) availableOnly.checked = false;
    if (sortSelect) sortSelect.value = 'default';
    window.setTimeout(renderCatalog, 0);
  });

  grid.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const productId = Number(button.dataset.productId);
    if (button.dataset.action === 'toggle-favorite') {
      favorites = favorites.includes(productId)
        ? favorites.filter((id) => id !== productId)
        : [...favorites, productId];
      saveFavorites(favorites);
      renderCatalog();
    }
  });

  renderCatalog();
});
