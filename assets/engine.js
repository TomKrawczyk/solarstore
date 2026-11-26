/* SolarStore — silnik zestawów falownik + magazyn (bez paneli PV). */
(function (root) {
  const r2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
  const all = (db) => db.products.concat(db.batteries);

  function byId(db, id) { return all(db).find(p => p.id === id) || null; }
  function setById(db, id) { return db.sets.find(s => s.id === id) || null; }
  function variantById(set, id) { return set ? (set.variants.find(v => v.id === id) || set.variants[0]) : null; }
  function todayISO() { return new Date().toISOString().slice(0, 10); }

  function validate(db, cfg) {
    const err = [];
    const set = setById(db, cfg.setId);
    if (!set) return ["Wybierz zestaw."];
    const v = variantById(set, cfg.variantId);
    if (!v) err.push("Wybierz pojemność magazynu.");
    const inv = byId(db, set.inverterId);
    const bat = v ? byId(db, v.batteryId) : null;
    if (inv && bat && inv.batteryType !== bat.voltage) {
      err.push(`Magazyn ${bat.brand} ${bat.model} (${bat.voltage}) nie współpracuje z falownikiem ${inv.brand} ${inv.model} (${inv.batteryType}).`);
    }
    if (cfg.ups && inv && !inv.backup) err.push(`Falownik ${inv.model} nie obsługuje zasilania awaryjnego.`);
    if (cfg.mode === "install" && cfg.ups !== true) err.push("Przy zakupie z montażem zasilanie awaryjne UPS jest obowiązkowe.");
    if (cfg.mode === "install" && inv && !inv.backup) err.push("Ten zestaw nie obsługuje backupu, więc nie może być sprzedany z montażem.");
    return err;
  }

  function calcSubsidy(db, cfg, netto) {
    const s = db.subsidies.find(x => x.id === cfg.subsidyId);
    if (!s) return { amount: 0, programId: null, eligible: false, reason: "Nie wybrano programu." };
    if (s.status !== "aktywny") return { amount: 0, programId: s.id, eligible: false, reason: `Program ${s.name} nie jest aktywny.` };
    const t = todayISO();
    if (s.start && t < s.start) return { amount: 0, programId: s.id, eligible: false, reason: `Program startuje ${s.start}.` };
    if (s.end && t > s.end) return { amount: 0, programId: s.id, eligible: false, reason: `Program zakończył się ${s.end}.` };
    if (s.requiresInstall && cfg.mode !== "install") return { amount: 0, programId: s.id, eligible: false, reason: "Program wymaga zakupu z montażem." };
    const _set = db.sets.find(x => x.id === cfg.setId);
    const _var = _set ? (_set.variants.find(v => v.id === cfg.variantId) || _set.variants[0]) : null;
    const _kwh = _var ? _var.kwh : 0;
    if (s.minKwh && _kwh < s.minKwh) return { amount: 0, programId: s.id, eligible: false, reason: `Program wymaga magazynu min. ${s.minKwh} kWh (wybrano ${_kwh} kWh).` };
    let amount = netto * (s.percent / 100);
    if (s.perKwh) amount = Math.min(amount, _kwh * s.perKwh);
    amount = Math.min(amount, s.maxAmount);
    return { amount: r2(amount), programId: s.id, eligible: true, reason: "" };
  }

  function compute(db, cfgIn) {
    const cfg = Object.assign({ mode: "install", ups: true, subsidyId: "d0" }, cfgIn);
    const k = db.rules;
    const set = setById(db, cfg.setId);
    if (!set) return { items: [], totals: { netto: 0, vat: 0, brutto: 0 }, subsidy: { amount: 0 }, savings: 0, payback: null, errors: ["Wybierz zestaw."] };
    const v = variantById(set, cfg.variantId);
    const inv = byId(db, set.inverterId);
    const bat = byId(db, v.batteryId);
    const items = [];
    const add = (name, unit, note) => items.push({ name, note: note || "", net: r2(unit), vat: r2(unit * k.vat / 100) });

    add(`${set.name} · ${v.kwh} kWh`, v.priceNet, `${inv.brand} ${inv.model} (${inv.kw} kW, ${inv.phases}-faz.) + ${bat.brand} ${bat.model}`);
    if (cfg.mode === "install") add("Okablowanie i zabezpieczenia AC/DC", k.wiring, "rozdzielnica, zabezpieczenia, przewody");
    if (cfg.ups) add("Zasilanie awaryjne (backup) + przełącznica", k.upsPrice, cfg.mode === "install" ? "obowiązkowe przy montażu" : "opcja");
    if (cfg.mode === "install") {
      add("Montaż i integracja z instalacją", k.installFee, "certyfikowany instalator");
      add("Uruchomienie i konfiguracja", k.commissioning, "pomiar i szkolenie");
      add("Transport", k.transport, "");
    }
    const netto = r2(items.reduce((a, i) => a + i.net, 0));
    const vat = r2(items.reduce((a, i) => a + i.vat, 0));
    const brutto = r2(netto + vat);
    const subsidy = calcSubsidy(db, cfg, netto);
    const afterSubsidy = r2(brutto - subsidy.amount);
    const savings = Math.round(bat.kwh / 10 * 3200);
    const payback = savings > 0 ? Math.round((afterSubsidy / savings) * 10) / 10 : null;
    return { items, totals: { netto, vat, brutto }, subsidy, afterSubsidy, savings, payback, set, variant: v, inverter: inv, battery: bat, errors: validate(db, cfg) };
  }

  const api = { compute, validate, calcSubsidy, byId, setById, variantById, todayISO };
  if (typeof module !== "undefined") module.exports = api;
  root.SolarEngine = api;
})(typeof window !== "undefined" ? window : globalThis);
