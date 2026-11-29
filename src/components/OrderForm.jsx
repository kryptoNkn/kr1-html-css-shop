import { useState } from 'react';

const PHONE = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const empty = {
  name: '',
  email: '',
  phone: '',
  date: '',
  topic: '',
  comment: '',
  agreement: false,
  product: '',
};

function fieldClass(base, invalid) {
  return invalid ? `${base} ${base}--error` : base;
}

export default function OrderForm({
  variant = 'page',
  productId = '',
  productLabel = '',
  initialTopic = '',
  onClose,
  onSuccess,
}) {
  const [values, setValues] = useState(() => ({ ...empty, product: productId, topic: initialTopic }));
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  function update(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: false }));
    setMessage('');
  }

  function validate(next) {
    return {
      name: next.name.trim().length < 2,
      email: !EMAIL.test(next.email.trim()),
      phone: !PHONE.test(next.phone.trim()),
      topic: next.topic === '',
      agreement: !next.agreement,
    };
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      const first = ['name', 'email', 'phone', 'topic', 'agreement'].find((key) => nextErrors[key]);
      document.getElementById(variant === 'dialog' ? `dialog-${first}` : `order-${first}`)?.focus();
      return;
    }
    setValues({ ...empty, product: variant === 'page' ? '' : productId });
    const text = 'Заявка проверена. В учебной версии данные не отправляются на сервер.';
    if (variant === 'dialog') {
      onSuccess?.(text);
    } else {
      setMessage(text);
      document.getElementById('success-message')?.focus();
    }
  }

  function handleReset() {
    setValues({ ...empty, product: variant === 'page' ? '' : productId });
    setErrors({});
    setMessage('');
  }

  const prefix = variant === 'dialog' ? 'dialog' : 'order';
  const formClass = variant === 'page' ? 'order-form order-form--page' : 'order-form';

  return (
    <form className={formClass} id={variant === 'page' ? 'order-form' : 'dialog-order-form'} noValidate onSubmit={handleSubmit} onReset={handleReset}>
      {variant === 'page' ? (
        <div className="order-form__field order-form__field--wide">
          <label className="order-form__label" htmlFor="selected-product">Товар</label>
          <select
            className="order-form__select"
            id="selected-product"
            name="selected-product"
            value={values.product}
            onChange={(event) => update('product', event.target.value)}
          >
            <option value="">Обращение без выбора товара</option>
            <option value="kettle">Чайник «Берёза» — 1200 руб.</option>
            <option value="blanket">Плед «Туман» — 2400 руб.</option>
            <option value="vase">Ваза «Река» — 800 руб.</option>
          </select>
        </div>
      ) : (
        <input type="hidden" name="selected-product" value={productLabel} />
      )}

      <Field wide={false} label="Имя" id={`${prefix}-name`} required error={errors.name} message="Укажите имя не короче двух символов.">
        <input
          className={fieldClass('order-form__input', errors.name)}
          id={`${prefix}-name`}
          name="name"
          type="text"
          placeholder="Введите ваше имя"
          minLength={2}
          autoComplete="given-name"
          aria-invalid={errors.name || undefined}
          aria-errormessage={`${prefix}-name-error`}
          required
          value={values.name}
          onChange={(event) => update('name', event.target.value)}
        />
      </Field>

      <Field label="E-mail" id={`${prefix}-email`} required error={errors.email} message="Укажите корректный адрес e-mail.">
        <input
          className={fieldClass('order-form__input', errors.email)}
          id={`${prefix}-email`}
          name="email"
          type="email"
          placeholder="example@mail.ru"
          autoComplete="email"
          aria-invalid={errors.email || undefined}
          aria-errormessage={`${prefix}-email-error`}
          required
          value={values.email}
          onChange={(event) => update('email', event.target.value)}
        />
      </Field>

      <Field label="Телефон" id={`${prefix}-phone`} required error={errors.phone} message="Введите телефон в формате +7 (900) 000-00-00." hint="Формат: +7 (900) 000-00-00" hintId={`${prefix}-phone-hint`}>
        <input
          className={fieldClass('order-form__input', errors.phone)}
          id={`${prefix}-phone`}
          aria-describedby={`${prefix}-phone-hint`}
          aria-errormessage={`${prefix}-phone-error`}
          aria-invalid={errors.phone || undefined}
          name="phone"
          autoComplete="tel"
          type="tel"
          inputMode="tel"
          placeholder="+7 (900) 000-00-00"
          required
          value={values.phone}
          onChange={(event) => update('phone', event.target.value)}
        />
      </Field>

      <Field label="Дата связи" id={`${prefix}-date`}>
        <input
          className="order-form__input"
          id={`${prefix}-date`}
          name="date"
          type="date"
          value={values.date}
          onChange={(event) => update('date', event.target.value)}
        />
      </Field>

      <Field wide label="Тема заявки" id={`${prefix}-topic`} required error={errors.topic} message="Выберите тему заявки.">
        <select
          className={fieldClass('order-form__select', errors.topic)}
          id={`${prefix}-topic`}
          name="topic"
          aria-invalid={errors.topic || undefined}
          aria-errormessage={`${prefix}-topic-error`}
          required
          value={values.topic}
          onChange={(event) => update('topic', event.target.value)}
        >
          <option value="">Выберите тему</option>
          <option value="product">Заказ товара</option>
          <option value="consultation">Консультация</option>
          <option value="delivery">Доставка</option>
        </select>
      </Field>

      <Field wide label="Комментарий" id={`${prefix}-comment`}>
        <textarea
          className="order-form__textarea"
          id={`${prefix}-comment`}
          name="comment"
          rows={4}
          placeholder="Укажите дополнительную информацию"
          value={values.comment}
          onChange={(event) => update('comment', event.target.value)}
        />
      </Field>

      <div className={`order-form__field${variant === 'page' ? ' order-form__field--wide' : ''}`}>
        <label className="order-form__label" htmlFor={`${prefix}-agreement`}>
          <input
            className={`order-form__input order-form__input--checkbox${errors.agreement ? ' order-form__input--error' : ''}`}
            id={`${prefix}-agreement`}
            name="agreement"
            type="checkbox"
            aria-invalid={errors.agreement || undefined}
            aria-errormessage={`${prefix}-agreement-error`}
            required
            checked={values.agreement}
            onChange={(event) => update('agreement', event.target.checked)}
          />
          {' '}Я согласен на обработку данных <span className="order-form__required" aria-hidden="true">*</span><span className="visually-hidden">, обязательно</span>
        </label>
        <p className="order-form__error" id={`${prefix}-agreement-error`} hidden={!errors.agreement}>Подтвердите согласие на обработку данных.</p>
      </div>

      <div className={`order-form__actions${variant === 'page' ? ' order-form__field--wide' : ''}`}>
        {variant === 'dialog' ? (
          <button className="button button--secondary" type="button" onClick={onClose}>Закрыть</button>
        ) : (
          <button className="button button--secondary" type="reset">Очистить</button>
        )}
        <button className="button button--primary" type="submit">Отправить заявку</button>
      </div>
      {variant === 'page' && (
        <p className="success-message" id="success-message" role="status" tabIndex={-1} hidden={!message}>{message}</p>
      )}
    </form>
  );
}

function Field({ label, id, required, error, message, hint, hintId, wide, children }) {
  return (
    <div className={`order-form__field${wide ? ' order-form__field--wide' : ''}`}>
      <label className="order-form__label" htmlFor={id}>
        {label}
        {required && (
          <>
            {' '}<span className="order-form__required" aria-hidden="true">*</span>
            <span className="visually-hidden">, обязательно</span>
          </>
        )}
      </label>
      {children}
      {hint && <small className="order-form__hint" id={hintId}>{hint}</small>}
      {message && <p className="order-form__error" id={`${id}-error`} hidden={!error}>{message}</p>}
    </div>
  );
}
