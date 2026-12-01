import { publicUrl } from '../utils/publicUrl.js';

const pic = (file) => publicUrl(`images/apple/${file}`);

const AUTHORS = ['Мария К.', 'Елена В.', 'Софья Л.', 'Алина Р.', 'Кира М.', 'Дарья С.', 'Ника П.', 'Ольга Н.'];

const shots = {
  'iphone-17': ['iphone-pro.jpg', 'iphone-box.jpg'],
  'iphone-17-pro': ['iphone-pro.jpg', 'iphone-box.jpg'],
  'iphone-17-pro-max': ['iphone-box.jpg', 'iphone-pro.jpg'],
  'iphone-16': ['iphone-box.jpg', 'iphone-pro.jpg'],
  'iphone-16-plus': ['iphone-pro.jpg', 'iphone-box.jpg'],
  'iphone-se': ['iphone-box.jpg', 'iphone-pro.jpg'],
  'macbook-air-13': ['macbook.jpg', 'hero.jpg'],
  'macbook-air-15': ['macbook.jpg', 'imac.png'],
  'macbook-pro-14': ['macbook.jpg', 'keyboard.jpg'],
  'imac-24': ['imac.png', 'macbook.jpg'],
  'mac-mini': ['mac-mini.jpg', 'imac.png'],
  'ipad-pro-11': ['ipad.jpg', 'keyboard.jpg'],
  'ipad-air': ['ipad.jpg', 'magsafe.jpg'],
  'ipad-mini': ['ipad.jpg', 'airpods.jpg'],
  'watch-series': ['watch.jpg', 'watch-face.jpg'],
  'watch-ultra': ['watch-face.jpg', 'watch.jpg'],
  'watch-se': ['watch.jpg', 'watch-face.jpg'],
  'airpods-4': ['airpods.jpg', 'homepod.png'],
  'airpods-pro': ['airpods.jpg', 'iphone-pro.jpg'],
  'airpods-max': ['airpods.jpg', 'macbook.jpg'],
  homepod: ['homepod.png', 'homepod.png'],
  'homepod-mini': ['homepod.png', 'airpods.jpg'],
  'apple-tv': ['apple-tv.jpg', 'imac.png'],
  'vision-pro': ['hero.jpg', 'iphone-pro.jpg'],
  magsafe: ['magsafe.jpg', 'iphone-pro.jpg'],
  'magic-keyboard': ['keyboard.jpg', 'ipad.jpg'],
};

export const categories = [
  {
    id: 'iphone',
    name: 'iPhone',
    title: 'iPhone',
    description: 'Смартфоны Apple: от iPhone 14 до 18 Pro Max.',
    image: pic('iphone-pro.jpg'),
    subs: [
      { id: 'iphone-18', name: 'iPhone 18' },
      { id: 'iphone-17', name: 'iPhone 17' },
      { id: 'iphone-16', name: 'iPhone 16' },
      { id: 'iphone-15', name: 'iPhone 15' },
      { id: 'iphone-14', name: 'iPhone 14' },
    ],
  },
  {
    id: 'mac',
    name: 'Mac',
    title: 'Mac',
    description: 'MacBook, iMac, Mac mini и Mac Studio.',
    image: pic('macbook.jpg'),
    subs: [
      { id: 'macbook-air', name: 'MacBook Air' },
      { id: 'macbook-pro', name: 'MacBook Pro' },
      { id: 'imac', name: 'iMac' },
      { id: 'mac-mini', name: 'Mac mini' },
      { id: 'mac-studio', name: 'Mac Studio' },
    ],
  },
  {
    id: 'ipad',
    name: 'iPad',
    title: 'iPad',
    description: 'Планшеты для учёбы, рисунка и работы с документами.',
    image: pic('ipad.jpg'),
    subs: [
      { id: 'ipad', name: 'iPad' },
      { id: 'air', name: 'iPad Air' },
      { id: 'mini', name: 'iPad mini' },
      { id: 'pro', name: 'iPad Pro' },
    ],
  },
  {
    id: 'watch',
    name: 'Watch',
    title: 'Apple Watch',
    description: 'Часы для тренировок, уведомлений и оплаты с запястья.',
    image: pic('watch.jpg'),
    subs: [
      { id: 'series', name: 'Series' },
      { id: 'ultra', name: 'Ultra' },
    ],
  },
  {
    id: 'audio',
    name: 'Аудио',
    title: 'Аудио',
    description: 'AirPods, HomePod и Apple TV.',
    image: pic('airpods.jpg'),
    subs: [
      { id: 'airpods', name: 'AirPods' },
      { id: 'homepod', name: 'HomePod' },
      { id: 'tv', name: 'Apple TV' },
    ],
  },
  {
    id: 'accessories',
    name: 'Аксессуары',
    title: 'Аксессуары',
    description: 'Зарядка, Pencil, мышь, клавиатура и Studio Display.',
    image: pic('magsafe.jpg'),
    subs: [
      { id: 'power', name: 'Зарядка' },
      { id: 'input', name: 'Ввод' },
      { id: 'display', name: 'Дисплей' },
    ],
  },
];

export const brands = [
  { id: 'iphone', name: 'iPhone', origin: 'Apple', note: 'Смартфоны с iOS и камерами Pro.' },
  { id: 'mac', name: 'Mac', origin: 'Apple', note: 'Ноутбуки и настольные компьютеры.' },
  { id: 'ipad', name: 'iPad', origin: 'Apple', note: 'Планшеты с экраном Liquid Retina.' },
  { id: 'watch', name: 'Apple Watch', origin: 'Apple', note: 'Часы с датчиками здоровья и тренировок.' },
  { id: 'airpods', name: 'AirPods', origin: 'Apple', note: 'Наушники с шумоподавлением и чипом H2.' },
  { id: 'tv', name: 'Apple TV', origin: 'Apple', note: 'Приставка 4K для фильмов и игр.' },
  { id: 'home', name: 'HomePod', origin: 'Apple', note: 'Колонки с Siri и пространственным звуком.' },
  { id: 'vision', name: 'Apple Vision', origin: 'Apple', note: 'Пространственный компьютер Vision Pro.' },
  { id: 'acc', name: 'Аксессуары', origin: 'Apple', note: 'Зарядка, ввод и метки для техники Apple.' },
];

