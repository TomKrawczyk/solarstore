/* Magazyn lokalny: koszyk, zapisane konfiguracje, zamówienia, nadpisania bazy */
const Store = {
  key: "solarstore_v1",
  load() {
    try { return JSON.parse(localStorage.getItem(this.key)) || {}; } catch (e) { return {}; }
  },
  save(data) { localStorage.setItem(this.key, JSON.stringify(data)); },
  get(name, fallback) { const d = this.load(); return d[name] !== undefined ? d[name] : fallback; },
  set(name, value) { const d = this.load(); d[name] = value; this.save(d); },
  addToCart(item) {
    const cart = this.get("cart", []);
    item.id = "c" + Date.now();
    cart.push(item); this.set("cart", cart); return cart;
  },
  removeFromCart(id) { this.set("cart", this.get("cart", []).filter(x => x.id !== id)); },
  clearCart() { this.set("cart", []); },
  addOrder(order) {
    const orders = this.get("orders", []);
    order.id = "ORD-" + new Date().getFullYear() + "-" + String(orders.length + 1).padStart(4, "0");
    order.created = new Date().toISOString();
    order.status = "nowe"; order.payment = "oczekuje";
    orders.push(order); this.set("orders", orders); return order;
  },
  getOrders() { return this.get("orders", []); },
  updateOrder(id, patch) {
    const orders = this.getOrders().map(o => o.id === id ? Object.assign({}, o, patch) : o);
    this.set("orders", orders); return orders;
  },
  overrides() { return this.get("overrides", {}); },
  setOverride(entity, id, patch) {
    const all = this.overrides(); all[entity] = all[entity] || {}; all[entity][id] = Object.assign({}, all[entity][id], patch);
    this.set("overrides", all);
  },
  addEntity(entity, record) {
    const all = this.get("custom", {}); all[entity] = all[entity] || []; all[entity].push(record); this.set("custom", all);
  },
  removeEntity(entity, id) {
    const all = this.get("custom", {}); all[entity] = (all[entity] || []).filter(r => r.id !== id); this.set("custom", all);
  },
  mergedDB(base) {
    const ov = this.overrides(), custom = this.get("custom", {});
    const merge = (list, name) => list.map(x => Object.assign({}, x, (ov[name] || {})[x.id] || {}))
      .concat(custom[name] || []);
    return Object.assign({}, base, {
      products: merge(base.products, "products"),
      kits: merge(base.kits, "kits"),
      subsidies: merge(base.subsidies, "subsidies")
    });
  }
};
if (typeof module !== "undefined") module.exports = Store;
