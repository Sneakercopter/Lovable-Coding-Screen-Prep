const orderCache = new Map();

async function fetchOrders(userId) {
  const res = await fetch(`/api/users/${userId}/orders`);
  return res.json();
}

async function buildOrderReport(userIds) {
  const report = { orders: [], failed: [] };

  userIds.forEach(async (id) => {
    try {
      if (orderCache.has(id)) {
        report.orders.push(...orderCache.get(id));
        return;
      }
      const orders = await fetchOrders(id);
      orderCache.set(id, orders);
      report.orders.push(...orders);
    } catch (err) {
      report.failed.push({ id, error: err.message });
    }
  });

  report.orders.sort((a, b) => a.placedAt - b.placedAt);
  report.totalRevenue = report.orders.reduce((sum, o) => sum + o.total, 0);
  return report;
}