export const advantages = [
  { n: '01', title: 'Официальная техника', text: 'На витрине устройства Apple с серийным номером и годовой гарантией. Серые поставки сюда не попадают.' },
  { n: '02', title: 'Короткая линейка', text: 'Актуальные iPhone, Mac, iPad, Watch и аудио. Каждую позицию сверяем по памяти, цвету и комплектации.' },
  { n: '03', title: 'Доставка без суеты', text: 'Курьер, пункт выдачи или экспресс в день заказа. От 8 000 ₽ стандартная доставка бесплатна.' },
  { n: '04', title: 'Спокойная оплата', text: 'Карта, СБП или оплата при получении. Данные карты на витрине не хранятся.' },
  { n: '05', title: 'Помощь с выбором', text: 'Подскажем память, размер часов и переход с Android. Каждый день с 10:00 до 22:00.' },
];

export const stories = [
  {
    id: 'quiet',
    eyebrow: 'Сезон',
    title: 'Новые iPhone',
    text: 'Линейка 17: больше батареи, камера 48 Мп и титан в версиях Pro.',
    image: pic('iphone-pro.jpg'),
    to: '/catalog?tag=season',
  },
  {
    id: 'edit',
    eyebrow: 'Подборка',
    title: 'Рабочий стол',
    text: 'MacBook, Studio Display и клавиатура — комплект, который не нужно собирать по разным витринам.',
    image: pic('macbook.jpg'),
    to: '/about',
  },
  {
    id: 'ritual',
    eyebrow: 'Старт',
    title: 'Первый iPhone',
    text: 'iPhone 16 и SE: если нужен смартфон Apple без максимальной цены.',
    image: pic('iphone-box.jpg'),
    to: '/catalog?category=iphone',
  },
];

export const tasks = [
  {
    id: 'study',
    title: 'Учёба',
    text: 'Планшет для конспектов и лёгкий ноутбук на весь день.',
    image: pic('ipad.jpg'),
    products: ['ipad-air-11-m4', 'ipad-mini-7', 'macbook-air-13-m4', 'magic-keyboard'],
  },
  {
    id: 'video',
    title: 'Видео',
    text: 'Снимать на телефон и монтировать на ноутбуке.',
    image: pic('iphone-pro.jpg'),
    products: ['iphone-17-pro', 'iphone-17-pro-max', 'macbook-pro-14-m4', 'ipad-pro-11-m4'],
  },
  {
    id: 'watch',
    title: 'Первые часы',
    text: 'Часы без лишних датчиков и наушники к ним.',
    image: pic('watch.jpg'),
    products: ['watch-s11', 'watch-s10', 'airpods-4'],
  },
  {
    id: 'home',
    title: 'Дом',
    text: 'Колонка, приставка и компьютер, который уже стоит на столе.',
    image: pic('homepod.png'),
    products: ['homepod-mini', 'homepod', 'apple-tv-4k', 'imac-24-2024'],
  },
];

export const cities = ['Москва', 'Санкт-Петербург', 'Казань', 'Новосибирск', 'Екатеринбург'];

export function deliveryFor(city) {
  const moscow = city === 'Москва';
  return [
    { id: 'courier', title: 'Курьер', eta: '1–2 дня' },
    { id: 'pickup', title: 'Пункт выдачи', eta: '2–4 дня' },
    { id: 'express', title: 'Экспресс', eta: moscow ? 'сегодня' : 'только по Москве', available: moscow },
  ];
}

export const deliveryMethods = [
  { id: 'courier', title: 'Курьер ORIELLE', text: 'По городу, 1–2 дня', price: 490, eta: '1–2 дня' },
  { id: 'pickup', title: 'Пункт выдачи', text: '2–4 дня, партнёрская сеть', price: 290, eta: '2–4 дня' },
  { id: 'express', title: 'Экспресс сегодня', text: 'В пределах МКАД, при заказе до 16:00', price: 990, eta: 'сегодня' },
];

export const paymentMethods = [
  {
    id: 'card',
    title: 'Карта',
    text: 'Visa, Mastercard, МИР. Онлайн-списание не выполняется: эквайринг не подключён.',
    needsProvider: true,
  },
  {
    id: 'sbp',
    title: 'СБП',
    text: 'QR через банк. Для приёма оплаты нужны ключи банка-эквайера.',
    needsProvider: true,
  },
  {
    id: 'cash',
    title: 'При получении',
    text: 'Курьеру или в пункте выдачи. Заказ подтверждается без онлайн-списания.',
    needsProvider: false,
  },
];

export const FREE_DELIVERY_FROM = 8000;
export const PAGE_SIZE = 9;

export const SORTS = [
  { id: 'popular', label: 'По популярности' },
  { id: 'new', label: 'По новизне' },
  { id: 'price-asc', label: 'Сначала дешевле' },
  { id: 'price-desc', label: 'Сначала дороже' },
  { id: 'rating', label: 'По рейтингу' },
];

const TAG_LABEL = { season: 'Сезон', edit: 'Подборка' };
const BADGE_WORD = { hit: 'Хит', new: 'Новинка', sale: 'Sale' };

