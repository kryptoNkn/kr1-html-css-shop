import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { badgeList, discountPercent, formatPrice } from '../data/catalog.js';
import { publicUrl } from '../utils/publicUrl.js';
import { IconStar } from './Icons.jsx';

export function Photo({ src, alt, className }) {
  const [current, setCurrent] = useState(src);
  useEffect(() => setCurrent(src), [src]);
  return (
    <img
      src={current}
      alt={alt}
      className={className}
      onError={() => setCurrent(publicUrl('images/apple/fallback.svg'))}
    />
  );
}

export function Stars({ value, count }) {
  const rounded = Math.round(Number(value) || 0);
  return (
    <span className="stars" aria-label={`Рейтинг ${value} из 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <IconStar key={index} filled={index < rounded} />
      ))}
      <span>{Number(value).toFixed(1)}</span>
      {typeof count === 'number' ? <span className="stars-count">{count}</span> : null}
    </span>
  );
}

export function monthlyPayment(price, months) {
  return Math.ceil(price / months);
}

export function Installment({ price }) {
  const [months, setMonths] = useState(12);
  return (
    <p className="installment">
      <span>{formatPrice(monthlyPayment(price, months))} в месяц</span>
      <span className="installment-terms" role="group" aria-label="Срок расчёта">
        {[12, 24].map((term) => (
          <button key={term} type="button" className={months === term ? 'is-on' : ''} aria-pressed={months === term} onClick={() => setMonths(term)}>
            {term} мес.
          </button>
        ))}
      </span>
      <span className="installment-note">В рассрочку</span>
    </p>
  );
}

export function PriceTag({ price, compareAt, from = false }) {
  const off = discountPercent(price, compareAt);
  return (
    <span className="price">
      {from ? <span className="price-from">от </span> : null}
      <span className={off ? 'price-now' : undefined}>{formatPrice(price)}</span>
      {off ? <s>{formatPrice(compareAt)}</s> : null}
    </span>
  );
}

export function Badges({ product }) {
  const items = badgeList(product);
  if (!items.length) return null;
  return (
    <div className="badges">
      {items.map((item) => (
        <span key={item.id} className={`badge badge-${item.id}`}>{item.label}</span>
      ))}
    </div>
  );
}

export function Qty({ value, min = 1, max = 8, onChange, label = 'Количество' }) {
  return (
    <div className="qty" role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Уменьшить количество">−</button>
      <input
        aria-label={label}
        inputMode="numeric"
        value={value}
        onChange={(event) => {
          const next = Number(event.target.value);
          if (Number.isFinite(next)) onChange(next);
        }}
        onBlur={() => onChange(Math.min(max, Math.max(min, value || min)))}
      />
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Увеличить количество">+</button>
    </div>
  );
}

export function EmptyState({ kicker = 'Пусто', title, text, action, to = '/catalog', label = 'Перейти в каталог' }) {
  return (
    <div className="empty">
      <p className="eyebrow">{kicker}</p>
      <h2>{title}</h2>
      <p>{text}</p>
      {action || <Link className="btn btn-ink" to={to}>{label}</Link>}
    </div>
  );
}

export function Field({ label, error, children, className = '' }) {
  return (
    <label className={`field ${error ? 'is-error' : ''} ${className}`}>
      <span>{label}</span>
      {children}
      {error ? <small role="alert">{error}</small> : null}
    </label>
  );
}
