window.CRAFT_DATA = {
  version: 2,
  title: 'Счётная книга ремесленника',
  currency: 'гр.',
  defaultMarkup: 0,

  crafts: [
    { id: 'smith', name: 'Кузнечное дело' },
    { id: 'alchemy', name: 'Алхимия' },
    { id: 'carpentry', name: 'Столярное дело' }
  ],

  materials: [
    { id: 'iron_ore', name: 'Железная руда', defaultPrice: 0 },
    { id: 'coal', name: 'Древесный уголь', defaultPrice: 0 },
    { id: 'leather', name: 'Кожа', defaultPrice: 0 },
    { id: 'wood_log', name: 'Бревно', defaultPrice: 0 },
    { id: 'herb_a', name: 'Ромашка', defaultPrice: 0 },
    { id: 'herb_b', name: 'Шалфей', defaultPrice: 0 },
    { id: 'spirit', name: 'Спирт', defaultPrice: 0 }
  ],

  intermediates: [
    {
      id: 'iron_ingot',
      name: 'Железный слиток',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      defaultMarketPrice: 0,
      ingredients: [
        { id: 'iron_ore', qty: 2 },
        { id: 'coal', qty: 1 }
      ]
    }
  ],

  recipes: [
    {
      id: 'longsword',
      name: 'Длинный меч',
      craft: 'smith',
      type: 'Оружие',
      group: 'Клинки',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'iron_ingot', qty: 3 },
        { id: 'leather', qty: 1 }
      ],
      stats: {}
    }
  ]
};