function device(item) {
  const pair = shots[item.id] || ['iphone-pro.jpg', 'iphone-box.jpg'];
  return {
    stock: 12,
    badges: [],
    tags: [],
    rating: 4.8,
    reviewCount: 40,
    popularity: 70,
    createdAt: '2026-03-01',
    highlights: ['Apple', 'Гарантия 1 год', 'Официальная поставка'],
    usage: 'Включите устройство, войдите с Apple ID и перенесите данные через быстрый старт.',
    description: [
      item.short,
      'Коробка запечатана, серийный номер сверяется при выдаче. Гарантия Apple — 12 месяцев.',
    ],
    specs: [
      ['Бренд', 'Apple'],
      ['Линейка', item.line || 'Apple'],
      ['Память', item.memory || 'См. варианты'],
      ['Гарантия', '12 месяцев'],
      ['Страна сборки', 'Китай / Вьетнам / Индия'],
    ],
    images: pair.map(pic),
    notes: [
      [5, '2026-10-12', 'Пришло запечатанным, активация прошла сразу. Комплектация совпала с карточкой.'],
      [4, '2026-08-02', 'Доволен устройством. Доставка аккуратная, коробка без вмятин.'],
    ],
    ...item,
  };
}

const lineup = [
  ['iphone-14', 'iPhone 14', 'iphone', 'iphone-14', 59000, '128 / 256 / 512 ГБ', 'Базовый iPhone 14: две камеры и Face ID.'],
  ['iphone-14-plus', 'iPhone 14 Plus', 'iphone', 'iphone-14', 64000, '128 / 256 ГБ', 'Тот же iPhone 14 на большом экране.'],
  ['iphone-14-pro', 'iPhone 14 Pro', 'iphone', 'iphone-14', 79000, '128 / 256 / 512 ГБ', 'Pro с Dynamic Island и телеобъективом.'],
  ['iphone-15', 'iPhone 15', 'iphone', 'iphone-15', 60500, '128 / 256 ГБ', 'USB-C и камера 48 Мп.'],
  ['iphone-15-plus', 'iPhone 15 Plus', 'iphone', 'iphone-15', 69000, '128 / 256 ГБ', 'Большой iPhone 15 на день без розетки.'],
  ['iphone-15-pro', 'iPhone 15 Pro', 'iphone', 'iphone-15', 89000, '128 / 256 / 512 ГБ', 'Титан и кнопка Action.'],
  ['iphone-15-pro-max', 'iPhone 15 Pro Max', 'iphone', 'iphone-15', 99000, '256 / 512 ГБ', 'Самый большой iPhone 15 Pro.'],
  ['iphone-16', 'iPhone 16', 'iphone', 'iphone-16', 63000, '128 / 256 / 512 ГБ', 'Кнопка Camera Control и чип A18.'],
  ['iphone-16-plus', 'iPhone 16 Plus', 'iphone', 'iphone-16', 72000, '128 / 256 ГБ', 'Большой экран без приставки Pro.'],
  ['iphone-16-pro', 'iPhone 16 Pro', 'iphone', 'iphone-16', 98000, '128 / 256 / 512 ГБ', 'Титан, 120 Гц и телекамера.'],
  ['iphone-16-pro-max', 'iPhone 16 Pro Max', 'iphone', 'iphone-16', 112000, '256 / 512 ГБ', 'Максимальная батарея в линейке 16.'],
  ['iphone-16e', 'iPhone 16e', 'iphone', 'iphone-16', 48800, '128 / 256 / 512 ГБ', 'Доступный iPhone с USB-C.'],
  ['iphone-17e', 'iPhone 17e', 'iphone', 'iphone-17', 64000, '256 ГБ', 'Компактный вход в линейку 17.'],
  ['iphone-17', 'iPhone 17', 'iphone', 'iphone-17', 67100, '256 / 512 ГБ', 'Новый базовый iPhone, камера 48 Мп.'],
  ['iphone-air', 'iPhone Air', 'iphone', 'iphone-17', 89000, '256 / 512 ГБ', 'Тонкий iPhone между базовой моделью и Pro.'],
  ['iphone-17-pro', 'iPhone 17 Pro', 'iphone', 'iphone-17', 104400, '256 / 512 ГБ', 'Три камеры и экран ProMotion.'],
  ['iphone-17-pro-max', 'iPhone 17 Pro Max', 'iphone', 'iphone-17', 116000, '256 / 512 ГБ', 'Самый большой iPhone 17.'],
  ['iphone-18-pro', 'iPhone 18 Pro', 'iphone', 'iphone-18', 119500, '256 / 512 ГБ', 'Pro нового поколения, 256 ГБ в базовой версии.'],
  ['iphone-18-pro-max', 'iPhone 18 Pro Max', 'iphone', 'iphone-18', 127100, '256 / 512 ГБ', 'Флагман с большим экраном и запасом батареи.'],
  ['ipad-9', 'iPad 9', 'ipad', 'ipad', 32000, '64 / 256 ГБ', 'Планшет 10,2 дюйма 2021 года.'],
  ['ipad-10', 'iPad 10', 'ipad', 'ipad', 39000, '64 / 256 ГБ', 'iPad 10,9 дюйма 2022 года с USB-C.'],
  ['ipad-11', 'iPad 11', 'ipad', 'ipad', 42000, '128 / 256 ГБ', 'iPad на чипе A16.'],
  ['ipad-mini-6', 'iPad mini 6', 'ipad', 'mini', 45000, '64 / 256 ГБ', 'Компактный планшет 2021 года.'],
  ['ipad-mini-7', 'iPad mini 7', 'ipad', 'mini', 52000, '128 / 256 ГБ', 'Новый mini, помещается в одну руку.'],
  ['ipad-air-5', 'iPad Air 5', 'ipad', 'air', 49000, '64 / 256 ГБ', 'Air 2022 года на чипе M1.'],
  ['ipad-air-11-m2', 'iPad Air 11 M2', 'ipad', 'air', 58000, '128 / 256 ГБ', 'Air 11 дюймов 2024 года.'],
  ['ipad-air-13-m2', 'iPad Air 13 M2', 'ipad', 'air', 74000, '128 / 256 ГБ', 'Большой Air 2024 года.'],
  ['ipad-air-11-m3', 'iPad Air 11 M3', 'ipad', 'air', 62000, '128 / 256 ГБ', 'Air 11 дюймов на чипе M3.'],
  ['ipad-air-13-m3', 'iPad Air 13 M3', 'ipad', 'air', 79000, '128 / 256 ГБ', 'Air 13 дюймов на чипе M3.'],
  ['ipad-air-11-m4', 'iPad Air 11 M4', 'ipad', 'air', 62200, '128 / 256 / 512 ГБ', 'Air 11 дюймов 2026 года, Wi-Fi и LTE.'],
  ['ipad-air-13-m4', 'iPad Air 13 M4', 'ipad', 'air', 79500, '128 / 256 / 512 ГБ', 'Air 13 дюймов 2026 года.'],
  ['ipad-pro-11-2021', 'iPad Pro 11 (2021)', 'ipad', 'pro', 70000, '128 / 256 ГБ', 'Pro 11 дюймов на чипе M1.'],
  ['ipad-pro-11-2022', 'iPad Pro 11 (2022)', 'ipad', 'pro', 78000, '128 / 256 ГБ', 'Pro 11 дюймов на чипе M2.'],
  ['ipad-pro-129-2021', 'iPad Pro 12,9 (2021)', 'ipad', 'pro', 86000, '128 / 256 ГБ', 'Большой Pro на чипе M1.'],
  ['ipad-pro-129-2022', 'iPad Pro 12,9 (2022)', 'ipad', 'pro', 94000, '128 / 256 ГБ', 'Большой Pro на чипе M2.'],
  ['ipad-pro-11-m4', 'iPad Pro 11 M4', 'ipad', 'pro', 91000, '256 / 512 ГБ', 'Тонкий Pro 2024 года с OLED.'],
  ['ipad-pro-13-m4', 'iPad Pro 13 M4', 'ipad', 'pro', 114000, '256 / 512 ГБ', 'Pro 13 дюймов на чипе M4.'],
  ['ipad-pro-11-m5', 'iPad Pro 11 M5', 'ipad', 'pro', 109000, '256 / 512 ГБ', 'Pro 11 дюймов на чипе M5.'],
  ['ipad-pro-13-m5', 'iPad Pro 13 M5', 'ipad', 'pro', 129000, '256 / 512 ГБ', 'Pro 13 дюймов на чипе M5.'],
  ['macbook-air-13-2020', 'MacBook Air 13 (2020)', 'mac', 'macbook-air', 55000, '256 / 512 ГБ', 'Air на чипе M1.'],
  ['macbook-air-13-2022', 'MacBook Air 13 (2022)', 'mac', 'macbook-air', 79000, '256 / 512 ГБ', 'Air на чипе M2, без вентилятора.'],
  ['macbook-air-13-m3', 'MacBook Air 13 M3', 'mac', 'macbook-air', 99000, '16 ГБ / 256 ГБ', 'Air 2024 года на чипе M3.'],
  ['macbook-air-13-m4', 'MacBook Air 13 M4', 'mac', 'macbook-air', 109000, '16 ГБ / 256 или 512 ГБ', 'Тонкий Air на чипе M4.'],
  ['macbook-air-13-m5', 'MacBook Air 13 M5', 'mac', 'macbook-air', 124000, '16 ГБ / 256 или 512 ГБ', 'Новый Air 13 дюймов.'],
  ['macbook-air-15-2023', 'MacBook Air 15 (2023)', 'mac', 'macbook-air', 105000, '256 / 512 ГБ', 'Большой Air на чипе M2.'],
  ['macbook-air-15-m3', 'MacBook Air 15 M3', 'mac', 'macbook-air', 119000, '16 ГБ / 256 ГБ', 'Air 15 дюймов на чипе M3.'],
  ['macbook-air-15-m4', 'MacBook Air 15 M4', 'mac', 'macbook-air', 129000, '16 ГБ / 256 или 512 ГБ', 'Air 15 дюймов на чипе M4.'],
  ['macbook-air-15-m5', 'MacBook Air 15 M5', 'mac', 'macbook-air', 144000, '16 ГБ / 512 ГБ', 'Новый большой Air.'],
  ['macbook-neo', 'MacBook Neo', 'mac', 'macbook-air', 79000, '256 ГБ', 'Доступный ноутбук Apple.'],
  ['macbook-pro-13-2020', 'MacBook Pro 13 (2020)', 'mac', 'macbook-pro', 69000, '256 / 512 ГБ', 'Pro 13 дюймов на чипе M1.'],
  ['macbook-pro-13-2022', 'MacBook Pro 13 (2022)', 'mac', 'macbook-pro', 89000, '256 / 512 ГБ', 'Pro 13 дюймов на чипе M2.'],
  ['macbook-pro-14-2021', 'MacBook Pro 14 (2021)', 'mac', 'macbook-pro', 120000, '512 ГБ', 'Pro 14 дюймов на чипе M1 Pro.'],
  ['macbook-pro-14-2023', 'MacBook Pro 14 (2023)', 'mac', 'macbook-pro', 145000, '512 ГБ', 'Pro 14 дюймов на чипе M2 Pro.'],
  ['macbook-pro-14-m3', 'MacBook Pro 14 M3', 'mac', 'macbook-pro', 159000, '18 ГБ / 512 ГБ', 'Pro 2023 года на чипе M3.'],
  ['macbook-pro-14-m4', 'MacBook Pro 14 M4', 'mac', 'macbook-pro', 178000, '24 ГБ / 512 ГБ', 'Pro 2024 года, экран XDR.'],
  ['macbook-pro-14-m5', 'MacBook Pro 14 M5', 'mac', 'macbook-pro', 189000, '24 ГБ / 512 ГБ', 'Pro 14 дюймов на чипе M5.'],
  ['macbook-pro-14-m5-xdr', 'MacBook Pro 14 M5 XDR', 'mac', 'macbook-pro', 209000, '24 ГБ / 1 ТБ', 'Pro с экраном ProLED XDR.'],
  ['macbook-pro-14-m6', 'MacBook Pro 14 M6', 'mac', 'macbook-pro', 219000, '24 ГБ / 512 ГБ', 'Новый Pro 14 дюймов.'],
  ['macbook-pro-16-2021', 'MacBook Pro 16 (2021)', 'mac', 'macbook-pro', 150000, '512 ГБ', 'Большой Pro на чипе M1 Pro.'],
  ['macbook-pro-16-2023', 'MacBook Pro 16 (2023)', 'mac', 'macbook-pro', 175000, '512 ГБ', 'Большой Pro на чипе M2 Pro.'],
  ['macbook-pro-16-m3', 'MacBook Pro 16 M3', 'mac', 'macbook-pro', 199000, '18 ГБ / 512 ГБ', 'Pro 16 дюймов на чипе M3.'],
  ['macbook-pro-16-m4', 'MacBook Pro 16 M4', 'mac', 'macbook-pro', 229000, '24 ГБ / 512 ГБ', 'Pro 16 дюймов 2024 года.'],
  ['macbook-pro-16-m5', 'MacBook Pro 16 M5', 'mac', 'macbook-pro', 249000, '24 ГБ / 512 ГБ', 'Pro 16 дюймов на чипе M5.'],
  ['macbook-pro-16-m5-xdr', 'MacBook Pro 16 M5 XDR', 'mac', 'macbook-pro', 269000, '36 ГБ / 1 ТБ', 'Большой Pro с экраном ProLED XDR.'],
  ['imac-24-2021', 'iMac 24 (2021)', 'mac', 'imac', 110600, '8 ГБ / 256 ГБ', 'Цветной моноблок на чипе M1.'],
  ['imac-24-2023', 'iMac 24 (2023)', 'mac', 'imac', 107000, '8 или 16 ГБ / 256 ГБ', 'Моноблок на чипе M3.'],
  ['imac-24-2024', 'iMac 24 (2024)', 'mac', 'imac', 139000, '16 ГБ / 256 ГБ', 'Моноблок на чипе M4.'],
  ['mac-mini-2021', 'Mac mini (2021)', 'mac', 'mac-mini', 49000, '8 ГБ / 256 ГБ', 'Настольный Mac на чипе M1.'],
  ['mac-mini-2023', 'Mac mini (2023)', 'mac', 'mac-mini', 55600, '8 или 16 ГБ / 256 ГБ', 'Mini на чипе M2.'],
  ['mac-mini-2024', 'Mac mini (2024)', 'mac', 'mac-mini', 69000, '16 ГБ / 256 или 512 ГБ', 'Mini на чипе M4.'],
  ['mac-mini-m5-pro', 'Mac mini M5 Pro', 'mac', 'mac-mini', 152000, '24 ГБ / 512 ГБ', 'Компактный Mac для монтажа.'],
  ['mac-mini-m6', 'Mac mini M6', 'mac', 'mac-mini', 81000, '16 ГБ / 256 или 512 ГБ', 'Новый Mac mini.'],
  ['mac-studio-2022', 'Mac Studio (2022)', 'mac', 'mac-studio', 160000, '32 ГБ / 512 ГБ', 'Studio на чипе M1 Max.'],
  ['mac-studio-2023', 'Mac Studio (2023)', 'mac', 'mac-studio', 190000, '32 ГБ / 512 ГБ', 'Studio на чипе M2 Max.'],
  ['mac-studio-m3-ultra', 'Mac Studio M3 Ultra', 'mac', 'mac-studio', 349000, '96 ГБ / 1 ТБ', 'Studio для тяжёлого монтажа.'],
  ['mac-studio-m4-max', 'Mac Studio M4 Max', 'mac', 'mac-studio', 249000, '36 ГБ / 512 ГБ', 'Studio на чипе M4 Max.'],
  ['mac-studio-m5-max', 'Mac Studio M5 Max', 'mac', 'mac-studio', 279000, '36 ГБ / 512 ГБ', 'Новый Studio Max.'],
  ['mac-studio-m5-ultra', 'Mac Studio M5 Ultra', 'mac', 'mac-studio', 399000, '96 ГБ / 1 ТБ', 'Самый мощный настольный Mac в витрине.'],
  ['studio-display', 'Studio Display', 'acc', 'display', 159000, 'Стандартное стекло', 'Монитор 27 дюймов 5K.'],
  ['watch-s7', 'Apple Watch Series 7', 'watch', 'series', 24000, '41 / 45 мм', 'Часы с всегда включённым экраном.'],
  ['watch-s8', 'Apple Watch Series 8', 'watch', 'series', 28000, '41 / 45 мм', 'Датчик температуры и тренировки.'],
  ['watch-s9', 'Apple Watch Series 9', 'watch', 'series', 32000, '41 / 45 мм', 'Жест Double Tap и яркий экран.'],
  ['watch-s9-steel', 'Apple Watch Series 9 Steel', 'watch', 'series', 52000, '41 / 45 мм', 'Стальной корпус Series 9.'],
  ['watch-s10', 'Apple Watch Series 10', 'watch', 'series', 39900, '42 / 46 мм', 'Тонкие часы с большим экраном.'],
  ['watch-s11', 'Apple Watch Series 11', 'watch', 'series', 44990, '42 / 46 мм', 'Актуальные часы на каждый день.'],
  ['watch-ultra', 'Apple Watch Ultra', 'watch', 'ultra', 59000, '49 мм', 'Часы для длинных тренировок.'],
  ['watch-ultra-2', 'Apple Watch Ultra 2', 'watch', 'ultra', 69000, '49 мм', 'Ярче экран и тот же титан.'],
  ['watch-ultra-3', 'Apple Watch Ultra 3', 'watch', 'ultra', 79900, '49 мм', 'Новые Ultra для спорта и поездок.'],
  ['watch-ultra-4', 'Apple Watch Ultra 4', 'watch', 'ultra', 89900, '49 мм', 'Старшие часы линейки Ultra.'],
  ['airpods-3', 'AirPods 3', 'airpods', 'airpods', 12900, 'Футляр Lightning', 'Открытые наушники 2021 года.'],
  ['airpods-4', 'AirPods 4', 'airpods', 'airpods', 14990, 'Без шумоподавления', 'AirPods 2024 года.'],
  ['airpods-4-anc', 'AirPods 4 с шумоподавлением', 'airpods', 'airpods', 18900, 'С шумоподавлением', 'Те же AirPods 4, но с ANC.'],
  ['airpods-5', 'AirPods 5', 'airpods', 'airpods', 19900, '2026', 'Новые открытые AirPods.'],
  ['airpods-pro-2', 'AirPods Pro 2', 'airpods', 'airpods', 21900, 'USB-C', 'Вкладыши с шумоподавлением, 2022–2023.'],
  ['airpods-pro-3', 'AirPods Pro 3', 'airpods', 'airpods', 24990, '2025', 'Новые Pro с шумоподавлением.'],
  ['homepod', 'HomePod', 'home', 'homepod', 29900, 'Полноразмерный', 'Колонка для комнаты.'],
  ['homepod-mini', 'HomePod mini', 'home', 'homepod', 9900, 'mini', 'Маленькая колонка на полку.'],
  ['apple-tv-4k', 'Apple TV 4K', 'tv', 'tv', 16990, '64 / 128 ГБ', 'Приставка Wi-Fi, модель 2022 года.'],
  ['power-20', 'Адаптер USB-C 20 Вт', 'acc', 'power', 1900, '20 Вт', 'Зарядка для iPhone.'],
  ['power-30', 'Адаптер USB-C 30 Вт', 'acc', 'power', 2900, '30 Вт', 'Зарядка для iPhone и iPad.'],
  ['power-35', 'Адаптер USB-C 35 Вт', 'acc', 'power', 4900, '35 Вт, два порта', 'Зарядка для двух устройств.'],
  ['power-70', 'Адаптер USB-C 70 Вт', 'acc', 'power', 6900, '70 Вт', 'Зарядка для MacBook Air.'],
  ['power-96', 'Адаптер USB-C 96 Вт', 'acc', 'power', 8900, '96 Вт', 'Зарядка для MacBook Pro 14.'],
  ['power-140', 'Адаптер USB-C 140 Вт', 'acc', 'power', 9900, '140 Вт', 'Зарядка для MacBook Pro 16.'],
  ['magsafe', 'Зарядка MagSafe', 'acc', 'power', 3990, 'Для iPhone', 'Магнитная зарядка.'],
  ['iphone-case', 'Силиконовый чехол', 'acc', 'case', 4900, 'Для iPhone', 'Чехол с MagSafe.'],
  ['usb-c-cable', 'Кабель USB-C', 'acc', 'power', 1900, '1 м', 'Кабель для зарядки и передачи данных.'],
  ['pencil-2', 'Apple Pencil 2', 'acc', 'input', 10900, '2-е поколение', 'Стилус с магнитной зарядкой.'],
  ['pencil-usb', 'Apple Pencil USB-C', 'acc', 'input', 7900, 'USB-C', 'Стилус для заметок и учёбы.'],
  ['pencil-pro', 'Apple Pencil Pro', 'acc', 'input', 12900, 'Pro', 'Стилус со сжатием и жестом.'],
  ['magic-mouse', 'Magic Mouse', 'acc', 'input', 7900, 'Белая или чёрная', 'Мышь с жестами.'],
  ['magic-keyboard', 'Magic Keyboard для iPad', 'acc', 'input', 27400, 'Для iPad Pro и Air', 'Клавиатура с трекпадом.'],
  ['smart-folio', 'Smart Folio для iPad Pro 13', 'acc', 'input', 8900, 'Для iPad Pro M4', 'Чехол-обложка.'],
];

