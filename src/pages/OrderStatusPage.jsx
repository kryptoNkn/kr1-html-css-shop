import { Link, useParams } from 'react-router-dom';
import { Photo } from '../components/ui.jsx';
import { formatDate, formatPrice } from '../data/catalog.js';
import { useShop } from '../shop/store.jsx';

export default function OrderStatusPage() {
  const { id } = useParams();
  const shop = useShop();
  const order = shop.orders.find((item) => item.id === id);

  if (!order) {
    return (
      <div className="wrap empty">
        <p className="eyebrow">Заказ</p>
        <h1>Не нашли {id}</h1>
        <p>Номер есть только в этом браузере. Если вы оформляли заказ здесь, откройте кабинет.</p>
        <Link className="btn btn-ink" to="/account/orders">К заказам</Link>
      </div>
    );
  }

  const waiting = order.status !== 'Подтверждён';

  return (
    <div className="wrap" style={{ paddingBottom: 72 }}>
      <header className="page-intro">
        <div className="success-mark" aria-hidden="true">✓</div>
        <p className="eyebrow" style={{ marginTop: 16 }}>{order.id}</p>
        <h1>{waiting ? 'Заказ ждёт оплаты' : 'Заказ подтверждён'}</h1>
        <p>
          {formatDate(order.createdAt)}. {waiting
            ? 'Карта и СБП на витрине не списывают деньги: платёжный провайдер не подключён.'
            : 'Оплата пройдёт при получении. Онлайн-списания не было.'}
        </p>
      </header>
      <div className="checkout-layout">
        <div className="panel">
          {order.items.map((item) => (
            <article className="cart-line" key={`${item.id}-${item.variant}`}>
              <Photo src={item.image} alt="" />
              <div>
                <p className="muted">{item.brand}</p>
                <h2 className="line-name"><Link to={`/product/${item.id}`}>{item.name}</Link></h2>
                <p>{item.variant ? `${item.variant} · ` : ''}{item.qty} × {formatPrice(item.price)}</p>
              </div>
            </article>
          ))}
        </div>
        <aside className="summary">
          <h2>Детали</h2>
          <p><span className={`status ${waiting ? 'status-wait' : 'status-ok'}`}>{order.status}</span></p>
          <div className="sum-row"><span>Получатель</span><strong>{order.customer.name}</strong></div>
          <div className="sum-row"><span>Адрес</span><strong>{order.customer.city}, {order.customer.street}</strong></div>
          <div className="sum-row"><span>Доставка</span><strong>{order.deliveryTitle}, {order.eta}</strong></div>
          <div className="sum-row"><span>Оплата</span><strong>{order.paymentTitle}</strong></div>
          {order.totals.tradeInDiscount > 0 ? <div className="sum-row"><span>Trade-in · {order.totals.tradeInLabel}</span><strong>−{formatPrice(order.totals.tradeInDiscount)}</strong></div> : null}
          <div className="sum-row sum-total"><span>Сумма</span><strong>{formatPrice(order.totals.total)}</strong></div>
          <Link className="btn btn-ink btn-full" to="/catalog">Продолжить выбор</Link>
          <Link className="btn btn-line btn-full" to="/account/orders">Все заказы</Link>
        </aside>
      </div>
    </div>
  );
}
