(function () {
  const db = Store.mergedDB(DB);
  db.sets.forEach(s => { s.inv = db.products.find(p => p.id === s.inverterId) || {}; s.bat = db.products.find(p => p.id === s.batteryId) || {}; });
  const price = (setId, variantId, mode) => SolarEngine.compute(db, { setId, variantId, mode, ups: mode === "install", subsidyId: "d0" });
  const el = id => document.getElementById(id);
  const pl = n => String(n).replace(".", ",");
  let brand = null;

  const sel = el("brandSel");
  sel.innerHTML = db.sets.map(s => `<option value="${s.id}">${s.brand} — od ${pl(s.variants[0].kw)} kW</option>`).join("");
  function pick(id) {
    brand = db.sets.find(s => s.id === id) || db.sets[0];
    el("kwh").min = 0; el("kwh").max = brand.variants.length - 1; el("kwh").value = 0;
    paint();
  }
  sel.addEventListener("change", () => pick(sel.value));
  pick(db.sets[0].id);

  function paint() {
    const v = brand.variants[+el("kwh").value] || brand.variants[0];
    const inv = db.products.find(p => p.id === (v.inverterId || brand.inverterId)) || {};
    const bat = db.products.find(p => p.id === v.batteryId) || {};
    const r = price(brand.id, v.id, "install");
    el("kwhVal").textContent = pl(v.kw);
    el("batAuto").textContent = "magazyn dobrany automatycznie: " + pl(v.kwh) + " kWh";
    el("setShort").textContent = brand.brand;
    el("setName").textContent = brand.name + " · " + pl(v.kwh) + " kWh";
    el("cardName").textContent = brand.name;
    el("cardSub").textContent = (inv.model || "") + " · " + pl(v.kw) + " kW · " + pl(v.kwh) + " kWh · backup w cenie";
    const net = r.items[0] ? r.items[0].net : 0;
    el("pNet").textContent = UI.fmt(net);
    el("pSrv").textContent = UI.fmt(r.totals.netto - net);
    el("pVat").textContent = UI.fmt(r.totals.vat);
    el("pSub").textContent = r.subsidy.amount ? "− " + UI.fmt(r.subsidy.amount) : "0 zł";
    el("pAfter").textContent = UI.fmt(r.afterSubsidy);
    Store.set("cfg", { setId: brand.id, variantId: v.id, mode: "install", ups: true, subsidyId: "d0" });
    el("goConf").href = window.__BUNDLE ? "#konf" : ("konfigurator.html?set=" + brand.id + "&variant=" + v.id);
  }
  el("kwh").addEventListener("input", paint);

  el("kits").innerHTML = db.sets.map(s => {
    const v = s.variants[0];
    const r = price(s.id, v.id, "install");
    return `<div class="kit"><div class="lbl">${s.brand}</div>
      <h3>${s.name}</h3>
      <div class="spec">${pl(v.kw)} kW · ${pl(v.kwh)} kWh · backup</div>
      <div class="price">${UI.fmt(r.afterSubsidy)}<small>po dotacji · brutto z montażem</small></div>
      <div class="row"><a class="btn sm" href="konfigurator.html?set=${s.id}">Konfiguruj</a></div></div>`;
  }).join("");
})();
