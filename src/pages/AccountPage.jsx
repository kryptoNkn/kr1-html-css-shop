import { useState } from 'react';
import { Link, NavLink, useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { Field } from '../components/ui.jsx';
import { findProduct, formatDate, formatPrice } from '../data/catalog.js';
import { useShop } from '../shop/store.jsx';
import { validEmail, validPhone } from '../utils/validate.js';

const LINKS = [
  ['profile', 'Профиль'],
  ['orders', 'Заказы'],
  ['favorites', 'Избранное'],
  ['waits', 'Поступление'],
  ['settings', 'Настройки'],
];

export default function AccountPage() {
  const shop = useShop();
  const params = useParams();
  const section = params.section === 'addresses' || params.section === 'settings'
    ? 'settings'
    : (LINKS.some(([id]) => id === params.section) ? params.section : 'profile');
  const favorites = shop.favorites.map(findProduct).filter(Boolean);

  return (
    <div className="wrap">
      <header className="page-intro">
        <h1>Профиль</h1>
        <p>Имя, заказы и настройки остаются в этом браузере.</p>
      </header>
      <div className="account-layout">
        <nav className="account-nav" aria-label="Профиль">
          <p>Профиль</p>
          {LINKS.map(([id, label]) => (
            <NavLink key={id} to={id === 'profile' ? '/account' : `/account/${id}`} className={section === id ? 'is-on' : undefined} end={id === 'profile'}>{label}</NavLink>
          ))}
          {shop.user ? <button type="button" className="btn btn-line btn-full" style={{ marginTop: 16 }} onClick={shop.logout}>Выйти</button> : null}
        </nav>
        <div>
          {section === 'profile' ? (shop.user ? <Profile /> : <OpenCabinet />) : null}
          {section === 'orders' ? (shop.user ? <Orders /> : <NeedProfile />) : null}
          {section === 'favorites' ? <Favorites items={favorites} /> : null}
          {section === 'waits' ? <Waits /> : null}
          {section === 'settings' ? (shop.user ? <Settings /> : <NeedProfile />) : null}
        </div>
      </div>
    </div>
  );
}

function NeedProfile() {
  return (
    <div className="empty">
      <h2>Сначала профиль</h2>
      <p>Имя и email сохранят заказы и адреса в этом браузере.</p>
      <Link className="btn btn-ink" to="/account">Открыть профиль</Link>
    </div>
  );
}

function OpenCabinet() {
  const shop = useShop();
  const [form, setForm] = useState({ name: 'Андрей', email: 'andrew@example.com', phone: '+7 900 000-00-00' });
  const [error, setError] = useState('');

  function submit(event) {
    event.preventDefault();
    if (form.name.trim().length < 2) return setError('Как к вам обращаться');
    if (!validEmail(form.email)) return setError('Нужен корректный email');
    if (form.phone && !validPhone(form.phone)) return setError('Телефон выглядит неполным');
    const result = shop.startCabinet(form);
    if (!result.ok) setError(result.error);
  }

  return (
    <form className="panel" onSubmit={submit} noValidate>
      <h2>Ваш профиль</h2>
      <p className="hint">Пароль не нужен. Профиль открывается по имени и email и остаётся только на этом устройстве.</p>
      <div className="form-grid">
        <Field className="wide" label="Имя"><input value={form.name} autoComplete="name" onChange={(event) => setForm({ ...form, name: event.target.value })} /></Field>
        <Field label="Email"><input type="email" value={form.email} autoComplete="email" onChange={(event) => setForm({ ...form, email: event.target.value })} /></Field>
        <Field label="Телефон"><input value={form.phone} autoComplete="tel" onChange={(event) => setForm({ ...form, phone: event.target.value })} /></Field>
      </div>
      {error ? <p className="warn" role="alert">{error}</p> : null}
      <button className="btn btn-ink" type="submit">Открыть профиль</button>
    </form>
  );
}

function Profile() {
  const shop = useShop();
  const orders = shop.orders.filter((order) => order.userId === shop.user.id || order.customer?.email?.toLowerCase() === shop.user.email);
  const initials = shop.user.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() || '').join('') || 'OR';
  const recent = orders.slice(0, 2);
  const favorites = shop.favorites.map(findProduct).filter(Boolean).slice(0, 3);
  const address = (shop.user.addresses || [])[0];
  const spent = orders.reduce((sum, order) => sum + (order.totals?.total || 0), 0);

  return (
    <section className="profile">
      <header className="profile-id">
        <div className="profile-mark" aria-hidden="true">{initials}</div>
        <div className="profile-who">
          <p className="eyebrow">Клиент ORIELLE</p>
          <h2>{shop.user.name}</h2>
          <p>{shop.user.email}{shop.user.phone ? ` · ${shop.user.phone}` : ''}</p>
          {shop.user.createdAt ? <p className="profile-since">В профиле с {formatDate(shop.user.createdAt)}</p> : null}
        </div>
        <nav className="profile-stats" aria-label="Сводка профиля">
          <Link to="/account/orders"><strong>{orders.length}</strong><span>Заказы</span></Link>
          <Link to="/account/favorites"><strong>{shop.favorites.length}</strong><span>Избранное</span></Link>
          <Link to="/account/settings"><strong>{(shop.user.addresses || []).length}</strong><span>Адреса</span></Link>
        </nav>
      </header>

      <div className="profile-board">
        <article className="panel">
          <div className="row-between">
            <h3>Последние заказы</h3>
            <Link className="text-link" to="/account/orders">Все</Link>
          </div>
          {recent.length ? recent.map((order) => (
            <Link className="profile-line" key={order.id} to={`/order/${order.id}`}>
              <span>
                <strong>{order.id}</strong>
                <em>{order.items.map((item) => item.name).join(', ')}</em>
              </span>
              <span>
                <strong>{formatPrice(order.totals.total)}</strong>
                <em>{order.status}</em>
              </span>
            </Link>
          )) : <p className="muted">Заказов пока нет. <Link to="/catalog">Собрать первый</Link></p>}
          {orders.length ? <p className="profile-note">На этом устройстве оформлено на {formatPrice(spent)}</p> : null}
        </article>

        <article className="panel">
          <div className="row-between">
            <h3>Доставка</h3>
            <Link className="text-link" to="/account/settings">Изменить</Link>
          </div>
          {address ? (
            <p>{address.label}: {address.city}, {address.street}{address.apartment ? `, ${address.apartment}` : ''}</p>
          ) : <p className="muted">Адрес ещё не сохранён. Его можно добавить в настройках.</p>}
          <p className="profile-note">{shop.user.phone ? `Телефон для курьера: ${shop.user.phone}` : 'Телефон не указан — курьеру будет сложнее дозвониться.'}</p>
        </article>
      </div>

      <article className="panel">
        <div className="row-between">
          <h3>Жду поступления</h3>
          <Link className="text-link" to="/account/waits">Все</Link>
        </div>
        <WaitLines ids={shop.waits.slice(0, 3)} />
      </article>

      <article className="panel">
        <div className="row-between">
          <h3>Избранное</h3>
          <Link className="text-link" to="/account/favorites">Все</Link>
        </div>
        {favorites.length ? (
          <div className="profile-favs">
            {favorites.map((product) => (
              <Link key={product.id} to={`/product/${product.id}`}>
                <strong>{product.name}</strong>
                <span>{formatPrice(product.price)}</span>
              </Link>
            ))}
          </div>
        ) : <p className="muted">Пока пусто. Отметьте технику сердцем на карточке товара.</p>}
      </article>
    </section>
  );
}

