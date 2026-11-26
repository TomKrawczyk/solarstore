/* Wspólne elementy interfejsu */
const UI = {
  fmt(n) { return new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 0 }).format(Math.round(n)) + " zł"; },
  fmt2(n) { return new Intl.NumberFormat("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n) + " zł"; },
  db() { return Store.mergedDB(DB); },
  cartCount() { return Store.get("cart", []).length; },
  chrome(active) {
    const B = !!window.__BUNDLE;
    const links = B
      ? [["#home","Start"],["#konf","Konfigurator"],["#zestawy","Zestawy"]]
      : [["index.html","Start"],["konfigurator.html","Konfigurator"],["index.html#zestawy","Zestawy"],["dotacje.html","Dotacje"],["admin.html","Panel"]];
    const nav = links.map(([h,l]) => `<a href="${h}" style="${h===active?'color:#0a0f14;font-weight:600':''}">${l}</a>`).join("");
    let hdr = document.getElementById("hdr"); if (!hdr) { hdr = document.createElement("div"); hdr.id = "hdr"; document.body.prepend(hdr); }
    hdr.innerHTML = `<div class="promo">Dofinansowanie magazynów energii 2026 · <b>do 16 000 zł</b> · ceny online, bez oddzwaniania</div>
      <header class="top"><div class="wrap"><div class="topbar">
        <a class="brand" href="${B ? "#home" : "index.html"}"><i>4</i>SolarStore</a>
        <nav class="nav">${nav}</nav>
        <div class="top-actions">
          <span class="phone">+48 600 000 000</span>
          ${B ? "" : '<a class="btn sm line" href="koszyk.html">Koszyk (<span id="cartCount">' + this.cartCount() + '</span>)</a>'}
          <a class="btn sm green" href="${B ? "#konf" : "konfigurator.html"}">Konfiguruj</a>
        </div>
      </div></div></header>`;
    let ftr = document.getElementById("ftr"); if (!ftr) { ftr = document.createElement("div"); ftr.id = "ftr"; document.body.append(ftr); }
    if (ftr) ftr.innerHTML = `<footer class="site"><div class="wrap" style="display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap">
      <div><b>SolarStore</b> — konfigurator PV i magazynów energii. Ceny netto, VAT 23%, montaż z VAT 8%.</div>
      <div>Dane demonstracyjne · ${B ? "" : '<a href="admin.html" style="text-decoration:underline">panel administratora</a>'}</div></div></footer>`;
  },
  toast(msg, bad) {
    const t = document.createElement("div");
    t.textContent = msg;
    t.style.cssText = `position:fixed;left:50%;transform:translateX(-50%);bottom:26px;z-index:99;padding:13px 20px;border-radius:12px;font-size:14px;font-weight:600;color:#fff;background:${bad ? '#b91c1c' : '#166534'};box-shadow:0 10px 30px rgba(0,0,0,.2)`;
    document.body.append(t);
    setTimeout(() => t.remove(), 3200);
  },
  kitPrice(kit, mode, db) {
    const E = window.SolarEngine;
    const r = E.compute(db, {
      type: "pv_storage", mode, pvKwp: kit.pvKwp, panelId: kit.panelId, inverterId: kit.inverterId,
      storageId: kit.storageId, storageQty: kit.storageQty || 1, mountingId: "m1", phases: 3, ups: true
    });
    return r;
  }
};
