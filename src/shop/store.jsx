import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STATE_KEY = 'orielle-atelier';
const USERS_KEY = 'orielle-users';
const ShopContext = createContext(null);

const emptyState = {
  cart: [],
  favorites: [],
  waits: [],
  orders: [],
  recent: [],
  promo: '',
  tradeIn: null,
  city: 'Москва',
  userId: null,
  userReviews: {},
};

function readState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STATE_KEY));
    if (saved && typeof saved === 'object') {
      return {
        ...emptyState,
        ...saved,
        cart: Array.isArray(saved.cart) ? saved.cart : [],
        favorites: Array.isArray(saved.favorites) ? saved.favorites : [],
        waits: Array.isArray(saved.waits) ? saved.waits.filter((id) => typeof id === 'string') : [],
        orders: Array.isArray(saved.orders) ? saved.orders : [],
        recent: Array.isArray(saved.recent) ? saved.recent : [],
        userReviews: saved.userReviews && typeof saved.userReviews === 'object' ? saved.userReviews : {},
        tradeIn: saved.tradeIn && typeof saved.tradeIn === 'object' && saved.tradeIn.value > 0 ? saved.tradeIn : null,
        city: typeof saved.city === 'string' && saved.city.trim() ? saved.city.trim() : 'Москва',
      };
    }
  } catch {
    /* пустое или повреждённое хранилище */
  }
  return emptyState;
}