const photos = {
  iphone: ['iphone-pro.jpg', 'iphone-box.jpg'],
  mac: ['macbook.jpg', 'imac.png'],
  ipad: ['ipad.jpg', 'keyboard.jpg'],
  watch: ['watch.jpg', 'watch-face.jpg'],
  audio: ['airpods.jpg', 'homepod.png'],
  accessories: ['magsafe.jpg', 'keyboard.jpg'],
};

const POPULAR = {
  'iphone-17': 100,
  'iphone-17-pro': 98,
  'macbook-air-13-m4': 96,
  'ipad-air-11-m4': 94,
  'watch-s11': 92,
  'airpods-pro-3': 90,
  'mac-mini-2024': 88,
  'iphone-16e': 86,
};

const cardPhoto = {
  'iphone-17': 'pop-iphone-17.jpg',
  'iphone-17-pro': 'pop-iphone-17-pro.jpg',
  'macbook-air-13-m4': 'pop-macbook-air.jpg',
  'ipad-air-11-m4': 'pop-ipad-air.jpg',
  'watch-s11': 'pop-watch.jpg',
  'airpods-pro-3': 'pop-airpods.jpg',
  'mac-mini-2024': 'pop-mac-mini.jpg',
  'iphone-16e': 'pop-iphone-16e.jpg',
};

