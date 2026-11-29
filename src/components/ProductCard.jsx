import { useState } from 'react';
import { Link } from 'react-router-dom';
import { defaultVariant, getBrand, resolveCompare, resolvePrice } from '../data/catalog.js';
import { useShop } from '../shop/store.jsx';
import { IconHeart } from './Icons.jsx';
import { Badges, Installment, Photo, PriceTag, Stars } from './ui.jsx';

export default function ProductCard({ product }) {
  const shop = useShop();
  const [added, setAdded] = useState(false);
  const brand = getBrand(product.brandId);
  const variant = defaultVariant(product);
  const price = resolvePrice(product, variant);
  const compareAt = resolveCompare(product, variant);
  const favorite = shop.isFavorite(product.id);
  const soldOut = product.stock < 1;
  const waiting = shop.isWaiting(product.id);
  const choose = (product.variants?.length || 0) > 1;

  function add() {
    shop.addToCart(product.id, variant?.id || '', 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1300);
  }

  return (
    <article className="pcard">
      <div className="pcard-media">
        <Link to={`/product/${product.id}`} className="pcard-photo" tabIndex={-1} aria-hidden="true">
          <Photo src={product.images[0]} alt="" />
        </Link>
        <Badges product={product} />
        <button
          type="button"
          className={`icon-btn pcard-fav ${favorite ? 'is-on' : ''}`}
          aria-pressed={favorite}
          aria-label={favorite ? `Убрать ${product.name} из избранного` : `Добавить ${product.name} в избранное`}
          onClick={() => shop.toggleFavorite(product.id)}
        >
          <IconHeart filled={favorite} />
        </button>
      </div>
      <div className="pcard-body">
        <h3>
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <PriceTag price={price} compareAt={compareAt} />
        <Installment price={price} />
        <p className="pcard-short">{product.short}</p>
        <div className="pcard-meta">
          <p className="pcard-brand">{[brand?.name, /(ГБ|ТБ|мм|Вт)/.test(product.memory || '') ? product.memory : ''].filter(Boolean).join(' · ')}</p>
          <Stars value={product.rating} />
        </div>
        {soldOut ? (
          <button type="button" className={`pcard-add ${waiting ? 'is-added' : ''}`} onClick={() => shop.toggleWait(product.id)}>
            {waiting ? 'Запрос сохранён' : 'Сообщить о поступлении'}
          </button>
        ) : choose ? (
          <Link className="pcard-add" to={`/product/${product.id}`}>Выбрать</Link>
        ) : (
          <button type="button" className={`pcard-add ${added ? 'is-added' : ''}`} onClick={add}>
            {added ? 'В корзине' : 'В корзину'}
          </button>
        )}
      </div>
    </article>
  );
}
