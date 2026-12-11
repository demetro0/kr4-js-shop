/* Единый массив товаров интернет-магазина для каталога и корзины. */
const products = [
  {
    id: 1,
    title: 'Наушники Sony WH-CH520',
    category: 'audio',
    price: 4990,
    isAvailable: true,
    description: 'Беспроводные наушники с чистым звуком и удобной посадкой.',
    image: 'images/product-headphones-480.webp',
    badge: 'Хит продаж',
    rating: 4.8
  },
  {
    id: 2,
    title: 'Умные часы Apple Watch',
    category: 'wearables',
    price: 6490,
    isAvailable: true,
    description: 'Контроль активности, уведомления и полезные функции на каждый день.',
    image: 'images/product-watch-480.webp',
    badge: 'Популярное',
    rating: 4.9
  },
  {
    id: 3,
    title: 'Портативная колонка JBL',
    category: 'audio',
    price: 3290,
    isAvailable: true,
    description: 'Компактная акустика для дома, прогулок и поездок.',
    image: 'images/product-speaker-480.webp',
    badge: 'Хит продаж',
    rating: 4.7
  },
  {
    id: 4,
    title: 'Фотоаппарат Canon PowerShot G7 X',
    category: 'photo',
    price: 12990,
    isAvailable: true,
    description: 'Компактная камера для повседневной съёмки и путешествий.',
    image: 'images/product-camera-480.webp',
    badge: 'Новинка',
    rating: 4.6
  },
  {
    id: 5,
    title: 'Наушники Sony Extra Bass',
    category: 'audio',
    price: 5790,
    isAvailable: true,
    description: 'Насыщенный бас и мягкие амбушюры для длительного прослушивания.',
    image: 'images/product-headphones-480.webp',
    badge: 'Новинка',
    rating: 4.5
  },
  {
    id: 6,
    title: 'Смарт-часы Active Pro',
    category: 'wearables',
    price: 8990,
    isAvailable: false,
    description: 'Спортивные режимы, шагомер и мониторинг ежедневной активности.',
    image: 'images/product-watch-480.webp',
    badge: 'Нет в наличии',
    rating: 4.4
  },
  {
    id: 7,
    title: 'Колонка JBL Mini',
    category: 'audio',
    price: 2490,
    isAvailable: true,
    description: 'Лёгкая портативная колонка с удобным управлением.',
    image: 'images/product-speaker-480.webp',
    badge: 'Выгодная цена',
    rating: 4.6
  },
  {
    id: 8,
    title: 'Камера Canon Compact',
    category: 'photo',
    price: 10990,
    isAvailable: true,
    description: 'Универсальная компактная камера для фото и видео.',
    image: 'images/product-camera-480.webp',
    badge: 'Популярное',
    rating: 4.3
  },
  {
    id: 9,
    title: 'Чехол универсальный',
    category: 'accessories',
    price: 990,
    isAvailable: true,
    description: 'Практичный защитный чехол для хранения и перевозки техники.',
    image: 'images/product-headphones-480.webp',
    badge: 'Аксессуар',
    rating: 4.2
  },
  {
    id: 10,
    title: 'Зарядное устройство USB-C',
    category: 'accessories',
    price: 1490,
    isAvailable: true,
    description: 'Компактное зарядное устройство для повседневного использования.',
    image: 'images/product-watch-480.webp',
    badge: 'Аксессуар',
    rating: 4.5
  }
];

const categoryNames = {
  audio: 'Аудиотехника',
  wearables: 'Умные устройства',
  photo: 'Фото и видео',
  accessories: 'Аксессуары'
};

function formatPrice(value) {
  return new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
}