const rawProducts = lineup.map(([id, name, brandId, sub, price, memory, short]) => {
  const category = brandId === 'acc' || brandId === 'tv' ? (brandId === 'tv' ? 'audio' : 'accessories') : (brandId === 'airpods' || brandId === 'home' ? 'audio' : brandId);
  const [a, b] = photos[category];
  const own = cardPhoto[id];
  const chunks = memory.split('/').map((part) => part.trim());
  const unit = (chunks.at(-1).match(/(ГБ|ТБ|мм|Вт)/) || [])[1];
  const sizes = unit && chunks.every((part) => /^\d+/.test(part) && !/или/.test(part))
    ? chunks.map((part) => (/(ГБ|ТБ|мм|Вт)/.test(part) ? part : `${part.match(/^\d+/)[0]} ${unit}`))
    : [];
  const variants = sizes.length > 1
    ? sizes.map((part, index) => ({ id: `m${index}`, name: part, price: price + index * Math.round(price * 0.12) }))
    : [];
  return device({
    id,
    name,
    brandId: brandId === 'acc' ? 'acc' : brandId,
    category,
    subcategory: sub,
    price,
    line: name,
    memory: variants[0]?.name || memory,
    variants,
    defaultVariant: variants[0]?.id,
    short,
    highlights: [memory, 'Apple', 'Гарантия 1 год'],
    images: [pic(own || a), pic(own ? a : b)],
    badges: POPULAR[id] ? ['hit'] : [],
    popularity: POPULAR[id] || 40,
    stock: ['iphone-14', 'ipad-9', 'watch-s7', 'airpods-3', 'macbook-pro-13-2020', 'pencil-2'].includes(id) ? 0 : 8,
  });
});