function Contacts() {
  const shop = useShop();
  const [form, setForm] = useState({ name: shop.user.name, email: shop.user.email, phone: shop.user.phone || '' });
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  function set(key, value) {
    setSaved(false);
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    if (form.name.trim().length < 2) return setError('Имя слишком короткое');
    if (!validEmail(form.email)) return setError('Нужен корректный email');
    if (form.phone && !validPhone(form.phone)) return setError('Проверьте телефон');
    const result = await shop.updateProfile(form);
    setError(result.ok ? '' : result.error);
    setSaved(result.ok);
  }

  return (
    <form className="profile-form panel" onSubmit={submit}>
      <div className="profile-form-head">
        <h3>Контактные данные</h3>
        <p>Подставляются в оформление заказа.</p>
      </div>
      <div className="form-grid">
        <Field className="wide" label="Имя"><input value={form.name} autoComplete="name" onChange={(event) => set('name', event.target.value)} /></Field>
        <Field label="Email"><input type="email" value={form.email} autoComplete="email" onChange={(event) => set('email', event.target.value)} /></Field>
        <Field label="Телефон"><input value={form.phone} autoComplete="tel" onChange={(event) => set('phone', event.target.value)} /></Field>
      </div>
      <div className="profile-actions">
        <p className={error ? 'warn' : 'ok'} role={error ? 'alert' : 'status'}>{error || (saved ? 'Изменения сохранены' : 'Данные видны только на этом устройстве')}</p>
        <button className="btn btn-ink" type="submit">Сохранить</button>
      </div>
    </form>
  );
}

