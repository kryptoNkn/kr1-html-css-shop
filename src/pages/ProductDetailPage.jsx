import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { IconClose, IconHeart } from '../components/Icons.jsx';
import { EmptyState, Field, Installment, Photo, PriceTag, Qty, Stars } from '../components/ui.jsx';
import {
  findProduct,
  formatDate,
  getBrand,
  getCategory,
  recommendedProducts,
  relatedProducts,
  resolveCompare,
  resolvePrice,
  resolveVariant,
} from '../data/catalog.js';
import { useShop } from '../shop/store.jsx';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = findProduct(id);
  const shop = useShop();
  const [index, setIndex] = useState(0);
  const [light, setLight] = useState(false);
  const [variantId, setVariantId] = useState(product?.defaultVariant || product?.variants?.[0]?.id || '');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [review, setReview] = useState({ rating: 5, text: '' });
  const [reviewError, setReviewError] = useState('');

  useEffect(() => {
    setIndex(0);
    setLight(false);
    setQty(1);
    setVariantId(product?.defaultVariant || product?.variants?.[0]?.id || '');
    if (product) shop.rememberProduct(product.id);
  }, [product?.id]);

  useEffect(() => {
    if (!light) return undefined;
    function onKey(event) {
      if (event.key === 'Escape') setLight(false);
      if (event.key === 'ArrowRight') setIndex((value) => (value + 1) % product.images.length);
      if (event.key === 'ArrowLeft') setIndex((value) => (value - 1 + product.images.length) % product.images.length);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [light, product]);

  const extra = shop.userReviews[product?.id] || [];
  const reviews = useMemo(() => (product ? [...extra, ...product.reviews] : []), [product, extra]);

  if (!product) {
    return (
      <div className="wrap">
        <EmptyState kicker="404" title="Формулы с таким именем нет" text="Она могла покинуть редакцию. Вернитесь в каталог." />
      </div>
    );
  }

  const brand = getBrand(product.brandId);
  const category = getCategory(product.category);
  const variant = resolveVariant(product, variantId);
  const price = resolvePrice(product, variant);
  const compareAt = resolveCompare(product, variant);
  const favorite = shop.isFavorite(product.id);
  const max = Math.min(8, product.stock);
  const related = relatedProducts(product);
  const recommended = recommendedProducts(product);
  const recent = shop.recent.map(findProduct).filter((item) => item && item.id !== product.id).slice(0, 4);
  const rating = extra.length
    ? (product.rating * product.reviewCount + extra.reduce((sum, item) => sum + item.rating, 0)) / (product.reviewCount + extra.length)
    : product.rating;

  function add() {
    if (!product.stock) return;
    shop.addToCart(product.id, variant?.id || '', qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  function sendReview(event) {
    event.preventDefault();
    if (!shop.user) {
      setReviewError('Заполните кабинет, чтобы отзыв сохранился');
      return;
    }
    if (review.text.trim().length < 10) {
      setReviewError('Напишите хотя бы пару предложений');
      return;
    }
    const result = shop.addReview(product.id, review);
    if (!result.ok) setReviewError(result.error);
    else {
      setReviewError('');
      setReview({ rating: 5, text: '' });
    }
  }

  return (
    <div className="wrap product-top">
      <p className="crumbs">
        <Link to="/">Главная</Link><span>/</span>
        <Link to={`/catalog?category=${product.category}`}>{category?.title}</Link><span>/</span>
        <span>{product.name}</span>
      </p>
      <div className="product-layout">
        <div className="gallery">
          <div className="gallery-thumbs" role="tablist" aria-label="Изображения">
            {product.images.map((image, imageIndex) => (
              <button type="button" key={image} className={imageIndex === index ? 'is-on' : ''} aria-label={`Фото ${imageIndex + 1}`} aria-selected={imageIndex === index} onClick={() => setIndex(imageIndex)}>
                <Photo src={image} alt="" />
              </button>
            ))}
          </div>
          <button type="button" className="gallery-stage" onClick={() => setLight(true)} aria-label="Открыть фото крупно">
            <Photo src={product.images[index]} alt={product.name} />
          </button>
        </div>
        <div className="buy">
          <p className="buy-brand">{brand?.name} · {brand?.origin}</p>
          <h1>{product.name}</h1>
          <Stars value={rating.toFixed(1)} count={product.reviewCount + extra.length} />
          <PriceTag price={price} compareAt={compareAt} />
          <Installment price={price} />
          <p>{product.short}</p>
          <div className="notes-row">
            {product.highlights.map((item) => <span key={item}>{item}</span>)}
          </div>
          {product.variants?.length ? (
            <div>
              <p className="eyebrow">{product.variants.some((item) => item.hex) ? 'Оттенок' : 'Формат'}</p>
              <div className={product.variants.some((item) => item.hex) ? 'swatches' : 'pills'}>
                {product.variants.map((item) => (
                  <button type="button" key={item.id} className={`${item.hex ? 'swatch' : 'pill'} ${variant?.id === item.id ? 'is-on' : ''}`} onClick={() => setVariantId(item.id)} aria-pressed={variant?.id === item.id}>
                    {item.hex ? <i style={{ background: item.hex }} /> : null}
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
          {product.stock > 0 && product.stock <= 4 ? <p className="low">Осталось {product.stock} шт.</p> : null}
          {!product.stock ? <p className="low">Сейчас нет в наличии. Запрос сохранится в профиле.</p> : null}
          <div className="buy-actions">
            {product.stock > 0 ? <Qty value={qty} max={max} onChange={(value) => setQty(Math.min(max, Math.max(1, value)))} /> : null}
            {product.stock > 0 ? (
              <button type="button" className="btn btn-ink" onClick={add}>
                {added ? 'В корзине' : 'Добавить в корзину'}
              </button>
            ) : (
              <button type="button" className="btn btn-ink" onClick={() => shop.toggleWait(product.id)}>
                {shop.isWaiting(product.id) ? 'Запрос сохранён' : 'Сообщить о поступлении'}
              </button>
            )}
            <button type="button" className={`icon-btn ${favorite ? 'pcard-fav is-on' : ''}`} style={{ border: '1px solid var(--line)' }} aria-pressed={favorite} aria-label={favorite ? 'Убрать из избранного' : 'В избранное'} onClick={() => shop.toggleFavorite(product.id)}>
              <IconHeart filled={favorite} />
            </button>
          </div>
          <div className="ship-notes">
            <p>Доставка курьером 1–2 дня, бесплатно от 8 000 ₽. Экспресс по Москве — в день заказа.</p>
            <p><Link to="/delivery">Условия доставки</Link> · <Link to="/returns">Возврат 14 дней, если упаковка не вскрыта</Link></p>
          </div>
        </div>
      </div>

      <div className="prose">
        <section>
          <h2>О товаре</h2>
          {product.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p><strong>Как использовать. </strong>{product.usage}</p>
        </section>
        <section>
          <h2>Характеристики</h2>
          <dl className="specs">
            {product.specs.map(([label, value]) => (
              <FragmentRow key={label} label={label} value={value} />
            ))}
          </dl>
        </section>
        <section>
          <h2>Отзывы</h2>
          <div className="reviews">
            {reviews.map((item) => (
              <article className="review" key={`${item.author}-${item.date}-${item.text.slice(0, 12)}`}>
                <header>
                  <strong>{item.author}</strong>
                  <Stars value={item.rating} />
                </header>
                <p className="muted">{formatDate(item.date)}</p>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <form className="panel" onSubmit={sendReview} style={{ marginTop: 14 }}>
            <h2>Оставить отзыв</h2>
            <p className="hint">Отзыв хранится в этом браузере и виден только вам на этом устройстве.</p>
            <Field label="Оценка">
              <select value={review.rating} onChange={(event) => setReview({ ...review, rating: Number(event.target.value) })}>
                {[5, 4, 3, 2, 1].map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </Field>
            <Field label="Текст" error={reviewError}>
              <textarea value={review.text} onChange={(event) => setReview({ ...review, text: event.target.value })} placeholder="Как устройство ведёт себя в работе" />
            </Field>
            {shop.user ? <button className="btn btn-ink" type="submit">Опубликовать</button> : <Link className="btn btn-ink" to="/account">Открыть кабинет</Link>}
          </form>
        </section>
        {related.length ? (
          <section>
            <h2>Рядом в категории</h2>
            <div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div>
          </section>
        ) : null}
        {recommended.length ? (
          <section>
            <h2>Может пригодиться</h2>
            <div className="product-grid">{recommended.map((item) => <ProductCard key={item.id} product={item} />)}</div>
          </section>
        ) : null}
        {recent.length ? (
          <section>
            <h2>Вы смотрели</h2>
            <div className="product-grid">{recent.map((item) => <ProductCard key={item.id} product={item} />)}</div>
          </section>
        ) : null}
      </div>

      {light ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Галерея">
          <button type="button" className="lightbox-close" aria-label="Закрыть" onClick={() => setLight(false)}><IconClose /></button>
          <button type="button" className="lightbox-nav prev" aria-label="Предыдущее фото" onClick={() => setIndex((value) => (value - 1 + product.images.length) % product.images.length)}>←</button>
          <img src={product.images[index]} alt={product.name} />
          <button type="button" className="lightbox-nav next" aria-label="Следующее фото" onClick={() => setIndex((value) => (value + 1) % product.images.length)}>→</button>
        </div>
      ) : null}
    </div>
  );
}

function FragmentRow({ label, value }) {
  return (
    <>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </>
  );
}