export const products = rawProducts.map((product, index) => {
  const { notes, ...rest } = product;
  return {
    ...rest,
    reviews: (notes || []).map(([rating, date, text], noteIndex) => ({
      author: AUTHORS[(index * 2 + noteIndex) % AUTHORS.length],
      rating,
      date,
      text,
    })),
  };
});

export const priceBounds = {
  min: Math.min(...products.map((item) => item.price)),
  max: Math.max(...products.map((item) => item.price)),
};

export function formatPrice(value) {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(value) {
  return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(value));
}

export function findProduct(id) {
  return products.find((item) => item.id === id) || null;
}

export function getBrand(id) {
  return brands.find((item) => item.id === id) || null;
}

export function getCategory(id) {
  return categories.find((item) => item.id === id) || null;
}

export function getSub(categoryId, subId) {
  return getCategory(categoryId)?.subs.find((item) => item.id === subId) || null;
}

export function discountPercent(price, compareAt) {
  if (!compareAt || compareAt <= price) return 0;
  return Math.round((1 - price / compareAt) * 100);
}

export function defaultVariant(product) {
  if (!product?.variants?.length) return null;
  return product.variants.find((item) => item.id === product.defaultVariant) || product.variants[0];
}

export function resolveVariant(product, variantId) {
  if (!product?.variants?.length) return null;
  return product.variants.find((item) => item.id === variantId) || defaultVariant(product);
}

