import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useShop } from '../shop/store.jsx';
import ErrorBoundary from './ErrorBoundary.jsx';
import Footer from './Footer.jsx';
import Header from './Header.jsx';

function CookieBar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(localStorage.getItem('orielle-cookie') !== 'yes');
  }, []);
  if (!open) return null;
  return (
    <aside className="cookie" role="dialog" aria-label="Файлы cookie">
      <p>Мы сохраняем корзину, избранное и сессию в этом браузере. Сторонней рекламы нет.</p>
      <div>
        <Link to="/privacy">Подробнее</Link>
        <button
          type="button"
          className="btn btn-ink"
          onClick={() => {
            localStorage.setItem('orielle-cookie', 'yes');
            setOpen(false);
          }}
        >
          Хорошо
        </button>
      </div>
    </aside>
  );
}

function BackTop() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const onScroll = () => setOn(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!on) return null;
  return (
    <button type="button" className="top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      Наверх
    </button>
  );
}

function Toasts() {
  const { toasts } = useShop();
  if (!toasts.length) return null;
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((item) => <p key={item.id} className="toast" role="status">{item.message}</p>)}
    </div>
  );
}

export default function Layout() {
  const location = useLocation();
  return (
    <div className="shell">
      <a className="skip" href="#content">К содержимому</a>
      <div className="announce">
        <p>Официальная техника Apple · Бесплатная доставка от 8 000 ₽ · Помощь с выбором с 10:00 до 22:00</p>
      </div>
      <Header />
      <main id="content" className="page">
        <ErrorBoundary key={location.pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
      <Toasts />
      <CookieBar />
      <BackTop />
    </div>
  );
}
