import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { categories, cities, filterProducts, formatPrice, products, resolveLine } from '../data/catalog.js';
import { useShop } from '../shop/store.jsx';
import { IconBag, IconClose, IconHeart, IconMenu, IconMoon, IconSearch, IconSun, IconUser, LogoMark } from './Icons.jsx';
import { Photo } from './ui.jsx';

const NAV = [
  { to: '/catalog?category=iphone', label: 'iPhone', end: false },
  { to: '/catalog?category=mac', label: 'Mac' },
  { to: '/catalog?category=ipad', label: 'iPad' },
  { to: '/catalog?category=watch', label: 'Watch' },
  { to: '/catalog?category=audio', label: 'Аудио' },
  { to: '/catalog?category=accessories', label: 'Аксессуары' },
];

export default function Header() {
  const shop = useShop();
  const location = useLocation();
  const navigate = useNavigate();
  const [stuck, setStuck] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');
  const searchRef = useRef(null);
  const inputRef = useRef(null);
  const cartRef = useRef(null);
  const accountRef = useRef(null);
  const cityRef = useRef(null);

  const lines = shop.cart.map(resolveLine).filter(Boolean);
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const results = useMemo(() => {
    const q = query.trim();
    if (q.length < 2) return [];
    return filterProducts(products, {
      q, category: '', sub: '', brands: [], min: '', max: '', rating: '', badge: '', tag: '',
    }).slice(0, 5);
  }, [query]);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setSearchOpen(false);
    setMenuOpen(false);
    setCartOpen(false);
    setAccountOpen(false);
    setCityOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    document.body.classList.toggle('is-locked', menuOpen);
    return () => document.body.classList.remove('is-locked');
  }, [menuOpen]);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return undefined;
    function onPointer(event) {
      if (searchRef.current?.contains(event.target)) return;
      if (event.target.closest?.('.head-search')) return;
      setSearchOpen(false);
    }
    document.addEventListener('mousedown', onPointer);
    return () => document.removeEventListener('mousedown', onPointer);
  }, [searchOpen]);

  useEffect(() => {
    function onKey(event) {
      const tag = document.activeElement?.tagName;
      if (event.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        setMenuOpen(false);
        setCartOpen(false);
        setAccountOpen(false);
        setSearchOpen(true);
      }
      if (event.key === 'Escape') {
        setSearchOpen(false);
        setMenuOpen(false);
        setCartOpen(false);
        setAccountOpen(false);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!cartOpen) return undefined;
    function onPointer(event) {
      if (!cartRef.current?.contains(event.target)) setCartOpen(false);
    }
    document.addEventListener('mousedown', onPointer);
    return () => document.removeEventListener('mousedown', onPointer);
  }, [cartOpen]);

  useEffect(() => {
    if (!accountOpen) return undefined;
    function onPointer(event) {
      if (!accountRef.current?.contains(event.target)) setAccountOpen(false);
    }
    document.addEventListener('mousedown', onPointer);
    return () => document.removeEventListener('mousedown', onPointer);
  }, [accountOpen]);

  function toggleTheme() {
    const next = dark ? 'light' : 'dark';
    if (next === 'dark') document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    localStorage.setItem('orielle-theme', next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#0f141b' : '#0071e3');
    setDark(!dark);
  }

  function submitSearch(event) {
    event.preventDefault();
    const q = query.trim();
    navigate(q ? `/catalog?q=${encodeURIComponent(q)}` : '/catalog');
  }

  return (
    <header className={`header ${stuck ? 'is-stuck' : ''}`}>
      <div className="wrap header-bar">
        <button type="button" className="catalog-launch" aria-label="Открыть каталог" aria-expanded={menuOpen} onClick={() => { setMenuOpen(true); setSearchOpen(false); }}>
          <IconMenu />
          <span>Каталог</span>
        </button>
        <Link to="/" className="brand-link" aria-label="ORIELLE, на главную">
          <LogoMark />
        </Link>
        <form className="head-search" onSubmit={submitSearch} role="search">
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => { setQuery(event.target.value); setSearchOpen(true); }}
            onFocus={() => setSearchOpen(true)}
            placeholder="Искать на ORIELLE"
            aria-label="Поиск по витрине"
            aria-controls="search-results"
          />
          <button type="submit">Найти</button>
        </form>
        <div className="city-picker" ref={cityRef}>
          <button
            type="button"
            className="city-btn"
            aria-expanded={cityOpen}
            aria-haspopup="listbox"
            onClick={() => { setCityOpen((open) => !open); setSearchOpen(false); setCartOpen(false); setAccountOpen(false); }}
          >
            <span>Ваш город</span>
            <strong>{shop.city}</strong>
          </button>
          {cityOpen ? (
            <ul className="city-list" role="listbox" aria-label="Город">
              {cities.map((city) => (
                <li key={city}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={shop.city === city}
                    className={shop.city === city ? 'is-on' : ''}
                    onClick={() => { shop.setCity(city); setCityOpen(false); }}
                  >
                    {city}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="tools">
          <button
            type="button"
            className="tool theme-tool"
            aria-label={dark ? 'Включить светлую тему' : 'Включить тёмную тему'}
            aria-pressed={dark}
            onClick={toggleTheme}
          >
            {dark ? <IconSun /> : <IconMoon />}
            <span>{dark ? 'Светлая' : 'Тёмная'}</span>
          </button>
          <button
            type="button"
            className="tool search-tool"
            aria-label="Поиск"
            aria-expanded={searchOpen}
            onClick={() => { setSearchOpen((open) => !open); setCartOpen(false); }}
          >
            <IconSearch />
            <span>Поиск</span>
          </button>
          <Link to="/account/favorites" className="tool" aria-label={`Избранное, ${shop.favorites.length}`}>
            <IconHeart filled={shop.favorites.length > 0} />
            <span>Избранное</span>
            {shop.favorites.length > 0 ? <span className="count">{shop.favorites.length}</span> : null}
          </Link>
          <div className="cart-anchor" ref={cartRef}>
            <button
              type="button"
              className="tool"
              aria-label={`Корзина, ${shop.cartCount}`}
              aria-expanded={cartOpen}
              onClick={() => { setCartOpen((open) => !open); setSearchOpen(false); }}
            >
              <IconBag />
              <span>Корзина</span>
              {shop.cartCount > 0 ? <span className="count">{shop.cartCount}</span> : null}
            </button>
            {cartOpen ? (
              <div className="mini" role="dialog" aria-label="Корзина">
                {lines.length === 0 ? (
                  <p className="mini-empty">В корзине пока пусто. Витрина ждёт.</p>
                ) : (
                  <ul>
                    {lines.slice(0, 4).map((line) => (
                      <li key={line.key}>
                        <Photo src={line.image} alt="" />
                        <div>
                          <strong>{line.name}</strong>
                          <span>{line.variantName ? `${line.variantName} · ` : ''}{line.qty} × {formatPrice(line.price)}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
                {lines.length > 4 ? <p className="mini-more">и ещё {lines.length - 4}</p> : null}
                <div className="mini-foot">
                  <span>Сумма</span>
                  <strong>{formatPrice(subtotal)}</strong>
                </div>
                <div className="mini-actions">
                  <Link className="btn btn-line" to="/cart">Корзина</Link>
                  <Link className="btn btn-ink" to="/checkout">Оформить</Link>
                </div>
              </div>
            ) : null}
          </div>
          <div className="cart-anchor" ref={accountRef}>
            <button
              type="button"
              className="tool"
              aria-label={shop.user ? `Профиль, ${shop.user.name}` : 'Профиль'}
              aria-expanded={accountOpen}
              onClick={() => { setAccountOpen((open) => !open); setCartOpen(false); setSearchOpen(false); }}
            >
              <IconUser />
              <span>Профиль</span>
            </button>
            {accountOpen ? (
              <div className="mini account-pop" role="dialog" aria-label="Профиль">
                {shop.user ? (
                  <div className="account-pop-who">
                    <strong>{shop.user.name}</strong>
                    <span>{shop.user.email}</span>
                    {shop.user.phone ? <span>{shop.user.phone}</span> : null}
                  </div>
                ) : (
                  <p className="mini-empty">Профиль откроется после имени и email.</p>
                )}
                <nav>
                  <Link to="/account/orders">Заказы</Link>
                  <Link to="/account/favorites">Избранное</Link>
                  <Link to="/account/waits">Поступление</Link>
                  <Link to="/account/settings">Настройки</Link>
                </nav>
                <div className="mini-actions">
                  <Link className="btn btn-ink" to="/account">Открыть профиль</Link>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
      <nav className="catbar" aria-label="Категории">
        <div className="wrap">
          {NAV.map((item) => {
            const category = new URL(item.to, 'https://orielle.local').searchParams.get('category');
            const active = location.pathname === '/catalog' && new URLSearchParams(location.search).get('category') === category;
            return (
              <Link key={item.to} to={item.to} aria-current={active ? 'page' : undefined} className={active ? 'active' : undefined}>
                {item.label}
              </Link>
            );
          })}
          <Link to="/catalog?badge=sale">Скидки</Link>
          <Link to="/catalog?badge=new">Новинки</Link>
          <Link to="/delivery">Доставка</Link>
        </div>
      </nav>

      {searchOpen ? (
        <div className="search-panel" role="region" aria-label="Подсказки поиска" ref={searchRef}>
          <div className="wrap search-body">
            <div>
              <p className="eyebrow">Категории</p>
              <div className="search-cats">
                {categories.map((category) => (
                  <Link key={category.id} to={`/catalog?category=${category.id}`}>{category.title}</Link>
                ))}
              </div>
            </div>
            <div>
              <p className="eyebrow">{query.trim().length < 2 ? 'С чего начать' : 'На витрине'}</p>
              <ul id="search-results" className="search-list">
                {(results.length ? results : products.slice(0, 4)).map((product) => (
                  <li key={product.id}>
                    <Link to={`/product/${product.id}`}>
                      <Photo src={product.images[0]} alt="" />
                      <span>
                        <strong>{product.name}</strong>
                        <em>{formatPrice(product.price)}</em>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              {query.trim().length >= 2 && results.length === 0 ? <p>Ничего не нашли. Попробуйте другое слово.</p> : null}
            </div>
          </div>
        </div>
      ) : null}

      {menuOpen ? (
        <div className="drawer-root">
          <button type="button" className="drawer-backdrop" aria-label="Закрыть меню" onClick={() => setMenuOpen(false)} />
          <div className="drawer" role="dialog" aria-modal="true" aria-label="Меню">
            <div className="drawer-top">
              <LogoMark />
              <button type="button" className="icon-btn" aria-label="Закрыть меню" onClick={() => setMenuOpen(false)}>
                <IconClose />
              </button>
            </div>
            <nav>
              <Link to="/catalog">Вся витрина</Link>
              {categories.map((category) => (
                <Link key={category.id} to={`/catalog?category=${category.id}`}>{category.title}</Link>
              ))}
            </nav>
            <div className="drawer-links">
              <Link to="/account">Профиль</Link>
              <Link to="/account/favorites">Избранное</Link>
              <Link to="/cart">Корзина</Link>
              <Link to="/delivery">Доставка</Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
