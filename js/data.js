const products = [
  {
    id: 1,
    title: 'Комплект из двух петличных микрофонов',
    category: 'wireless_microphones',
    price: 1500,
    discountPercent: 10,
    isAvailable: true,
    isNew: false,
    description: 'Два беспроводных микрофона с клипсами и приёмник USB-C для записи диалогов и интервью.',
    image: 'images/dvepetlichki.webp'
  },
  {
    id: 2,
    title: 'Карманный диктофон с дисплеем',
    category: 'voice_recorders',
    price: 2000,
    discountPercent: 0,
    isAvailable: false,
    isNew: false,
    description: 'Портативный диктофон с цветным дисплеем и кнопками управления записью и воспроизведением.',
    image: 'images/portdict.webp'
  },
  {
    id: 3,
    title: 'Петличный микрофон для смартфона',
    category: 'wireless_microphones',
    price: 1000,
    discountPercent: 0,
    isAvailable: true,
    isNew: false,
    description: 'Беспроводная петличка с клипсой и компактным приёмником для записи видео на смартфон.',
    image: 'images/petlichka.webp'
  },
  {
    id: 4,
    title: 'Мини-диктофон с USB-C',
    category: 'voice_recorders',
    price: 22900,
    discountPercent: 0,
    isAvailable: true,
    isNew: true,
    description: 'Компактный диктофон с разъёмом USB-C для записи голосовых заметок.',
    image: 'images/minidict.webp'
  },
  {
    id: 5,
    title: 'Карманный FM-приёмник',
    category: 'radio_receivers',
    price: 1300,
    discountPercent: 5,
    isAvailable: true,
    isNew: false,
    description: 'Портативное FM-радио с цифровым дисплеем и проводными наушниками.',
    image: 'images/pocketradio.webp'
  },
  {
    id: 6,
    title: 'Стереодиктофон для интервью',
    category: 'voice_recorders',
    price: 5500,
    discountPercent: 0,
    isAvailable: true,
    isNew: false,
    description: 'Диктофон с двумя встроенными микрофонами и дисплеем для записи интервью и выступлений.',
    image: 'images/stereodict.webp'
  },
  {
    id: 7,
    title: 'Карманный детектор радиосигналов',
    category: 'bug_detectors',
    price: 25800,
    discountPercent: 5,
    isAvailable: true,
    isNew: true,
    description: 'Компактный индикатор радиоизлучения с дисплеем и кнопками управления.',
    image: 'images/detector.webp'
  },
  {
    id: 8,
    title: 'Беспроводной радиомикрофон',
    category: 'wireless_microphones',
    price: 17000,
    discountPercent: 0,
    isAvailable: true,
    isNew: true,
    description: 'Микрофон-передатчик для записи речи на совместимый беспроводной приёмник.',
    image: 'images/radiomic.webp'
  },
  {
    id: 9,
    title: 'Детектор радиосигналов с батарейным питанием',
    category: 'bug_detectors',
    price: 25800,
    discountPercent: 0,
    isAvailable: false,
    isNew: false,
    description: 'Портативный детектор с экраном и кнопками выбора режима.',
    image: 'images/ddetector.webp'
  },
  {
    id: 10,
    title: 'Компактный диктофон S16',
    category: 'voice_recorders',
    price: 17260,
    discountPercent: 0,
    isAvailable: true,
    isNew: false,
    description: 'Диктофон в плоском корпусе с переключателем режима и индикатором зарядки.',
    image: 'images/voicedict.webp'
  }
];

const categories = [
  { id: 'voice_recorders', title: 'Диктофоны' },
  { id: 'wireless_microphones', title: 'Беспроводные микрофоны' },
  { id: 'bug_detectors', title: 'Детекторы жучков' },
  { id: 'radio_receivers', title: 'Радиоприёмники' }
];

const promoCodes = {
  BUGS10: { type: 'percent', value: 10, description: 'Скидка 10% на заказ' },
  WELCOME500: { type: 'fixed', value: 500, minTotal: 3000, description: 'Скидка 500 руб. при заказе от 3 000 руб.' }
};