export function resolvePrice(product, variant) {
  return variant?.price ?? product.price;
}

export function resolveCompare(product, variant) {
  const compareAt = variant?.compareAt ?? product.compareAt;
  return compareAt > resolvePrice(product, variant) ? compareAt : null;
}

export function badgeList(product) {
  const list = [];
  const off = discountPercent(product.price, product.compareAt);
  if (off) list.push({ id: 'sale', label: `−${off}%` });
  else if (product.badges?.includes('sale')) list.push({ id: 'sale', label: 'Sale' });
  if (product.badges?.includes('hit')) list.push({ id: 'hit', label: 'Хит' });
  if (product.badges?.includes('new')) list.push({ id: 'new', label: 'Новинка' });
  if (!product.stock) list.push({ id: 'out', label: 'Нет в наличии' });
  return list.slice(0, 3);
}

export function parseCatalogQuery(params) {
  return {
    q: params.get('q') || '',
    category: params.get('category') || '',
    sub: params.get('sub') || '',
    brands: (params.get('brand') || '').split(',').filter(Boolean),
    min: params.get('min') || '',
    max: params.get('max') || '',
    rating: params.get('rating') || '',
    sort: params.get('sort') || 'popular',
    page: Number(params.get('page') || 1),
    view: params.get('view') === 'list' ? 'list' : 'grid',
    badge: params.get('badge') || '',
    tag: params.get('tag') || '',
  };
}

function matchesQuery(product, query, ignore) {
  if (query.category && product.category !== query.category) return false;
  if (query.sub && product.subcategory !== query.sub) return false;
  if (query.tag && !(product.tags || []).includes(query.tag)) return false;
  if (query.badge) {
    const onSale = discountPercent(product.price, product.compareAt) > 0 || product.badges?.includes('sale');
    const hit = query.badge === 'sale' ? onSale : product.badges?.includes(query.badge);
    if (!hit) return false;
  }
  if (ignore !== 'brand' && query.brands.length && !query.brands.includes(product.brandId)) return false;
  if (ignore !== 'price') {
    if (query.min && product.price < Number(query.min)) return false;
    if (query.max && product.price > Number(query.max)) return false;
  }
  if (query.rating && product.rating < Number(query.rating)) return false;
  const q = query.q.trim().toLowerCase();
  if (q) {
    const hay = [
      product.name,
      getBrand(product.brandId)?.name,
      getCategory(product.category)?.title,
      product.short,
      product.description.join(' '),
    ].join(' ').toLowerCase();
    if (!hay.includes(q)) return false;
  }
  return true;
}

export function filterProducts(list, query, ignore = '') {
  return list.filter((product) => matchesQuery(product, query, ignore));
}

export function sortProducts(list, sort) {
  const items = [...list];
  if (sort === 'price-asc') items.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') items.sort((a, b) => b.price - a.price);
  else if (sort === 'new') items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  else if (sort === 'rating') items.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
  else items.sort((a, b) => b.popularity - a.popularity);
  return items;
}

export function paginate(list, page, size = PAGE_SIZE) {
  const pages = Math.max(1, Math.ceil(list.length / size) || 1);
  const safePage = Number.isFinite(page) && page > 0 ? page : 1;
  const current = Math.min(Math.max(1, safePage), pages);
  const start = (current - 1) * size;
  return { items: list.slice(start, start + size), pages, page: current, total: list.length };
}

