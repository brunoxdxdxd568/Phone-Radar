// PHONE RADAR — CATÁLOGO DE CELULARES
// Las especificaciones y los precios quedan vacíos hasta verificarlos.
// Las fotografías deben guardarse en las rutas indicadas en cada objeto.

const phoneCatalog = [
  ["Huawei",2023,"P60|P60 Pro|Mate X3|Nova 11|Nova 11 Pro|Nova 11 SE|Nova 12|Nova 12 Pro|Nova 12 Lite|Nova Y71|Nova Y72"],
  ["Huawei",2024,"Pura 70|Pura 70 Pro|Pura 70 Ultra|Mate X6|Nova 12i|Nova 13|Nova 13 Pro|Nova 13i|Nova Y62"],
  ["Huawei",2025,"Pura 80|Pura 80 Pro|Pura 80 Ultra|Mate 70 Air|Mate 80|Mate 80 Pro|Nova 14|Nova 14 Pro|Nova 14i|Nova Y73"],
  ["Huawei",2026,"Pura 90|Pura 90 Pro|Mate X7|Nova 15|Nova 15 Pro|Nova Y74"],
  ["Xiaomi",2022,"Xiaomi 12|Xiaomi 12 Pro|Xiaomi 12 Lite|Xiaomi 12T|Xiaomi 12T Pro"],
  ["Xiaomi",2023,"Xiaomi 13|Xiaomi 13 Pro|Xiaomi 13 Ultra|Xiaomi 13 Lite|Xiaomi 13T|Xiaomi 13T Pro"],
  ["Xiaomi",2024,"Xiaomi 14|Xiaomi 14 Pro|Xiaomi 14 Ultra|Xiaomi 14T|Xiaomi 14T Pro"],
  ["Xiaomi",2025,"Xiaomi 15|Xiaomi 15 Pro|Xiaomi 15 Ultra|Xiaomi 15T|Xiaomi 15T Pro"],
  ["Xiaomi",2026,"Xiaomi 17|Xiaomi 17 Pro|Xiaomi 17 Pro Max|Xiaomi 17 Ultra|Xiaomi 17T|Xiaomi 17T Pro"],
  ["Redmi",2023,"Note 13|Note 13 Pro|Note 13 Pro+"],
  ["Redmi",2024,"Redmi 13|Redmi 13C|Redmi 14C|Redmi A3|Redmi A3x|Note 13 4G|Note 13 5G|Note 13 Pro 4G|Note 13 Pro 5G|Note 14|Note 14 5G|Note 14 Pro|Note 14 Pro+"],
  ["Redmi",2025,"Redmi 15|Redmi 15 5G|Redmi 15C|Redmi 15C 5G|Redmi A5|Note 14 Pro 5G|Note 15|Note 15 5G|Note 15 Pro|Note 15 Pro+"],
  ["Redmi",2026,"Redmi 17|Redmi 17 5G|Note 15 Pro 5G|Note 17|Note 17 5G|Note 17 Pro|Note 17 Pro Max"],
  ["POCO",2024,"F6|F6 Pro|X6|X6 Pro|M6|M6 Pro|C61|C65|C75"],
  ["POCO",2025,"F7|F7 Pro|F7 Ultra|F8|F8 Pro|F8 Ultra|X7|X7 Pro|M7|M7 Pro|C71|C85"],
  ["POCO",2026,"F9 Pro|F9 Ultra|X8|X8 Pro|X8 Pro Max|M8|M8 Pro|C81|C81 Pro"],
  ["Apple",2021,"iPhone 13 mini|iPhone 13|iPhone 13 Pro|iPhone 13 Pro Max"],
  ["Apple",2022,"iPhone SE (3.ª gen)|iPhone 14|iPhone 14 Plus|iPhone 14 Pro|iPhone 14 Pro Max"],
  ["Apple",2023,"iPhone 15|iPhone 15 Plus|iPhone 15 Pro|iPhone 15 Pro Max"],
  ["Apple",2024,"iPhone 16|iPhone 16 Plus|iPhone 16 Pro|iPhone 16 Pro Max"],
  ["Apple",2025,"iPhone 16e|iPhone 17|iPhone 17 Pro|iPhone 17 Pro Max|iPhone Air"],
  ["Apple",2026,"iPhone 17e|iPhone 18 Pro|iPhone 18 Pro Max"],
  ["Samsung",2022,"Galaxy S21 FE|S22|S22+|S22 Ultra|Z Fold4|Z Flip4|A03|A03s|A04|A04s|A13|A23|A33 5G|A53 5G|A73 5G"],
  ["Samsung",2023,"Galaxy S23|S23+|S23 Ultra|S23 FE|Z Fold5|Z Flip5|A05|A05s|A14|A14 5G|A15|A15 5G|A24|A25 5G|A34 5G|A54 5G"],
  ["Samsung",2024,"Galaxy S24|S24+|S24 Ultra|S24 FE|Z Fold6|Z Flip6|A06|A16|A16 5G|A25|A35|A55"],
  ["Samsung",2025,"Galaxy S25|S25+|S25 Ultra|S25 Edge|S25 FE|Z Fold7|Z Flip7|Z Flip7 FE|A17|A26|A36|A56"],
  ["Samsung",2026,"Galaxy S26|S26+|S26 Ultra|S26 FE|Z Fold8|Z Flip8|A07|A27|A37|A57"],
  ["Vivo",2024,"V30|V30 Pro|V40|V40 Pro|V40e|Y03|Y18|Y28|Y29|Y100|Y200|X200|X200 Pro"],
  ["Vivo",2025,"V50|V50 Lite|V60|V60 Lite|Y19|Y300|Y300 Pro|X200 FE|X300|X300 Pro"],
  ["Vivo",2026,"V70|V70 Lite|X300 FE|X300 Ultra|X500 Pro Max"],
  ["Motorola",2023,"Moto G13|G14|G23|G24|G24 Power|G32|G34|G53|G54|G73|G84|Edge 40|Edge 40 Pro|Edge 40 Neo|Razr 40|Razr 40 Ultra|ThinkPhone"],
  ["Motorola",2024,"Moto G04|G04s|G05|G35|G45|G55|G75|G85|Edge 50|Edge 50 Fusion|Edge 50 Pro|Edge 50 Ultra|Edge 50 Neo|Razr 50|Razr 50 Ultra"],
  ["Motorola",2025,"Moto G15|G15 Power|G06|G56|G67|G77|G86|G86 Power|Edge 60|Edge 60 Fusion|Edge 60 Pro|Edge 60 Neo|Edge 60 Stylus|Razr 60|Razr 60 Ultra|ThinkPhone 25"],
  ["Motorola",2026,"Moto G17|G17 Power|G37|Edge 70|Edge 70 Fusion|Edge 70 Pro|Razr 70|Razr 70 Ultra|Razr Fold"],
  ["Google Pixel",2024,"Pixel 9|Pixel 9 Pro|Pixel 9 Pro XL|Pixel 9 Pro Fold"],
  ["Google Pixel",2025,"Pixel 9a|Pixel 10|Pixel 10 Pro|Pixel 10 Pro XL|Pixel 10 Pro Fold"],
  ["Google Pixel",2026,"Pixel 10a|Pixel 11|Pixel 11 Pro|Pixel 11 Pro XL|Pixel 11 Pro Fold"]
];

function phoneSlug(value) {
  return value.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

window.phones = phoneCatalog.flatMap(([brand, year, models]) =>
  models.split("|").map(name => ({
    brand,
    name,
    year,
    price: null,
    score: null,
    ram: "",
    storage: "",
    batteryMah: null,
    processor: "",
    camera: "",
    image: `img/phones/${phoneSlug(brand)}/${phoneSlug(name)}.webp`
  }))
);
