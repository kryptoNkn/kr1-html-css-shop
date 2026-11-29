import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import { findProduct } from './data/catalog.js';
import AccountPage from './pages/AccountPage.jsx';
import CartPage from './pages/CartPage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import ComparePage from './pages/ComparePage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import HomePage from './pages/HomePage.jsx';
import InfoPage from './pages/InfoPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import OrderStatusPage from './pages/OrderStatusPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import { ShopProvider } from './shop/store.jsx';

const COPY = 'ORIELLE — витрина техники Apple: iPhone, Mac, iPad, Watch и аудио. Официальная комплектация и честное оформление заказа.';

function setDescription(content) {
  let tag = document.querySelector('meta[name="description"]');
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', 'description');
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function Shell() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    let title = 'ORIELLE — техника Apple';
    let description = COPY;
    if (path.startsWith('/catalog')) {
      title = 'Каталог — ORIELLE';
      description = 'Каталог ORIELLE: iPhone, Mac, iPad, Watch и аксессуары. Фильтры по линейке, цене и рейтингу.';
    } else if (path.startsWith('/product/')) {
      const product = findProduct(path.split('/')[2]);
      title = product ? `${product.name} — ORIELLE` : 'Товар — ORIELLE';
      description = product?.short || description;
    } else if (path.startsWith('/compare')) title = 'Сравнение — ORIELLE';
    else if (path.startsWith('/cart')) title = 'Корзина — ORIELLE';
    else if (path.startsWith('/checkout')) title = 'Оформление — ORIELLE';
    else if (path.startsWith('/order/')) title = 'Заказ — ORIELLE';
    else if (path.startsWith('/account')) title = 'Профиль — ORIELLE';
    else if (path.startsWith('/about')) title = 'О магазине — ORIELLE';
    else if (path.startsWith('/delivery')) title = 'Доставка и оплата — ORIELLE';
    else if (path.startsWith('/returns')) title = 'Возврат — ORIELLE';
    else if (path.startsWith('/faq')) title = 'Вопросы — ORIELLE';
    else if (path.startsWith('/contacts')) title = 'Консьерж — ORIELLE';
    else if (path.startsWith('/privacy')) title = 'Конфиденциальность — ORIELLE';
    else if (path.startsWith('/offer')) title = 'Оферта — ORIELLE';
    document.title = title;
    setDescription(description);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="catalog" element={<CatalogPage />} />
        <Route path="compare" element={<ComparePage />} />
        <Route path="product/:id" element={<ProductDetailPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="order/:id" element={<OrderStatusPage />} />
        <Route path="account" element={<AccountPage />} />
        <Route path="account/:section" element={<AccountPage />} />
        <Route path="about" element={<InfoPage page="about" />} />
        <Route path="delivery" element={<InfoPage page="delivery" />} />
        <Route path="returns" element={<InfoPage page="returns" />} />
        <Route path="faq" element={<InfoPage page="faq" />} />
        <Route path="contacts" element={<InfoPage page="contacts" />} />
        <Route path="privacy" element={<InfoPage page="privacy" />} />
        <Route path="offer" element={<InfoPage page="offer" />} />
        <Route path="info/:page" element={<InfoPage />} />
        <Route path="products" element={<Navigate to="/catalog" replace />} />
        <Route path="order" element={<Navigate to="/checkout" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <Shell />
    </ShopProvider>
  );
}
