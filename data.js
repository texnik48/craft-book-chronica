window.CRAFT_DATA = {
  version: 6,
  title: 'Счётная книга ремесленника',
  currency: 'гр.',
  defaultMarkup: 15,

  crafts: [
    { id: 'smith', name: 'Кузнец' },
    { id: 'carpentry', name: 'Столярное дело' },
    { id: 'tanner', name: 'Кожевник' }
  ],

  materials: [
    { id: 'iron_scrap', name: 'Железный лом', defaultPrice: 3 },
    { id: 'coal', name: 'Уголь', defaultPrice: 6 },
    { id: 'wood', name: 'Древесина', defaultPrice: 2 },
    { id: 'exotic_wood', name: 'Экзотическая древесина', defaultPrice: 8 },
    { id: 'copper', name: 'Медь', defaultPrice: 0 },
    { id: 'sheep_hide', name: 'Овечья шкура', defaultPrice: 0 },
    { id: 'cow_hide', name: 'Коровья шкура', defaultPrice: 0 },
    { id: 'boar_hide', name: 'Шкура кабана', defaultPrice: 0 },
    { id: 'roe_deer_hide', name: 'Шкура косули', defaultPrice: 0 },
    { id: 'wolf_hide', name: 'Волчья шкура', defaultPrice: 0 },
    { id: 'deer_hide', name: 'Оленья шкура', defaultPrice: 0 },
    { id: 'deer_antlers', name: 'Оленьи рога', defaultPrice: 0 },
    { id: 'hare_hide', name: 'Заячья шкура', defaultPrice: 0 },
    { id: 'boar_tusk', name: 'Клык кабана', defaultPrice: 0 },
    { id: 'mat_1797947616609', name: 'Гусиные перья', defaultPrice: 1 },
    { id: 'rooster_feather', name: 'Петушиные перья', defaultPrice: 0 },
    { id: 'mat_1797948162292', name: 'Лён', defaultPrice: 1 },
    { id: 'broadcloth', name: 'Сукно', defaultPrice: 5 },
    { id: 'burlap', name: 'Мешковина', defaultPrice: 0 },
    { id: 'mat_1797950201130', name: 'Яшма', defaultPrice: 0 },
    { id: 'mat_1797950225853', name: 'Цветное золото', defaultPrice: 0 },
    { id: 'mat_1797950551256', name: 'Кожа акулы', defaultPrice: 0 }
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
      id: 'frankfurt_steel',
      name: 'Франкфуртская сталь',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      defaultMarketPrice: 74,
      ingredients: []
    },
    {
      id: 'toledo_steel',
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
      id: 'linen_cloth',
      name: 'Льняной холст',
      outputQty: 2,
      craftFee: 0,
      manualUnitCost: null,
      defaultMarketPrice: 6,
      ingredients: [
        { id: 'mat_1797948162292', qty: 3 }
      ]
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
    },
    {
      id: 'int_1797947571339',
      name: 'Мешок гвоздей (заготовка)',
      outputQty: 2,
      craftFee: 0,
      manualUnitCost: null,
      defaultMarketPrice: 0,
      ingredients: [
        { id: 'iron_scrap', qty: 2 },
        { id: 'coal', qty: 2 }
      ]
    }
  ],

  recipes: [
    // --- Кузнец: Инструменты, детали и фурнитура ---
    {
      id: 'sewing_needle',
      name: 'Швейная игла',
      craft: 'smith',
      type: 'Инструменты',
      group: 'Инструменты',
      outputQty: 3,
      craftFee: 2,
      manualUnitCost: null,
      ingredients: [
        { id: 'iron_scrap', qty: 1 },
        { id: 'coal', qty: 1 }
      ],
      stats: {}
    },
    {
      id: 'fasteners',
      name: 'Крепеж',
      craft: 'smith',
      type: 'Детали',
      group: 'Расходники',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'iron_scrap', qty: 2 },
        { id: 'coal', qty: 1 }
      ],
      stats: {}
    },
    {
      id: 'skinning_knife',
      name: 'Нож для разделки',
      craft: 'smith',
      type: 'Инструменты',
      group: 'Инструменты',
      outputQty: 1,
      craftFee: 2,
      manualUnitCost: null,
      ingredients: [
        { id: 'steel', qty: 1 },
        { id: 'wood', qty: 1 },
        { id: 'coal', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'pickaxe',
      name: 'Кирка',
      craft: 'smith',
      type: 'Инструменты',
      group: 'Инструменты',
      outputQty: 1,
      craftFee: 30,
      manualUnitCost: null,
      ingredients: [
        { id: 'iron', qty: 2 },
        { id: 'exotic_wood', qty: 1 },
        { id: 'fasteners', qty: 1 },
        { id: 'coal', qty: 2 },
        { id: 'wood', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'shovel',
      name: 'Лопата',
      craft: 'smith',
      type: 'Инструменты',
      group: 'Инструменты',
      outputQty: 1,
      craftFee: 3,
      manualUnitCost: null,
      ingredients: [
        { id: 'fasteners', qty: 1 },
        { id: 'wood', qty: 1 },
        { id: 'iron', qty: 1 }
      ],
      stats: {}
    },
    {
      id: 'lock',
      name: 'Замок',
      craft: 'smith',
      type: 'Прочее',
      group: 'Фурнитура',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'iron', qty: 2 },
        { id: 'fasteners', qty: 1 },
        { id: 'coal', qty: 1 }
      ],
      stats: {}
    },
    {
      id: 'bag_of_nails',
      name: 'Мешок гвоздей',
      craft: 'smith',
      type: 'Прочее',
      group: 'Фурнитура',
      outputQty: 1,
      craftFee: 6,
      manualUnitCost: null,
      ingredients: [
        { id: 'iron_scrap', qty: 2 },
        { id: 'coal', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'shackles',
      name: 'Кандалы',
      craft: 'smith',
      type: 'Прочее',
      group: 'Фурнитура',
      outputQty: 1,
      craftFee: 28,
      manualUnitCost: null,
      ingredients: [
        { id: 'iron', qty: 2 },
        { id: 'fasteners', qty: 1 },
        { id: 'coal', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'common_guard',
      name: 'Обычная гарда',
      craft: 'smith',
      type: 'Детали',
      group: 'Гарды',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'iron', qty: 3 },
        { id: 'coal', qty: 3 }
      ],
      stats: {}
    },
    {
      id: 'straight_guard',
      name: 'Прямая гарда',
      craft: 'smith',
      type: 'Детали',
      group: 'Гарды',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'iron', qty: 5 },
        { id: 'coal', qty: 5 }
      ],
      stats: {}
    },
    {
      id: 'reinforced_guard',
      name: 'Укрепленная гарда',
      craft: 'smith',
      type: 'Детали',
      group: 'Гарды',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'steel', qty: 2 },
        { id: 'iron', qty: 2 },
        { id: 'coal', qty: 3 }
      ],
      stats: {}
    },
    {
      id: 'rec_1797949832553',
      name: 'Гарда',
      craft: 'smith',
      type: 'Детали',
      group: 'Гарды',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'frankfurt_steel', qty: 1 },
        { id: 'coal', qty: 6 }
      ],
      stats: {}
    },
    {
      id: 'flat_pommel',
      name: 'Плоское навершие меча',
      craft: 'smith',
      type: 'Детали',
      group: 'Навершия',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'iron', qty: 6 },
        { id: 'coal', qty: 5 }
      ],
      stats: {}
    },
    {
      id: 'pear_pommel',
      name: 'Грушевидное навершие меча',
      craft: 'smith',
      type: 'Детали',
      group: 'Навершия',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'steel', qty: 2 },
        { id: 'iron', qty: 2 },
        { id: 'coal', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'octagonal_pommel',
      name: 'Восьмигранное навершие меча',
      craft: 'smith',
      type: 'Детали',
      group: 'Навершия',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'steel', qty: 1 },
        { id: 'copper', qty: 1 },
        { id: 'coal', qty: 1 }
      ],
      stats: {}
    },
    {
      id: 'rec_1797949924232',
      name: 'Украшенное навершие меча',
      craft: 'smith',
      type: 'Детали',
      group: 'Навершия',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'pear_pommel', qty: 1 },
        { id: 'copper', qty: 4 },
        { id: 'mat_1797950201130', qty: 2 },
        { id: 'coal', qty: 8 }
      ],
      stats: {}
    },

    // --- Кузнец: Оружие ---
    {
      id: 'makeshift_hunting_sword',
      name: 'Самодельный охотничий тесак',
      craft: 'smith',
      type: 'Оружие',
      group: 'Тесаки',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'iron_scrap', qty: 2 },
        { id: 'fasteners', qty: 1 }
      ],
      stats: { slash: 64, stab: 56, blunt: 24, defense: 75, price: 49.6 }
    },
    {
      id: 'hunting_sword',
      name: 'Охотничий тесак',
      craft: 'smith',
      type: 'Оружие',
      group: 'Тесаки',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'steel', qty: 2 },
        { id: 'iron_scrap', qty: 1 },
        { id: 'fasteners', qty: 1 }
      ],
      stats: { slash: 65.6, stab: 57.4, blunt: 24.6, defense: 80, price: 82.2 }
    },
    {
      id: 'shell_hunting_sword',
      name: 'Охотничий тесак с ракушкой',
      craft: 'smith',
      type: 'Оружие',
      group: 'Тесаки',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'toledo_steel', qty: 2 },
        { id: 'fasteners', qty: 1 },
        { id: 'deer_antlers', qty: 2 },
        { id: 'iron', qty: 1 }
      ],
      stats: { slash: 92, stab: 80.5, blunt: 34.5, defense: 172, price: 582.7 }
    },
    {
      id: 'noble_hunting_sword',
      name: 'Панский охотничий тесак',
      craft: 'smith',
      type: 'Оружие',
      group: 'Тесаки',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'copper', qty: 1 },
        { id: 'toledo_steel', qty: 2 },
        { id: 'iron', qty: 2 },
        { id: 'fasteners', qty: 1 },
        { id: 'exotic_wood', qty: 1 }
      ],
      stats: { slash: 99.2, stab: 86.8, blunt: 37.2, defense: 195, price: 704.9 }
    },
    {
      id: 'falchion',
      name: 'Фальшион',
      craft: 'smith',
      type: 'Оружие',
      group: 'Клинки',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'iron', qty: 1 },
        { id: 'frankfurt_steel', qty: 3 },
        { id: 'flat_pommel', qty: 1 }
      ],
      stats: { slash: 85.6, stab: 74.9, blunt: 48.1, defense: 149, price: 486.2 }
    },
    {
      id: 'arming_sword',
      name: 'Боевой меч',
      craft: 'smith',
      type: 'Оружие',
      group: 'Клинки',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'common_guard', qty: 1 },
        { id: 'svin', qty: 1 },
        { id: 'flat_pommel', qty: 1 },
        { id: 'steel', qty: 1 },
        { id: 'iron', qty: 1 }
      ],
      stats: { slash: 94, stab: 89.3, blunt: 14.1, defense: 127, price: 367.3 }
    },
    {
      id: 'work_axe',
      name: 'Рабочий топор',
      craft: 'smith',
      type: 'Оружие',
      group: 'Топоры',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'iron_scrap', qty: 2 }
      ],
      stats: { slash: 68.8, blunt: 34.4, defense: 74, price: 24.8 }
    },
    {
      id: 'carpenter_axe',
      name: 'Топор плотника',
      craft: 'smith',
      type: 'Оружие',
      group: 'Топоры',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'iron_scrap', qty: 1 },
        { id: 'iron', qty: 1 }
      ],
      stats: { slash: 73.6, blunt: 50.6, defense: 80, price: 215.5 }
    },
    {
      id: 'bearded_axe',
      name: 'Бородатый топор',
      craft: 'smith',
      type: 'Оружие',
      group: 'Топоры',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'iron_scrap', qty: 1 },
        { id: 'steel', qty: 1 }
      ],
      stats: { slash: 84, blunt: 42, defense: 94, price: 484.6 }
    },
    {
      id: 'broad_axe',
      name: 'Широкий топор',
      craft: 'smith',
      type: 'Оружие',
      group: 'Топоры',
      outputQty: 1,
      craftFee: 0,
      manualUnitCost: null,
      ingredients: [
        { id: 'iron', qty: 2 },
        { id: 'steel', qty: 1 },
        { id: 'fasteners', qty: 1 }
      ],
      stats: { slash: 99.2, blunt: 68.2, defense: 114, price: 1072.6 }
    },
    {
      id: 'spiked_club',
      name: 'Шипастая дубина',
      craft: 'smith',
      type: 'Оружие',
      group: 'Дробящее',
      outputQty: 1,
      craftFee: 8,
      manualUnitCost: null,
      ingredients: [
        { id: 'fasteners', qty: 2 },
        { id: 'coal', qty: 2 },
        { id: 'iron_scrap', qty: 3 },
        { id: 'wood', qty: 1 }
      ],
      stats: { blunt: 84, defense: 66, price: 290.8 }
    },
    {
      id: 'light_mace',
      name: 'Легкая булава',
      craft: 'smith',
      type: 'Оружие',
      group: 'Дробящее',
      outputQty: 1,
      craftFee: 125,
      manualUnitCost: null,
      ingredients: [
        { id: 'exotic_wood', qty: 1 },
        { id: 'fasteners', qty: 2 },
        { id: 'coal', qty: 2 },
        { id: 'steel', qty: 6 },
        { id: 'iron', qty: 10 },
        { id: 'iron_scrap', qty: 2 }
      ],
      stats: { blunt: 93, defense: 76, price: 573.5 }
    },
    {
      id: 'common_mace',
      name: 'Обычная булава',
      craft: 'smith',
      type: 'Оружие',
      group: 'Дробящее',
      outputQty: 1,
      craftFee: 187,
      manualUnitCost: null,
      ingredients: [
        { id: 'exotic_wood', qty: 1 },
        { id: 'fasteners', qty: 2 },
        { id: 'coal', qty: 2 },
        { id: 'steel', qty: 13 },
        { id: 'iron', qty: 14 },
        { id: 'iron_scrap', qty: 2 }
      ],
      stats: { blunt: 111, defense: 96, price: 1138.7 }
    },
    {
      id: 'heavy_mace',
      name: 'Тяжелая булава',
      craft: 'smith',
      type: 'Оружие',
      group: 'Дробящее',
      outputQty: 1,
      craftFee: 265,
      manualUnitCost: null,
      ingredients: [
        { id: 'exotic_wood', qty: 2 },
        { id: 'fasteners', qty: 2 },
        { id: 'coal', qty: 2 },
        { id: 'steel', qty: 18 },
        { id: 'iron', qty: 18 },
        { id: 'iron_scrap', qty: 2 }
      ],
      stats: { blunt: 127.6, defense: 96, price: 1324.8 }
    },
    {
      id: 'flanged_mace',
      name: 'Пернач',
      craft: 'smith',
      type: 'Оружие',
      group: 'Дробящее',
      outputQty: 1,
      craftFee: 242,
      manualUnitCost: null,
      ingredients: [
        { id: 'exotic_wood', qty: 1 },
        { id: 'fasteners', qty: 2 },
        { id: 'coal', qty: 2 },
        { id: 'steel', qty: 16 },
        { id: 'iron', qty: 17 },
        { id: 'iron_scrap', qty: 2 }
      ],
      stats: { blunt: 120, defense: 106, price: 1419.3 }
    },
    {
      id: 'morningstar',
      name: 'Моргенштерн',
      craft: 'smith',
      type: 'Оружие',
      group: 'Дробящее',
      outputQty: 1,
      craftFee: 134,
      manualUnitCost: null,
      ingredients: [
        { id: 'exotic_wood', qty: 1 },
        { id: 'fasteners', qty: 2 },
        { id: 'coal', qty: 2 },
        { id: 'steel', qty: 6 },
        { id: 'iron', qty: 8 },
        { id: 'iron_scrap', qty: 10 }
      ],
      stats: { slash: 74.5, stab: 74.5, blunt: 74.5, defense: 200, price: 827.8 }
    },
    {
      id: 'rec_1797950050368',
      name: 'Украшенная булава',
      craft: 'smith',
      type: 'Оружие',
      group: 'Дробящее',
      outputQty: 1,
      craftFee: 741,
      manualUnitCost: null,
      ingredients: [
        { id: 'frankfurt_steel', qty: 11 },
        { id: 'exotic_wood', qty: 2 },
        { id: 'fasteners', qty: 1 },
        { id: 'coal', qty: 2 },
        { id: 'steel', qty: 29 },
        { id: 'iron', qty: 28 },
        { id: 'iron_scrap', qty: 3 },
        { id: 'mat_1797950225853', qty: 1 }
      ],
      stats: {}
    },
    {
      id: 'rec_1797950312362',
      name: 'Булава-кинжал',
      craft: 'smith',
      type: 'Оружие',
      group: 'Дробящее',
      outputQty: 1,
      craftFee: 281,
      manualUnitCost: null,
      ingredients: [
        { id: 'exotic_wood', qty: 1 },
        { id: 'fasteners', qty: 2 },
        { id: 'coal', qty: 6 },
        { id: 'steel', qty: 14 },
        { id: 'iron', qty: 20 },
        { id: 'iron_scrap', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'rec_1797950890122',
      name: 'Булава рихтаржа',
      craft: 'smith',
      type: 'Оружие',
      group: 'Дробящее',
      outputQty: 1,
      craftFee: 395,
      manualUnitCost: null,
      ingredients: [
        { id: 'exotic_wood', qty: 2 },
        { id: 'fasteners', qty: 2 },
        { id: 'coal', qty: 6 },
        { id: 'steel', qty: 14 },
        { id: 'iron', qty: 24 },
        { id: 'iron_scrap', qty: 2 },
        { id: 'mat_1797950225853', qty: 1 }
      ],
      stats: {}
    },
    {
      id: 'rec_1797950985003',
      name: 'Клюв ворона',
      craft: 'smith',
      type: 'Оружие',
      group: 'Дробящее',
      outputQty: 1,
      craftFee: 392,
      manualUnitCost: null,
      ingredients: [
        { id: 'exotic_wood', qty: 2 },
        { id: 'fasteners', qty: 1 },
        { id: 'coal', qty: 2 },
        { id: 'steel', qty: 24 },
        { id: 'iron', qty: 25 },
        { id: 'iron_scrap', qty: 3 }
      ],
      stats: {}
    },
    {
      id: 'common_warhammer',
      name: 'Обычный боевой молот',
      craft: 'smith',
      type: 'Оружие',
      group: 'Дробящее',
      outputQty: 1,
      craftFee: 24,
      manualUnitCost: null,
      ingredients: [
        { id: 'iron', qty: 2 },
        { id: 'exotic_wood', qty: 1 },
        { id: 'fasteners', qty: 1 },
        { id: 'coal', qty: 1 }
      ],
      stats: {}
    },
    {
      id: 'horseman_warhammer',
      name: 'Боевой молот конника',
      craft: 'smith',
      type: 'Оружие',
      group: 'Дробящее',
      outputQty: 1,
      craftFee: 118,
      manualUnitCost: null,
      ingredients: [
        { id: 'exotic_wood', qty: 1 },
        { id: 'fasteners', qty: 1 },
        { id: 'coal', qty: 2 },
        { id: 'steel', qty: 6 },
        { id: 'iron', qty: 10 },
        { id: 'iron_scrap', qty: 1 }
      ],
      stats: { blunt: 114, defense: 94, price: 918.2 }
    },
    {
      id: 'knight_warhammer',
      name: 'Рыцарский боевой молот',
      craft: 'smith',
      type: 'Оружие',
      group: 'Дробящее',
      outputQty: 1,
      craftFee: 170,
      manualUnitCost: null,
      ingredients: [
        { id: 'exotic_wood', qty: 1 },
        { id: 'fasteners', qty: 2 },
        { id: 'coal', qty: 2 },
        { id: 'steel', qty: 10 },
        { id: 'iron', qty: 14 },
        { id: 'iron_scrap', qty: 2 }
      ],
      stats: { blunt: 124, defense: 114, price: 1427.9 }
    },
    {
      id: 'warhammer',
      name: 'Боевой молот',
      craft: 'smith',
      type: 'Оружие',
      group: 'Дробящее',
      outputQty: 1,
      craftFee: 171,
      manualUnitCost: null,
      ingredients: [
        { id: 'exotic_wood', qty: 1 },
        { id: 'fasteners', qty: 2 },
        { id: 'coal', qty: 2 },
        { id: 'steel', qty: 10 },
        { id: 'iron', qty: 15 },
        { id: 'iron_scrap', qty: 2 }
      ],
      stats: { stab: 31, blunt: 124, defense: 114, price: 1481.7 }
    },
    {
      id: 'rec_1797950425661',
      name: 'Роскошный боевой молот',
      craft: 'smith',
      type: 'Оружие',
      group: 'Дробящее',
      outputQty: 1,
      craftFee: 697,
      manualUnitCost: null,
      ingredients: [
        { id: 'frankfurt_steel', qty: 5 },
        { id: 'exotic_wood', qty: 2 },
        { id: 'fasteners', qty: 2 },
        { id: 'coal', qty: 6 },
        { id: 'steel', qty: 26 },
        { id: 'iron', qty: 35 },
        { id: 'iron_scrap', qty: 3 },
        { id: 'mat_1797950551256', qty: 1 }
      ],
      stats: {}
    },
    {
      id: 'hooked_spear',
      name: 'Копье с крюком',
      craft: 'smith',
      type: 'Оружие',
      group: 'Древковое',
      outputQty: 1,
      craftFee: 10,
      manualUnitCost: null,
      ingredients: [
        { id: 'wood', qty: 1 },
        { id: 'fasteners', qty: 2 },
        { id: 'coal', qty: 2 },
        { id: 'iron', qty: 2 },
        { id: 'iron_scrap', qty: 3 }
      ],
      stats: { stab: 113, blunt: 56.5, defense: 168, price: 279.3 }
    },
    {
      id: 'pitchfork',
      name: 'Вилы',
      craft: 'smith',
      type: 'Оружие',
      group: 'Древковое',
      outputQty: 1,
      craftFee: 9,
      manualUnitCost: null,
      ingredients: [
        { id: 'coal', qty: 2 },
        { id: 'fasteners', qty: 1 },
        { id: 'iron', qty: 1 },
        { id: 'iron_scrap', qty: 3 },
        { id: 'wood', qty: 1 }
      ],
      stats: { slash: 19, stab: 95, blunt: 47.5, defense: 152, price: 62.4 }
    },
    {
      id: 'glaive',
      name: 'Глефа',
      craft: 'smith',
      type: 'Оружие',
      group: 'Древковое',
      outputQty: 1,
      craftFee: 38,
      manualUnitCost: null,
      ingredients: [
        { id: 'exotic_wood', qty: 1 },
        { id: 'fasteners', qty: 2 },
        { id: 'coal', qty: 2 },
        { id: 'steel', qty: 1 },
        { id: 'iron', qty: 3 },
        { id: 'iron_scrap', qty: 5 }
      ],
      stats: { slash: 113, stab: 79.1, blunt: 56.5, defense: 168, price: 353.6 }
    },
    {
      id: 'voulge',
      name: 'Вульж',
      craft: 'smith',
      type: 'Оружие',
      group: 'Древковое',
      outputQty: 1,
      craftFee: 98,
      manualUnitCost: null,
      ingredients: [
        { id: 'exotic_wood', qty: 1 },
        { id: 'fasteners', qty: 2 },
        { id: 'coal', qty: 2 },
        { id: 'steel', qty: 3 },
        { id: 'iron', qty: 6 },
        { id: 'iron_scrap', qty: 8 }
      ],
      stats: { slash: 131, stab: 91.7, blunt: 65.5, defense: 184, price: 648.8 }
    },
    {
      id: 'bardiche',
      name: 'Бердыш',
      craft: 'smith',
      type: 'Оружие',
      group: 'Древковое',
      outputQty: 1,
      craftFee: 45,
      manualUnitCost: null,
      ingredients: [
        { id: 'exotic_wood', qty: 1 },
        { id: 'fasteners', qty: 2 },
        { id: 'coal', qty: 2 },
        { id: 'steel', qty: 2 },
        { id: 'iron', qty: 5 },
        { id: 'iron_scrap', qty: 6 }
      ],
      stats: { slash: 131, stab: 91.7, blunt: 65.5, defense: 184, price: 648.8 }
    },
    {
      id: 'guisarme',
      name: 'Гизарма',
      craft: 'smith',
      type: 'Оружие',
      group: 'Древковое',
      outputQty: 1,
      craftFee: 239,
      manualUnitCost: null,
      ingredients: [
        { id: 'exotic_wood', qty: 1 },
        { id: 'fasteners', qty: 2 },
        { id: 'coal', qty: 2 },
        { id: 'frankfurt_steel', qty: 6 },
        { id: 'steel', qty: 3 },
        { id: 'iron', qty: 8 },
        { id: 'iron_scrap', qty: 10 }
      ],
      stats: { slash: 149, stab: 104.3, blunt: 74.5, defense: 200, price: 1013.4 }
    },
    {
      id: 'rec_1797950703714',
      name: 'Полэкс',
      craft: 'smith',
      type: 'Оружие',
      group: 'Древковое',
      outputQty: 1,
      craftFee: 403,
      manualUnitCost: null,
      ingredients: [
        { id: 'exotic_wood', qty: 1 },
        { id: 'fasteners', qty: 2 },
        { id: 'coal', qty: 6 },
        { id: 'frankfurt_steel', qty: 12 },
        { id: 'steel', qty: 5 },
        { id: 'iron', qty: 14 },
        { id: 'iron_scrap', qty: 16 }
      ],
      stats: {}
    },

    // --- Кузнец: Броня ---
    {
      id: 'poleyn',
      name: 'Наколенники',
      craft: 'smith',
      type: 'Броня',
      group: 'Ноги',
      outputQty: 1,
      craftFee: 66,
      manualUnitCost: null,
      ingredients: [
        { id: 'wolf_hide', qty: 1 },
        { id: 'coal', qty: 6 },
        { id: 'fasteners', qty: 2 },
        { id: 'steel', qty: 1 },
        { id: 'iron', qty: 2 },
        { id: 'iron_scrap', qty: 3 }
      ],
      stats: {}
    },
    {
      id: 'couter',
      name: 'Налокотники',
      craft: 'smith',
      type: 'Броня',
      group: 'Руки',
      outputQty: 1,
      craftFee: 66,
      manualUnitCost: null,
      ingredients: [
        { id: 'deer_hide', qty: 1 },
        { id: 'coal', qty: 6 },
        { id: 'fasteners', qty: 2 },
        { id: 'steel', qty: 1 },
        { id: 'iron', qty: 2 },
        { id: 'iron_scrap', qty: 3 }
      ],
      stats: {}
    },
    {
      id: 'plate_half_greaves',
      name: 'Латные полупоножи',
      craft: 'smith',
      type: 'Броня',
      group: 'Ноги',
      outputQty: 1,
      craftFee: 117,
      manualUnitCost: null,
      ingredients: [
        { id: 'wolf_hide', qty: 1 },
        { id: 'coal', qty: 14 },
        { id: 'fasteners', qty: 6 },
        { id: 'frankfurt_steel', qty: 1 },
        { id: 'steel', qty: 4 },
        { id: 'iron', qty: 5 },
        { id: 'iron_scrap', qty: 5 }
      ],
      stats: {}
    },
    {
      id: 'leaf_poleyn',
      name: 'Наколенники в форме листьев',
      craft: 'smith',
      type: 'Броня',
      group: 'Ноги',
      outputQty: 1,
      craftFee: 71,
      manualUnitCost: null,
      ingredients: [
        { id: 'wolf_hide', qty: 2 },
        { id: 'coal', qty: 7 },
        { id: 'fasteners', qty: 4 },
        { id: 'steel', qty: 2 },
        { id: 'iron', qty: 4 },
        { id: 'iron_scrap', qty: 6 }
      ],
      stats: {}
    },
    {
      id: 'simple_plate_sleeves',
      name: 'Простые пластинчатые рукава',
      craft: 'smith',
      type: 'Броня',
      group: 'Руки',
      outputQty: 1,
      craftFee: 133,
      manualUnitCost: null,
      ingredients: [
        { id: 'deer_hide', qty: 1 },
        { id: 'coal', qty: 8 },
        { id: 'fasteners', qty: 6 },
        { id: 'steel', qty: 3 },
        { id: 'iron', qty: 6 },
        { id: 'iron_scrap', qty: 7 }
      ],
      stats: {}
    },
    {
      id: 'rondel_couters',
      name: 'Налокотники с ронделями',
      craft: 'smith',
      type: 'Броня',
      group: 'Руки',
      outputQty: 1,
      craftFee: 71,
      manualUnitCost: null,
      ingredients: [
        { id: 'deer_hide', qty: 2 },
        { id: 'coal', qty: 7 },
        { id: 'fasteners', qty: 4 },
        { id: 'steel', qty: 2 },
        { id: 'iron', qty: 4 },
        { id: 'iron_scrap', qty: 6 }
      ],
      stats: {}
    },
    {
      id: 'patched_cuirass',
      name: 'Залатанный панцирь',
      craft: 'smith',
      type: 'Броня',
      group: 'Корпус',
      outputQty: 1,
      craftFee: 127,
      manualUnitCost: null,
      ingredients: [
        { id: 'boar_hide', qty: 1 },
        { id: 'coal', qty: 2 },
        { id: 'fasteners', qty: 2 },
        { id: 'steel', qty: 7 },
        { id: 'iron', qty: 6 },
        { id: 'iron_scrap', qty: 2 },
        { id: 'linen_cloth', qty: 1 }
      ],
      stats: {}
    },
    {
      id: 'rusty_breastplate',
      name: 'Ржавый нагрудник',
      craft: 'smith',
      type: 'Броня',
      group: 'Корпус',
      outputQty: 1,
      craftFee: 83,
      manualUnitCost: null,
      ingredients: [
        { id: 'boar_hide', qty: 1 },
        { id: 'coal', qty: 6 },
        { id: 'fasteners', qty: 3 },
        { id: 'iron', qty: 9 },
        { id: 'iron_scrap', qty: 4 },
        { id: 'linen_cloth', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'mail_gloves',
      name: 'Кольчужные перчатки',
      craft: 'smith',
      type: 'Броня',
      group: 'Руки',
      outputQty: 1,
      craftFee: 107,
      manualUnitCost: null,
      ingredients: [
        { id: 'roe_deer_hide', qty: 1 },
        { id: 'coal', qty: 3 },
        { id: 'fasteners', qty: 2 },
        { id: 'steel', qty: 4 },
        { id: 'iron', qty: 6 },
        { id: 'iron_scrap', qty: 14 }
      ],
      stats: {}
    },
    {
      id: 'brigandine_bandit',
      name: 'Разбойничья бригантина',
      craft: 'smith',
      type: 'Броня',
      group: 'Корпус',
      outputQty: 1,
      craftFee: 164,
      manualUnitCost: null,
      ingredients: [
        { id: 'svin', qty: 2 },
        { id: 'coal', qty: 2 },
        { id: 'fasteners', qty: 3 },
        { id: 'steel', qty: 6 },
        { id: 'iron', qty: 6 },
        { id: 'iron_scrap', qty: 15 },
        { id: 'linen_cloth', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'simple_brigandine',
      name: 'Простая бригантина',
      craft: 'smith',
      type: 'Броня',
      group: 'Корпус',
      outputQty: 1,
      craftFee: 164,
      manualUnitCost: null,
      ingredients: [
        { id: 'svin', qty: 1 },
        { id: 'coal', qty: 2 },
        { id: 'fasteners', qty: 3 },
        { id: 'steel', qty: 10 },
        { id: 'iron', qty: 10 },
        { id: 'iron_scrap', qty: 7 },
        { id: 'linen_cloth', qty: 1 }
      ],
      stats: {}
    },
    {
      id: 'mail_coif',
      name: 'Кольчужный койф',
      craft: 'smith',
      type: 'Броня',
      group: 'Шлемы',
      outputQty: 1,
      craftFee: 106,
      manualUnitCost: null,
      ingredients: [
        { id: 'cow_hide', qty: 2 },
        { id: 'coal', qty: 4 },
        { id: 'fasteners', qty: 8 },
        { id: 'steel', qty: 1 },
        { id: 'iron', qty: 6 },
        { id: 'iron_scrap', qty: 16 }
      ],
      stats: {}
    },
    {
      id: 'aventail',
      name: 'Бармица',
      craft: 'smith',
      type: 'Броня',
      group: 'Шея',
      outputQty: 1,
      craftFee: 75,
      manualUnitCost: null,
      ingredients: [
        { id: 'cow_hide', qty: 1 },
        { id: 'coal', qty: 6 },
        { id: 'fasteners', qty: 4 },
        { id: 'steel', qty: 2 },
        { id: 'iron', qty: 3 },
        { id: 'iron_scrap', qty: 6 }
      ],
      stats: {}
    },
    {
      id: 'italian_hauberk',
      name: 'Влашский хауберк',
      craft: 'smith',
      type: 'Броня',
      group: 'Корпус',
      outputQty: 1,
      craftFee: 97,
      manualUnitCost: null,
      ingredients: [
        { id: 'cow_hide', qty: 2 },
        { id: 'coal', qty: 6 },
        { id: 'fasteners', qty: 3 },
        { id: 'steel', qty: 5 },
        { id: 'iron', qty: 4 },
        { id: 'linen_cloth', qty: 4 }
      ],
      stats: {}
    },
    {
      id: 'saxon_hauberk',
      name: 'Саксонский хауберк',
      craft: 'smith',
      type: 'Броня',
      group: 'Корпус',
      outputQty: 1,
      craftFee: 103,
      manualUnitCost: null,
      ingredients: [
        { id: 'cow_hide', qty: 1 },
        { id: 'coal', qty: 6 },
        { id: 'fasteners', qty: 4 },
        { id: 'steel', qty: 5 },
        { id: 'iron', qty: 4 },
        { id: 'linen_cloth', qty: 4 }
      ],
      stats: {}
    },
    {
      id: 'short_chainmail',
      name: 'Короткая кольчуга',
      craft: 'smith',
      type: 'Броня',
      group: 'Корпус',
      outputQty: 1,
      craftFee: 232,
      manualUnitCost: null,
      ingredients: [
        { id: 'cow_hide', qty: 1 },
        { id: 'coal', qty: 10 },
        { id: 'fasteners', qty: 6 },
        { id: 'frankfurt_steel', qty: 3 },
        { id: 'steel', qty: 6 },
        { id: 'iron', qty: 4 }
      ],
      stats: {}
    },
    {
      id: 'rec_1797951085305',
      name: 'Длинный хауберк',
      craft: 'smith',
      type: 'Броня',
      group: 'Корпус',
      outputQty: 1,
      craftFee: 596,
      manualUnitCost: null,
      ingredients: [
        { id: 'cow_hide', qty: 3 },
        { id: 'coal', qty: 8 },
        { id: 'fasteners', qty: 10 },
        { id: 'toledo_steel', qty: 4 },
        { id: 'frankfurt_steel', qty: 6 },
        { id: 'steel', qty: 12 },
        { id: 'iron', qty: 10 }
      ],
      stats: {}
    },
    {
      id: 'steel_cervelliere',
      name: 'Стальной цервельер',
      craft: 'smith',
      type: 'Броня',
      group: 'Шлемы',
      outputQty: 1,
      craftFee: 104,
      manualUnitCost: null,
      ingredients: [
        { id: 'svin', qty: 1 },
        { id: 'coal', qty: 7 },
        { id: 'fasteners', qty: 3 },
        { id: 'steel', qty: 3 },
        { id: 'iron', qty: 4 },
        { id: 'iron_scrap', qty: 5 }
      ],
      stats: {}
    },
    {
      id: 'saxon_kettle_hat_brown',
      name: 'Саксонский шапель (коричневый)',
      craft: 'smith',
      type: 'Броня',
      group: 'Шлемы',
      outputQty: 1,
      craftFee: 146,
      manualUnitCost: null,
      ingredients: [
        { id: 'cow_hide', qty: 1 },
        { id: 'coal', qty: 21 },
        { id: 'fasteners', qty: 3 },
        { id: 'steel', qty: 6 },
        { id: 'iron', qty: 6 },
        { id: 'linen_cloth', qty: 6 }
      ],
      stats: {}
    },
    {
      id: 'saxon_kettle_hat_olive',
      name: 'Саксонский шапель (бело-оливковый)',
      craft: 'smith',
      type: 'Броня',
      group: 'Шлемы',
      outputQty: 1,
      craftFee: 146,
      manualUnitCost: null,
      ingredients: [
        { id: 'sheep_hide', qty: 1 },
        { id: 'coal', qty: 16 },
        { id: 'fasteners', qty: 6 },
        { id: 'steel', qty: 5 },
        { id: 'iron', qty: 6 },
        { id: 'iron_scrap', qty: 6 }
      ],
      stats: {}
    },
    {
      id: 'crested_mail_coif',
      name: 'Кольчужный койф с гербом',
      craft: 'smith',
      type: 'Броня',
      group: 'Шлемы',
      outputQty: 1,
      craftFee: 162,
      manualUnitCost: null,
      ingredients: [
        { id: 'cow_hide', qty: 2 },
        { id: 'coal', qty: 4 },
        { id: 'fasteners', qty: 12 },
        { id: 'frankfurt_steel', qty: 2 },
        { id: 'steel', qty: 2 },
        { id: 'iron', qty: 8 },
        { id: 'iron_scrap', qty: 19 }
      ],
      stats: {}
    },
    {
      id: 'mail_collar_badge',
      name: 'Кольчужный воротник со значком',
      craft: 'smith',
      type: 'Броня',
      group: 'Шея',
      outputQty: 1,
      craftFee: 142,
      manualUnitCost: null,
      ingredients: [
        { id: 'cow_hide', qty: 2 },
        { id: 'coal', qty: 4 },
        { id: 'fasteners', qty: 5 },
        { id: 'frankfurt_steel', qty: 1 },
        { id: 'steel', qty: 3 },
        { id: 'iron', qty: 6 },
        { id: 'iron_scrap', qty: 21 }
      ],
      stats: {}
    },
    {
      id: 'segmented_kettle_hat',
      name: 'Сегментный шапель',
      craft: 'smith',
      type: 'Броня',
      group: 'Шлемы',
      outputQty: 1,
      craftFee: 140,
      manualUnitCost: null,
      ingredients: [
        { id: 'svin', qty: 1 },
        { id: 'coal', qty: 22 },
        { id: 'fasteners', qty: 5 },
        { id: 'steel', qty: 3 },
        { id: 'iron', qty: 5 },
        { id: 'iron_scrap', qty: 6 }
      ],
      stats: {}
    },
    {
      id: 'crested_kettle_hat',
      name: 'Шапель с гребнем',
      craft: 'smith',
      type: 'Броня',
      group: 'Шлемы',
      outputQty: 1,
      craftFee: 154,
      manualUnitCost: null,
      ingredients: [
        { id: 'svin', qty: 1 },
        { id: 'coal', qty: 18 },
        { id: 'fasteners', qty: 3 },
        { id: 'steel', qty: 6 },
        { id: 'iron', qty: 6 },
        { id: 'iron_scrap', qty: 6 }
      ],
      stats: {}
    },
    {
      id: 'rondel_cervelliere',
      name: 'Цервельер с ронделями',
      craft: 'smith',
      type: 'Броня',
      group: 'Шлемы',
      outputQty: 1,
      craftFee: 121,
      manualUnitCost: null,
      ingredients: [
        { id: 'svin', qty: 1 },
        { id: 'coal', qty: 10 },
        { id: 'fasteners', qty: 5 },
        { id: 'steel', qty: 5 },
        { id: 'iron', qty: 6 },
        { id: 'iron_scrap', qty: 6 }
      ],
      stats: {}
    },
    {
      id: 'scale_cap',
      name: 'Чешуйчатая шапка',
      craft: 'smith',
      type: 'Броня',
      group: 'Шлемы',
      outputQty: 1,
      craftFee: 110,
      manualUnitCost: null,
      ingredients: [
        { id: 'svin', qty: 1 },
        { id: 'coal', qty: 12 },
        { id: 'fasteners', qty: 3 },
        { id: 'steel', qty: 2 },
        { id: 'iron', qty: 4 },
        { id: 'iron_scrap', qty: 5 }
      ],
      stats: {}
    },
    {
      id: 'tall_kettle_hat',
      name: 'Высокий шапель',
      craft: 'smith',
      type: 'Броня',
      group: 'Шлемы',
      outputQty: 1,
      craftFee: 166,
      manualUnitCost: null,
      ingredients: [
        { id: 'sheep_hide', qty: 1 },
        { id: 'coal', qty: 30 },
        { id: 'fasteners', qty: 3 },
        { id: 'steel', qty: 5 },
        { id: 'iron', qty: 6 },
        { id: 'iron_scrap', qty: 6 }
      ],
      stats: {}
    },
    {
      id: 'grim_cervelliere',
      name: 'Мрачный цервельер',
      craft: 'smith',
      type: 'Броня',
      group: 'Шлемы',
      outputQty: 1,
      craftFee: 61,
      manualUnitCost: null,
      ingredients: [
        { id: 'svin', qty: 1 },
        { id: 'coal', qty: 6 },
        { id: 'fasteners', qty: 2 },
        { id: 'steel', qty: 1 },
        { id: 'iron', qty: 2 },
        { id: 'iron_scrap', qty: 3 }
      ],
      stats: {}
    },
    {
      id: 'dark_kettle_hat_sheep',
      name: 'Темный шапель (овечья шкура)',
      craft: 'smith',
      type: 'Броня',
      group: 'Шлемы',
      outputQty: 1,
      craftFee: 129,
      manualUnitCost: null,
      ingredients: [
        { id: 'sheep_hide', qty: 1 },
        { id: 'coal', qty: 19 },
        { id: 'fasteners', qty: 5 },
        { id: 'steel', qty: 5 },
        { id: 'iron', qty: 6 },
        { id: 'iron_scrap', qty: 6 }
      ],
      stats: {}
    },
    {
      id: 'nasal_kettle_hat',
      name: 'Носатый шапель',
      craft: 'smith',
      type: 'Броня',
      group: 'Шлемы',
      outputQty: 1,
      craftFee: 146,
      manualUnitCost: null,
      ingredients: [
        { id: 'sheep_hide', qty: 1 },
        { id: 'coal', qty: 14 },
        { id: 'fasteners', qty: 6 },
        { id: 'steel', qty: 5 },
        { id: 'iron', qty: 6 },
        { id: 'iron_scrap', qty: 6 }
      ],
      stats: {}
    },
    {
      id: 'bascinet_with_aventail',
      name: 'Бацинет с бармицей',
      craft: 'smith',
      type: 'Броня',
      group: 'Шлемы',
      outputQty: 1,
      craftFee: 141,
      manualUnitCost: null,
      ingredients: [
        { id: 'sheep_hide', qty: 1 },
        { id: 'coal', qty: 23 },
        { id: 'fasteners', qty: 5 },
        { id: 'steel', qty: 5 },
        { id: 'iron', qty: 6 },
        { id: 'iron_scrap', qty: 6 }
      ],
      stats: {}
    },
    {
      id: 'dark_kettle_hat_pig',
      name: 'Темный шапель (свиная кожа)',
      craft: 'smith',
      type: 'Броня',
      group: 'Шлемы',
      outputQty: 1,
      craftFee: 111,
      manualUnitCost: null,
      ingredients: [
        { id: 'svin', qty: 1 },
        { id: 'coal', qty: 13 },
        { id: 'fasteners', qty: 3 },
        { id: 'steel', qty: 2 },
        { id: 'iron', qty: 4 },
        { id: 'iron_scrap', qty: 5 }
      ],
      stats: {}
    },
    {
      id: 'bell_bascinet',
      name: 'Бацинет-колокол',
      craft: 'smith',
      type: 'Броня',
      group: 'Шлемы',
      outputQty: 1,
      craftFee: 146,
      manualUnitCost: null,
      ingredients: [
        { id: 'sheep_hide', qty: 1 },
        { id: 'coal', qty: 28 },
        { id: 'fasteners', qty: 2 },
        { id: 'steel', qty: 5 },
        { id: 'iron', qty: 6 },
        { id: 'iron_scrap', qty: 6 }
      ],
      stats: {}
    },
    {
      id: 'open_bascinet',
      name: 'Открытый бацинет',
      craft: 'smith',
      type: 'Броня',
      group: 'Шлемы',
      outputQty: 1,
      craftFee: 151,
      manualUnitCost: null,
      ingredients: [
        { id: 'sheep_hide', qty: 1 },
        { id: 'coal', qty: 19 },
        { id: 'fasteners', qty: 3 },
        { id: 'steel', qty: 5 },
        { id: 'iron', qty: 6 },
        { id: 'iron_scrap', qty: 6 }
      ],
      stats: {}
    },

    // --- Столярное дело ---
    {
      id: 'rec_1797947649155',
      name: 'Трон',
      craft: 'carpentry',
      type: 'Прочее',
      group: 'Мебель',
      outputQty: 1,
      craftFee: 250,
      manualUnitCost: null,
      ingredients: [
        { id: 'wood', qty: 8 },
        { id: 'exotic_wood', qty: 6 },
        { id: 'bag_of_nails', qty: 1 },
        { id: 'mat_1797947616609', qty: 2 }
      ],
      stats: {}
    },

    // --- Кожевник ---
    {
      id: 'svin',
      name: 'Свиная кожа',
      craft: 'tanner',
      type: 'Материалы',
      group: 'Кожа',
      outputQty: 1,
      craftFee: 1.6,
      manualUnitCost: null,
      ingredients: [
        { id: 'boar_hide', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'bandage',
      name: 'Повязка',
      craft: 'tanner',
      type: 'Прочее',
      group: 'Медицина',
      outputQty: 10,
      craftFee: 3.7,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'linen_cloth', qty: 4 }
      ],
      stats: {}
    },
    {
      id: 'hunting_belt',
      name: 'Охотничий пояс',
      craft: 'tanner',
      type: 'Одежда',
      group: 'Пояса',
      outputQty: 1,
      craftFee: 0.7,
      manualUnitCost: null,
      ingredients: [
        { id: 'roe_deer_hide', qty: 1 },
        { id: 'hare_hide', qty: 2 },
        { id: 'sewing_needle', qty: 1 },
        { id: 'boar_tusk', qty: 1 }
      ],
      stats: {}
    },
    {
      id: 'simple_shoes',
      name: 'Простая обувь',
      craft: 'tanner',
      type: 'Одежда',
      group: 'Обувь',
      outputQty: 1,
      craftFee: 1.3,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'hare_hide', qty: 2 },
        { id: 'linen_cloth', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'soft_shoes',
      name: 'Мягкие башмаки',
      craft: 'tanner',
      type: 'Одежда',
      group: 'Обувь',
      outputQty: 1,
      craftFee: 1.3,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'roe_deer_hide', qty: 2 },
        { id: 'linen_cloth', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'work_shoes',
      name: 'Рабочие башмаки',
      craft: 'tanner',
      type: 'Одежда',
      group: 'Обувь',
      outputQty: 1,
      craftFee: 14.1,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'roe_deer_hide', qty: 2 },
        { id: 'linen_cloth', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'sturdy_shoes',
      name: 'Прочные башмаки',
      craft: 'tanner',
      type: 'Одежда',
      group: 'Обувь',
      outputQty: 1,
      craftFee: 4.9,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'roe_deer_hide', qty: 2 },
        { id: 'linen_cloth', qty: 4 }
      ],
      stats: {}
    },
    {
      id: 'wayfarer_boots',
      name: 'Сапоги бродяги',
      craft: 'tanner',
      type: 'Одежда',
      group: 'Обувь',
      outputQty: 1,
      craftFee: 70.5,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'hare_hide', qty: 2 },
        { id: 'linen_cloth', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'riding_boots',
      name: 'Сапоги всадника',
      craft: 'tanner',
      type: 'Одежда',
      group: 'Обувь',
      outputQty: 1,
      craftFee: 14.7,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'roe_deer_hide', qty: 4 },
        { id: 'linen_cloth', qty: 3 }
      ],
      stats: {}
    },
    {
      id: 'high_boots',
      name: 'Высокие сапоги',
      craft: 'tanner',
      type: 'Одежда',
      group: 'Обувь',
      outputQty: 1,
      craftFee: 36.1,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'boar_hide', qty: 2 },
        { id: 'linen_cloth', qty: 5 },
        { id: 'boar_tusk', qty: 1 }
      ],
      stats: {}
    },
    {
      id: 'old_quilted_hose',
      name: 'Старые стеганые штаны',
      craft: 'tanner',
      type: 'Одежда',
      group: 'Штаны',
      outputQty: 1,
      craftFee: 47.7,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'burlap', qty: 13 }
      ],
      stats: {}
    },
    {
      id: 'fur_lined_hat',
      name: 'Шапка с меховой подкладкой',
      craft: 'tanner',
      type: 'Одежда',
      group: 'Голова',
      outputQty: 1,
      craftFee: 3.7,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'hare_hide', qty: 3 },
        { id: 'linen_cloth', qty: 1 }
      ],
      stats: {}
    },
    {
      id: 'coif',
      name: 'Койф',
      craft: 'tanner',
      type: 'Броня',
      group: 'Голова',
      outputQty: 1,
      craftFee: 6.9,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'hare_hide', qty: 2 },
        { id: 'linen_cloth', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'rough_padded_coif',
      name: 'Грубый батват',
      craft: 'tanner',
      type: 'Броня',
      group: 'Голова',
      outputQty: 1,
      craftFee: 7.5,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'hare_hide', qty: 2 },
        { id: 'linen_cloth', qty: 5 }
      ],
      stats: {}
    },
    {
      id: 'padded_coif',
      name: 'Батват',
      craft: 'tanner',
      type: 'Броня',
      group: 'Голова',
      outputQty: 1,
      craftFee: 14.5,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'sheep_hide', qty: 3 },
        { id: 'linen_cloth', qty: 5 }
      ],
      stats: {}
    },
    {
      id: 'wide_war_coif',
      name: 'Широкий боевой койф',
      craft: 'tanner',
      type: 'Броня',
      group: 'Голова',
      outputQty: 1,
      craftFee: 21.3,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'roe_deer_hide', qty: 2 },
        { id: 'linen_cloth', qty: 14 }
      ],
      stats: {}
    },
    {
      id: 'quilted_collar',
      name: 'Стеганый воротник',
      craft: 'tanner',
      type: 'Броня',
      group: 'Шея',
      outputQty: 1,
      craftFee: 72.5,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'broadcloth', qty: 10 }
      ],
      stats: {}
    },
    {
      id: 'leather_gloves',
      name: 'Кожаные перчатки',
      craft: 'tanner',
      type: 'Броня',
      group: 'Руки',
      outputQty: 1,
      craftFee: 80.7,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'svin', qty: 1 },
        { id: 'linen_cloth', qty: 5 }
      ],
      stats: {}
    },
    {
      id: 'worn_gambeson',
      name: 'Ношеный гамбезон',
      craft: 'tanner',
      type: 'Броня',
      group: 'Корпус',
      outputQty: 1,
      craftFee: 15.3,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'roe_deer_hide', qty: 2 },
        { id: 'linen_cloth', qty: 16 }
      ],
      stats: {}
    },
    {
      id: 'short_gambeson',
      name: 'Короткий гамбезон',
      craft: 'tanner',
      type: 'Броня',
      group: 'Корпус',
      outputQty: 1,
      craftFee: 54.5,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'wolf_hide', qty: 4 },
        { id: 'linen_cloth', qty: 24 }
      ],
      stats: {}
    },
    {
      id: 'long_gambeson',
      name: 'Длинный гамбезон',
      craft: 'tanner',
      type: 'Броня',
      group: 'Корпус',
      outputQty: 1,
      craftFee: 79.7,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'deer_hide', qty: 5 },
        { id: 'linen_cloth', qty: 32 }
      ],
      stats: {}
    },
    {
      id: 'robber_baron_aketon',
      name: 'Акетон раубриттера',
      craft: 'tanner',
      type: 'Броня',
      group: 'Корпус',
      outputQty: 1,
      craftFee: 90.1,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'broadcloth', qty: 16 }
      ],
      stats: {}
    },
    {
      id: 'hazel_peasant_bow',
      name: 'Крестьянский лук из лещины',
      craft: 'tanner',
      type: 'Оружие',
      group: 'Луки',
      outputQty: 1,
      craftFee: 16.3,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'fasteners', qty: 2 },
        { id: 'wood', qty: 10 },
        { id: 'linen_cloth', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'elm_peasant_bow',
      name: 'Крестьянский лук из вяза',
      craft: 'tanner',
      type: 'Оружие',
      group: 'Луки',
      outputQty: 1,
      craftFee: 21.4,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'fasteners', qty: 2 },
        { id: 'wood', qty: 11 },
        { id: 'linen_cloth', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'dogwood_peasant_bow',
      name: 'Крестьянский лук из кизила',
      craft: 'tanner',
      type: 'Оружие',
      group: 'Луки',
      outputQty: 1,
      craftFee: 22,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'fasteners', qty: 2 },
        { id: 'wood', qty: 13 },
        { id: 'linen_cloth', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'ash_peasant_bow',
      name: 'Крестьянский лук из ясеня',
      craft: 'tanner',
      type: 'Оружие',
      group: 'Луки',
      outputQty: 1,
      craftFee: 26.9,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'fasteners', qty: 2 },
        { id: 'wood', qty: 16 },
        { id: 'linen_cloth', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'dogwood_hunting_bow',
      name: 'Охотничий лук из кизила',
      craft: 'tanner',
      type: 'Оружие',
      group: 'Луки',
      outputQty: 1,
      craftFee: 100.5,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'fasteners', qty: 6 },
        { id: 'exotic_wood', qty: 4 },
        { id: 'wood', qty: 20 },
        { id: 'linen_cloth', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'elm_hunting_bow',
      name: 'Охотничий лук из вяза',
      craft: 'tanner',
      type: 'Оружие',
      group: 'Луки',
      outputQty: 1,
      craftFee: 192.3,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'fasteners', qty: 7 },
        { id: 'iron', qty: 2 },
        { id: 'exotic_wood', qty: 8 },
        { id: 'wood', qty: 24 },
        { id: 'linen_cloth', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'ash_hunting_bow',
      name: 'Охотничий лук из ясеня',
      craft: 'tanner',
      type: 'Оружие',
      group: 'Луки',
      outputQty: 1,
      craftFee: 302.2,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'fasteners', qty: 10 },
        { id: 'steel', qty: 4 },
        { id: 'iron', qty: 6 },
        { id: 'exotic_wood', qty: 11 },
        { id: 'wood', qty: 27 },
        { id: 'linen_cloth', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'old_hunting_crossbow',
      name: 'Старый охотничий арбалет',
      craft: 'tanner',
      type: 'Оружие',
      group: 'Арбалеты',
      outputQty: 1,
      craftFee: 105.3,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'iron', qty: 6 },
        { id: 'fasteners', qty: 6 },
        { id: 'wood', qty: 8 },
        { id: 'linen_cloth', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'hunting_crossbow',
      name: 'Охотничий арбалет',
      craft: 'tanner',
      type: 'Оружие',
      group: 'Арбалеты',
      outputQty: 1,
      craftFee: 288.1,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'steel', qty: 4 },
        { id: 'iron', qty: 8 },
        { id: 'fasteners', qty: 6 },
        { id: 'exotic_wood', qty: 5 },
        { id: 'wood', qty: 5 },
        { id: 'linen_cloth', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'old_war_crossbow',
      name: 'Старый боевой арбалет',
      craft: 'tanner',
      type: 'Оружие',
      group: 'Арбалеты',
      outputQty: 1,
      craftFee: 463.2,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'frankfurt_steel', qty: 3 },
        { id: 'steel', qty: 6 },
        { id: 'iron', qty: 10 },
        { id: 'fasteners', qty: 8 },
        { id: 'exotic_wood', qty: 7 },
        { id: 'wood', qty: 7 },
        { id: 'linen_cloth', qty: 5 }
      ],
      stats: {}
    },
    {
      id: 'war_crossbow',
      name: 'Боевой арбалет',
      craft: 'tanner',
      type: 'Оружие',
      group: 'Арбалеты',
      outputQty: 1,
      craftFee: 588.4,
      manualUnitCost: null,
      ingredients: [
        { id: 'sewing_needle', qty: 1 },
        { id: 'frankfurt_steel', qty: 4 },
        { id: 'steel', qty: 7 },
        { id: 'iron', qty: 11 },
        { id: 'fasteners', qty: 8 },
        { id: 'exotic_wood', qty: 8 },
        { id: 'wood', qty: 8 },
        { id: 'linen_cloth', qty: 5 }
      ],
      stats: {}
    },
    {
      id: 'crude_arrow',
      name: 'Грубая стрела',
      craft: 'tanner',
      type: 'Боеприпасы',
      group: 'Стрелы',
      outputQty: 60,
      craftFee: 7.2,
      manualUnitCost: null,
      ingredients: [
        { id: 'wood', qty: 3 },
        { id: 'iron_scrap', qty: 1 },
        { id: 'rooster_feather', qty: 8 }
      ],
      stats: {}
    },
    {
      id: 'ordinary_arrow',
      name: 'Обычная стрела',
      craft: 'tanner',
      type: 'Боеприпасы',
      group: 'Стрелы',
      outputQty: 60,
      craftFee: 34.4,
      manualUnitCost: null,
      ingredients: [
        { id: 'wood', qty: 8 },
        { id: 'iron', qty: 4 },
        { id: 'rooster_feather', qty: 8 }
      ],
      stats: {}
    },
    {
      id: 'bleeding_arrow',
      name: 'Кровотворная стрела',
      craft: 'tanner',
      type: 'Боеприпасы',
      group: 'Стрелы',
      outputQty: 60,
      craftFee: 35.2,
      manualUnitCost: null,
      ingredients: [
        { id: 'wood', qty: 8 },
        { id: 'iron', qty: 2 },
        { id: 'steel', qty: 2 },
        { id: 'rooster_feather', qty: 8 }
      ],
      stats: {}
    },
    {
      id: 'hunting_arrow',
      name: 'Охотничья стрела',
      craft: 'tanner',
      type: 'Боеприпасы',
      group: 'Стрелы',
      outputQty: 60,
      craftFee: 38.8,
      manualUnitCost: null,
      ingredients: [
        { id: 'wood', qty: 8 },
        { id: 'exotic_wood', qty: 2 },
        { id: 'iron', qty: 3 },
        { id: 'steel', qty: 2 },
        { id: 'rooster_feather', qty: 8 }
      ],
      stats: {}
    },
    {
      id: 'long_range_arrow',
      name: 'Дальнобойная стрела',
      craft: 'tanner',
      type: 'Боеприпасы',
      group: 'Стрелы',
      outputQty: 60,
      craftFee: 48,
      manualUnitCost: null,
      ingredients: [
        { id: 'wood', qty: 8 },
        { id: 'exotic_wood', qty: 1 },
        { id: 'steel', qty: 2 },
        { id: 'rooster_feather', qty: 8 }
      ],
      stats: {}
    },
    {
      id: 'marksman_arrow',
      name: 'Стрела меткого стрелка',
      craft: 'tanner',
      type: 'Боеприпасы',
      group: 'Стрелы',
      outputQty: 60,
      craftFee: 49.2,
      manualUnitCost: null,
      ingredients: [
        { id: 'wood', qty: 8 },
        { id: 'exotic_wood', qty: 2 },
        { id: 'steel', qty: 3 }
      ],
      stats: {}
    },
    {
      id: 'crude_bolt',
      name: 'Грубый болт',
      craft: 'tanner',
      type: 'Боеприпасы',
      group: 'Болты',
      outputQty: 60,
      craftFee: 6.3,
      manualUnitCost: null,
      ingredients: [
        { id: 'wood', qty: 3 },
        { id: 'iron_scrap', qty: 2 }
      ],
      stats: {}
    },
    {
      id: 'ordinary_bolt',
      name: 'Обычный болт',
      craft: 'tanner',
      type: 'Боеприпасы',
      group: 'Болты',
      outputQty: 60,
      craftFee: 31.8,
      manualUnitCost: null,
      ingredients: [
        { id: 'wood', qty: 6 },
        { id: 'iron', qty: 3 }
      ],
      stats: {}
    },
    {
      id: 'hunting_bolt',
      name: 'Охотничий болт',
      craft: 'tanner',
      type: 'Боеприпасы',
      group: 'Болты',
      outputQty: 60,
      craftFee: 34.4,
      manualUnitCost: null,
      ingredients: [
        { id: 'wood', qty: 8 },
        { id: 'exotic_wood', qty: 1 },
        { id: 'iron', qty: 3 },
        { id: 'steel', qty: 1 }
      ],
      stats: {}
    },
    {
      id: 'bleeding_bolt',
      name: 'Кровотворный болт',
      craft: 'tanner',
      type: 'Боеприпасы',
      group: 'Болты',
      outputQty: 60,
      craftFee: 66.4,
      manualUnitCost: null,
      ingredients: [
        { id: 'wood', qty: 8 },
        { id: 'exotic_wood', qty: 1 },
        { id: 'iron', qty: 2 },
        { id: 'steel', qty: 2 }
      ],
      stats: {}
    }
  ]
};