export function describeFilters(query) {
  const chips = [];
  if (query.q) chips.push({ id: 'q', label: `Поиск: ${query.q}` });
  if (query.category) chips.push({ id: 'category', label: getCategory(query.category)?.title || query.category });
  if (query.sub) chips.push({ id: 'sub', label: getSub(query.category, query.sub)?.name || query.sub });
  query.brands.forEach((id) => chips.push({ id: `brand:${id}`, label: getBrand(id)?.name || id }));
  if (query.min) chips.push({ id: 'min', label: `от ${formatPrice(Number(query.min))}` });
  if (query.max) chips.push({ id: 'max', label: `до ${formatPrice(Number(query.max))}` });
  if (query.rating) chips.push({ id: 'rating', label: `рейтинг от ${query.rating}` });
  if (query.badge) chips.push({ id: 'badge', label: BADGE_WORD[query.badge] || query.badge });
  if (query.tag) chips.push({ id: 'tag', label: TAG_LABEL[query.tag] || query.tag });
  return chips;
}

export function deliveryCost(methodId, goodsTotal) {
  const method = deliveryMethods.find((item) => item.id === methodId) || deliveryMethods[0];
  if (method.id !== 'express' && goodsTotal >= FREE_DELIVERY_FROM) return 0;
  return method.price;
}

export function priceCart(lines, promoCode, deliveryId, tradeIn) {
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const compareTotal = lines.reduce((sum, line) => sum + (line.compareAt || line.price) * line.qty, 0);
  const itemDiscount = compareTotal - subtotal;
  let promoDiscount = 0;
  let promoMessage = '';
  let promoValid = false;
  const code = (promoCode || '').trim().toUpperCase();
  if (code) {
    if (code === 'LUMIERE10') {
      promoDiscount = Math.round(subtotal * 0.1);
      promoValid = true;
      promoMessage = 'Скидка 10% по коду LUMIERE10';
    } else if (code === 'MAISON1500') {
      if (subtotal >= 8000) {
        promoDiscount = 1500;
        promoValid = true;
        promoMessage = 'Скидка 1 500 ₽ по коду MAISON1500';
      } else promoMessage = 'Код MAISON1500 действует от 8 000 ₽';
    } else promoMessage = 'Такого промокода нет';
  }
  let tradeInDiscount = 0;
  let tradeInLabel = '';
  if (tradeIn?.value > 0 && tradeIn.productId) {
    const line = lines.find((item) => item.productId === tradeIn.productId);
    if (line) {
      tradeInDiscount = Math.min(tradeIn.value, line.price * line.qty, Math.max(0, subtotal - promoDiscount));
      tradeInLabel = tradeIn.label || 'Устройство в зачёт';
    }
  }
  const bundleDiscount = lines.reduce((sum, line) => sum + (line.bundleCut || 0) * line.qty, 0);
  const goods = Math.max(0, subtotal - promoDiscount - tradeInDiscount - bundleDiscount);
  const shipping = deliveryId ? deliveryCost(deliveryId, goods) : 0;
  return {
    subtotal,
    itemDiscount,
    promoDiscount,
    promoMessage,
    promoValid,
    tradeInDiscount,
    tradeInLabel,
    bundleDiscount,
    goods,
    shipping,
    total: goods + (deliveryId ? shipping : 0),
    freeLeft: Math.max(0, FREE_DELIVERY_FROM - goods),
  };
}

export const BUNDLE_RATE = 0.1;

const BUNDLES = {
  iphone: [
    { id: 'iphone-case', role: 'Чехол' },
    { id: 'usb-c-cable', role: 'Кабель' },
    { id: 'airpods-4', role: 'Наушники' },
  ],
  ipad: [
    { id: 'smart-folio', role: 'Чехол' },
    { id: 'usb-c-cable', role: 'Кабель' },
    { id: 'pencil-usb', role: 'Стилус' },
  ],
  mac: [
    { id: 'usb-c-cable', role: 'Кабель' },
    { id: 'power-70', role: 'Зарядка' },
    { id: 'airpods-4', role: 'Наушники' },
  ],
  watch: [
    { id: 'usb-c-cable', role: 'Кабель' },
    { id: 'airpods-4', role: 'Наушники' },
  ],
};

export function bundleFor(product, anchorPrice) {
  if (!product) return null;
  const extras = (BUNDLES[product.category] || [])
    .filter((item) => item.id !== product.id)
    .map((item) => ({ ...item, product: findProduct(item.id) }))
    .filter((item) => item.product && item.product.stock > 0);
  if (extras.length < 2 || product.stock < 1) return null;
  const list = (anchorPrice || product.price) + extras.reduce((sum, item) => sum + item.product.price, 0);
  const price = Math.round(list * (1 - BUNDLE_RATE));
  return { rate: BUNDLE_RATE, extras, list, price, save: list - price };
}

export function relatedProducts(product, limit = 4) {
  return products
    .filter((item) => item.id !== product.id && item.category === product.category)
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit);
}

export function recommendedProducts(product, limit = 4) {
  return products
    .filter((item) => item.id !== product.id && item.category !== product.category)
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit);
}

export function popularProducts(limit = 8) {
  return [...products].sort((a, b) => b.popularity - a.popularity).slice(0, limit);
}

export function resolveLine(item) {
  const product = findProduct(item.productId);
  if (!product) return null;
  const variant = resolveVariant(product, item.variantId);
  const price = resolvePrice(product, variant);
  const bundleCut = item.bundleId ? price - Math.round(price * (1 - BUNDLE_RATE)) : 0;
  return {
    ...item,
    product,
    variant,
    name: product.name,
    brand: getBrand(product.brandId)?.name || '',
    image: product.images[0],
    variantName: variant?.name || '',
    price,
    bundleCut,
    compareAt: item.bundleId ? 0 : resolveCompare(product, variant),
    stock: product.stock,
  };
}
