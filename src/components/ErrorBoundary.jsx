import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <main className="empty" style={{ minHeight: '70vh' }}>
        <p className="eyebrow">Сбой</p>
        <h1>Страница не собралась</h1>
        <p>Обновите витрину. Если повторится, корзина в браузере сохранится.</p>
        <button type="button" className="btn btn-ink" onClick={() => window.location.reload()}>Обновить</button>
      </main>
    );
  }
}
