import { Link, useSearchParams } from 'react-router-dom';
import { findProduct } from '../data.js';
import OrderForm from '../components/OrderForm.jsx';

export default function OrderPage() {
  const [params] = useSearchParams();
  const known = findProduct(params.get('product') || '');

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">Главная</Link>
        <span className="breadcrumbs__current" aria-current="page">Заявка</span>
      </nav>
      <section className="section">
        <h1 className="section__heading">Оформление заявки</h1>
        <p id="order-note">Поля со звёздочкой обязательны: имя, e-mail, телефон, тема заявки и согласие. Это учебная форма: данные не отправляются на сервер, заказ и оплата не оформляются.</p>
        <div className="order-layout">
          <OrderForm
            key={known ? known.id : 'none'}
            variant="page"
            productId={known ? known.id : ''}
            initialTopic={known ? 'product' : ''}
          />
          <aside className="order-help" aria-labelledby="order-help-title">
            <h2 className="order-help__title" id="order-help-title">Как заполнить</h2>
            <ol className="order-help__steps">
              <li>Выберите товар или оставьте общий вопрос.</li>
              <li>Введите имя и контакты в указанном формате.</li>
              <li>Уточните вопрос в комментарии и подтвердите согласие.</li>
            </ol>
            <p>Если вы пришли со страницы товара, он уже выбран в списке.</p>
            <Link to="/products">Свериться с характеристиками</Link>
          </aside>
        </div>
      </section>
    </>
  );
}
