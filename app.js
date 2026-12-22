(() => {
  const BASE_DATA = window.CRAFT_DATA;
  if (!BASE_DATA) {
    alert('Ошибка: файл data.js не загрузился или подключён после app.js.');
    return;
  }

  const STORAGE_KEY = 'craft_ledger_v3';

  let matsMap = {};
  let interMap = {};
  let recipesMap = {};
  let craftsMap = {};
  let inlineAddFor = null;

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, s => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[s]));
  }

  function fmt(n) {
    const val = Math.round((Number(n) || 0) * 100) / 100;
    return Number.isInteger(val) ? String(val) : val.toFixed(2);
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function makeOrder(index = 1) {
    return {
      id: 'ord_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      name: `Заказ #${index}`,
      deadline: '',
      payStatus: 'unpaid',
      paidAmount: 0,
      custAll: false,
      delivered: false,
      note: '',
      customPrice: null,
      items: [],
      custMats: {},
      excluded: {},
      expandedInters: {},
      stockDelta: null,
      journalId: null
    };
  }

  function defaultState() {
    const catalog = clone(BASE_DATA);
    const prices = {};
    catalog.materials.forEach(m => { prices[m.id] = m.defaultPrice ?? 0; });
    const marketPrices = {};
    catalog.intermediates.forEach(i => { marketPrices[i.id] = i.defaultMarketPrice ?? 0; });
    const firstOrder = makeOrder(1);
    return {
      catalogVersion: catalog.version ?? 1,
      catalog,
      activeCraft: 'all',
      activeTab: 'recipes',
      search: '',
      filterType: 'all',
      sortBy: 'default',
      allCollapsed: false,
      collapsedGroups: {},
      markup: catalog.defaultMarkup ?? 0,
      prices,
      marketPrices,
      warehouse: {},
      orders: [firstOrder],
      activeOrderId: firstOrder.id,
      journal: [],
      journalRange: 'all'
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const def = defaultState();
      const merged = { ...def, ...parsed };

      const baseVersion = BASE_DATA.version ?? 1;
      if ((merged.catalogVersion ?? 0) < baseVersion || !merged.catalog || !Array.isArray(merged.catalog.recipes)) {
        merged.catalog = clone(BASE_DATA);
        merged.catalogVersion = baseVersion;
        merged.markup = BASE_DATA.defaultMarkup ?? 0;
        merged.prices = {};
        BASE_DATA.materials.forEach(m => { merged.prices[m.id] = m.defaultPrice ?? 0; });
        merged.marketPrices = {};
        BASE_DATA.intermediates.forEach(i => { merged.marketPrices[i.id] = i.defaultMarketPrice ?? 0; });
      } else {
        merged.prices = { ...def.prices, ...(parsed.prices || {}) };
        merged.marketPrices = { ...def.marketPrices, ...(parsed.marketPrices || {}) };
      }

      if (!Array.isArray(merged.orders) || !merged.orders.length) {
        const o = makeOrder(1);
        merged.orders = [o];
        merged.activeOrderId = o.id;
      }
      if (!merged.orders.some(o => o.id === merged.activeOrderId)) {
        merged.activeOrderId = merged.orders[0].id;
      }
      return merged;
    } catch {
      return defaultState();
    }
  }

  let state = loadState();

  function rebuildMaps() {
    const c = state.catalog;
    matsMap = Object.fromEntries(c.materials.map(m => [m.id, { ...m, kind: 'mat' }]));
    interMap = Object.fromEntries(c.intermediates.map(i => [i.id, { ...i, kind: 'inter' }]));
    recipesMap = Object.fromEntries(c.recipes.map(r => [r.id, { ...r, kind: 'recipe' }]));
    craftsMap = Object.fromEntries(c.crafts.map(cr => [cr.id, cr.name]));

    const dl = document.getElementById('resourcesDatalist');
    if (dl) {
      dl.innerHTML = [
        ...c.materials.map(m => `<option value="${esc(m.name)}">`),
        ...c.intermediates.map(i => `<option value="${esc(i.name)}">`),
        ...c.recipes.map(r => `<option value="${esc(r.name)}">`)
      ].join('');
    }
  }
  rebuildMaps();

  function getItem(id) {
    return matsMap[id] || interMap[id] || recipesMap[id] || null;
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function getOrder() {
    return state.orders.find(o => o.id === state.activeOrderId) || state.orders[0];
  }

  function autoUnitCost(id, visited = new Set()) {
    if (matsMap[id]) return Number(state.prices[id]) || 0;
    const item = interMap[id] || recipesMap[id];
    if (!item || visited.has(id)) return 0;
    visited.add(id);
    const ingCost = (item.ingredients || []).reduce((sum, ing) => {
      return sum + unitCost(ing.id, new Set(visited)) * ing.qty;
    }, 0);
    const fee = Number(item.craftFee) || 0;
    return (ingCost + fee) / (item.outputQty || 1);
  }

  function unitCost(id, visited = new Set()) {
    if (matsMap[id]) return Number(state.prices[id]) || 0;
    const item = interMap[id] || recipesMap[id];
    if (!item) return 0;
    if (item.manualUnitCost !== null && item.manualUnitCost !== undefined && item.manualUnitCost !== '') {
      return Number(item.manualUnitCost) || 0;
    }
    return autoUnitCost(id, visited);
  }

  function unitResourceCost(id, visited = new Set()) {
    if (matsMap[id]) return Number(state.prices[id]) || 0;
    const item = interMap[id] || recipesMap[id];
    if (!item || visited.has(id)) return 0;
    visited.add(id);
    const ingCost = (item.ingredients || []).reduce((sum, ing) => {
      return sum + unitResourceCost(ing.id, new Set(visited)) * ing.qty;
    }, 0);
    return ingCost / (item.outputQty || 1);
  }

  function unitSellPrice(recipe) {
    return unitCost(recipe.id) * (1 + (Number(state.markup) || 0) / 100);
  }

  function computeOrderMaterials(order) {
    const step1 = {};
    const directRaw = {};
    const rawTotal = {};
    let craftFeeTotal = 0;

    order.items.forEach(entry => {
      const r = recipesMap[entry.id];
      if (!r || entry.qty <= 0) return;
      const crafts = Math.ceil(entry.qty / (r.outputQty || 1));
      craftFeeTotal += (Number(r.craftFee) || 0) * crafts;

      (r.ingredients || []).forEach(ing => {
        if (!getItem(ing.id)) return;
        const amount = ing.qty * crafts;
        const isCraftable = !!(interMap[ing.id] || recipesMap[ing.id]);
        if (!step1[ing.id]) step1[ing.id] = { id: ing.id, kind: isCraftable ? 'inter' : 'mat', need: 0 };
        step1[ing.id].need += amount;
        if (matsMap[ing.id]) {
          directRaw[ing.id] = (directRaw[ing.id] || 0) + amount;
        }
      });
    });

    const step1Rows = Object.values(step1).map(row => {
      const excluded = !!order.excluded[row.id];
      const effNeed = excluded ? 0 : row.need;
      const cust = order.custAll ? effNeed : (Number(order.custMats[row.id]) || 0);
      const stock = Number(state.warehouse[row.id]) || 0;
      const usedCust = Math.min(effNeed, cust);
      const usedStock = Math.min(Math.max(0, effNeed - usedCust), stock);
      const missing = Math.max(0, effNeed - usedCust - usedStock);

      let crafts = 0;
      let surplus = 0;
      const subItems = [];
      if (row.kind === 'inter') {
        const inter = interMap[row.id] || recipesMap[row.id];
        const out = inter.outputQty || 1;
        crafts = Math.ceil(missing / out);
        surplus = crafts * out - missing;
        if (!excluded) craftFeeTotal += (Number(inter.craftFee) || 0) * crafts;
        (inter.ingredients || []).forEach(sub => {
          subItems.push({ id: sub.id, qty: sub.qty * crafts, perCraft: sub.qty });
        });
      }
      return { ...row, excluded, effNeed, cust, stock, usedCust, usedStock, missing, crafts, surplus, subItems };
    });

    function addRawFrom(id, qty, visited = new Set()) {
      if (matsMap[id]) {
        rawTotal[id] = (rawTotal[id] || 0) + qty;
        return;
      }
      const inter = interMap[id] || recipesMap[id];
      if (!inter || visited.has(id)) return;
      visited.add(id);
      const crafts = Math.ceil(qty / (inter.outputQty || 1));
      (inter.ingredients || []).forEach(sub => addRawFrom(sub.id, sub.qty * crafts, new Set(visited)));
    }

    Object.entries(directRaw).forEach(([matId, q]) => {
      if (!order.excluded[matId]) rawTotal[matId] = (rawTotal[matId] || 0) + q;
    });

    step1Rows.forEach(r => {
      if (r.kind === 'inter' && r.missing > 0 && !r.excluded) {
        const inter = interMap[r.id] || recipesMap[r.id];
        (inter.ingredients || []).forEach(sub => addRawFrom(sub.id, sub.qty * r.crafts));
      }
    });

    const step2Rows = Object.entries(rawTotal).map(([id, need]) => {
      const cust = order.custAll ? need : (Number(order.custMats[id]) || 0);
      const stock = Number(state.warehouse[id]) || 0;
      const usedCust = Math.min(need, cust);
      const usedStock = Math.min(Math.max(0, need - usedCust), stock);
      const toBuy = Math.max(0, need - usedCust - usedStock);
      return { id, need, cust, stock, usedCust, usedStock, toBuy };
    });

    return { step1Rows, step2Rows, craftFeeTotal };
  }

  function computeOrderPricing(order) {
    let costSum = 0;
    let resourceOnlySum = 0;
    let grossTotal = 0;
    const rawDemand = {};

    function collectOrderNeed(id, qty, visited = new Set()) {
      if (matsMap[id]) {
        rawDemand[id] = (rawDemand[id] || 0) + qty;
        return;
      }
      const item = interMap[id] || recipesMap[id];
      if (!item || visited.has(id)) return;
      visited.add(id);
      const mult = qty / (item.outputQty || 1);
      (item.ingredients || []).forEach(ing => collectOrderNeed(ing.id, ing.qty * mult, new Set(visited)));
    }

    order.items.forEach(entry => {
      const r = recipesMap[entry.id];
      if (!r || entry.qty <= 0) return;
      costSum += unitCost(r.id) * entry.qty;
      resourceOnlySum += unitResourceCost(r.id) * entry.qty;
      grossTotal += unitSellPrice(r) * entry.qty;
      collectOrderNeed(r.id, entry.qty);
    });

    const laborSum = grossTotal - costSum;
    let custDiscount = 0;

    if (order.custAll) {
      custDiscount = resourceOnlySum;
    } else {
      Object.entries(order.custMats).forEach(([id, q]) => {
        const qty = Number(q) || 0;
        if (qty <= 0) return;
        if (matsMap[id]) {
          const cap = rawDemand[id] || 0;
          custDiscount += Math.min(qty, cap) * unitCost(id);
        } else if (interMap[id] || recipesMap[id]) {
          custDiscount += qty * unitCost(id);
        }
      });
      custDiscount = Math.min(custDiscount, resourceOnlySum);
    }

    const calculatedPrice = Math.max(0, grossTotal - custDiscount);
    const finalPrice = order.customPrice !== null && order.customPrice !== '' ? Number(order.customPrice) : calculatedPrice;
    return { costSum, resourceOnlySum, laborSum, grossTotal, custDiscount, calculatedPrice, finalPrice };
  }

  function renderTopBar() {
    const D = state.catalog;
    document.getElementById('siteTitle').textContent = D.title;

    const craftsBar = document.getElementById('craftsBar');
    craftsBar.innerHTML = [
      `<button class="pill ${state.activeCraft === 'all' ? 'active' : ''}" data-craft="all">Все ремёсла</button>`,
      ...D.crafts.map(c => `<button class="pill ${state.activeCraft === c.id ? 'active' : ''}" data-craft="${c.id}">${esc(c.name)}</button>`),
      `<button class="pill" id="addCraftPill" title="Добавить новое ремесло/категорию">+ Ремесло</button>`
    ].join('');

    const types = [...new Set(D.recipes
      .filter(r => state.activeCraft === 'all' || r.craft === state.activeCraft)
      .map(r => r.type).filter(Boolean))];

    const typeFilter = document.getElementById('typeFilter');
    if (!types.includes(state.filterType)) state.filterType = 'all';
    typeFilter.innerHTML = `<option value="all">Вид: Все</option>` +
      types.map(t => `<option value="${esc(t)}" ${state.filterType === t ? 'selected' : ''}>${esc(t)}</option>`).join('');

    document.getElementById('sortSelect').value = state.sortBy;
    document.getElementById('searchInput').value = state.search;
    document.getElementById('toggleGroupsBtn').textContent = state.allCollapsed ? 'Развернуть группы' : 'Свернуть группы';
  }

  // ---- Вкладка: Крафты ----
  function renderRecipesTab() {
    const D = state.catalog;
    const q = state.search.trim().toLowerCase();
    let list = D.recipes.filter(r => {
      if (state.activeCraft !== 'all' && r.craft !== state.activeCraft) return false;
      if (state.filterType !== 'all' && r.type !== state.filterType) return false;
      if (q) {
        const ingNames = (r.ingredients || []).map(i => getItem(i.id)?.name || '').join(' ').toLowerCase();
        if (!r.name.toLowerCase().includes(q) && !ingNames.includes(q)) return false;
      }
      return true;
    });

    if (state.sortBy === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
    if (state.sortBy === 'price_asc') list.sort((a, b) => unitSellPrice(a) - unitSellPrice(b));
    if (state.sortBy === 'price_desc') list.sort((a, b) => unitSellPrice(b) - unitSellPrice(a));

    if (!list.length) {
      return `<div class="card muted">Крафтов пока нет. Нажмите <strong>«+ Новый крафт»</strong> сверху, чтобы добавить свои предметы.</div>`;
    }

    const groups = {};
    list.forEach(r => {
      const g = r.group || 'Без группы';
      if (!groups[g]) groups[g] = [];
      groups[g].push(r);
    });

    return Object.entries(groups).map(([gName, items]) => {
      const isCol = !!state.collapsedGroups[gName];
      const rows = items.map(r => {
        const sell = unitSellPrice(r);
        const resOnly = unitResourceCost(r.id);

        const chips = (r.ingredients || []).map((ing, idx) => `
          <span class="res-chip">
            ${esc(getItem(ing.id)?.name || ing.id)} ×${ing.qty}
            <button class="res-chip-del" data-del-ing="${r.id}:${idx}" title="Убрать ресурс">✕</button>
          </span>
        `).join('');

        const addForm = inlineAddFor === r.id ? `
          <div class="inline-res-add">
            <input type="text" list="resourcesDatalist" id="inlineResName" placeholder="Название ресурса" style="width:155px">
            <input type="number" min="0.01" step="1" id="inlineResQty" class="qty-input-sm" value="1">
            <button class="btn btn-sm" data-confirm-res="${r.id}">Ок</button>
            <button class="btn btn-ghost btn-sm" data-cancel-res>✕</button>
          </div>
        ` : `<button class="btn btn-ghost btn-sm" data-open-res="${r.id}">+ ресурс</button>`;

        return `
          <tr>
            <td>
              <span class="recipe-name" data-recipe-id="${r.id}" style="cursor:help; border-bottom:1px dotted var(--muted)">
                <strong>${esc(r.name)}</strong>
              </span>
              <div class="muted">${esc(craftsMap[r.craft] || '—')} · ${esc(r.type || '—')}</div>
            </td>
            <td>
              <div class="res-list">${chips}${inlineAddFor === r.id ? '' : addForm}</div>
              ${inlineAddFor === r.id ? addForm : ''}
            </td>
            <td class="num">
              <input type="number" min="1" step="1" class="qty-input-sm" data-row-output="${r.id}" value="${r.outputQty || 1}">
              шт.
            </td>
            <td class="num">
              <input type="number" min="0" step="0.1" class="qty-input" data-row-fee="${r.id}" value="${r.craftFee || 0}">
              ${esc(D.currency)}
              ${resOnly > 0 ? `<div class="muted">+ресурсы: ${fmt(resOnly)} ${esc(D.currency)}</div>` : ''}
            </td>
            <td class="num">
              <strong>${fmt(sell)} ${esc(D.currency)}</strong>
              ${state.markup > 0 ? `<div class="muted">+${state.markup}%</div>` : ''}
            </td>
            <td class="num" style="white-space:nowrap">
              <button class="btn btn-secondary btn-sm" data-edit-recipe="${r.id}" title="Все параметры / удалить">✎</button>
              <button class="btn btn-sm" data-add-recipe="${r.id}" title="Добавить в заказ">+</button>
            </td>
          </tr>
        `;
      }).join('');

      return `
        <div class="card">
          <div class="group-header" data-group="${esc(gName)}">
            <span>${esc(gName)} (${items.length})</span>
            <span>${isCol ? '▸' : '▾'}</span>
          </div>
          ${isCol ? '' : `
            <table>
              <thead>
                <tr>
                  <th>Предмет</th>
                  <th>Нужные ресурсы (на 1 крафт)</th>
                  <th class="num">Выход</th>
                  <th class="num">Крафт (гр.)</th>
                  <th class="num">Итого (1 шт.)</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          `}
        </div>
      `;
    }).join('');
  }

  // ---- Вкладка: Цены ресурсов ----
  function renderPricesTab() {
    const D = state.catalog;

    const rawRows = D.materials.map(m => `
      <tr>
        <td>
          <input type="text" data-mat-name="${m.id}" value="${esc(m.name)}" style="width:100%; max-width:280px">
        </td>
        <td class="num">
          <input type="number" min="0" step="0.1" class="qty-input" data-price-id="${m.id}" value="${state.prices[m.id] ?? 0}">
          ${esc(D.currency)}
        </td>
        <td class="num"><button class="btn btn-ghost btn-sm" data-del-mat="${m.id}" title="Удалить">✕</button></td>
      </tr>
    `).join('');

    const interRows = D.intermediates.map(inter => {
      const craftOne = unitCost(inter.id);
      const marketOne = Number(state.marketPrices[inter.id]) || 0;
      const feeText = (Number(inter.craftFee) || 0) > 0 ? ` · крафт: ${fmt(inter.craftFee)} ${D.currency}` : '';
      let verdict = '<span class="muted">—</span>';
      if (marketOne > 0) {
        if (craftOne < marketOne) verdict = `<span class="good">Крафт (-${fmt(marketOne - craftOne)})</span>`;
        else if (marketOne < craftOne) verdict = `<span class="bad">Купить (-${fmt(craftOne - marketOne)})</span>`;
        else verdict = '<span class="muted">Одинаково</span>';
      }
      return `
        <tr>
          <td>
            ${esc(inter.name)}
            <div class="muted">Выход: ${inter.outputQty} шт.${feeText}</div>
          </td>
          <td class="num">${fmt(craftOne)} ${esc(D.currency)}</td>
          <td class="num">
            <input type="number" min="0" step="0.1" class="qty-input" data-market-id="${inter.id}" value="${marketOne}">
            ${esc(D.currency)}
          </td>
          <td class="num">${verdict}</td>
          <td class="num"><button class="btn btn-secondary btn-sm" data-edit-inter="${inter.id}">✎</button></td>
        </tr>
      `;
    }).join('');

    return `
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <h3 style="margin:0">Наценка за работу</h3>
            <div class="muted">Добавляется сверху к стоимости крафта</div>
          </div>
          <div>
            <label class="muted">Работа, %: </label>
            <input type="number" min="0" step="1" id="markupInput" class="qty-input" value="${state.markup}">
          </div>
        </div>
      </div>

      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <h3 style="margin:0">Список исходного сырья</h3>
          <button class="btn btn-danger btn-sm" id="clearMatsBtn">Очистить список</button>
        </div>
        <div class="inline-add">
          <input type="text" id="newMatName" placeholder="Название нового сырья">
          <input type="number" min="0" step="0.1" id="newMatPrice" class="qty-input" placeholder="Цена" value="0">
          <button class="btn btn-sm" id="addMatBtn">+ Добавить сырьё</button>
        </div>
        <table>
          <thead><tr><th>Название (можно менять прямо здесь)</th><th class="num">Цена за 1 шт.</th><th></th></tr></thead>
          <tbody>${rawRows || '<tr><td colspan="3" class="muted">Список сырья пуст. Добавьте своё выше.</td></tr>'}</tbody>
        </table>
      </div>

      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <h3 style="margin:0">Заготовки (составные ресурсы)</h3>
          <button class="btn btn-sm" id="newInterBtn">+ Новая заготовка</button>
        </div>
        <table>
          <thead>
            <tr>
              <th>Заготовка</th>
              <th class="num">Себест. (1 шт.)</th>
              <th class="num">Рынок (1 шт.)</th>
              <th class="num">Выгоднее</th>
              <th></th>
            </tr>
          </thead>
          <tbody>${interRows || '<tr><td colspan="5" class="muted">Заготовок пока нет.</td></tr>'}</tbody>
        </table>
      </div>
    `;
  }

  // ---- Вкладка: Расчёт заказа ----
  function renderCalcTab() {
    const D = state.catalog;
    const order = getOrder();
    if (!order.items.length) {
      return `<div class="card muted">Добавьте крафты в заказ справа, чтобы увидеть список нужных ресурсов и грошей.</div>`;
    }

    const { step1Rows, step2Rows, craftFeeTotal } = computeOrderMaterials(order);

    const step1Html = step1Rows.map(r => {
      const item = getItem(r.id);
      const isExp = !!order.expandedInters[r.id];
      const cls = r.excluded ? 'strike' : '';
      const mainRow = `
        <tr class="${cls}">
          <td>
            ${r.kind === 'inter' ? `<button class="expand-btn" data-expand-inter="${r.id}">${isExp ? '▾' : '▸'}</button>` : ''}
            <label style="cursor:pointer">
              <input type="checkbox" data-exclude-id="${r.id}" ${r.excluded ? '' : 'checked'}>
              ${esc(item?.name || r.id)}
            </label>
            ${r.surplus > 0 ? `<span class="muted">(+${r.surplus} в излишек)</span>` : ''}
          </td>
          <td class="num">${r.need}</td>
          <td class="num">${r.usedCust + r.usedStock} <span class="muted">(${r.usedCust}+${r.usedStock})</span></td>
          <td class="num"><strong>${r.missing}</strong></td>
        </tr>
      `;
      let subHtml = '';
      if (r.kind === 'inter' && isExp) {
        subHtml = r.subItems.map(sub => `
          <tr class="sub-row ${r.missing === 0 || r.excluded ? 'strike' : ''}">
            <td>↳ ${esc(getItem(sub.id)?.name || sub.id)} <span class="muted">(${sub.perCraft}/крафт × ${r.crafts})</span></td>
            <td class="num">${sub.qty}</td>
            <td class="num">—</td>
            <td class="num">—</td>
          </tr>
        `).join('');
      }
      return mainRow + subHtml;
    }).join('');

    const step2Html = step2Rows.map(r => `
      <tr>
        <td>${esc(matsMap[r.id]?.name || r.id)}</td>
        <td class="num">${r.need}</td>
        <td class="num">${r.usedCust + r.usedStock} <span class="muted">(${r.usedCust}+${r.usedStock})</span></td>
        <td class="num"><strong class="${r.toBuy > 0 ? 'bad' : 'good'}">${r.toBuy}</strong></td>
      </tr>
    `).join('');

    const relevantIds = [...new Set([...step1Rows.map(r => r.id), ...step2Rows.map(r => r.id)])];

    const custInputs = relevantIds.map(id => `
      <tr>
        <td>${esc(getItem(id)?.name || id)}</td>
        <td class="num">
          <input type="number" min="0" class="qty-input" data-cust-mat="${id}"
            value="${order.custMats[id] || 0}" ${order.custAll ? 'disabled' : ''}>
        </td>
      </tr>
    `).join('');

    const stockInputs = [...D.intermediates, ...D.materials].map(item => `
      <tr>
        <td>${esc(item.name)} <span class="muted">${interMap[item.id] ? '(загот.)' : ''}</span></td>
        <td class="num">
          <input type="number" min="0" class="qty-input" data-stock-id="${item.id}" value="${state.warehouse[item.id] || 0}">
        </td>
      </tr>
    `).join('');

    return `
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <h3 style="margin:0">1. Ресурсы и заготовки по порядку</h3>
          ${order.stockDelta
            ? `<button class="btn btn-secondary btn-sm" id="undoStockBtn">Отменить списание со склада</button>`
            : `<button class="btn btn-sm" id="execStockBtn">Заказ выполнен (списать со склада)</button>`}
        </div>
        <p style="margin:0 0 10px">Стоимость создания в грошах: <strong>${fmt(craftFeeTotal)} ${esc(D.currency)}</strong></p>
        <table>
          <thead>
            <tr>
              <th>Ресурс (галка = учитывать)</th>
              <th class="num">Всего</th>
              <th class="num">Есть (зак.+скл.)</th>
              <th class="num">Сделать / докупить</th>
            </tr>
          </thead>
          <tbody>${step1Html || '<tr><td colspan="4" class="muted">Ресурсы не требуются.</td></tr>'}</tbody>
        </table>
      </div>

      <div class="card">
        <h3>2. Итого по исходным ресурсам</h3>
        <table>
          <thead>
            <tr>
              <th>Ресурс</th>
              <th class="num">Всего нужно</th>
              <th class="num">Есть (зак.+скл.)</th>
              <th class="num">Докупить</th>
            </tr>
          </thead>
          <tbody>${step2Html || '<tr><td colspan="4" class="muted">Исходные ресурсы не требуются.</td></tr>'}</tbody>
        </table>
      </div>

      <div class="two-cols">
        <div class="card">
          <h3>Ресурсы от заказчика</h3>
          ${order.custAll ? '<p class="muted">Включён режим «Всё сырьё от заказчика».</p>' : ''}
          <table><tbody>${custInputs || '<tr><td class="muted">Нет ресурсов в заказе.</td></tr>'}</tbody></table>
        </div>
        <div class="card">
          <h3>Мой склад</h3>
          <table><tbody>${stockInputs}</tbody></table>
        </div>
      </div>
    `;
  }

  // ---- Вкладка: Журнал ----
  function renderJournalTab() {
    const D = state.catalog;
    const now = Date.now();
    const filtered = state.journal.filter(entry => {
      if (state.journalRange === 'week') return now - entry.ts <= 7 * 86400000;
      if (state.journalRange === 'month') return now - entry.ts <= 30 * 86400000;
      return true;
    });

    const sumTotal = filtered.reduce((s, e) => s + e.total, 0);
    const sumLabor = filtered.reduce((s, e) => s + e.labor, 0);

    const rows = filtered.slice().reverse().map(e => `
      <tr>
        <td>${new Date(e.ts).toLocaleDateString('ru-RU')}</td>
        <td><strong>${esc(e.orderName)}</strong><div class="muted">${esc(e.summary || '')}</div></td>
        <td>${esc(e.note || '')}</td>
        <td class="num">${fmt(e.labor)} ${esc(D.currency)}</td>
        <td class="num"><strong>${fmt(e.total)} ${esc(D.currency)}</strong></td>
        <td class="num"><button class="btn btn-ghost btn-sm" data-del-journal="${e.id}">✕</button></td>
      </tr>
    `).join('');

    return `
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
          <div>
            <button class="pill ${state.journalRange === 'week' ? 'active' : ''}" data-jrange="week">Неделя</button>
            <button class="pill ${state.journalRange === 'month' ? 'active' : ''}" data-jrange="month">Месяц</button>
            <button class="pill ${state.journalRange === 'all' ? 'active' : ''}" data-jrange="all">Всё время</button>
          </div>
          <div>
            Выручка: <strong>${fmt(sumTotal)} ${esc(D.currency)}</strong> ·
            Работа: <strong class="good">${fmt(sumLabor)} ${esc(D.currency)}</strong>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Дата</th>
              <th>Заказ</th>
              <th>Заметка</th>
              <th class="num">Работа</th>
              <th class="num">Сумма</th>
              <th></th>
            </tr>
          </thead>
          <tbody>${rows || '<tr><td colspan="6" class="muted">Журнал пока пуст.</td></tr>'}</tbody>
        </table>
      </div>
    `;
  }

  // ---- Вкладка: Данные ----
  function renderDataTab() {
    return `
      <div class="card">
        <h3>Сохранение значений на GitHub</h3>
        <p class="muted">Всё, что вы ввели, сохраняется в браузере автоматически. Чтобы перенести ваши крафты, ресурсы и цены на сайт для всех — нажмите <strong>«Скачать data.js»</strong> и загрузите файл в репозиторий на GitHub (с заменой).</p>
        <div class="actions-row">
          <button class="btn" id="downloadDataJsBtn">Скачать data.js</button>
          <button class="btn btn-secondary" id="exportJsonBtn">Экспортировать JSON (резерв)</button>
          <label class="btn btn-secondary" style="cursor:pointer">
            Импортировать JSON
            <input type="file" id="importJsonInput" accept=".json" hidden>
          </label>
        </div>
      </div>

      <div class="card">
        <h3>Очистка и сброс</h3>
        <div class="actions-row">
          <button class="btn btn-danger" id="clearCatalogBtn">Очистить каталог (начать с нуля)</button>
          <button class="btn btn-secondary" id="resetDataBtn">Сбросить к data.js с сервера</button>
        </div>
      </div>
    `;
  }

  // ---- Боковая панель: Заказы ----
  function renderOrderSidebar() {
    const D = state.catalog;
    const order = getOrder();
    const pricing = computeOrderPricing(order);

    const orderOptions = state.orders.map(o =>
      `<option value="${o.id}" ${o.id === order.id ? 'selected' : ''}>${esc(o.name)} (${o.items.length})</option>`
    ).join('');

    const itemsHtml = order.items.map(entry => {
      const r = recipesMap[entry.id];
      if (!r) return '';
      return `
        <div class="order-item-row">
          <div>
            <div>${esc(r.name)}</div>
            <div class="muted">${fmt(unitSellPrice(r))} ${esc(D.currency)}/шт.</div>
          </div>
          <div class="qty-box">
            <button class="btn btn-ghost btn-sm" data-ord-dec="${r.id}">−</button>
            <input type="number" min="1" class="qty-input-sm" data-ord-qty="${r.id}" value="${entry.qty}">
            <button class="btn btn-ghost btn-sm" data-ord-inc="${r.id}">+</button>
            <button class="btn btn-ghost btn-sm" data-ord-rem="${r.id}">✕</button>
          </div>
        </div>
      `;
    }).join('');

    document.getElementById('orderSidebar').innerHTML = `
      <div class="order-head">
        <select id="orderSelect">${orderOptions}</select>
        <button class="btn btn-sm" id="newOrderBtn">+ Новый</button>
      </div>

      <div class="form-grid">
        <div class="field">
          <label>Название</label>
          <input type="text" id="ordName" value="${esc(order.name)}">
        </div>
        <div class="field">
          <label>Срок</label>
          <input type="text" id="ordDeadline" placeholder="например: завтра" value="${esc(order.deadline)}">
        </div>
        <div class="field">
          <label>Оплата</label>
          <select id="ordPayStatus">
            <option value="unpaid" ${order.payStatus === 'unpaid' ? 'selected' : ''}>Не оплачено</option>
            <option value="prepaid" ${order.payStatus === 'prepaid' ? 'selected' : ''}>Предоплата</option>
            <option value="paid" ${order.payStatus === 'paid' ? 'selected' : ''}>Оплачено</option>
          </select>
        </div>
        <div class="field">
          <label>Внесено, ${esc(D.currency)}</label>
          <input type="number" min="0" id="ordPaidAmount" value="${order.paidAmount || 0}">
        </div>
        <div class="field full">
          <label>Подпись / заметка</label>
          <input type="text" id="ordNote" placeholder="Имя клиента или детали" value="${esc(order.note)}">
        </div>
      </div>

      <div class="checks-row">
        <label><input type="checkbox" id="ordCustAll" ${order.custAll ? 'checked' : ''}> Все ресурсы от заказчика</label>
        <label><input type="checkbox" id="ordDelivered" ${order.delivered ? 'checked' : ''}> Отдан заказчику (в журнал)</label>
      </div>

      <div class="order-items">
        ${itemsHtml || '<div class="muted">Список заказа пуст. Нажмите + на нужном крафте.</div>'}
      </div>

      <div class="price-box">
        <div class="price-row"><span>Стоимость крафта + ресурсов:</span><span>${fmt(pricing.costSum)} ${esc(D.currency)}</span></div>
        <div class="price-row"><span>Работа (${state.markup}%):</span><span>${fmt(pricing.laborSum)} ${esc(D.currency)}</span></div>
        ${pricing.custDiscount > 0 ? `<div class="price-row good"><span>Ресурсы заказчика:</span><span>−${fmt(pricing.custDiscount)} ${esc(D.currency)}</span></div>` : ''}
        <div class="price-row price-total">
          <span>Цена:</span>
          <span>
            <input type="number" min="0" step="0.1" id="ordCustomPrice" class="qty-input" style="width:90px"
              placeholder="${fmt(pricing.calculatedPrice)}"
              value="${order.customPrice !== null && order.customPrice !== '' ? order.customPrice : ''}">
            ${esc(D.currency)}
            ${order.customPrice !== null && order.customPrice !== '' ? `<button class="btn btn-ghost btn-sm" id="resetPriceBtn" title="Сбросить">↺</button>` : ''}
          </span>
        </div>
      </div>

      <div class="actions-row">
        <button class="btn btn-sm" id="copyOrderBtn">Скопировать</button>
        <button class="btn btn-secondary btn-sm" id="clearOrderBtn">Очистить</button>
        <button class="btn btn-danger btn-sm" id="deleteOrderBtn">Удалить</button>
      </div>
    `;
  }

  function renderMain() {
    renderTopBar();
    document.querySelectorAll('#mainTabs .tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === state.activeTab);
    });
    const content = document.getElementById('tabContent');
    if (state.activeTab === 'recipes') content.innerHTML = renderRecipesTab();
    else if (state.activeTab === 'prices') content.innerHTML = renderPricesTab();
    else if (state.activeTab === 'calc') content.innerHTML = renderCalcTab();
    else if (state.activeTab === 'journal') content.innerHTML = renderJournalTab();
    else if (state.activeTab === 'data') content.innerHTML = renderDataTab();
    renderOrderSidebar();
  }

  function findOrCreateResourceByName(rawName) {
    const name = rawName.trim();
    if (!name) return null;
    const lower = name.toLowerCase();
    const existingMat = state.catalog.materials.find(m => m.name.toLowerCase() === lower);
    if (existingMat) return existingMat.id;
    const existingInter = state.catalog.intermediates.find(i => i.name.toLowerCase() === lower);
    if (existingInter) return existingInter.id;
    const existingRec = state.catalog.recipes.find(r => r.name.toLowerCase() === lower);
    if (existingRec) return existingRec.id;

    const id = 'mat_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5);
    state.catalog.materials.push({ id, name, defaultPrice: 0 });
    state.prices[id] = 0;
    rebuildMaps();
    return id;
  }

  function addNewMaterialFromTab() {
    const nameEl = document.getElementById('newMatName');
    const priceEl = document.getElementById('newMatPrice');
    if (!nameEl || !priceEl) return;
    const name = nameEl.value.trim();
    if (!name) return alert('Введите название ресурса.');
    const price = Math.max(0, Number(priceEl.value) || 0);
    const id = 'mat_' + Date.now();
    state.catalog.materials.push({ id, name, defaultPrice: price });
    state.prices[id] = price;
    rebuildMaps(); save(); renderMain();
    document.getElementById('newMatName')?.focus();
  }

  // ---- Модалка редактирования крафта / заготовки ----
  let modalState = null;

  function ingredientSelectHtml(selectedId, excludeId) {
    const D = state.catalog;
    const opts = [
      ...D.materials.map(m => ({ id: m.id, label: m.name })),
      ...D.intermediates.filter(i => i.id !== excludeId).map(i => ({ id: i.id, label: `${i.name} (загот.)` })),
      ...D.recipes.filter(r => r.id !== excludeId).map(r => ({ id: r.id, label: `${r.name} (крафт)` }))
    ];
    return opts.map(o => `<option value="${o.id}" ${o.id === selectedId ? 'selected' : ''}>${esc(o.label)}</option>`).join('');
  }

  function renderItemModal() {
    const D = state.catalog;
    const m = modalState;
    document.getElementById('itemModalTitle').textContent = m.isNew
      ? (m.kind === 'recipe' ? 'Новый крафт' : 'Новая заготовка')
      : `Редактировать: ${m.data.name}`;

    const craftOpts = D.crafts.map(c =>
      `<option value="${c.id}" ${c.id === m.data.craft ? 'selected' : ''}>${esc(c.name)}</option>`
    ).join('');

    const ingRows = m.data.ingredients.map((ing, idx) => `
      <div class="editor-row">
        <select data-m-ing-id="${idx}">${ingredientSelectHtml(ing.id, m.data.id)}</select>
        <input type="number" min="0.01" step="1" class="qty-input" data-m-ing-qty="${idx}" value="${ing.qty}">
        <button class="btn btn-ghost btn-sm" data-m-ing-del="${idx}">✕</button>
      </div>
    `).join('');

    const statRows = (m.data.stats || []).map((st, idx) => `
      <div class="editor-row">
        <input type="text" placeholder="Параметр (напр. Урон)" data-m-st-k="${idx}" value="${esc(st.k)}">
        <input type="text" placeholder="Значение" data-m-st-v="${idx}" value="${esc(st.v)}">
        <button class="btn btn-ghost btn-sm" data-m-st-del="${idx}">✕</button>
      </div>
    `).join('');

    document.getElementById('itemModalBody').innerHTML = `
      <div class="form-grid">
        <div class="field full">
          <label>Название</label>
          <input type="text" id="mName" value="${esc(m.data.name)}">
        </div>
        ${m.kind === 'recipe' ? `
          <div class="field">
            <label>Ремесло / категория</label>
            <select id="mCraft">${craftOpts}</select>
          </div>
          <div class="field">
            <label>Вид (напр. Оружие)</label>
            <input type="text" id="mType" value="${esc(m.data.type)}">
          </div>
          <div class="field">
            <label>Группа (раздел)</label>
            <input type="text" id="mGroup" value="${esc(m.data.group)}">
          </div>
        ` : `
          <div class="field">
            <label>Цена на рынке, ${esc(D.currency)}</label>
            <input type="number" min="0" step="0.1" id="mMarketPrice" value="${m.data.marketPrice ?? 0}">
          </div>
        `}
        <div class="field">
          <label>Выход за крафт (шт.)</label>
          <input type="number" min="1" step="1" id="mOutputQty" value="${m.data.outputQty || 1}">
        </div>
        <div class="field full">
          <label>Стоимость создания в грошах (за 1 крафт, ${esc(D.currency)})</label>
          <input type="number" min="0" step="0.1" id="mCraftFee" value="${m.data.craftFee || 0}">
        </div>
      </div>

      <div style="margin-top:8px">
        <div style="display:flex; justify-content:space-between; align-items:center">
          <strong>Нужные ресурсы (на 1 крафт)</strong>
          <button class="btn btn-secondary btn-sm" id="mAddIngBtn">+ Добавить ресурс</button>
        </div>
        <div class="editor-list">${ingRows || '<div class="muted">Ресурсы не выбраны.</div>'}</div>
      </div>

      ${m.kind === 'recipe' ? `
        <div style="margin-top:10px">
          <div style="display:flex; justify-content:space-between; align-items:center">
            <strong>Характеристики (необязательно)</strong>
            <button class="btn btn-secondary btn-sm" id="mAddStatBtn">+ Добавить свойство</button>
          </div>
          <div class="editor-list">${statRows || '<div class="muted">Нет характеристик.</div>'}</div>
        </div>
      ` : ''}

      <div class="actions-row" style="margin-top:14px; justify-content:space-between">
        <div>${!m.isNew ? `<button class="btn btn-danger" id="mDeleteBtn">Удалить</button>` : ''}</div>
        <div class="actions-row">
          <button class="btn btn-secondary" id="mCancelBtn">Отмена</button>
          <button class="btn" id="mSaveBtn">Сохранить</button>
        </div>
      </div>
    `;
  }

  function openItemModal(kind, id = null) {
    const D = state.catalog;
    if (id) {
      const orig = kind === 'recipe' ? recipesMap[id] : interMap[id];
      if (!orig) return;
      modalState = {
        kind,
        isNew: false,
        data: {
          id: orig.id,
          name: orig.name,
          craft: orig.craft || (D.crafts[0]?.id || ''),
          type: orig.type || '',
          group: orig.group || '',
          outputQty: orig.outputQty || 1,
          craftFee: orig.craftFee || 0,
          marketPrice: state.marketPrices[orig.id] ?? 0,
          ingredients: clone(orig.ingredients || []),
          stats: Object.entries(orig.stats || {}).map(([k, v]) => ({ k, v }))
        }
      };
    } else {
      modalState = {
        kind,
        isNew: true,
        data: {
          id: (kind === 'recipe' ? 'rec_' : 'int_') + Date.now(),
          name: '',
          craft: state.activeCraft !== 'all' ? state.activeCraft : (D.crafts[0]?.id || ''),
          type: state.filterType !== 'all' ? state.filterType : 'Прочее',
          group: 'Общее',
          outputQty: 1,
          craftFee: 0,
          marketPrice: 0,
          ingredients: [],
          stats: []
        }
      };
    }
    renderItemModal();
    document.getElementById('itemModal').classList.remove('hidden');
  }

  function syncModalFields() {
    const m = modalState;
    if (!m) return;
    m.data.name = document.getElementById('mName').value;
    if (m.kind === 'recipe') {
      m.data.craft = document.getElementById('mCraft').value;
      m.data.type = document.getElementById('mType').value;
      m.data.group = document.getElementById('mGroup').value;
    } else {
      m.data.marketPrice = Number(document.getElementById('mMarketPrice').value) || 0;
    }
    m.data.outputQty = Math.max(1, parseInt(document.getElementById('mOutputQty').value, 10) || 1);
    m.data.craftFee = Math.max(0, Number(document.getElementById('mCraftFee').value) || 0);
  }

  const itemModal = document.getElementById('itemModal');
  itemModal.addEventListener('click', e => {
    if (e.target.id === 'itemModal' || e.target.id === 'closeItemModalBtn' || e.target.id === 'mCancelBtn') {
      itemModal.classList.add('hidden');
      return;
    }
    if (!modalState) return;
    syncModalFields();

    if (e.target.id === 'mAddIngBtn') {
      const firstId = state.catalog.materials[0]?.id || state.catalog.intermediates[0]?.id;
      if (!firstId) {
        const name = prompt('Введите название нового ресурса:');
        if (!name || !name.trim()) return;
        const newId = findOrCreateResourceByName(name);
        modalState.data.ingredients.push({ id: newId, qty: 1 });
      } else {
        modalState.data.ingredients.push({ id: firstId, qty: 1 });
      }
      renderItemModal();
      return;
    }
    if (e.target.dataset.mIngDel !== undefined) {
      modalState.data.ingredients.splice(Number(e.target.dataset.mIngDel), 1);
      renderItemModal();
      return;
    }
    if (e.target.id === 'mAddStatBtn') {
      modalState.data.stats.push({ k: '', v: '' });
      renderItemModal();
      return;
    }
    if (e.target.dataset.mStDel !== undefined) {
      modalState.data.stats.splice(Number(e.target.dataset.mStDel), 1);
      renderItemModal();
      return;
    }
    if (e.target.id === 'mDeleteBtn') {
      if (!confirm(`Удалить «${modalState.data.name}»?`)) return;
      if (modalState.kind === 'recipe') {
        state.catalog.recipes = state.catalog.recipes.filter(r => r.id !== modalState.data.id);
      } else {
        state.catalog.intermediates = state.catalog.intermediates.filter(i => i.id !== modalState.data.id);
      }
      rebuildMaps(); save();
      itemModal.classList.add('hidden');
      renderMain();
      return;
    }
    if (e.target.id === 'mSaveBtn') {
      const d = modalState.data;
      if (!d.name.trim()) return alert('Введите название.');
      const cleanIngs = d.ingredients.filter(i => i.id && i.qty > 0).map(i => ({ id: i.id, qty: Number(i.qty) }));

      if (modalState.kind === 'recipe') {
        const statsObj = {};
        d.stats.forEach(s => { if (s.k.trim()) statsObj[s.k.trim()] = s.v; });
        const obj = {
          id: d.id,
          name: d.name.trim(),
          craft: d.craft,
          type: d.type.trim() || 'Прочее',
          group: d.group.trim() || 'Общее',
          outputQty: d.outputQty,
          craftFee: d.craftFee,
          manualUnitCost: null,
          ingredients: cleanIngs,
          stats: statsObj
        };
        const idx = state.catalog.recipes.findIndex(r => r.id === obj.id);
        if (idx >= 0) state.catalog.recipes[idx] = obj;
        else state.catalog.recipes.push(obj);
      } else {
        const obj = {
          id: d.id,
          name: d.name.trim(),
          outputQty: d.outputQty,
          craftFee: d.craftFee,
          manualUnitCost: null,
          defaultMarketPrice: d.marketPrice,
          ingredients: cleanIngs
        };
        state.marketPrices[obj.id] = d.marketPrice;
        const idx = state.catalog.intermediates.findIndex(i => i.id === obj.id);
        if (idx >= 0) state.catalog.intermediates[idx] = obj;
        else state.catalog.intermediates.push(obj);
      }

      rebuildMaps(); save();
      itemModal.classList.add('hidden');
      renderMain();
    }
  });

  itemModal.addEventListener('change', e => {
    if (!modalState) return;
    if (e.target.dataset.mIngId !== undefined) {
      modalState.data.ingredients[Number(e.target.dataset.mIngId)].id = e.target.value;
    }
    if (e.target.dataset.mIngQty !== undefined) {
      modalState.data.ingredients[Number(e.target.dataset.mIngQty)].qty = Math.max(0.01, Number(e.target.value) || 1);
    }
    if (e.target.dataset.mStK !== undefined) {
      modalState.data.stats[Number(e.target.dataset.mStK)].k = e.target.value;
    }
    if (e.target.dataset.mStV !== undefined) {
      modalState.data.stats[Number(e.target.dataset.mStV)].v = e.target.value;
    }
  });

  // ---- События страницы ----
  document.getElementById('craftsBar').addEventListener('click', e => {
    if (e.target.id === 'addCraftPill') {
      const name = prompt('Название нового ремесла / категории:');
      if (!name || !name.trim()) return;
      const id = 'cr_' + Date.now();
      state.catalog.crafts.push({ id, name: name.trim() });
      state.activeCraft = id;
      rebuildMaps(); save(); renderMain();
      return;
    }
    const btn = e.target.closest('[data-craft]');
    if (!btn) return;
    state.activeCraft = btn.dataset.craft;
    save(); renderMain();
  });

  document.getElementById('mainTabs').addEventListener('click', e => {
    const btn = e.target.closest('[data-tab]');
    if (!btn) return;
    state.activeTab = btn.dataset.tab;
    save(); renderMain();
  });

  document.getElementById('searchInput').addEventListener('input', e => {
    state.search = e.target.value;
    save();
    if (state.activeTab === 'recipes') {
      document.getElementById('tabContent').innerHTML = renderRecipesTab();
    }
  });

  document.getElementById('typeFilter').addEventListener('change', e => {
    state.filterType = e.target.value;
    save(); renderMain();
  });

  document.getElementById('sortSelect').addEventListener('change', e => {
    state.sortBy = e.target.value;
    save(); renderMain();
  });

  document.getElementById('toggleGroupsBtn').addEventListener('click', () => {
    state.allCollapsed = !state.allCollapsed;
    const groups = [...new Set(state.catalog.recipes.map(r => r.group || 'Без группы'))];
    groups.forEach(g => { state.collapsedGroups[g] = state.allCollapsed; });
    save(); renderMain();
  });

  document.getElementById('newRecipeBtn').addEventListener('click', () => openItemModal('recipe'));

  const tabContent = document.getElementById('tabContent');

  function confirmInlineResource(recipeId) {
    const nameInput = document.getElementById('inlineResName');
    const qtyInput = document.getElementById('inlineResQty');
    if (!nameInput || !qtyInput) return;
    const resId = findOrCreateResourceByName(nameInput.value);
    if (!resId) return alert('Введите название ресурса.');
    const qty = Math.max(0.01, Number(qtyInput.value) || 1);
    const r = state.catalog.recipes.find(x => x.id === recipeId);
    if (r) {
      const existing = r.ingredients.find(i => i.id === resId);
      if (existing) existing.qty += qty;
      else r.ingredients.push({ id: resId, qty });
      inlineAddFor = null;
      rebuildMaps(); save(); renderMain();
    }
  }

  tabContent.addEventListener('click', e => {
    const openRes = e.target.closest('[data-open-res]');
    if (openRes) {
      inlineAddFor = openRes.dataset.openRes;
      renderMain();
      document.getElementById('inlineResName')?.focus();
      return;
    }

    if (e.target.hasAttribute('data-cancel-res')) {
      inlineAddFor = null;
      renderMain();
      return;
    }

    const confirmRes = e.target.closest('[data-confirm-res]');
    if (confirmRes) {
      confirmInlineResource(confirmRes.dataset.confirmRes);
      return;
    }

    const delIng = e.target.closest('[data-del-ing]');
    if (delIng) {
      const [recId, idx] = delIng.dataset.delIng.split(':');
      const r = state.catalog.recipes.find(x => x.id === recId);
      if (r) {
        r.ingredients.splice(Number(idx), 1);
        rebuildMaps(); save(); renderMain();
      }
      return;
    }

    const addBtn = e.target.closest('[data-add-recipe]');
    if (addBtn) {
      const id = addBtn.dataset.addRecipe;
      const order = getOrder();
      const existing = order.items.find(i => i.id === id);
      if (existing) existing.qty += 1;
      else order.items.push({ id, qty: 1 });
      save(); renderOrderSidebar();
      return;
    }

    const editRec = e.target.closest('[data-edit-recipe]');
    if (editRec) { openItemModal('recipe', editRec.dataset.editRecipe); return; }

    const editInt = e.target.closest('[data-edit-inter]');
    if (editInt) { openItemModal('inter', editInt.dataset.editInter); return; }

    if (e.target.id === 'newInterBtn') { openItemModal('inter'); return; }

    if (e.target.id === 'addMatBtn') {
      addNewMaterialFromTab();
      return;
    }

    if (e.target.id === 'clearMatsBtn') {
      if (!confirm('Очистить весь список исходного сырья?')) return;
      const matIds = new Set(state.catalog.materials.map(m => m.id));
      state.catalog.materials = [];
      state.prices = {};
      state.catalog.recipes.forEach(r => { r.ingredients = (r.ingredients || []).filter(i => !matIds.has(i.id)); });
      state.catalog.intermediates.forEach(i => { i.ingredients = (i.ingredients || []).filter(x => !matIds.has(x.id)); });
      rebuildMaps(); save(); renderMain();
      return;
    }

    const delMat = e.target.closest('[data-del-mat]');
    if (delMat) {
      const id = delMat.dataset.delMat;
      if (!confirm(`Удалить ресурс «${matsMap[id]?.name || id}»?`)) return;
      state.catalog.materials = state.catalog.materials.filter(m => m.id !== id);
      delete state.prices[id];
      state.catalog.recipes.forEach(r => { r.ingredients = (r.ingredients || []).filter(i => i.id !== id); });
      state.catalog.intermediates.forEach(i => { i.ingredients = (i.ingredients || []).filter(x => x.id !== id); });
      rebuildMaps(); save(); renderMain();
      return;
    }

    const grp = e.target.closest('[data-group]');
    if (grp) {
      const g = grp.dataset.group;
      state.collapsedGroups[g] = !state.collapsedGroups[g];
      save(); renderMain();
      return;
    }

    const exp = e.target.closest('[data-expand-inter]');
    if (exp) {
      const order = getOrder();
      const id = exp.dataset.expandInter;
      order.expandedInters[id] = !order.expandedInters[id];
      save(); renderMain();
      return;
    }

    if (e.target.id === 'execStockBtn') {
      const order = getOrder();
      const { step1Rows, step2Rows } = computeOrderMaterials(order);
      const delta = {};
      step1Rows.forEach(r => {
        if (r.kind === 'inter') {
          if (r.usedStock > 0) delta[r.id] = (delta[r.id] || 0) - r.usedStock;
          if (r.surplus > 0) delta[r.id] = (delta[r.id] || 0) + r.surplus;
        }
      });
      step2Rows.forEach(r => {
        if (r.usedStock > 0) delta[r.id] = (delta[r.id] || 0) - r.usedStock;
      });
      Object.entries(delta).forEach(([id, diff]) => {
        state.warehouse[id] = Math.max(0, (Number(state.warehouse[id]) || 0) + diff);
      });
      order.stockDelta = delta;
      save(); renderMain();
      return;
    }

    if (e.target.id === 'undoStockBtn') {
      const order = getOrder();
      if (order.stockDelta) {
        Object.entries(order.stockDelta).forEach(([id, diff]) => {
          state.warehouse[id] = Math.max(0, (Number(state.warehouse[id]) || 0) - diff);
        });
        order.stockDelta = null;
        save(); renderMain();
      }
      return;
    }

    const jr = e.target.closest('[data-jrange]');
    if (jr) { state.journalRange = jr.dataset.jrange; save(); renderMain(); return; }

    const delJ = e.target.closest('[data-del-journal]');
    if (delJ) {
      state.journal = state.journal.filter(j => j.id !== delJ.dataset.delJournal);
      save(); renderMain();
      return;
    }

    if (e.target.id === 'downloadDataJsBtn') {
      const exportCatalog = clone(state.catalog);
      exportCatalog.version = (Number(exportCatalog.version) || 1) + 1;
      exportCatalog.defaultMarkup = state.markup;
      exportCatalog.materials.forEach(m => { m.defaultPrice = state.prices[m.id] ?? m.defaultPrice ?? 0; });
      exportCatalog.intermediates.forEach(i => { i.defaultMarketPrice = state.marketPrices[i.id] ?? i.defaultMarketPrice ?? 0; });
      const blob = new Blob([`window.CRAFT_DATA = ${JSON.stringify(exportCatalog, null, 2)};\n`], { type: 'application/javascript' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'data.js';
      a.click();
      return;
    }

    if (e.target.id === 'exportJsonBtn') {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `craft-ledger-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      return;
    }

    if (e.target.id === 'clearCatalogBtn') {
      if (!confirm('Удалить все текущие рецепты, заготовки и ресурсы, чтобы заполнить с чистого листа?')) return;
      state.catalog.materials = [];
      state.catalog.intermediates = [];
      state.catalog.recipes = [];
      state.prices = {};
      state.marketPrices = {};
      state.warehouse = {};
      state.orders.forEach(o => { o.items = []; o.custMats = {}; o.excluded = {}; });
      rebuildMaps(); save(); renderMain();
      return;
    }

    if (e.target.id === 'resetDataBtn') {
      if (confirm('Сбросить всё к файлу data.js с сервера?')) {
        state = defaultState();
        rebuildMaps(); save(); renderMain();
      }
    }
  });

  tabContent.addEventListener('keydown', e => {
    if (e.key === 'Enter' && (e.target.id === 'inlineResName' || e.target.id === 'inlineResQty')) {
      e.preventDefault();
      if (inlineAddFor) confirmInlineResource(inlineAddFor);
    }
    if (e.key === 'Enter' && (e.target.id === 'newMatName' || e.target.id === 'newMatPrice')) {
      e.preventDefault();
      addNewMaterialFromTab();
    }
  });

  tabContent.addEventListener('change', e => {
    const order = getOrder();

    if (e.target.dataset.matName) {
      const m = state.catalog.materials.find(x => x.id === e.target.dataset.matName);
      const val = e.target.value.trim();
      if (m && val) {
        m.name = val;
        rebuildMaps(); save(); renderMain();
      } else {
        renderMain();
      }
      return;
    }
    if (e.target.dataset.rowFee) {
      const r = state.catalog.recipes.find(x => x.id === e.target.dataset.rowFee);
      if (r) {
        r.craftFee = Math.max(0, Number(e.target.value) || 0);
        r.manualUnitCost = null;
        rebuildMaps(); save(); renderMain();
      }
      return;
    }
    if (e.target.dataset.rowOutput) {
      const r = state.catalog.recipes.find(x => x.id === e.target.dataset.rowOutput);
      if (r) {
        r.outputQty = Math.max(1, parseInt(e.target.value, 10) || 1);
        rebuildMaps(); save(); renderMain();
      }
      return;
    }
    if (e.target.id === 'markupInput') {
      state.markup = Math.max(0, Number(e.target.value) || 0);
      save(); renderMain();
      return;
    }
    if (e.target.dataset.priceId) {
      state.prices[e.target.dataset.priceId] = Math.max(0, Number(e.target.value) || 0);
      save(); renderMain();
      return;
    }
    if (e.target.dataset.marketId) {
      state.marketPrices[e.target.dataset.marketId] = Math.max(0, Number(e.target.value) || 0);
      save(); renderMain();
      return;
    }
    if (e.target.dataset.excludeId) {
      order.excluded[e.target.dataset.excludeId] = !e.target.checked;
      save(); renderMain();
      return;
    }
    if (e.target.dataset.custMat) {
      order.custMats[e.target.dataset.custMat] = Math.max(0, Number(e.target.value) || 0);
      save(); renderMain();
      return;
    }
    if (e.target.dataset.stockId) {
      state.warehouse[e.target.dataset.stockId] = Math.max(0, Number(e.target.value) || 0);
      save(); renderMain();
      return;
    }
    if (e.target.id === 'importJsonInput' && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const imported = JSON.parse(ev.target.result);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(imported));
          state = loadState();
          rebuildMaps();
          renderMain();
        } catch {
          alert('Ошибка чтения JSON-файла.');
        }
      };
      reader.readAsText(e.target.files[0]);
    }
  });

  const tooltip = document.getElementById('tooltip');
  tabContent.addEventListener('mouseover', e => {
    const el = e.target.closest('[data-recipe-id]');
    if (!el) return;
    const r = recipesMap[el.dataset.recipeId];
    if (!r || !r.stats || !Object.keys(r.stats).length) return;
    const lines = Object.entries(r.stats).map(([k, v]) => `<div class="stat-line"><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`).join('');
    tooltip.innerHTML = `<div style="font-weight:700; color:var(--accent); margin-bottom:4px">${esc(r.name)}</div>${lines}`;
    tooltip.classList.remove('hidden');
  });
  tabContent.addEventListener('mousemove', e => {
    if (tooltip.classList.contains('hidden')) return;
    tooltip.style.left = (e.clientX + 14) + 'px';
    tooltip.style.top = (e.clientY + 14) + 'px';
  });
  tabContent.addEventListener('mouseout', e => {
    if (e.target.closest('[data-recipe-id]')) tooltip.classList.add('hidden');
  });

  const sidebar = document.getElementById('orderSidebar');

  sidebar.addEventListener('click', e => {
    const order = getOrder();
    if (e.target.id === 'newOrderBtn') {
      const o = makeOrder(state.orders.length + 1);
      state.orders.push(o);
      state.activeOrderId = o.id;
      save(); renderMain();
      return;
    }
    if (e.target.dataset.ordInc) {
      const item = order.items.find(i => i.id === e.target.dataset.ordInc);
      if (item) item.qty += 1;
      save(); renderMain();
      return;
    }
    if (e.target.dataset.ordDec) {
      const item = order.items.find(i => i.id === e.target.dataset.ordDec);
      if (item) {
        item.qty -= 1;
        if (item.qty <= 0) order.items = order.items.filter(i => i.id !== item.id);
      }
      save(); renderMain();
      return;
    }
    if (e.target.dataset.ordRem) {
      order.items = order.items.filter(i => i.id !== e.target.dataset.ordRem);
      save(); renderMain();
      return;
    }
    if (e.target.id === 'resetPriceBtn') {
      order.customPrice = null;
      save(); renderOrderSidebar();
      return;
    }
    if (e.target.id === 'clearOrderBtn') {
      order.items = [];
      order.custMats = {};
      order.excluded = {};
      order.customPrice = null;
      save(); renderMain();
      return;
    }
    if (e.target.id === 'deleteOrderBtn') {
      if (state.orders.length === 1) state.orders = [makeOrder(1)];
      else state.orders = state.orders.filter(o => o.id !== order.id);
      state.activeOrderId = state.orders[0].id;
      save(); renderMain();
      return;
    }
    if (e.target.id === 'copyOrderBtn') {
      const D = state.catalog;
      const p = computeOrderPricing(order);
      const lines = [
        `Заказ: ${order.name}`,
        order.deadline ? `Срок: ${order.deadline}` : '',
        ...order.items.map(i => `• ${recipesMap[i.id]?.name || i.id} ×${i.qty}`),
        `Итого: ${fmt(p.finalPrice)} ${D.currency}`,
        order.note ? `Заметка: ${order.note}` : ''
      ].filter(Boolean).join('\n');
      navigator.clipboard?.writeText(lines).then(() => alert('Заказ скопирован в буфер обмена!'));
    }
  });

  sidebar.addEventListener('change', e => {
    const order = getOrder();
    if (e.target.id === 'orderSelect') {
      state.activeOrderId = e.target.value;
      save(); renderMain();
      return;
    }
    if (e.target.id === 'ordName') order.name = e.target.value || 'Заказ';
    if (e.target.id === 'ordDeadline') order.deadline = e.target.value;
    if (e.target.id === 'ordPayStatus') order.payStatus = e.target.value;
    if (e.target.id === 'ordPaidAmount') order.paidAmount = Math.max(0, Number(e.target.value) || 0);
    if (e.target.id === 'ordNote') order.note = e.target.value;
    if (e.target.id === 'ordCustomPrice') {
      order.customPrice = e.target.value === '' ? null : Math.max(0, Number(e.target.value) || 0);
    }
    if (e.target.id === 'ordCustAll') {
      order.custAll = e.target.checked;
      save(); renderMain();
      return;
    }
    if (e.target.id === 'ordDelivered') {
      order.delivered = e.target.checked;
      if (order.delivered && !order.journalId && order.items.length) {
        const p = computeOrderPricing(order);
        const jid = 'j_' + Date.now();
        order.journalId = jid;
        state.journal.push({
          id: jid,
          ts: Date.now(),
          orderName: order.name,
          summary: order.items.map(i => `${recipesMap[i.id]?.name || i.id} ×${i.qty}`).join(', '),
          note: order.note,
          labor: p.laborSum,
          total: p.finalPrice
        });
      } else if (!order.delivered && order.journalId) {
        state.journal = state.journal.filter(j => j.id !== order.journalId);
        order.journalId = null;
      }
      save(); renderMain();
      return;
    }
    if (e.target.dataset.ordQty) {
      const item = order.items.find(i => i.id === e.target.dataset.ordQty);
      if (item) item.qty = Math.max(1, parseInt(e.target.value, 10) || 1);
      save(); renderMain();
      return;
    }
    save(); renderOrderSidebar();
  });

  document.getElementById('helpBtn').addEventListener('click', () => {
    document.getElementById('helpModal').classList.remove('hidden');
  });
  document.getElementById('closeHelpBtn').addEventListener('click', () => {
    document.getElementById('helpModal').classList.add('hidden');
  });
  document.getElementById('helpModal').addEventListener('click', e => {
    if (e.target.id === 'helpModal') e.target.classList.add('hidden');
  });

  const THEME_KEY = 'craft_theme';
  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.body.classList.toggle('dark', isDark);
    const btn = document.getElementById('themeBtn');
    if (btn) {
      btn.textContent = isDark ? '☀️ Пергамент' : '🌙 Тёмная';
      btn.title = isDark ? 'Включить светлую тему' : 'Включить тёмную тему';
    }
  }

  function initThemeToggle() {
    const topMain = document.querySelector('.topbar-main');
    const helpBtn = document.getElementById('helpBtn');
    if (topMain && helpBtn && !document.getElementById('themeBtn')) {
      const actions = document.createElement('div');
      actions.className = 'topbar-actions';
      const themeBtn = document.createElement('button');
      themeBtn.id = 'themeBtn';
      themeBtn.className = 'btn btn-ghost';
      themeBtn.type = 'button';
      helpBtn.parentNode.insertBefore(actions, helpBtn);
      actions.appendChild(themeBtn);
      actions.appendChild(helpBtn);
      themeBtn.addEventListener('click', () => {
        const next = document.body.classList.contains('dark') ? 'light' : 'dark';
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
      });
    }
    const savedTheme = localStorage.getItem(THEME_KEY) ||
      (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyTheme(savedTheme);
  }

  initThemeToggle();
  renderMain();
})();
