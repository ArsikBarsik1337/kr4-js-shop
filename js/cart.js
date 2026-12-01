let cartItems = loadCart();
let appliedPromoCode = loadPromoCode();

function loadCart() {
  const storedItems = loadFromStorage(STORAGE_KEYS.cart, []);

  if (!Array.isArray(storedItems)) {
    return [];
  }

  return storedItems.reduce((result, item) => {
    const isValid = item
      && Number.isInteger(item.id)
      && Number.isInteger(item.quantity)
      && item.quantity > 0
      && findProductById(item.id);

    if (!isValid || result.some((existing) => existing.id === item.id)) {
      return result;
    }

    result.push({ id: item.id, quantity: Math.min(item.quantity, MAX_QUANTITY) });
    return result;
  }, []);
}

function loadPromoCode() {
  const storedCode = loadFromStorage(STORAGE_KEYS.promo, null);

  if (typeof storedCode === 'string' && Object.hasOwn(promoCodes, storedCode)) {
    return storedCode;
  }

  return null;
}

function notifyCartChanged(isExternal = false) {
  document.dispatchEvent(new CustomEvent('cart:changed', { detail: { isExternal } }));
}

function saveCart() {
  saveToStorage(STORAGE_KEYS.cart, cartItems);
  notifyCartChanged();
}

function getCartQuantity(productId) {
  const item = cartItems.find((cartItem) => cartItem.id === productId);
  return item ? item.quantity : 0;
}

function addToCart(productId) {
  const product = findProductById(productId);

  if (!product) {
    return { ok: false, message: 'Товар не найден.' };
  }

  if (!product.isAvailable) {
    return { ok: false, message: 'Этого товара нет в наличии.' };
  }

  const item = cartItems.find((cartItem) => cartItem.id === productId);

  if (item && item.quantity >= MAX_QUANTITY) {
    return { ok: false, message: `Можно добавить не более ${MAX_QUANTITY} шт. одного товара.` };
  }

  if (item) {
    item.quantity += 1;
  } else {
    cartItems.push({ id: productId, quantity: 1 });
  }

  saveCart();
  return { ok: true, message: `«${product.title}» добавлен в корзину.` };
}

function removeFromCart(productId) {
  cartItems = cartItems.filter((item) => item.id !== productId);
  saveCart();
}

function changeQuantity(productId, delta) {
  const item = cartItems.find((cartItem) => cartItem.id === productId);

  if (!item) {
    return;
  }

  const newQuantity = item.quantity + delta;

  if (newQuantity <= 0) {
    removeFromCart(productId);
    return;
  }

  if (newQuantity > MAX_QUANTITY) {
    return;
  }

  item.quantity = newQuantity;
  saveCart();
}

function clearCart() {
  cartItems = [];
  appliedPromoCode = null;
  removeFromStorage(STORAGE_KEYS.promo);
  saveCart();
}

function getAppliedPromo() {
  return appliedPromoCode ? promoCodes[appliedPromoCode] : null;
}

function calculatePromoDiscount(promo, amount) {
  if (!promo || (promo.minTotal && amount < promo.minTotal)) {
    return 0;
  }

  if (promo.type === 'percent') {
    return Math.round(amount * promo.value / 100);
  }

  return Math.min(promo.value, amount);
}

function applyPromoCode(rawCode) {
  const code = rawCode.trim().toUpperCase();

  if (code === '') {
    return { ok: false, message: 'Введите промокод.' };
  }

  if (!Object.hasOwn(promoCodes, code)) {
    return { ok: false, message: 'Такого промокода нет. Проверьте написание.' };
  }

  const totals = calculateTotals();

  if (totals.units === 0) {
    return { ok: false, message: 'Сначала добавьте товары в корзину.' };
  }

  const promo = promoCodes[code];

  if (promo.minTotal && totals.itemsTotal < promo.minTotal) {
    return {
      ok: false,
      message: `Промокод ${code} действует при сумме товаров от ${formatPrice(promo.minTotal)}`
    };
  }

  appliedPromoCode = code;
  saveToStorage(STORAGE_KEYS.promo, code);
  notifyCartChanged();

  return { ok: true, message: `Промокод ${code} применён: ${promo.description.toLowerCase()}.` };
}

function removePromoCode() {
  appliedPromoCode = null;
  removeFromStorage(STORAGE_KEYS.promo);
  notifyCartChanged();
}

function getCartLines() {
  return cartItems.map((item) => {
    const product = findProductById(item.id);
    const unitPrice = getDiscountedPrice(product);

    return {
      product,
      quantity: item.quantity,
      unitPrice,
      lineTotal: unitPrice * item.quantity
    };
  });
}

function calculateTotals() {
  const lines = getCartLines();

  const units = lines.reduce((sum, line) => sum + line.quantity, 0);
  const oldTotal = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const itemsTotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);

  const promo = getAppliedPromo();
  const promoDiscount = calculatePromoDiscount(promo, itemsTotal);

  return {
    units,
    oldTotal,
    productDiscount: oldTotal - itemsTotal,
    itemsTotal,
    promoCode: appliedPromoCode,
    promoDiscount,
    total: itemsTotal - promoDiscount
  };
}

function updateCartBadges() {
  const units = calculateTotals().units;

  document.querySelectorAll('[data-cart-count]').forEach((badge) => {
    badge.textContent = String(units);
    badge.title = `Товаров в корзине: ${units}`;
  });
}

function updateAddToCartButton(button, productId) {
  const quantity = getCartQuantity(productId);

  button.textContent = quantity > 0 ? `В корзине: ${quantity}` : 'В корзину';
}

function handleAddToCartClick(productId, button) {
  const result = addToCart(productId);
  showToast(result.message);

  if (button) {
    updateAddToCartButton(button, productId);
  }
}

document.addEventListener('cart:changed', updateCartBadges);

window.addEventListener('storage', (event) => {
  if (event.key !== null && event.key !== STORAGE_KEYS.cart && event.key !== STORAGE_KEYS.promo) {
    return;
  }

  cartItems = loadCart();
  appliedPromoCode = loadPromoCode();
  notifyCartChanged(true);
});

updateCartBadges();
