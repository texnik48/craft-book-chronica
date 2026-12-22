window.CRAFT_DATA = {
  version: 3,
  title: 'Счётная книга ремесленника',
  currency: 'гр.',
  defaultMarkup: 0,

  crafts: [
    { id: 'smith', name: 'Кузнец' },
    { id: 'bronnik', name: 'Бронник' },
    { id: 'carpentry', name: 'Столярное дело' }
  ],

  materials: [
    { id: 'iron_lom', name: 'Железный лом', defaultPrice: 3 },
    { id: 'coal', name: 'Уголь', defaultPrice: 6 },
    { id: 'wood', name: 'Древесина', defaultPrice: 2 },
    { id: 'wood_log', name: 'Экзотическая древесина', defaultPrice: 8 },
    { id: 'med', name: 'Медь', defaultPrice: 0 },
    { id: 'ovechka', name: 'Овечья шкура', defaultPrice: 0 },
    { id: 'svin', name: 'Свинная кожа', defaultPrice: 0 },
    { id: 'cow', name: 'Коровья шкура', defaultPrice: 0 },
    { id: 'kab', name: 'Шкура кабана', defaultPrice: 0 },
    { id: 'kos', name: 'Шкура косули', defaultPrice: 0 },
    { id: 'vol', name: 'Волчья шкура', defaultPrice: 0 }
  ],

  intermediates: [
    {
      id: 'iron',
      name: 'Железо',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      defaultMarketPrice: 20,
      ingredients: []
    },
    {
      id: 'steel',
      name: 'Сталь',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      defaultMarketPrice: 40,
      ingredients: []
    },
    {
      id: 'frasteel',
      name: 'Франкфуртская сталь',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      defaultMarketPrice: 74,
      ingredients: []
    },
    {
      id: 'tolsteel',
      name: 'Толедская сталь',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      defaultMarketPrice: 96,
      ingredients: []
    },
    {
      id: 'liststeel',
      name: 'Листовая сталь',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      defaultMarketPrice: 438,
      ingredients: []
    },
    {
      id: 'len',
      name: 'Льняной холст',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      defaultMarketPrice: 0,
      ingredients: []
    },
    {
      id: 'red',
      name: 'Красная краска',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      defaultMarketPrice: 0,
      ingredients: []
    },
    {
      id: 'gre',
      name: 'Зеленая краска',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      defaultMarketPrice: 0,
      ingredients: []
    },
    {
      id: 'bla',
      name: 'Черная краска',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      defaultMarketPrice: 0,
      ingredients: []
    },
    {
      id: 'yel',
      name: 'Желтая краска',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      defaultMarketPrice: 0,
      ingredients: []
    },
    {
      id: 'blu',
      name: 'Синяя краска',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      defaultMarketPrice: 0,
      ingredients: []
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
        { id: 'iron', qty: 3 },
        { id: 'svin', qty: 1 }
      ],
      stats: {}
    }
  ]
};