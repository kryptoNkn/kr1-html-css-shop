import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Field } from '../components/ui.jsx';
import { useShop } from '../shop/store.jsx';

const PAGES = {
  about: {
    title: 'О магазине',
    lead: 'ORIELLE — витрина техники Apple. Коллекция короткая, чтобы выбрать модель, память и цвет было проще.',
    blocks: [
      ['Что на полке', 'iPhone, Mac, iPad, Apple Watch, AirPods, HomePod и аксессуары. Каждая карточка показывает память, цену и наличие.'],
      ['Линейки', 'Отдельные разделы для смартфонов, компьютеров, планшетов, часов и звука. Это демонстрационная витрина, а не официальный магазин Apple.'],
      ['Что не обещаем', 'Серую поставку мы не помечаем как оригинал. Статус заказа честный: онлайн-оплата не притворяется успешной, пока не подключён эквайринг.'],
    ],
  },
  delivery: {
    title: 'Доставка и оплата',
    lead: 'Три способа получить заказ и три способа заплатить. Бесплатный порог — 8 000 ₽, кроме экспресса.',
    blocks: [
      ['Курьер ORIELLE', '490 ₽, 1–2 дня. По городу присутствия. От 8 000 ₽ — бесплатно.'],
      ['Пункт выдачи', '290 ₽, 2–4 дня. Партнёрская сеть. От 8 000 ₽ — бесплатно.'],
      ['Экспресс сегодня', '990 ₽, в пределах МКАД, если заказ до 16:00. Порог бесплатной доставки на экспресс не действует.'],
      ['Оплата', 'При получении заказ подтверждается сразу. Карта и СБП сохраняют заказ в статусе «Ожидает оплаты»: для списания нужны серверные ключи ЮKassa или CloudPayments.'],
    ],
  },
  returns: {
    title: 'Обмен и возврат',
    lead: '14 дней на неактивированную технику в целой упаковке. Вскрытые и активированные устройства возвращаются по правилам гарантии.',
    blocks: [
      ['Что можно вернуть', 'Устройство в целой упаковке, с плёнками и без активации. Комплекты — только целиком.'],
      ['Как оформить', 'Напишите консьержу номер заказа. Мы пришлём инструкцию и, если причина на нашей стороне, заберём посылку сами.'],
      ['Деньги', 'Если оплата была при получении, возврат не требуется. Если эквайринг подключён, возврат идёт тем же способом в срок банка.'],
    ],
  },
  faq: {
    title: 'Вопросы',
    lead: 'Коротко о том, что спрашивают до первого заказа.',
    faq: [
      ['Это оригинальная техника?', 'На витрине заявлены устройства Apple. Сам сайт учебный: это не магазин Apple и не касса.'],
      ['Почему цена в корзине может отличаться от карточки?', 'У части моделей несколько объёмов памяти. В каталоге показан основной вариант, на странице цена меняется вместе с выбором.'],
      ['Можно ли оплатить картой прямо сейчас?', 'Нет. Кнопка не имитирует успешный платёж. Заказ с картой или СБП остаётся в статусе «Ожидает оплаты».'],
      ['Как работает промокод?', 'LUMIERE10 даёт 10%. MAISON1500 снимает 1 500 ₽ при сумме товаров от 8 000 ₽.'],
    ],
  },
  contacts: {
    title: 'Вопрос по витрине',
    lead: 'Учебный проект',
  },
  privacy: {
    title: 'Конфиденциальность',
    lead: 'Демонстрационная политика. Она описывает то, что витрина делает на самом деле.',
    blocks: [
      ['Что сохраняем', 'Корзину, избранное, заказы, профиль и адреса доставки — только в вашем браузере.'],
      ['Чего нет', 'Нет рекламных пикселей, нет передачи карты, нет серверной базы. Очистка данных сайта в браузере удаляет кабинет.'],
      ['Cookies', 'Мы отмечаем согласие с этим пояснением локально. Сторонние cookie не ставим.'],
    ],
  },
  offer: {
    title: 'Публичная оферта',
    lead: 'Текст для демонстрации. Он не является договором с реальным продавцом.',
    blocks: [
      ['Продавец', 'Продавца нет. ORIELLE — учебная витрина без юрлица, реквизитов и кассы.'],
      ['Заказ', 'Оформление создаёт запись заказа в браузере. Это не чек и не фискальный документ.'],
      ['Цена', 'Цены на витрине указаны в рублях и включают демонстрационную скидку, если она показана зачёркнутой ценой.'],
    ],
  },
};

export default function InfoPage({ page: forced }) {
  const { page: paramPage } = useParams();
  const pageId = forced || paramPage || 'about';
  const page = PAGES[pageId] || PAGES.about;
  const [open, setOpen] = useState(0);

  return (
    <div className="wrap">
      <header className="page-intro">
        <p className="crumbs"><Link to="/">Главная</Link><span>/</span><span>{page.title}</span></p>
        <h1>{page.title}</h1>
        <p>{page.lead}</p>
      </header>
      {page.faq ? (
        <div className="faq" style={{ display: 'grid', gap: 8, paddingBottom: 64 }}>
          {page.faq.map(([question, answer], index) => (
            <div key={question} className="panel" style={{ padding: 0 }}>
              <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}>{question}</button>
              {open === index ? <p className="faq-body">{answer}</p> : null}
            </div>
          ))}
        </div>
      ) : (
        <div className="info-grid">
          {(page.blocks || []).map(([title, text]) => (
            <article className="panel" key={title}><h2>{title}</h2><p>{text}</p></article>
          ))}
          {pageId === 'contacts' ? <ContactForm /> : null}
        </div>
      )}
    </div>
  );
}

function ContactForm() {
  const shop = useShop();
  const [form, setForm] = useState({ name: '', message: '' });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  function submit(event) {
    event.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Как к вам обращаться';
    if (form.message.trim().length < 10) next.message = 'Напишите вопрос';
    setErrors(next);
    if (Object.keys(next).length) return;
    const key = 'orielle-messages';
    const list = JSON.parse(localStorage.getItem(key) || '[]');
    localStorage.setItem(key, JSON.stringify([{ ...form, at: new Date().toISOString() }, ...list]));
    setDone(true);
    setForm({ name: '', message: '' });
    shop.toast('Сообщение сохранено в этом браузере');
  }

  return (
    <form className="panel" onSubmit={submit} noValidate>
      <h2>Написать</h2>
      <p className="hint">Сообщение не отправляется: компании и контактов нет.</p>
      <Field label="Имя" error={errors.name}><input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></Field>
      <Field label="Сообщение" error={errors.message}><textarea value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} /></Field>
      {done ? <p className="ok">Текст сохранён только в этом браузере.</p> : null}
      <button className="btn btn-ink" type="submit">Отправить</button>
    </form>
  );
}
