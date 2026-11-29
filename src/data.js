function product(item) {
  return {
    inStock: true,
    discountPercent: 0,
    badge: null,
    cardModifier: '',
    width: 640,
    height: 480,
    compare: {
      category: item.categoryLabel,
      material: item.specs?.[1]?.[1] || '—',
      size: item.specs?.[0]?.[1] || '—',
      feature: item.variants?.[0] || '—',
      care: item.specs?.[2]?.[1] || '—',
    },
    ...item,
  };
}

export const products = [
  {
    id: 'kettle',
    name: 'Чайник «Берёза»',
    shortName: 'Чайник',
    category: 'tableware',
    categoryLabel: 'Посуда',
    brand: 'Берёзовая мануфактура',
    ratingValue: 5,
    freshness: 2,
    variants: ['1 л'],
    price: 1200,
    rating: '5,0',
    reviewsCount: 18,
    discountPercent: 10,
    inStock: true,
    description: 'Керамический чайник на 1 литр для заваривания чая.',
    alt: 'Белый заварочный чайник с синей крышкой',
    image: '/images/photos/kettle.webp',
    gallery: ['/images/photos/kettle.webp', '/images/photos/kettle-alt.webp'],
    srcSet: '/images/kettle-480.svg 480w, /images/kettle-640.svg 640w, /images/kettle-960.svg 960w',
    cardSizes: '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw',
    detailSizes: '(max-width: 899px) 100vw, 50vw',
    width: 640,
    height: 480,
    badge: 'Хит',
    cardModifier: 'product-card--featured',
    specs: [
      ['Категория', 'Посуда'],
      ['Материал', 'Керамика'],
      ['Объём', '1 л'],
      ['Крышка', 'Съёмная'],
      ['Уход', 'Ручная мойка'],
      ['Цена', '1200 руб.'],
      ['Наличие', 'Демонстрационный товар'],
    ],
    compare: {
      category: 'Посуда',
      material: 'Керамика',
      size: 'Объём 1 л',
      feature: 'Съёмная крышка',
      care: 'Ручная мойка',
    },
  },
  {
    id: 'blanket',
    name: 'Плед «Туман»',
    shortName: 'Плед',
    category: 'textile',
    categoryLabel: 'Текстиль',
    brand: 'Туманная пряжа',
    ratingValue: 4,
    freshness: 3,
    variants: ['130×170', '150×200'],
    price: 2400,
    rating: '4,0',
    reviewsCount: 9,
    discountPercent: 0,
    inStock: true,
    description: 'Мягкий плед 130 × 170 см для кресла или дивана.',
    alt: 'Сложенный серо-голубой плед',
    image: '/images/photos/blanket.webp',
    gallery: ['/images/photos/blanket.webp'],
    width: 640,
    height: 400,
    badge: 'Новинка',
    cardModifier: 'product-card--new',
    specs: [
      ['Категория', 'Текстиль'],
      ['Материал', 'Хлопок'],
      ['Размер', '130 × 170 см'],
      ['Цвет', 'Серо-голубой'],
      ['Уход', 'Стирка при 30 °C'],
      ['Цена', '2400 руб.'],
      ['Наличие', 'Демонстрационный товар'],
    ],
    compare: {
      category: 'Текстиль',
      material: 'Хлопок',
      size: '130 × 170 см',
      feature: 'Серо-голубой цвет',
      care: 'Стирка при 30 °C',
    },
  },
  {
    id: 'vase',
    name: 'Ваза «Река»',
    shortName: 'Ваза',
    category: 'decor',
    categoryLabel: 'Декор',
    brand: 'Стекло Река',
    ratingValue: 5,
    freshness: 4,
    variants: ['Синяя', 'Дымчатая'],
    price: 800,
    rating: '5,0',
    reviewsCount: 12,
    discountPercent: 0,
    inStock: true,
    description: 'Стеклянная ваза высотой 25 см для сухоцветов.',
    alt: 'Высокая синяя ваза с узким горлом',
    image: '/images/photos/vase.webp',
    gallery: ['/images/photos/vase.webp', '/images/photos/vase-alt.webp'],
    width: 640,
    height: 400,
    badge: 'Акция',
    badgeModifier: 'product-card__badge--promo',
    cardModifier: 'product-card--promo',
    promo: 'Акция: ваза «Река» в учебном каталоге',
    specs: [
      ['Категория', 'Декор'],
      ['Материал', 'Стекло'],
      ['Высота', '25 см'],
      ['Горло', 'Узкое'],
      ['Назначение', 'Сухоцветы'],
      ['Цена', '800 руб.'],
      ['Наличие', 'Демонстрационный товар'],
    ],
    compare: {
      category: 'Декор',
      material: 'Стекло',
      size: 'Высота 25 см',
      feature: 'Узкое горло',
      care: 'Протирать мягкой тканью',
    },
  },
  product({
    id: 'mug',
    name: 'Кружка «Север»',
    shortName: 'Кружка',
    category: 'tableware',
    categoryLabel: 'Посуда',
    brand: 'Север',
    price: 640,
    ratingValue: 5,
    reviewsCount: 24,
    freshness: 6,
    discountPercent: 0,
    variants: ['Белая', 'Графит'],
    badge: 'Новинка',
    description: 'Керамическая кружка 350 мл с матовой глазурью.',
    alt: 'Белая кружка с толстыми стенками',
    image: '/images/photos/mug.webp',
    specs: [['Объём', '350 мл'], ['Материал', 'Керамика'], ['Уход', 'Можно мыть в посудомойке']],
  }),
  product({
    id: 'lamp',
    name: 'Лампа «Тихий свет»',
    shortName: 'Лампа',
    category: 'decor',
    categoryLabel: 'Декор',
    brand: 'Тихий свет',
    price: 3200,
    ratingValue: 5,
    reviewsCount: 11,
    freshness: 7,
    discountPercent: 15,
    variants: ['Тёплый', 'Нейтральный'],
    badge: 'Хит',
    description: 'Настольная лампа с бумажным абажуром и латунным основанием.',
    alt: 'Настольная лампа с круглым абажуром',
    image: '/images/photos/lamp.webp',
    gallery: ['/images/photos/lamp.webp', '/images/photos/lamp-alt.webp'],
    specs: [['Высота', '42 см'], ['Цоколь', 'E14'], ['Материал', 'Бумага, латунь']],
  }),
  product({
    id: 'candle',
    name: 'Свеча «Дрова»',
    shortName: 'Свеча',
    category: 'decor',
    categoryLabel: 'Декор',
    brand: 'Дрова',
    price: 890,
    ratingValue: 4,
    reviewsCount: 31,
    freshness: 5,
    discountPercent: 0,
    variants: ['Хвоя', 'Дым'],
    badge: null,
    description: 'Соевая свеча в стекле, горит около 40 часов.',
    alt: 'Свеча в прозрачном стакане',
    image: '/images/photos/candle.webp',
    specs: [['Горение', '40 часов'], ['Состав', 'Соевый воск'], ['Объём', '180 мл']],
  }),
  product({
    id: 'towel',
    name: 'Полотенце «Лён»',
    shortName: 'Полотенце',
    category: 'textile',
    categoryLabel: 'Текстиль',
    brand: 'Туманная пряжа',
    price: 1100,
    ratingValue: 4,
    reviewsCount: 16,
    freshness: 8,
    discountPercent: 0,
    variants: ['50×90', '70×140'],
    badge: 'Новинка',
    description: 'Льняное полотенце с плотным плетением.',
    alt: 'Сложенное льняное полотенце',
    image: '/images/photos/towel.webp',
    specs: [['Состав', '100% лён'], ['Плотность', '260 г/м²'], ['Уход', 'Стирка при 40 °C']],
  }),
  product({
    id: 'tray',
    name: 'Поднос «Ясень»',
    shortName: 'Поднос',
    category: 'tableware',
    categoryLabel: 'Посуда',
    brand: 'Ясень',
    price: 1750,
    ratingValue: 5,
    reviewsCount: 7,
    freshness: 1,
    discountPercent: 0,
    variants: ['Малый', 'Большой'],
    badge: null,
    description: 'Деревянный поднос с низким бортиком для завтрака.',
    alt: 'Деревянный прямоугольный поднос',
    image: '/images/photos/tray.webp',
    specs: [['Материал', 'Ясень'], ['Размер', '36 × 24 см'], ['Уход', 'Протирать сухой тканью']],
  }),
  product({
    id: 'cushion',
    name: 'Подушка «Поле»',
    shortName: 'Подушка',
    category: 'textile',
    categoryLabel: 'Текстиль',
    brand: 'Поле',
    price: 1500,
    ratingValue: 4,
    reviewsCount: 14,
    freshness: 9,
    discountPercent: 20,
    variants: ['45×45', '50×50'],
    badge: 'Акция',
    cardModifier: 'product-card--promo',
    description: 'Чехол из стираного льна, наполнитель в комплекте.',
    alt: 'Квадратная льняная подушка',
    image: '/images/photos/cushion.webp',
    specs: [['Размер', '45 × 45 см'], ['Чехол', 'Лён'], ['Наполнитель', 'Холлофайбер']],
  }),
];