function Orders() {
  const shop = useShop();
  const orders = shop.orders.filter((order) => order.userId === shop.user.id || order.customer?.email?.toLowerCase() === shop.user.email);
  if (!orders.length) {
    return <div className="empty"><h2>Заказов пока нет</h2><Link className="btn btn-ink" to="/catalog">Собрать первый</Link></div>;
  }
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      {orders.map((order) => (
        <article className="order" key={order.id}>
          <header>
            <div>
              <strong>{order.id}</strong>
              <p className="muted">{formatDate(order.createdAt)}</p>
            </div>
            <span className={`status ${order.status === 'Подтверждён' ? 'status-ok' : 'status-wait'}`}>{order.status}</span>
          </header>
          <p>{order.items.map((item) => item.name).join(', ')}</p>
          <p><strong>{formatPrice(order.totals.total)}</strong> · {order.deliveryTitle}</p>
          <Link className="text-link" to={`/order/${order.id}`}>Открыть заказ</Link>
        </article>
      ))}
    </div>
  );
}

function WaitLines({ ids }) {
  const shop = useShop();
  const items = ids.map(findProduct).filter(Boolean);
  if (!items.length) return <p className="muted">Пока пусто. На товаре без наличия нажмите «Сообщить о поступлении».</p>;
  return (
    <div className="profile-favs">
      {items.map((product) => (
        <div className="wait-line" key={product.id}>
          <Link to={`/product/${product.id}`}>
            <strong>{product.name}</strong>
            <span>{formatPrice(product.price)} · нет в наличии</span>
          </Link>
          <button type="button" className="btn btn-line" onClick={() => shop.toggleWait(product.id)}>Снять</button>
        </div>
      ))}
    </div>
  );
}

function Waits() {
  const shop = useShop();
  return (
    <section className="panel">
      <h2>Напоминания о поступлении</h2>
      <p className="hint">Запросы хранятся в этом браузере. Письмо не отправляется.</p>
      <WaitLines ids={shop.waits} />
    </section>
  );
}

function Favorites({ items }) {
  if (!items.length) {
    return <div className="empty"><h2>В избранном пусто</h2><p>Отмечайте товары сердцем — они останутся в этом браузере.</p><Link className="btn btn-ink" to="/catalog">На витрину</Link></div>;
  }
  return <div className="product-grid">{items.map((product) => <ProductCard key={product.id} product={product} />)}</div>;
}

function Addresses() {
  const shop = useShop();
  const [form, setForm] = useState({ label: 'Дом', city: '', street: '', apartment: '', zip: '' });
  const [error, setError] = useState('');

  function submit(event) {
    event.preventDefault();
    if (form.city.trim().length < 2 || form.street.trim().length < 3) {
      setError('Нужны город, улица и дом');
      return;
    }
    shop.addAddress({ ...form, city: form.city.trim(), street: form.street.trim(), apartment: form.apartment.trim(), zip: form.zip.trim(), label: form.label.trim() || 'Адрес' });
    setForm({ label: 'Дом', city: '', street: '', apartment: '', zip: '' });
    setError('');
  }

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      {(shop.user.addresses || []).map((address) => (
        <article className="addr" key={address.id}>
          <header className="row-between">
            <strong>{address.label}</strong>
            <button type="button" className="btn btn-line" onClick={() => shop.removeAddress(address.id)}>Удалить</button>
          </header>
          <p>{address.city}, {address.street}{address.apartment ? `, ${address.apartment}` : ''}{address.zip ? `, ${address.zip}` : ''}</p>
        </article>
      ))}
      {!(shop.user.addresses || []).length ? <p className="muted">Сохранённых адресов нет.</p> : null}
      <form className="panel" onSubmit={submit}>
        <h2>Новый адрес</h2>
        <div className="form-grid">
          <Field label="Название"><input value={form.label} onChange={(event) => setForm({ ...form, label: event.target.value })} /></Field>
          <Field label="Город"><input value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} /></Field>
          <Field className="wide" label="Улица и дом"><input value={form.street} onChange={(event) => setForm({ ...form, street: event.target.value })} /></Field>
          <Field label="Квартира"><input value={form.apartment} onChange={(event) => setForm({ ...form, apartment: event.target.value })} /></Field>
          <Field label="Индекс"><input value={form.zip} onChange={(event) => setForm({ ...form, zip: event.target.value })} /></Field>
        </div>
        {error ? <p className="warn" role="alert">{error}</p> : null}
        <button className="btn btn-ink" type="submit">Сохранить адрес</button>
      </form>
    </div>
  );
}

function Settings() {
  const shop = useShop();
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <Contacts />
      <Addresses />
      <section className="panel">
        <h2>Данные профиля</h2>
        <p>Имя, телефон и адреса исчезнут из этого браузера. Заказы по ссылке останутся на устройстве.</p>
        {confirmDelete ? (
          <button type="button" className="btn btn-ink" onClick={shop.deleteAccount}>Да, очистить профиль</button>
        ) : (
          <button type="button" className="btn btn-line" onClick={() => setConfirmDelete(true)}>Очистить профиль</button>
        )}
      </section>
    </div>
  );
}
