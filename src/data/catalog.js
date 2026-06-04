export const pages = [
  { id: 'home', label: 'Главная', path: '/' },
  { id: 'sneakers', label: 'Кроссовки', path: '/sneakers' },
  { id: 'menswear', label: 'Одежда', path: '/menswear' },
  { id: 'favorites', label: 'Избранное', path: '/favorites' },
  { id: 'cart', label: 'Корзина', path: '/cart' },
]

export const filters = {
  sneakers: [
    { id: 'all', label: 'Все' },
    { id: 'classic', label: 'Классика' },
    { id: 'runner', label: 'Раннеры' },
    { id: 'low', label: 'Low' },
    { id: 'basketball', label: 'Баскетбол' },
    { id: 'skate', label: 'Скейт' },
  ],
  menswear: [
    { id: 'all', label: 'Все' },
    { id: 'outerwear', label: 'Верх' },
    { id: 'shirt', label: 'Рубашки' },
    { id: 'knit', label: 'Трикотаж' },
    { id: 'hoodie', label: 'Худи' },
    { id: 'tee', label: 'Футболки' },
    { id: 'denim', label: 'Деним' },
    { id: 'pants', label: 'Брюки' },
  ],
}

export const pricePresets = [
  { id: 'all', label: 'Все', min: 0, max: Infinity },
  { id: 'lt5', label: 'до 5 000', min: 0, max: 5000 },
  { id: '5to10', label: '5–10 тыс', min: 5000, max: 10000 },
  { id: '10to20', label: '10–20 тыс', min: 10000, max: 20000 },
  { id: 'gt20', label: 'от 20 000', min: 20000, max: Infinity },
]

export const views = [
  { id: 'front', label: 'Спереди', className: 'view-front' },
  { id: 'detail', label: 'Деталь', className: 'view-detail' },
]