function readUsers() {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY));
    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export async function sha256(text) {
  const data = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(buf)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

function publicUser(user) {
  if (!user) return null;
  const { passwordHash, ...rest } = user;
  return rest;
}

export function useShop() {
  const value = useContext(ShopContext);
  if (!value) throw new Error('Магазин не подключён');
  return value;
}

export function ShopProvider({ children }) {
  const [state, setState] = useState(readState);
  const [userVersion, setUserVersion] = useState(0);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
  }, [state]);

  const user = useMemo(() => {
    if (!state.userId) return null;
    return publicUser(readUsers().find((item) => item.id === state.userId) || null);
  }, [state.userId, userVersion]);

  const api = useMemo(() => {
    function toast(message) {
      const id = `${Date.now()}-${Math.random()}`;
      setToasts((list) => [...list, { id, message }]);
      window.setTimeout(() => {
        setToasts((list) => list.filter((item) => item.id !== id));
      }, 2600);
    }

    function updateUser(userId, recipe) {
      const users = readUsers();
      const next = users.map((item) => (item.id === userId ? recipe(item) : item));
      writeUsers(next);
      setUserVersion((version) => version + 1);
    }

    return {
      ...state,
      user,
      toasts,
      toast,
      cartCount: state.cart.reduce((sum, item) => sum + item.qty, 0),
      isFavorite(productId) {
        return state.favorites.includes(productId);
      },
      isWaiting(productId) {
        return state.waits.includes(productId);
      },
      toggleWait(productId) {
        const exists = state.waits.includes(productId);
        setState((current) => ({
          ...current,
          waits: exists
            ? current.waits.filter((id) => id !== productId)
            : [productId, ...current.waits],
        }));
        toast(exists ? 'Напоминание снято' : 'Запрос сохранён. Список лежит в профиле');
      },
      toggleFavorite(productId) {
        const exists = state.favorites.includes(productId);
        setState((current) => ({
          ...current,
          favorites: exists
            ? current.favorites.filter((id) => id !== productId)
            : [...current.favorites, productId],
        }));
        toast(exists ? 'Убрано из избранного' : 'Добавлено в избранное');
      },
      addBundle(anchorId, extraIds, variantId = '') {
        const bundleId = `kit-${anchorId}`;
        const ids = [anchorId, ...extraIds];
        setState((current) => {
          const cart = current.cart.filter((item) => item.bundleId !== bundleId);
          const lines = ids.map((productId) => ({
            key: `${bundleId}:${productId}`,
            productId,
            variantId: productId === anchorId ? variantId || '' : '',
            qty: 1,
            bundleId,
            anchorId,
          }));
          return { ...current, cart: [...cart, ...lines] };
        });
        toast('Комплект добавлен в корзину');
      },
      setBundleQty(bundleId, qty) {
        setState((current) => ({
          ...current,
          cart: qty < 1
            ? current.cart.filter((item) => item.bundleId !== bundleId)
            : current.cart.map((item) => (item.bundleId === bundleId ? { ...item, qty } : item)),
        }));
      },
      removeBundle(bundleId) {
        setState((current) => ({ ...current, cart: current.cart.filter((item) => item.bundleId !== bundleId) }));
        toast('Комплект убран из корзины');
      },
      addToCart(productId, variantId = '', qty = 1) {
        const key = `${productId}:${variantId || ''}`;
        setState((current) => {
          const existing = current.cart.find((item) => item.key === key);
          const cart = existing
            ? current.cart.map((item) => (item.key === key ? { ...item, qty: item.qty + qty } : item))
            : [...current.cart, { key, productId, variantId: variantId || '', qty }];
          return { ...current, cart };
        });
        toast('Товар добавлен в корзину');
      },
      setQty(key, qty) {
        setState((current) => ({
          ...current,
          cart: qty < 1
            ? current.cart.filter((item) => item.key !== key)
            : current.cart.map((item) => (item.key === key ? { ...item, qty } : item)),
        }));
      },
      removeFromCart(key) {
        setState((current) => ({ ...current, cart: current.cart.filter((item) => item.key !== key) }));
        toast('Товар убран из корзины');
      },
      clearCart() {
        setState((current) => ({ ...current, cart: [] }));
      },
      setCity(city) {
        const next = city.trim();
        if (!next) return;
        setState((current) => ({ ...current, city: next }));
      },
      setPromo(promo) {
        setState((current) => ({ ...current, promo: promo.trim().toUpperCase() }));
      },
      setTradeIn(quote) {
        setState((current) => ({ ...current, tradeIn: quote }));
        toast('Оценка trade-in применена к товару');
      },
      clearTradeIn() {
        setState((current) => ({ ...current, tradeIn: null }));
        toast('Trade-in снят');
      },
      rememberProduct(productId) {
        setState((current) => ({
          ...current,
          recent: [productId, ...current.recent.filter((id) => id !== productId)].slice(0, 8),
        }));
      },
      placeOrder(order) {
        const id = `OR-${Math.floor(100000 + Math.random() * 900000)}`;
        const record = {
          id,
          createdAt: new Date().toISOString(),
          userId: state.userId,
          ...order,
        };
        setState((current) => ({
          ...current,
          orders: [record, ...current.orders],
          cart: [],
          promo: '',
          tradeIn: null,
        }));
        toast(record.status === 'Подтверждён' ? 'Заказ подтверждён' : 'Заказ сохранён и ждёт оплаты');
        return record;
      },
      startCabinet(payload) {
        const email = payload.email.trim().toLowerCase();
        const users = readUsers();
        if (users.some((item) => item.email === email)) {
          const existing = users.find((item) => item.email === email);
          setState((current) => ({ ...current, userId: existing.id }));
          setUserVersion((version) => version + 1);
          toast(`Кабинет открыт, ${existing.name.split(' ')[0]}`);
          return { ok: true };
        }
        const next = {
          id: `user-${Date.now()}`,
          name: payload.name.trim(),
          email,
          phone: payload.phone.trim(),
          addresses: [],
          createdAt: new Date().toISOString(),
        };
        writeUsers([...users, next]);
        setState((current) => ({ ...current, userId: next.id }));
        setUserVersion((version) => version + 1);
        toast('Кабинет сохранён в этом браузере');
        return { ok: true };
      },
      async register(payload) {
        const email = payload.email.trim().toLowerCase();
        const users = readUsers();
        if (users.some((item) => item.email === email)) {
          return { ok: false, error: 'Аккаунт с таким email уже есть' };
        }
        let passwordHash;
        try {
          passwordHash = await sha256(payload.password);
        } catch {
          return { ok: false, error: 'Браузер не смог сохранить пароль' };
        }
        const next = {
          id: `user-${Date.now()}`,
          name: payload.name.trim(),
          email,
          phone: payload.phone.trim(),
          passwordHash,
          addresses: [],
          createdAt: new Date().toISOString(),
        };
        writeUsers([...users, next]);
        setState((current) => ({ ...current, userId: next.id }));
        setUserVersion((version) => version + 1);
        toast('Аккаунт создан в этом браузере');
        return { ok: true };
      },
      async login(email, password) {
        const normalized = email.trim().toLowerCase();
        const found = readUsers().find((item) => item.email === normalized);
        let passwordHash;
        try {
          passwordHash = await sha256(password);
        } catch {
          return { ok: false, error: 'Браузер не смог проверить пароль' };
        }
        if (!found || found.passwordHash !== passwordHash) {
          return { ok: false, error: 'Неверный email или пароль' };
        }
        setState((current) => ({ ...current, userId: found.id }));
        toast(`Здравствуйте, ${found.name.split(' ')[0]}`);
        return { ok: true };
      },
      logout() {
        setState((current) => ({ ...current, userId: null }));
        toast('Вы вышли из аккаунта');
      },
      async updateProfile(patch) {
        if (!state.userId) return { ok: false, error: 'Нужно войти' };
        const email = patch.email.trim().toLowerCase();
        const users = readUsers();
        if (users.some((item) => item.email === email && item.id !== state.userId)) {
          return { ok: false, error: 'Этот email уже занят' };
        }
        updateUser(state.userId, (item) => ({
          ...item,
          name: patch.name.trim(),
          email,
          phone: patch.phone.trim(),
        }));
        toast('Профиль обновлён');
        return { ok: true };
      },
      async changePassword(currentPassword, nextPassword) {
        if (!state.userId) return { ok: false, error: 'Нужно войти' };
        const found = readUsers().find((item) => item.id === state.userId);
        const currentHash = await sha256(currentPassword);
        if (!found || found.passwordHash !== currentHash) {
          return { ok: false, error: 'Текущий пароль не совпал' };
        }
        const passwordHash = await sha256(nextPassword);
        updateUser(state.userId, (item) => ({ ...item, passwordHash }));
        toast('Пароль изменён');
        return { ok: true };
      },
      addAddress(address) {
        if (!state.userId) return;
        const entry = { id: `addr-${Date.now()}`, ...address };
        updateUser(state.userId, (item) => ({ ...item, addresses: [...(item.addresses || []), entry] }));
        toast('Адрес сохранён');
      },
      removeAddress(id) {
        if (!state.userId) return;
        updateUser(state.userId, (item) => ({
          ...item,
          addresses: (item.addresses || []).filter((entry) => entry.id !== id),
        }));
      },
      addReview(productId, review) {
        if (!user) return { ok: false, error: 'Сначала заполните кабинет' };
        const entry = {
          id: `rev-${Date.now()}`,
          author: user.name,
          rating: review.rating,
          date: new Date().toISOString().slice(0, 10),
          text: review.text.trim(),
          userId: user.id,
        };
        setState((current) => ({
          ...current,
          userReviews: {
            ...current.userReviews,
            [productId]: [entry, ...(current.userReviews[productId] || [])],
          },
        }));
        toast('Отзыв сохранён в этом браузере');
        return { ok: true };
      },
      deleteAccount() {
        if (!state.userId) return;
        writeUsers(readUsers().filter((item) => item.id !== state.userId));
        setState((current) => ({ ...current, userId: null }));
        setUserVersion((version) => version + 1);
        toast('Аккаунт удалён из этого браузера');
      },
    };
  }, [state, user]);

  return <ShopContext.Provider value={api}>{children}</ShopContext.Provider>;
}
