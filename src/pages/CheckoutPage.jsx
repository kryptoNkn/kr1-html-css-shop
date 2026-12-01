import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Field } from '../components/ui.jsx';
import { deliveryMethods, formatPrice, paymentMethods, priceCart, resolveLine } from '../data/catalog.js';
import { useShop } from '../shop/store.jsx';
import { validEmail, validPhone } from '../utils/validate.js';

const empty = { name: '', email: '', phone: '', city: '', street: '', apartment: '', zip: '', comment: '', saveAddress: false, agreement: false };

export default function CheckoutPage() {
  const shop = useShop();
  const navigate = useNavigate();
  const lines = shop.cart.map(resolveLine).filter(Boolean);
  const [delivery, setDelivery] = useState('courier');
  const [payment, setPayment] = useState('cash');
  const [form, setForm] = useState(() => ({
    ...empty,
    name: shop.user?.name || '',
    email: shop.user?.email || '',
    phone: shop.user?.phone || '',
    city: shop.city || '',
  }));
  const [errors, setErrors] = useState({});
  const totals = priceCart(lines.filter((line) => line.stock > 0 && line.qty <= line.stock), shop.promo, delivery, shop.tradeIn);
  const blocked = lines.length === 0 || lines.some((line) => line.stock < 1 || line.qty > line.stock);

  function set(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function applyAddress(id) {
    const address = shop.user?.addresses?.find((item) => item.id === id);
    if (!address) return;
    setForm((current) => ({ ...current, city: address.city, street: address.street, apartment: address.apartment, zip: address.zip }));
  }

  function submit(event) {
    event.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Как к вам обращаться';
    if (!validEmail(form.email)) next.email = 'Нужен корректный email';
    if (!validPhone(form.phone)) next.phone = 'Телефон в формате +7 или 10 цифр';
    if (form.city.trim().length < 2) next.city = 'Укажите город';
    if (form.street.trim().length < 3) next.street = 'Укажите улицу и дом';
    if (!form.agreement) next.agreement = 'Нужно согласие на обработку данных';
    if (blocked) next.cart = 'Проверьте наличие в корзине';
    setErrors(next);
    if (Object.keys(next).length) {
      const node = document.querySelector('.is-error input, .is-error textarea, .checkline');
      node?.focus?.();
      return;
    }
    if (form.saveAddress && shop.user) {
      shop.addAddress({
        label: 'Доставка',
        city: form.city.trim(),
        street: form.street.trim(),
        apartment: form.apartment.trim(),
        zip: form.zip.trim(),
      });
    }
    const method = paymentMethods.find((item) => item.id === payment);
    const ship = deliveryMethods.find((item) => item.id === delivery);
    const order = shop.placeOrder({
      status: payment === 'cash' ? 'Подтверждён' : 'Ожидает оплаты',
      payment,
      paymentTitle: method.title,
      needsProvider: method.needsProvider,
      delivery,
      deliveryTitle: ship.title,
      eta: ship.eta,
      customer: {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        city: form.city.trim(),
        street: form.street.trim(),
        apartment: form.apartment.trim(),
        zip: form.zip.trim(),
        comment: form.comment.trim(),
      },
      items: lines.map((line) => ({
        id: line.productId,
        name: line.name,
        brand: line.brand,
        image: line.image,
        variant: line.variantName,
        qty: line.qty,
        price: line.price,
      })),
      totals,
    });
    navigate(`/order/${order.id}`);
  }

  if (!lines.length) {
    return (
      <div className="wrap">
        <header className="page-intro"><h1>Оформление</h1></header>
        <p>Корзина пуста. <Link className="text-link" to="/catalog">Вернуться на витрину</Link></p>
      </div>
    );
  }

  return (
    <div className="wrap">
      <header className="page-intro">
        <p className="crumbs"><Link to="/cart">Корзина</Link><span>/</span><span>Оформление</span></p>
        <h1>Оформление</h1>
        <p>Деньги на этом шаге не списываются. Карта и СБП ждут подключения эквайринга.</p>
      </header>
      <form className="checkout-layout" onSubmit={submit} noValidate>
        <div>
          <section className="panel">
            <h2>Контакты</h2>
            <div className="form-grid">
              <Field className="wide" label="Имя" error={errors.name}><input value={form.name} autoComplete="name" onChange={(event) => set('name', event.target.value)} /></Field>
              <Field label="Email" error={errors.email}><input type="email" value={form.email} autoComplete="email" onChange={(event) => set('email', event.target.value)} /></Field>
              <Field label="Телефон" error={errors.phone}><input value={form.phone} autoComplete="tel" onChange={(event) => set('phone', event.target.value)} /></Field>
            </div>
          </section>
          <section className="panel" style={{ marginTop: 14 }}>
            <h2>Адрес</h2>
            {shop.user?.addresses?.length ? (
              <Field label="Сохранённый адрес">
                <select defaultValue="" onChange={(event) => applyAddress(event.target.value)}>
                  <option value="">Новый адрес</option>
                  {shop.user.addresses.map((address) => (
                    <option key={address.id} value={address.id}>{address.label}: {address.city}, {address.street}</option>
                  ))}
                </select>
              </Field>
            ) : null}
            <div className="form-grid">
              <Field label="Город" error={errors.city}><input value={form.city} autoComplete="address-level2" onChange={(event) => { set('city', event.target.value); shop.setCity(event.target.value); }} /></Field>
              <Field label="Индекс"><input value={form.zip} autoComplete="postal-code" onChange={(event) => set('zip', event.target.value)} /></Field>
              <Field className="wide" label="Улица и дом" error={errors.street}><input value={form.street} autoComplete="street-address" onChange={(event) => set('street', event.target.value)} /></Field>
              <Field label="Квартира"><input value={form.apartment} onChange={(event) => set('apartment', event.target.value)} /></Field>
              <Field label="Комментарий курьеру"><input value={form.comment} onChange={(event) => set('comment', event.target.value)} /></Field>
            </div>
            {shop.user ? <label className="checkline"><input type="checkbox" checked={form.saveAddress} onChange={(event) => set('saveAddress', event.target.checked)} />Сохранить адрес в профиле</label> : null}
          </section>
          <section className="panel" style={{ marginTop: 14 }}>
            <h2>Доставка</h2>
            {deliveryMethods.map((method) => (
              <button type="button" key={method.id} className={`choice ${delivery === method.id ? 'is-on' : ''}`} onClick={() => setDelivery(method.id)} aria-pressed={delivery === method.id}>
                <i />
                <span><strong>{method.title}</strong><br /><span className="muted">{method.text}</span></span>
                <strong>{method.id !== 'express' && totals.goods >= 8000 ? '0 ₽' : formatPrice(method.price)}</strong>
              </button>
            ))}
          </section>
          <section className="panel" style={{ marginTop: 14 }}>
            <h2>Оплата</h2>
            {paymentMethods.map((method) => (
              <button type="button" key={method.id} className={`choice ${payment === method.id ? 'is-on' : ''}`} onClick={() => setPayment(method.id)} aria-pressed={payment === method.id}>
                <i />
                <span><strong>{method.title}</strong><br /><span className="muted">{method.text}</span></span>
                <span />
              </button>
            ))}
            {payment !== 'cash' ? (
              <p className="pay-note">
                Для реального списания подключите ЮKassa или CloudPayments. Ключи задаются на сервере и не хранятся во фронтенде. Сейчас заказ сохранится со статусом «Ожидает оплаты».
              </p>
            ) : null}
          </section>
        </div>
        <aside className="summary">
          <h2>Заказ</h2>
          {lines.map((line) => (
            <div className="sum-row" key={line.key}><span>{line.name} × {line.qty}</span><strong>{formatPrice(line.price * line.qty)}</strong></div>
          ))}
          {totals.bundleDiscount > 0 ? <div className="sum-row"><span>Скидка комплекта</span><strong>−{formatPrice(totals.bundleDiscount)}</strong></div> : null}
          {totals.promoValid ? <div className="sum-row"><span>Промокод</span><strong>−{formatPrice(totals.promoDiscount)}</strong></div> : null}
          {totals.tradeInDiscount > 0 ? <div className="sum-row"><span>Trade-in · {totals.tradeInLabel}</span><strong>−{formatPrice(totals.tradeInDiscount)}</strong></div> : null}
          <div className="sum-row"><span>Доставка</span><strong>{totals.shipping === 0 ? '0 ₽' : formatPrice(totals.shipping)}</strong></div>
          <div className="sum-row sum-total"><span>К оплате</span><strong>{formatPrice(totals.total)}</strong></div>
          <label className="checkline">
            <input type="checkbox" checked={form.agreement} onChange={(event) => set('agreement', event.target.checked)} />
            <span>Соглашаюсь с <Link to="/offer">офертой</Link> и <Link to="/privacy">политикой конфиденциальности</Link></span>
          </label>
          {errors.agreement ? <p className="warn" role="alert">{errors.agreement}</p> : null}
          {errors.cart ? <p className="warn" role="alert">{errors.cart}</p> : null}
          <button className="btn btn-ink btn-full" type="submit" disabled={blocked}>Подтвердить заказ</button>
          <p className="hint">Это демонстрационное оформление. Банк не участвует, чек не пробивается.</p>
        </aside>
      </form>
    </div>
  );
}
