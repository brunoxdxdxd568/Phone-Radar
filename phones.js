(() => {
  const LOGOS = {
    Huawei: "img/logos/huawei.png",
    Xiaomi: "img/logos/xiaomi.png",
    Redmi: "img/logos/redmi.png",
    POCO: "img/logos/poco.png",
    Apple: "img/logos/apple.png",
    Samsung: "img/logos/samsung.png",
    Vivo: "img/logos/vivo.png",
    Motorola: "img/logos/motorola.png",
    "Google Pixel": "img/logos/google-pixel.png"
  };

  const makeId = (brand, model, year) =>
    "ph-" +
    `${brand}-${model}-${year}`
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const makeMl = (name, priceArs, brand) => {
    const q = encodeURIComponent(name);
    return [
      { title: `${name} Nuevo`, priceArs: Math.round(priceArs * 0.96), seller: `${brand} Oficial`, installments: "6 cuotas sin interés", freeShipping: true, url: `https://listado.mercadolibre.com.ar/${q}` },
      { title: `${name} Garantía AR`, priceArs, seller: "MercadoLíder Platinum", installments: "12 cuotas", freeShipping: true, url: `https://listado.mercadolibre.com.ar/${q}` },
      { title: `${name} Envío Full`, priceArs: Math.round(priceArs * 1.07), seller: "TechStore AR", installments: "6 cuotas sin interés", freeShipping: true, url: `https://listado.mercadolibre.com.ar/${q}` }
    ];
  };

  const RAW = [
    // Huawei
    ["Huawei","P60",2023],["Huawei","P60 Pro",2023],["Huawei","Mate X3",2023],["Huawei","Nova 11",2023],["Huawei","Nova 11 Pro",2023],["Huawei","Nova 11 SE",2023],["Huawei","Nova 12",2023],["Huawei","Nova 12 Pro",2023],["Huawei","Nova 12 Lite",2023],["Huawei","Nova Y71",2023],["Huawei","Nova Y72",2023],
    ["Huawei","Pura 70",2024],["Huawei","Pura 70 Pro",2024],["Huawei","Pura 70 Ultra",2024],["Huawei","Mate X6",2024],["Huawei","Nova 12i",2024],["Huawei","Nova 13",2024],["Huawei","Nova 13 Pro",2024],["Huawei","Nova 13i",2024],["Huawei","Nova Y62",2024],
    ["Huawei","Pura 80",2025],["Huawei","Pura 80 Pro",2025],["Huawei","Pura 80 Ultra",2025],["Huawei","Mate 70 Air",2025],["Huawei","Mate 80",2025],["Huawei","Mate 80 Pro",2025],["Huawei","Nova 14",2025],["Huawei","Nova 14 Pro",2025],["Huawei","Nova 14i",2025],["Huawei","Nova Y73",2025],
    ["Huawei","Pura 90",2026],["Huawei","Pura 90 Pro",2026],["Huawei","Mate X7",2026],["Huawei","Nova 15",2026],["Huawei","Nova 15 Pro",2026],["Huawei","Nova Y74",2026],
    // Xiaomi
    ["Xiaomi","Xiaomi 12",2022],["Xiaomi","Xiaomi 12 Pro",2022],["Xiaomi","Xiaomi 12 Lite",2022],["Xiaomi","Xiaomi 12T",2022],["Xiaomi","Xiaomi 12T Pro",2022],
    ["Xiaomi","Xiaomi 13",2023],["Xiaomi","Xiaomi 13 Pro",2023],["Xiaomi","Xiaomi 13 Ultra",2023],["Xiaomi","Xiaomi 13 Lite",2023],["Xiaomi","Xiaomi 13T",2023],["Xiaomi","Xiaomi 13T Pro",2023],
    ["Xiaomi","Xiaomi 14",2024],["Xiaomi","Xiaomi 14 Pro",2024],["Xiaomi","Xiaomi 14 Ultra",2024],["Xiaomi","Xiaomi 14T",2024],["Xiaomi","Xiaomi 14T Pro",2024],
    ["Xiaomi","Xiaomi 15",2025],["Xiaomi","Xiaomi 15 Pro",2025],["Xiaomi","Xiaomi 15 Ultra",2025],["Xiaomi","Xiaomi 15T",2025],["Xiaomi","Xiaomi 15T Pro",2025],
    ["Xiaomi","Xiaomi 17",2026],["Xiaomi","Xiaomi 17 Pro",2026],["Xiaomi","Xiaomi 17 Pro Max",2026],["Xiaomi","Xiaomi 17 Ultra",2026],["Xiaomi","Xiaomi 17T",2026],["Xiaomi","Xiaomi 17T Pro",2026],
    // Redmi
    ["Redmi","Note 13",2023],["Redmi","Note 13 Pro",2023],["Redmi","Note 13 Pro+",2023],
    ["Redmi","Redmi 13",2024],["Redmi","Redmi 13C",2024],["Redmi","Redmi 14C",2024],["Redmi","Redmi A3",2024],["Redmi","Redmi A3x",2024],["Redmi","Note 13 4G",2024],["Redmi","Note 13 5G",2024],["Redmi","Note 13 Pro 4G",2024],["Redmi","Note 13 Pro 5G",2024],["Redmi","Note 14",2024],["Redmi","Note 14 5G",2024],["Redmi","Note 14 Pro",2024],["Redmi","Note 14 Pro+",2024],
    ["Redmi","Redmi 15",2025],["Redmi","Redmi 15 5G",2025],["Redmi","Redmi 15C",2025],["Redmi","Redmi 15C 5G",2025],["Redmi","Redmi A5",2025],["Redmi","Note 14 Pro 5G",2025],["Redmi","Note 15",2025],["Redmi","Note 15 5G",2025],["Redmi","Note 15 Pro",2025],["Redmi","Note 15 Pro+",2025],
    ["Redmi","Redmi 17",2026],["Redmi","Redmi 17 5G",2026],["Redmi","Note 15 Pro 5G",2026],["Redmi","Note 17",2026],["Redmi","Note 17 5G",2026],["Redmi","Note 17 Pro",2026],["Redmi","Note 17 Pro Max",2026],
    // POCO
    ["POCO","F6",2024],["POCO","F6 Pro",2024],["POCO","X6",2024],["POCO","X6 Pro",2024],["POCO","M6",2024],["POCO","M6 Pro",2024],["POCO","C61",2024],["POCO","C65",2024],["POCO","C75",2024],
    ["POCO","F7",2025],["POCO","F7 Pro",2025],["POCO","F7 Ultra",2025],["POCO","F8",2025],["POCO","F8 Pro",2025],["POCO","F8 Ultra",2025],["POCO","X7",2025],["POCO","X7 Pro",2025],["POCO","M7",2025],["POCO","M7 Pro",2025],["POCO","C71",2025],["POCO","C85",2025],
    ["POCO","F9 Pro",2026],["POCO","F9 Ultra",2026],["POCO","X8",2026],["POCO","X8 Pro",2026],["POCO","X8 Pro Max",2026],["POCO","M8",2026],["POCO","M8 Pro",2026],["POCO","C81",2026],["POCO","C81 Pro",2026],
    // Apple
    ["Apple","iPhone 13 mini",2021],["Apple","iPhone 13",2021],["Apple","iPhone 13 Pro",2021],["Apple","iPhone 13 Pro Max",2021],
    ["Apple","iPhone SE (3.ª gen)",2022],["Apple","iPhone 14",2022],["Apple","iPhone 14 Plus",2022],["Apple","iPhone 14 Pro",2022],["Apple","iPhone 14 Pro Max",2022],
    ["Apple","iPhone 15",2023],["Apple","iPhone 15 Plus",2023],["Apple","iPhone 15 Pro",2023],["Apple","iPhone 15 Pro Max",2023],
    ["Apple","iPhone 16",2024],["Apple","iPhone 16 Plus",2024],["Apple","iPhone 16 Pro",2024],["Apple","iPhone 16 Pro Max",2024],
    ["Apple","iPhone 16e",2025],["Apple","iPhone 17",2025],["Apple","iPhone 17 Pro",2025],["Apple","iPhone 17 Pro Max",2025],["Apple","iPhone Air",2025],
    ["Apple","iPhone 17e",2026],["Apple","iPhone 18 Pro",2026],["Apple","iPhone 18 Pro Max",2026],
    // Samsung
    ["Samsung","Galaxy S21 FE",2022],["Samsung","S22",2022],["Samsung","S22+",2022],["Samsung","S22 Ultra",2022],["Samsung","Z Fold4",2022],["Samsung","Z Flip4",2022],["Samsung","A03",2022],["Samsung","A03s",2022],["Samsung","A04",2022],["Samsung","A04s",2022],["Samsung","A13",2022],["Samsung","A23",2022],["Samsung","A33 5G",2022],["Samsung","A53 5G",2022],["Samsung","A73 5G",2022],
    ["Samsung","Galaxy S23",2023],["Samsung","S23+",2023],["Samsung","S23 Ultra",2023],["Samsung","S23 FE",2023],["Samsung","Z Fold5",2023],["Samsung","Z Flip5",2023],["Samsung","A05",2023],["Samsung","A05s",2023],["Samsung","A14",2023],["Samsung","A14 5G",2023],["Samsung","A15",2023],["Samsung","A15 5G",2023],["Samsung","A24",2023],["Samsung","A25 5G",2023],["Samsung","A34 5G",2023],["Samsung","A54 5G",2023],
    ["Samsung","Galaxy S24",2024],["Samsung","S24+",2024],["Samsung","S24 Ultra",2024],["Samsung","S24 FE",2024],["Samsung","Z Fold6",2024],["Samsung","Z Flip6",2024],["Samsung","A06",2024],["Samsung","A16",2024],["Samsung","A16 5G",2024],["Samsung","A25",2024],["Samsung","A35",2024],["Samsung","A55",2024],
    ["Samsung","Galaxy S25",2025],["Samsung","S25+",2025],["Samsung","S25 Ultra",2025],["Samsung","S25 Edge",2025],["Samsung","S25 FE",2025],["Samsung","Z Fold7",2025],["Samsung","Z Flip7",2025],["Samsung","Z Flip7 FE",2025],["Samsung","A17",2025],["Samsung","A26",2025],["Samsung","A36",2025],["Samsung","A56",2025],
    ["Samsung","Galaxy S26",2026],["Samsung","S26+",2026],["Samsung","S26 Ultra",2026],["Samsung","S26 FE",2026],["Samsung","Z Fold8",2026],["Samsung","Z Flip8",2026],["Samsung","A07",2026],["Samsung","A27",2026],["Samsung","A37",2026],["Samsung","A57",2026],
    // Vivo
    ["Vivo","V30",2024],["Vivo","V30 Pro",2024],["Vivo","V40",2024],["Vivo","V40 Pro",2024],["Vivo","V40e",2024],["Vivo","Y03",2024],["Vivo","Y18",2024],["Vivo","Y28",2024],["Vivo","Y29",2024],["Vivo","Y100",2024],["Vivo","Y200",2024],["Vivo","X200",2024],["Vivo","X200 Pro",2024],
    ["Vivo","V50",2025],["Vivo","V50 Lite",2025],["Vivo","V60",2025],["Vivo","V60 Lite",2025],["Vivo","Y19",2025],["Vivo","Y300",2025],["Vivo","Y300 Pro",2025],["Vivo","X200 FE",2025],["Vivo","X300",2025],["Vivo","X300 Pro",2025],
    ["Vivo","V70",2026],["Vivo","V70 Lite",2026],["Vivo","X300 FE",2026],["Vivo","X300 Ultra",2026],["Vivo","X500 Pro Max",2026],
    // Motorola
    ["Motorola","Moto G13",2023],["Motorola","G14",2023],["Motorola","G23",2023],["Motorola","G24",2023],["Motorola","G24 Power",2023],["Motorola","G32",2023],["Motorola","G34",2023],["Motorola","G53",2023],["Motorola","G54",2023],["Motorola","G73",2023],["Motorola","G84",2023],["Motorola","Edge 40",2023],["Motorola","Edge 40 Pro",2023],["Motorola","Edge 40 Neo",2023],["Motorola","Razr 40",2023],["Motorola","Razr 40 Ultra",2023],["Motorola","ThinkPhone",2023],
    ["Motorola","Moto G04",2024],["Motorola","G04s",2024],["Motorola","G05",2024],["Motorola","G35",2024],["Motorola","G45",2024],["Motorola","G55",2024],["Motorola","G75",2024],["Motorola","G85",2024],["Motorola","Edge 50",2024],["Motorola","Edge 50 Fusion",2024],["Motorola","Edge 50 Pro",2024],["Motorola","Edge 50 Ultra",2024],["Motorola","Edge 50 Neo",2024],["Motorola","Razr 50",2024],["Motorola","Razr 50 Ultra",2024],
    ["Motorola","Moto G15",2025],["Motorola","G15 Power",2025],["Motorola","G06",2025],["Motorola","G56",2025],["Motorola","G67",2025],["Motorola","G77",2025],["Motorola","G86",2025],["Motorola","G86 Power",2025],["Motorola","Edge 60",2025],["Motorola","Edge 60 Fusion",2025],["Motorola","Edge 60 Pro",2025],["Motorola","Edge 60 Neo",2025],["Motorola","Edge 60 Stylus",2025],["Motorola","Razr 60",2025],["Motorola","Razr 60 Ultra",2025],["Motorola","ThinkPhone 25",2025],
    ["Motorola","Moto G17",2026],["Motorola","G17 Power",2026],["Motorola","G37",2026],["Motorola","Edge 70",2026],["Motorola","Edge 70 Fusion",2026],["Motorola","Edge 70 Pro",2026],["Motorola","Razr 70",2026],["Motorola","Razr 70 Ultra",2026],["Motorola","Razr Fold",2026],
    // Google Pixel
    ["Google Pixel","Pixel 9",2024],["Google Pixel","Pixel 9 Pro",2024],["Google Pixel","Pixel 9 Pro XL",2024],["Google Pixel","Pixel 9 Pro Fold",2024],
    ["Google Pixel","Pixel 9a",2025],["Google Pixel","Pixel 10",2025],["Google Pixel","Pixel 10 Pro",2025],["Google Pixel","Pixel 10 Pro XL",2025],["Google Pixel","Pixel 10 Pro Fold",2025],
    ["Google Pixel","Pixel 10a",2026],["Google Pixel","Pixel 11",2026],["Google Pixel","Pixel 11 Pro",2026],["Google Pixel","Pixel 11 Pro XL",2026],["Google Pixel","Pixel 11 Pro Fold",2026]
  ];

  const TRENDING = new Set([
    "Samsung Galaxy S25 Ultra",
    "Apple iPhone 16 Pro",
    "Motorola Edge 60 Pro",
    "Samsung Galaxy A56",
    "Xiaomi 15T Pro"
  ]);

  const seen = new Set();
  const PHONES = RAW.map(([brand, model, year]) => {
    const m = model.toLowerCase();
    const isFlagship = /ultra|pro max|fold|pura|mate|xiaomi 1[3-7]|iphone 1[5-8] pro|s2[4-6]|edge [5-7]0 ultra|x[235]00|pixel (9|10|11) pro/.test(m);
    const isMid = /pro|plus|fe|edge|a5|a3|note 1[3-5] pro|f[6-9]|x[6-8]|v[3-7]0|g8|g7|9a|10a/.test(m);
    const isBudget = /a0|a1|c6|c7|c8|y0|y1|y2|g0|g1|g2|a3|13c|14c|15c/.test(m);

    const name =
      brand === "Samsung" && !m.startsWith("galaxy") ? `Samsung Galaxy ${model}` :
      brand === "Apple" && !m.startsWith("iphone") ? `Apple ${model}` :
      brand === "Motorola" && !m.startsWith("moto") ? `Motorola ${model}` :
      brand === "Google Pixel" && !m.startsWith("google") ? `Google ${model}` :
      !m.startsWith(brand.toLowerCase()) ? `${brand} ${model}` : model;

    let id = makeId(brand, model, year);
    if (seen.has(id)) id = `${id}-${seen.size + 1}`;
    seen.add(id);

    const priceArs = isFlagship ? 1950000 : isMid ? 780000 : isBudget ? 290000 : 520000;

    return {
      id,
      type: "phone",
      brand,
      brandLogo: LOGOS[brand] || "",
      model,
      name,
      year,
      priceArs,
      trending: TRENDING.has(name),
      international: brand === "Huawei" || brand === "Google Pixel",
      refurbished: year <= 2022 && (brand === "Apple" || brand === "Samsung"),
      ramMin: isFlagship ? 12 : isMid ? 8 : isBudget ? 4 : 6,
      ramMax: isFlagship ? 16 : isMid ? 12 : isBudget ? 6 : 8,
      storageMin: isFlagship ? 256 : isMid ? 128 : 64,
      storageMax: isFlagship ? 1024 : isMid ? 512 : 256,
      processor: brand === "Apple" ? "Apple A-Series" : brand === "Google Pixel" ? "Google Tensor" : isFlagship ? "Snapdragon 8 / Dimensity 9400" : isMid ? "Snapdragon 7 / Dimensity 7300-8400" : "MediaTek Helio / Snapdragon 6",
      batteryMah: brand === "Apple" ? (isFlagship ? 4400 : 3500) : /power/.test(m) ? 6000 : 5000,
      charging: isFlagship ? "45W-100W" : isMid ? "33W-67W" : "18W-25W",
      screen: isFlagship ? '6.7"-6.9" OLED/AMOLED 120Hz' : isMid ? '6.67" AMOLED 120Hz' : '6.6" LCD/IPS 90Hz',
      camera: isFlagship ? "50-200 MP Triple + Teleobjetivo" : isMid ? "50-108 MP Dual/Triple" : "50 MP Principal",
      extras: isFlagship ? "5G · NFC · IP68" : isMid ? "5G · NFC" : "4G · Dual SIM",
      scores: {
        camara: isFlagship ? 95 : isMid ? 82 : 66,
        bateria: /power/.test(m) ? 97 : isFlagship ? 88 : 85,
        gaming: isFlagship ? 94 : isMid ? 80 : 62,
        basicas: isFlagship ? 98 : isMid ? 91 : 78,
        comodidad: /mini|se|14$|15$|16$|pixel 9$|pixel 10$/.test(m) ? 95 : 85,
        pantalla: isFlagship ? 96 : isMid ? 88 : 70,
        barato: isBudget ? 95 : isMid ? 72 : 35
      },
      image: `img/phones/${id}.png`,
      searchPhotoQuery: `${name} official png`,
      mlListings: makeMl(name, priceArs, brand)
    };
  });

  window.PHONE_LOGOS = LOGOS;
  window.PHONES = PHONES;
})();
