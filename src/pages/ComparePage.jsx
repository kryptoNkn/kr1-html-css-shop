import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { defaultVariant, formatPrice, products, resolvePrice } from '../data/catalog.js';

function optionsOf(product) {
  if (!product.variants?.length) {
    return [{ product, variant: null, key: product.id, label: `${product.name} · ${memoryOf(product, null)}` }];
  }
  return product.variants.map((variant) => ({
    product,
    variant,
    key: `${product.id}:${variant.id}`,
    label: `${product.name} · ${variant.name}`,
  }));
}

const options = products.flatMap(optionsOf);

function memoryOf(product, variant) {
  if (variant?.name) return variant.name;
  const fromSpecs = product.specs?.find(([label]) => label === 'Память')?.[1];
  return fromSpecs && fromSpecs !== 'См. варианты' ? fromSpecs : '—';
}

let slotSeq = 2;

function Slot({ slot, taken, onChange, onRemove, canRemove }) {
  const [open, setOpen] = useState(false);
  const query = slot.query.trim().toLowerCase();
  const matches = useMemo(() => {
    const list = options.filter((item) => !taken.includes(item.key) || item.key === slot.optionKey);
    if (!query) return list;
    return list.filter((item) => item.label.toLowerCase().includes(query));
  }, [query, taken, slot.optionKey]);

  function choose(option) {
    onChange({ ...slot, optionKey: option.key, productId: option.product.id, variantId: option.variant?.id || '', query: option.label });
    setOpen(false);
  }

  const option = options.find((item) => item.key === slot.optionKey);
  const product = option?.product;
  const variant = option?.variant || defaultVariant(product);

  return (
    <div className="compare-slot">
      <div className="compare-slot-top">
        <span className="muted">Модель</span>
        {canRemove ? <button type="button" onClick={onRemove}>Убрать окно</button> : null}
      </div>
      <input
        value={slot.query}
        placeholder="Название или выбор из списка"
        aria-label="Найти модель"
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onChange={(event) => {
          const value = event.target.value;
          const exact = options.find((item) => item.label.toLowerCase() === value.trim().toLowerCase());
          onChange({
            ...slot,
            query: value,
            optionKey: exact?.key || '',
            productId: exact?.product.id || '',
            variantId: exact?.variant?.id || '',
          });
          setOpen(true);
        }}
      />
      {open ? (
        <div className="compare-slot-list" role="listbox">
          {matches.length ? matches.map((item) => (
            <button type="button" key={item.key} className={item.key === slot.optionKey ? 'is-on' : ''} onMouseDown={(event) => event.preventDefault()} onClick={() => choose(item)}>
              {item.label}
            </button>
          )) : <p className="muted" style={{ padding: '8px 12px' }}>Такой модели нет</p>}
        </div>
      ) : null}
      {product ? (
        <dl className="compare-facts">
          <div><dt>Цена</dt><dd>{formatPrice(resolvePrice(product, variant))}</dd></div>
          <div><dt>Наличие</dt><dd>{product.stock > 0 ? `В наличии, ${product.stock} шт.` : 'Нет в наличии'}</dd></div>
          <div><dt>Рейтинг</dt><dd>{product.rating.toFixed(1)} · {product.reviewCount} отзывов</dd></div>
          {product.specs.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{label === 'Память' ? memoryOf(product, variant) : value}</dd></div>
          ))}
          <div><dt>Особенности</dt><dd>{product.highlights.join(', ')}</dd></div>
        </dl>
      ) : null}
    </div>
  );
}

export default function ComparePage() {
  const [slots, setSlots] = useState(() => [
    { key: 'a', optionKey: '', productId: '', variantId: '', query: '' },
    { key: 'b', optionKey: '', productId: '', variantId: '', query: '' },
  ]);
  const taken = slots.map((slot) => slot.optionKey).filter(Boolean);

  function update(key, next) {
    setSlots((current) => current.map((slot) => (slot.key === key ? next : slot)));
  }

  return (
    <div className="wrap">
      <header className="page-intro">
        <p className="crumbs"><Link to="/">Главная</Link><span>/</span><span>Сравнение</span></p>
        <h1>Сравнить модели</h1>
      </header>
      <div className="compare-slots">
        {slots.map((slot) => (
          <Slot
            key={slot.key}
            slot={slot}
            taken={taken}
            canRemove={slots.length > 2}
            onChange={(next) => update(slot.key, next)}
            onRemove={() => setSlots((current) => current.filter((item) => item.key !== slot.key))}
          />
        ))}
        <button
          type="button"
          className="compare-add"
          aria-label="Добавить окно сравнения"
          onClick={() => {
            slotSeq += 1;
            setSlots((current) => [...current, { key: `s${slotSeq}`, optionKey: '', productId: '', variantId: '', query: '' }]);
          }}
        >
          +
        </button>
      </div>
    </div>
  );
}
