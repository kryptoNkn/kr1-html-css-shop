import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { IconClose } from '../components/Icons.jsx';
import { EmptyState, Photo, Qty } from '../components/ui.jsx';
import { formatPrice, FREE_DELIVERY_FROM, priceCart, resolveLine } from '../data/catalog.js';
import { useShop } from '../shop/store.jsx';

export default function CartPage() {
  const shop = useShop();
  const lines = shop.cart.map(resolveLine).filter(Boolean);
  const totals = priceCart(lines, shop.promo, 'courier', shop.tradeIn);
  const blocked = lines.some((line) => line.stock < 1 || line.qty > line.stock);

  return (
    <div className="wrap">
      <header className="page-intro">
        <p className="crumbs"><Link to="/">Главная</Link><span>/</span><span>Корзина</span></p>
        <h1>Корзина</h1>
      </header>
      {lines.length === 0 ? (
        <EmptyState title="Корзина пуста" text="На витрине iPhone, Mac, iPad и аксессуары. Можно начать с хита или с сезонной подборки." />
      ) : (
        <div className="cart-layout">
          <div>
            {groupLines(lines).map((group) => group.bundle ? (
              <section className="cart-kit" key={group.id}>
                <header>
                  <div className="kit-title"><strong>Комплект</strong><span>−10%</span></div>
                  <button type="button" className="icon-btn" aria-label="Удалить комплект" onClick={() => shop.removeBundle(group.id)}><IconClose /></button>
                </header>
                {group.lines.map((line) => (
                  <article className="cart-line" key={line.key}>
                    <Link to={`/product/${line.productId}`}><Photo src={line.image} alt={line.name} /></Link>
                    <div>
                      <p className="muted">{line.brand}</p>
                      <h2 className="line-name"><Link to={`/product/${line.productId}`}>{line.name}</Link></h2>
                      {line.stock < 1 ? <p className="warn">Этого товара сейчас нет. Уберите комплект, чтобы оформить заказ.</p> : null}
                    </div>
                    <strong>{formatPrice((line.price - line.bundleCut) * line.qty)}</strong>
                  </article>
                ))}
                <footer>
                  <Qty value={group.lines[0].qty} max={8} onChange={(value) => shop.setBundleQty(group.id, value)} />
                  <div>
                    <p className="muted"><s>{formatPrice(group.lines.reduce((sum, line) => sum + line.price * line.qty, 0))}</s></p>
                    <strong>{formatPrice(group.lines.reduce((sum, line) => sum + (line.price - line.bundleCut) * line.qty, 0))}</strong>
                  </div>
                </footer>
              </section>
            ) : (
              <Fragment key={group.id}>{group.lines.map((line) => (
              <article className="cart-line" key={line.key}>
                <Link to={`/product/${line.productId}`}><Photo src={line.image} alt={line.name} /></Link>
                <div>
                  <p className="muted">{line.brand}</p>
                  <h2 className="line-name"><Link to={`/product/${line.productId}`}>{line.name}</Link></h2>
                  {line.variantName ? <p>{line.variantName}</p> : null}
                  {line.stock < 1 ? <p className="warn">Этого товара сейчас нет. Уберите его, чтобы оформить заказ.</p> : null}
                  {line.stock > 0 && line.qty > line.stock ? <p className="warn">Доступно только {line.stock} шт.</p> : null}
                  <div style={{ marginTop: 12 }}>
                    <Qty value={line.qty} max={Math.max(1, Math.min(8, line.stock || 1))} onChange={(value) => shop.setQty(line.key, value)} />
                  </div>
                </div>
                <div>
                  <strong>{formatPrice(line.price * line.qty)}</strong>
                  {line.compareAt ? <p className="muted"><s>{formatPrice(line.compareAt * line.qty)}</s></p> : null}
                  <button type="button" className="icon-btn" aria-label={`Удалить ${line.name}`} onClick={() => shop.removeFromCart(line.key)}><IconClose /></button>
                </div>
              </article>
              ))}
              </Fragment>
            ))}
          </div>
          <aside className="summary">
            <h2>Сумма</h2>
            <div className="sum-row"><span>Товары</span><strong>{formatPrice(totals.subtotal)}</strong></div>
            {totals.itemDiscount > 0 ? <div className="sum-row"><span>Скидка на товары</span><strong>−{formatPrice(totals.itemDiscount)}</strong></div> : null}
            {totals.bundleDiscount > 0 ? <div className="sum-row"><span>Скидка комплекта</span><strong>−{formatPrice(totals.bundleDiscount)}</strong></div> : null}
            {totals.promoValid ? <div className="sum-row"><span>Промокод</span><strong>−{formatPrice(totals.promoDiscount)}</strong></div> : null}
            {totals.tradeInDiscount > 0 ? (
              <div className="sum-row">
                <span>Trade-in · {totals.tradeInLabel} <button type="button" className="text-link" onClick={() => shop.clearTradeIn()}>снять</button></span>
                <strong>−{formatPrice(totals.tradeInDiscount)}</strong>
              </div>
            ) : null}
            <form className="promo" onSubmit={(event) => { event.preventDefault(); shop.setPromo(event.currentTarget.code.value); }}>
              <input name="code" defaultValue={shop.promo} aria-label="Промокод" placeholder="Промокод" />
              <button className="btn btn-line" type="submit">Ок</button>
            </form>
            <p className="hint">Например, LUMIERE10 или MAISON1500</p>
            {shop.promo ? <p className={totals.promoValid ? 'ok' : 'warn'}>{totals.promoMessage}</p> : null}
            <div className="sum-row"><span>Доставка</span><strong>{totals.freeLeft === 0 ? 'бесплатно от порога' : `ещё ${formatPrice(totals.freeLeft)} до бесплатной`}</strong></div>
            <p className="hint">Порог {formatPrice(FREE_DELIVERY_FROM)} не действует на экспресс. Точную доставку выберете на следующем шаге.</p>
            <div className="sum-row sum-total"><span>Итого без доставки</span><strong>{formatPrice(totals.goods)}</strong></div>
            <Link className={`btn btn-ink btn-full ${blocked ? 'is-disabled' : ''}`} to={blocked ? '/cart' : '/checkout'} aria-disabled={blocked} onClick={(event) => { if (blocked) event.preventDefault(); }}>Перейти к оформлению</Link>
          </aside>
        </div>
      )}
    </div>
  );
}

function groupLines(lines) {
  const groups = [];
  const seen = new Set();
  lines.forEach((line) => {
    if (!line.bundleId) {
      groups.push({ id: line.key, bundle: false, lines: [line] });
      return;
    }
    if (seen.has(line.bundleId)) return;
    seen.add(line.bundleId);
    groups.push({ id: line.bundleId, bundle: true, lines: lines.filter((item) => item.bundleId === line.bundleId) });
  });
  return groups;
}
