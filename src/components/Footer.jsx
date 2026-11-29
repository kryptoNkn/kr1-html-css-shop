import { Link } from 'react-router-dom';
import { categories } from '../data/catalog.js';
import { LogoMark } from './Icons.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <LogoMark className="brand brand-light" />
          <p>Учебная витрина техники Apple.</p>
        </div>
        <div>
          <p className="footer-title">Витрина</p>
          <Link to="/catalog">Вся коллекция</Link>
          {categories.map((category) => (
            <Link key={category.id} to={`/catalog?category=${category.id}`}>{category.title}</Link>
          ))}
        </div>
        <div>
          <p className="footer-title">Магазин</p>
          <Link to="/about">О ORIELLE</Link>
          <Link to="/delivery">Доставка и оплата</Link>
          <Link to="/returns">Обмен и возврат</Link>
          <Link to="/faq">Вопросы</Link>
          <Link to="/contacts">Вопрос по витрине</Link>
        </div>
        <div>
          <p className="footer-title">Профиль</p>
          <Link to="/account">Профиль</Link>
          <Link to="/account/orders">Заказы</Link>
          <Link to="/account/favorites">Избранное</Link>
          <Link to="/account/waits">Поступление</Link>
          <Link to="/account/settings">Настройки</Link>
          <Link to="/cart">Корзина</Link>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <p>Учебный проект</p>
        <p>
          <Link to="/privacy">Конфиденциальность</Link>
          <Link to="/offer">Оферта</Link>
        </p>
      </div>
    </footer>
  );
}
