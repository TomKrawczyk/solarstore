/* SolarStore — sprzedaż magazynów z falownikiem, BEZ paneli PV. Ceny netto PLN. */
const DB = {
  rules: { installFee: 8500, commissioning: 1500, transport: 600, upsPrice: 2800, wiring: 2400, wiring: 2400, vat: 23 },
  products: [
    { id: "i1", type: "inverter", brand: "Deye", model: "SUN-5K-SG03LP1", kw: 5, phases: 1, batteryType: "LV", backup: true, priceNet: 4300, active: true },
    { id: "i2", type: "inverter", brand: "Deye", model: "SUN-8K-SG04LP3", kw: 8, phases: 3, batteryType: "LV", backup: true, priceNet: 6200, active: true },
    { id: "i3", type: "inverter", brand: "Fox ESS", model: "H5-5.0", kw: 5, phases: 1, batteryType: "LV", backup: true, priceNet: 4900, active: true },
    { id: "i4", type: "inverter", brand: "Sigen", model: "SigenStor 5.0", kw: 5, phases: 3, batteryType: "HV", backup: true, priceNet: 7300, active: true },
    { id: "i5", type: "inverter", brand: "GoodWe", model: "GW5000-ET", kw: 5, phases: 3, batteryType: "HV", backup: true, priceNet: 5600, active: true },
    { id: "i6", type: "inverter", brand: "Huawei", model: "SUN2000-5KTL-L1", kw: 5, phases: 1, batteryType: "HV", backup: true, priceNet: 5100, active: true }
  ],
  batteries: [
    { id: "b1", brand: "Felicity", model: "FLA 5.12", kwh: 5.12, voltage: "LV", priceNet: 6100, active: true },
    { id: "b2", brand: "Felicity", model: "FLA 11.7", kwh: 11.7, voltage: "LV", priceNet: 11800, active: true },
    { id: "b3", brand: "Felicity", model: "FLA 15.36", kwh: 15.36, voltage: "LV", priceNet: 15400, active: true },
    { id: "b4", brand: "Fox ESS", model: "ECS 10.24", kwh: 10.24, voltage: "LV", priceNet: 14200, active: true },
    { id: "b5", brand: "Fox ESS", model: "ECS 15.36", kwh: 15.36, voltage: "LV", priceNet: 19600, active: true },
    { id: "b6", brand: "Sigen", model: "Sigen Battery 10", kwh: 10, voltage: "HV", priceNet: 17600, active: true },
    { id: "b7", brand: "Sigen", model: "Sigen Battery 15", kwh: 15, voltage: "HV", priceNet: 24900, active: true },
    { id: "b8", brand: "GoodWe", model: "Lynx Home U 10.2", kwh: 10.2, voltage: "HV", priceNet: 15900, active: true },
    { id: "b9", brand: "Huawei", model: "LUNA2000-10-S0", kwh: 10, voltage: "HV", priceNet: 18400, active: true },
    { id: "b10", brand: "Huawei", model: "LUNA2000-15-S0", kwh: 15, voltage: "HV", priceNet: 25600, active: true }
  ],
  sets: [],
  kits: [],
  subsidies: []
};

DB.sets = [
  { id: "s1", brand: "Deye", name: "Deye 5 kW + Felicity", inverterId: "i1", tagline: "Sprawdzony duet 1-fazowy", upsIncluded: false, bestseller: true, active: true,
    variants: [ { id: "v2", kw: 5, kwh: 11.7, batteryId: "b2", priceNet: 19900 }, { id: "v3", kw: 8, kwh: 15.36, batteryId: "b3", priceNet: 28400, inverterId: "i2" } ] },
  { id: "s2", brand: "Fox ESS", name: "Fox ESS 5 kW + Fox ESS", inverterId: "i3", tagline: "Modułowy, rozbudowa bez wymiany", upsIncluded: false, active: true,
    variants: [ { id: "v4", kw: 5, kwh: 10.24, batteryId: "b4", priceNet: 21900 }, { id: "v5", kw: 8, kwh: 15.36, batteryId: "b5", priceNet: 27400 } ] },
  { id: "s3", brand: "Sigen", name: "Sigen 5 kW + Sigen", inverterId: "i4", tagline: "All-in-one, wysoka sprawność", upsIncluded: false, active: true,
    variants: [ { id: "v6", kw: 5, kwh: 10, batteryId: "b6", priceNet: 27900 }, { id: "v7", kw: 8, kwh: 15, batteryId: "b7", priceNet: 34900 } ] },
  { id: "s4", brand: "Deye", name: "Deye 8 kW + Felicity", inverterId: "i2", tagline: "Trzy fazy, większe zużycie", upsIncluded: false, active: true,
    variants: [ { id: "v8", kw: 8, kwh: 15.36, batteryId: "b3", priceNet: 28400 } ] },
  { id: "s5", brand: "GoodWe", name: "GoodWe 5 kW + Lynx", inverterId: "i5", tagline: "Budżetowo, UPS dopłata", upsIncluded: false, active: true,
    variants: [ { id: "v10", kw: 5, kwh: 10.2, batteryId: "b8", priceNet: 22400 } ] },
  { id: "s6", brand: "Huawei", name: "Huawei 5 kW + LUNA2000", inverterId: "i6", tagline: "Wysoka kultura pracy", upsIncluded: false, active: true,
    variants: [ { id: "v11", kw: 5, kwh: 10, batteryId: "b9", priceNet: 29900 }, { id: "v12", kw: 8, kwh: 15, batteryId: "b10", priceNet: 36900 } ] }
];
DB.kits = DB.sets.map(s => ({ id: s.id, name: s.name, active: s.active, bestseller: s.bestseller, storageKwh: s.variants[0].kwh }));
DB.subsidies = [
  { id: "d0", name: "Przydomowe Magazyny Energii", status: "aktywny", maxAmount: 16000, percent: 30, perKwh: 800, minKwh: 10, start: "2026-01-01", end: "2027-12-31", requiresInstall: true, url: "https://www.nfosigw.gov.pl", note: "30% kosztów, maks. 800 zł za kWh i 16 000 zł. Magazyn min. 10 kWh, montaż przez wykonawcę." },
  { id: "d2", name: "Czyste Powietrze", status: "aktywny", maxAmount: 30000, percent: 60, start: "2024-01-01", end: "2027-12-31", requiresInstall: true, url: "https://czystepowietrze.gov.pl", note: "Zależy od dochodu i zakresu inwestycji." },
  { id: "d3", name: "Program gminny", status: "planowany", maxAmount: 8000, percent: 40, start: "2027-01-01", end: "2027-12-31", requiresInstall: true, url: "", note: "Oczekuje na uchwałę gminy." },
  { id: "d4", name: "Dofinansowanie zakładu pracy", status: "zakonczony", maxAmount: 5000, percent: 30, start: "2024-01-01", end: "2025-06-30", requiresInstall: false, url: "", note: "Program zakończony." }
];
if (typeof module !== "undefined") module.exports = DB;
