import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { Photo } from '../components/ui.jsx';
import { publicUrl } from '../utils/publicUrl.js';
import {
  advantages,
  brands,
  categories,
  findProduct,
  formatPrice,
  popularProducts,
  products,
  stories,
  tasks,
} from '../data/catalog.js';

function goodsCount(count) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} товар`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} товара`;
  return `${count} товаров`;
}

export default function HomePage() {
  const popular = popularProducts(8);
  const fresh = ['macbook-air-13-m4', 'ipad-pro-11-m4', 'watch-s11'].map(findProduct).filter(Boolean);
  const offers = products.filter((item) => item.compareAt > item.price).slice(0, 4);
  const houses = ['iphone', 'mac', 'watch'].map((id) => brands.find((brand) => brand.id === id));

  return (
    <>
      <section className="market">
        <div className="wrap market-grid">
          <Link className="market-main" to="/catalog">
            <img src={publicUrl('images/apple/hero.jpg')} alt="iPhone, MacBook и наушники на витрине" fetchPriority="high" />
            <span className="market-copy">
              <small>Сезонная подборка</small>
              <h1>Техника Apple на одной витрине</h1>
              <em className="btn btn-light">Смотреть товары</em>
            </span>
          </Link>
          <div className="market-side">
            <Link to="/catalog?badge=new">
              <img src={publicUrl('images/apple/macbook.jpg')} alt="" />
              <span><small>Новинки</small><strong>Только что на витрине</strong></span>
            </Link>
            <Link to="/compare">
              <img src={publicUrl('images/apple/iphone-pro.jpg')} alt="" />
              <span><small>Сравнение</small><strong>Сравнить модели</strong></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Категории</h2>
            </div>
            <Link className="text-link" to="/catalog">Все товары</Link>
          </div>
          <div className="mosaic">
            {categories.map((category) => (
              <Link className="tile" key={category.id} to={`/catalog?category=${category.id}`}>
                <img src={category.image} alt="" />
                <span className="tile-shade" />
                <span className="tile-copy">
                  <h3>{category.title}</h3>
                  <p>{goodsCount(products.filter((item) => item.category === category.id).length)}</p>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Подбор по задаче</h2>
            </div>
          </div>
          <div className="task-grid">
            {tasks.map((task) => (
              <Link className="task-card" key={task.id} to={`/catalog?task=${task.id}`}>
                <span className="task-photo"><img src={task.image} alt="" /></span>
                <span className="task-body">
                  <small>{goodsCount(task.products.length)}</small>
                  <strong>{task.title}</strong>
                  <p>{task.text}</p>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Популярные товары</h2>
            </div>
            <Link className="text-link" to="/catalog?sort=popular">По популярности</Link>
          </div>
          <div className="product-grid">
            {popular.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <article className="banner">
            <img src={publicUrl('images/apple/iphone-pro.jpg')} alt="iPhone крупным планом" />
            <div className="banner-copy">
              <p className="eyebrow">Сезон</p>
              <h2>Новая линейка iPhone</h2>
              <p>iPhone 17, Pro и Pro Max. Память выбирается на карточке, цена меняется вместе с ней.</p>
              <Link className="btn btn-light" to="/catalog?tag=season">Сезонная подборка</Link>
            </div>
          </article>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <article className="fresh">
            <div className="fresh-lead">
              <img src={publicUrl('images/apple/imac.png')} alt="" />
              <div className="banner-copy">
                <p className="eyebrow">Новинки</p>
                <h2>То, что вошло в этом сезоне</h2>
                <p>MacBook Air, iPad Pro и Watch Series 11.</p>
                <Link className="btn btn-light" to="/catalog?sort=new">Смотреть новинки</Link>
              </div>
            </div>
            <div className="fresh-list">
              {fresh.map((product) => (
                <Link className="fresh-card" key={product.id} to={`/product/${product.id}`}>
                  <img src={product.images[0]} alt="" />
                  <span>
                    <strong>{product.name}</strong>
                    <small>{product.memory}</small>
                    <em>{formatPrice(product.price)}</em>
                  </span>
                </Link>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <article className="banner-full">
            <img src={publicUrl('images/apple/watch.jpg')} alt="Apple Watch" />
            <span className="veil" />
            <div className="banner-copy">
              <p className="eyebrow">Предложение</p>
              <h2>Тихие скидки, не распродажа</h2>
              <p>Несколько моделей стоят ниже обычной цены. Количество честное — когда партия кончится, бейдж исчезнет.</p>
              <Link className="btn btn-light" to="/catalog?badge=sale">Открыть предложения</Link>
            </div>
          </article>
          <div className="product-grid" style={{ marginTop: 22 }}>
            {offers.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Бренды</h2>
            </div>
            <Link className="text-link" to="/catalog">Все линейки</Link>
          </div>
          <div className="houses">
            {houses.map((brand) => (
              <Link className="house" key={brand.id} to={`/catalog?brand=${brand.id}`}>
                <span>{brand.origin}</span>
                <strong>{brand.name}</strong>
                <p>{brand.note}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Почему ORIELLE</h2>
            </div>
          </div>
          <div className="benefits">
            {advantages.map((item) => (
              <article key={item.n}>
                <span>{item.n}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Идеи и подборки</h2>
            </div>
          </div>
          <div className="stories">
            {stories.map((story) => (
              <Link className="story" key={story.id} to={story.to}>
                <img src={story.image} alt="" />
                <span className="tile-shade" />
                <div>
                  <p className="eyebrow" style={{ color: 'rgba(247,243,238,.8)' }}>{story.eyebrow}</p>
                  <h3>{story.title}</h3>
                  <p>{story.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