export const reviews = [
  {
    productId: 'kettle',
    title: 'Чайник «Берёза»',
    rating: '★★★★★',
    ratingLabel: 'Оценка 5 из 5',
    quote: 'Крышка держится плотно, чай заваривается ровно. Для большой компании объёма мало.',
    author: 'Алина · учебный пример',
  },
  {
    productId: 'blanket',
    title: 'Плед «Туман»',
    rating: '★★★★☆',
    ratingLabel: 'Оценка 4 из 5',
    quote: 'Ткань мягкая и не колется. После стирки плед стал чуть компактнее, цвет сохранился.',
    author: 'Михаил · учебный пример',
  },
  {
    productId: 'vase',
    title: 'Ваза «Река»',
    rating: '★★★★★',
    ratingLabel: 'Оценка 5 из 5',
    quote: 'Узкое горло держит несколько веток. На светлой полке цвет смотрится спокойно.',
    author: 'София · учебный пример',
  },
];

export const faq = [
  {
    question: 'Можно ли оформить заказ и оплату?',
    answer: 'Нет. Форма только проверяет поля в браузере. Данные не уходят на сервер, оплата не выполняется.',
  },
  {
    question: 'Как сравнить товары?',
    answer: 'compare',
  },
  {
    question: 'Что обязательно в заявке?',
    answer: 'Имя, e-mail, телефон в формате +7 (900) 000-00-00, тема и согласие на обработку данных. Дата и комментарий можно не заполнять.',
  },
  {
    question: 'Откуда берутся отзывы?',
    answer: 'Это учебные примеры. Они показывают карточку отзыва и не описывают реальных покупателей.',
  },
];

