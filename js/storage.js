const STORAGE_KEYS = {
  theme: 'kr4-theme',
  cart: 'kr4-cart',
  promo: 'kr4-promo',
  favorites: 'kr4-favorites'
};

function loadFromStorage(key, fallback) {
  try {
    const rawValue = localStorage.getItem(key);

    if (rawValue === null) {
      return fallback;
    }

    return JSON.parse(rawValue);
  } catch (error) {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
}

function removeFromStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    // хранилище недоступно — удалять нечего
  }
}
