import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="wrap empty">
      <p className="eyebrow">404</p>
      <h1>Такой страницы нет</h1>
      <p>Ссылка устарела или адрес набран с опечаткой.</p>
      <Link className="btn btn-ink" to="/">На главную</Link>
    </div>
  );
}