export const advantages = [
  'Изображение, описание и цена у каждой позиции.',
  'Таблицы характеристик для сравнения перед заявкой.',
  'Переход к заявке с уже выбранным товаром.',
  'Форма с подсказками и проверкой обязательных полей.',
];

export function formatPrice(amount) {
  return `${new Intl.NumberFormat('ru-RU').format(amount)} ₽`;
}

export function calculateDiscount(price, percent) {
  return price - (price * percent) / 100;
}

export function salePrice(item) {
  if (!item.discountPercent) return item.price;
  return Math.round(calculateDiscount(item.price, item.discountPercent));
}

export const brands = [...new Set(products.map((item) => item.brand).filter(Boolean))];

export function getProductStatus(product) {
  if (!product.inStock || product.price < 0) {
    return 'Нет в наличии';
  }
  if (product.discountPercent > 0 && product.price >= 1000) {
    return 'В наличии, действует скидка';
  }
  return 'В наличии';
}

export function getShortDescription(product) {
  const finalPrice = calculateDiscount(product.price, product.discountPercent);
  const status = getProductStatus(product);
  const hasDiscount = product.inStock && product.discountPercent > 0;
  return hasDiscount
    ? `${product.name}, ${product.categoryLabel}. ${status}. Цена со скидкой: ${formatPrice(finalPrice)}`
    : `${product.name}, ${product.categoryLabel}. ${status}. Цена: ${formatPrice(product.price)}`;
}

export function findProduct(id) {
  return products.find((product) => product.id === id);
}
