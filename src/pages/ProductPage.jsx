import { Link } from 'react-router-dom';
import { formatPrice, products } from '../data.js';

const compareRows = [
  ['Категория', 'category'],
  ['Материал', 'material'],
  ['Размер', 'size'],
  ['Особенность', 'feature'],
  ['Уход', 'care'],
];

export default function ProductPage() {
  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">Главная</Link>
        <span className="breadcrumbs__current" aria-current="page">Товары и характеристики</span>
      </nav>
      <section className="section">
        <h1 className="section__heading">Подробно о товарах</h1>
        <p>Сравните материалы, размеры и назначение. Все характеристики приведены для учебного примера.</p>
        <nav className="product-links" aria-label="Выбор товара">
          {products.map((product) => (
            <a className="product-links__link" href={`#${product.id}`} key={product.id}>{product.shortName}</a>
          ))}
          <a className="product-links__link" href="#compare">Сравнение</a>
        </nav>
      </section>
      {products.map((product, index) => (
        <article className="product-detail" id={product.id} aria-labelledby={`${product.id}-title`} key={product.id}>
          <figure className="product-detail__figure">
            <img
              className="product-detail__image"
              src={product.image}
              srcSet={product.srcSet}
              sizes={product.detailSizes}
              alt={product.alt}
              width={product.width}
              height={product.height}
              fetchPriority={index === 0 ? 'high' : undefined}
              loading={index === 0 ? undefined : 'lazy'}
              decoding="async"
            />
            <figcaption className="product-detail__caption">Иллюстрация учебного товара</figcaption>
          </figure>
          <div className="product-detail__content">
            <p className="product-detail__category">{product.categoryLabel}</p>
            {product.promo && <p className="promo-banner">{product.promo}</p>}
            <h2 className="product-detail__title" id={`${product.id}-title`}>{product.name}</h2>
            <p>{product.description}</p>
            <div className="table-wrapper">
              <table className="product-table">
                <caption className="product-table__caption">Характеристики: {product.name}</caption>
                <thead className="product-table__head">
                  <tr>
                    <th className="product-table__cell" scope="col">Параметр</th>
                    <th className="product-table__cell" scope="col">Значение</th>
                  </tr>
                </thead>
                <tbody>
                  {product.specs.map(([label, value]) => (
                    <tr key={label}>
                      <th className="product-table__cell product-table__cell--label" scope="row">{label}</th>
                      <td className="product-table__cell">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="product-detail__price">{formatPrice(product.price)}</p>
            <Link className="button button--primary" to={`/order?product=${product.id}`}>Оставить заявку на товар</Link>
          </div>
        </article>
      ))}
      <section className="section" id="compare" aria-labelledby="compare-title">
        <h2 className="section__title" id="compare-title">Сравнение характеристик</h2>
        <p>Общая таблица помогает сопоставить материал, размер, уход и цену трёх учебных товаров.</p>
        <div className="compare-table-wrap table-wrapper">
          <table className="product-table compare-table">
            <caption className="product-table__caption">Сравнение чайника «Берёза», пледа «Туман» и вазы «Река»</caption>
            <thead className="product-table__head">
              <tr>
                <th className="product-table__cell" scope="col">Параметр</th>
                {products.map((product) => (
                  <th className="product-table__cell" scope="col" key={product.id}>{product.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compareRows.map(([label, key]) => (
                <tr key={key}>
                  <th className="product-table__cell product-table__cell--label" scope="row">{label}</th>
                  {products.map((product) => (
                    <td className="product-table__cell" key={product.id}>{product.compare[key]}</td>
                  ))}
                </tr>
              ))}
              <tr>
                <th className="product-table__cell product-table__cell--label" scope="row">Цена</th>
                {products.map((product) => (
                  <td className="product-table__cell" key={product.id}>{formatPrice(product.price)}</td>
                ))}
              </tr>
              <tr>
                <th className="product-table__cell product-table__cell--label" scope="row">Заявка</th>
                {products.map((product) => (
                  <td className="product-table__cell" key={product.id}>
                    <Link to={`/order?product=${product.id}`}>{product.shortName}</Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <aside className="aside-info">
        <h2 className="aside-info__title">Перед заявкой</h2>
        <p>Переход по кнопке подставит товар в форму. Данные остаются в браузере. Вернуться к выбору можно в <Link to="/catalog">каталоге</Link>.</p>
      </aside>
    </>
  );
}
