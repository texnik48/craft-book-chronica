window.CRAFT_DATA = {
  version: 1,
  title: 'Счётная книга ремесленника',
  currency: 'гр.',
  defaultMarkup: 20, // % наценки за работу по умолчанию

  // Категории / ремёсла
  crafts: [
    { id: 'smith', name: 'Кузнечное дело' },
    { id: 'alchemy', name: 'Алхимия' },
    { id: 'carpentry', name: 'Столярное дело' }
  ],

  // Исходное сырьё
  materials: [
    { id: 'iron_ore', name: 'Железная руда', defaultPrice: 12 },
    { id: 'coal', name: 'Древесный уголь', defaultPrice: 5 },
    { id: 'leather', name: 'Кожа', defaultPrice: 18 },
    { id: 'wood_log', name: 'Бревно', defaultPrice: 10 },
    { id: 'herb_a', name: 'Ромашка', defaultPrice: 6 },
    { id: 'herb_b', name: 'Шалфей', defaultPrice: 9 },
    { id: 'spirit', name: 'Спирт', defaultPrice: 15 }
  ],

  // Заготовки (промежуточные рецепты)
  intermediates: [
    {
      id: 'iron_ingot',
      name: 'Железный слиток',
      outputQty: 2,          // выход за 1 крафт
      craftFee: 0,           // доп. плата в грошах за крафт
      manualUnitCost: null,  // если указать число, перекрывает авторасчёт
      defaultMarketPrice: 22,
      ingredients: [
        { id: 'iron_ore', qty: 2 },
        { id: 'coal', qty: 1 }
      ]
    },
    {
      id: 'wood_plank',
      name: 'Доска',
      outputQty: 3,
      craftFee: 0,
      manualUnitCost: null,
      defaultMarketPrice: 14,
      ingredients: [
        { id: 'wood_log', qty: 2 }
      ]
    },
    {
      id: 'leather_strap',
      name: 'Кожаный ремень',
      outputQty: 2,
      craftFee: 0,
      manualUnitCost: null,
      defaultMarketPrice: 12,
      ingredients: [
        { id: 'leather', qty: 1 }
      ]
    }
  ],

  // Готовые изделия (рецепты)
  recipes: [
    {
      id: 'longsword',
      name: 'Длинный меч',
      craft: 'smith',
      type: 'Оружие',
      group: 'Клинки',
      outputQty: 1,
      craftFee: 10,          // например: +10 гр. за работу кузни помимо ресурсов
      manualUnitCost: null,
      ingredients: [
        { id: 'iron_ingot', qty: 3 },
        { id: 'leather_strap', qty: 1 },
        { id: 'coal', qty: 2 }
      ],
      stats: {
        'Урон': 78,
        'Вес': 2.4,
        'Прочность': 120
      }
    },
    {
      id: 'round_shield',
      name: 'Круглый щит',
      craft: 'smith',
      type: 'Защита',
      group: 'Щиты',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'wood_plank', qty: 4 },
        { id: 'iron_ingot', qty: 1 },
        { id: 'leather_strap', qty: 2 }
      ],
      stats: {
        'Защита': 65,
        'Вес': 3.5,
        'Прочность': 150
      }
    },
    {
      id: 'heal_potion',
      name: 'Настойка лекаря',
      craft: 'alchemy',
      type: 'Зелья',
      group: 'Лечение',
      outputQty: 3,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'spirit', qty: 1 },
        { id: 'herb_a', qty: 2 },
        { id: 'herb_b', qty: 1 }
      ],
      stats: {
        'Лечение': '+35 HP',
        'Вес': 0.3
      }
    },
    {
      id: 'wooden_chest',
      name: 'Укреплённый сундук',
      craft: 'carpentry',
      type: 'Мебель',
      group: 'Хранение',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'wood_plank', qty: 6 },
        { id: 'iron_ingot', qty: 2 }
      ],
      stats: {
        'Вместимость': '40 слотов',
        'Вес': 12
      }
    }
  ]
};