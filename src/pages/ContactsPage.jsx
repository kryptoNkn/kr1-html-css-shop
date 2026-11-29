import { Link } from 'react-router-dom';

export default function ContactsPage() {
  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">Главная</Link>
        <span className="breadcrumbs__current" aria-current="page">Контакты</span>
      </nav>
      <section className="section">
        <h1 className="section__heading">Контакты</h1>
        <p>Демонстрационные контактные данные учебного интернет-магазина ShopProject.</p>
        <address className="contact-details">
          <ul className="contact-details__list">
            <li className="contact-details__item">Учебный проект: телефона и почты нет.</li>
            <li className="contact-details__item">Адреса компании нет.</li>
          </ul>
        </address>
      </section>
      <section className="section" id="feedback">
        <h2 className="section__title">Обратная связь</h2>
        <p>Откройте отдельную форму заявки или воспользуйтесь модальным окном на главной странице.</p>
        <div className="action-list">
          <Link className="button button--primary" to="/order">Перейти к форме</Link>
          <Link className="button button--secondary" to="/#contacts">Форма на главной</Link>
        </div>
      </section>
      <aside className="aside-info">
        <h2 className="aside-info__title">Выбираете товар?</h2>
        <p>Посмотрите <Link to="/catalog">каталог</Link>, <Link to="/products">характеристики</Link> или <Link to="/#reviews">примеры отзывов</Link>.</p>
      </aside>
    </>
  );
}
