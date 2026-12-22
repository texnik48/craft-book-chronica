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