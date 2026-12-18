(() => {
  const PHONE_LOGOS = {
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

  const PHONE_GROUPS = {
    Huawei: [
      [2023, ["P60","P60 Pro","Mate X3","Nova 11","Nova 11 Pro","Nova 11 SE","Nova 12","Nova 12 Pro","Nova 12 Lite","Nova Y71","Nova Y72"]],
      [2024, ["Pura 70","Pura 70 Pro","Pura 70 Ultra","Mate X6","Nova 12i","Nova 13","Nova 13 Pro","Nova 13i","Nova Y62"]],
      [2025, ["Pura 80","Pura 80 Pro","Pura 80 Ultra","Mate 70 Air","Mate 80","Mate 80 Pro","Nova 14","Nova 14 Pro","Nova 14i","Nova Y73"]],
      [2026, ["Pura 90","Pura 90 Pro","Mate X7","Nova 15","Nova 15 Pro","Nova Y74"]]
    ],
    Xiaomi: [
      [2022, ["Xiaomi 12","Xiaomi 12 Pro","Xiaomi 12 Lite","Xiaomi 12T","Xiaomi 12T Pro"]],
      [2023, ["Xiaomi 13","Xiaomi 13 Pro","Xiaomi 13 Ultra","Xiaomi 13 Lite","Xiaomi 13T","Xiaomi 13T Pro"]],
      [2024, ["Xiaomi 14","Xiaomi 14 Pro","Xiaomi 14 Ultra","Xiaomi 14T","Xiaomi 14T Pro"]],
      [2025, ["Xiaomi 15","Xiaomi 15 Pro","Xiaomi 15 Ultra","Xiaomi 15T","Xiaomi 15T Pro"]],
      [2026, ["Xiaomi 17","Xiaomi 17 Pro","Xiaomi 17 Pro Max","Xiaomi 17 Ultra","Xiaomi 17T","Xiaomi 17T Pro"]]
    ],
    Redmi: [
      [2023, ["Note 13","Note 13 Pro","Note 13 Pro+"]],
      [2024, ["Redmi 13","Redmi 13C","Redmi 14C","Redmi A3","Redmi A3x","Note 13 4G","Note 13 5G","Note 13 Pro 4G","Note 13 Pro 5G","Note 14","Note 14 5G","Note 14 Pro","Note 14 Pro+"]],
      [2025, ["Redmi 15","Redmi 15 5G","Redmi 15C","Redmi 15C 5G","Redmi A5","Note 14 Pro 5G","Note 15","Note 15 5G","Note 15 Pro","Note 15 Pro+"]],
      [2026, ["Redmi 17","Redmi 17 5G","Note 15 Pro 5G","Note 17","Note 17 5G","Note 17 Pro","Note 17 Pro Max"]]
    ],
    POCO: [
      [2024, ["F6","F6 Pro","X6","X6 Pro","M6","M6 Pro","C61","C65","C75"]],
      [2025, ["F7","F7 Pro","F7 Ultra","F8","F8 Pro","F8 Ultra","X7","X7 Pro","M7","M7 Pro","C71","C85"]],
      [2026, ["F9 Pro","F9 Ultra","X8","X8 Pro","X8 Pro Max","M8","M8 Pro","C81","C81 Pro"]]
    ],
    Apple: [
      [2021, ["iPhone 13 mini","iPhone 13","iPhone 13 Pro","iPhone 13 Pro Max"]],
      [2022, ["iPhone SE (3.ª gen)","iPhone 14","iPhone 14 Plus","iPhone 14 Pro","iPhone 14 Pro Max"]],
      [2023, ["iPhone 15","iPhone 15 Plus","iPhone 15 Pro","iPhone 15 Pro Max"]],
      [2024, ["iPhone 16","iPhone 16 Plus","iPhone 16 Pro","iPhone 16 Pro Max"]],
      [2025, ["iPhone 16e","iPhone 17","iPhone 17 Pro","iPhone 17 Pro Max","iPhone Air"]],
      [2026, ["iPhone 17e","iPhone 18 Pro","iPhone 18 Pro Max"]]
    ],
    Samsung: [
      [2022, ["Galaxy S21 FE","S22","S22+","S22 Ultra","Z Fold4","Z Flip4","A03","A03s","A04","A04s","A13","A23","A33 5G","A53 5G","A73 5G"]],
      [2023, ["Galaxy S23","S23+","S23 Ultra","S23 FE","Z Fold5","Z Flip5","A05","A05s","A14","A14 5G","A15","A15 5G","A24","A25 5G","A34 5G","A54 5G"]],
      [2024, ["Galaxy S24","S24+","S24 Ultra","S24 FE","Z Fold6","Z Flip6","A06","A16","A16 5G","A25","A35","A55"]],
      [2025, ["Galaxy S25","S25+","S25 Ultra","S25 Edge","S25 FE","Z Fold7","Z Flip7","Z Flip7 FE","A17","A26","A36","A56"]],
      [2026, ["Galaxy S26","S26+","S26 Ultra","S26 FE","Z Fold8","Z Flip8","A07","A27","A37","A57"]]
    ],
    Vivo: [
      [2024, ["V30","V30 Pro","V40","V40 Pro","V40e","Y03","Y18","Y28","Y29","Y100","Y200","X200","X200 Pro"]],
      [2025, ["V50","V50 Lite","V60","V60 Lite","Y19","Y300","Y300 Pro","X200 FE","X300","X300 Pro"]],
      [2026, ["V70","V70 Lite","X300 FE","X300 Ultra","X500 Pro Max"]]
    ],
    Motorola: [
      [2023, ["Moto G13","G14","G23","G24","G24 Power","G32","G34","G53","G54","G73","G84","Edge 40","Edge 40 Pro","Edge 40 Neo","Razr 40","Razr 40 Ultra","ThinkPhone"]],
      [2024, ["Moto G04","G04s","G05","G35","G45","G55","G75","G85","Edge 50","Edge 50 Fusion","Edge 50 Pro","Edge 50 Ultra","Edge 50 Neo","Razr 50","Razr 50 Ultra"]],
      [2025, ["Moto G15","G15 Power","G06","G56","G67","G77","G86","G86 Power","Edge 60","Edge 60 Fusion","Edge 60 Pro","Edge 60 Neo","Edge 60 Stylus","Razr 60","Razr 60 Ultra","ThinkPhone 25"]],
      [2026, ["Moto G17","G17 Power","G37","Edge 70","Edge 70 Fusion","Edge 70 Pro","Razr 70","Razr 70 Ultra","Razr Fold"]]
    ],
    "Google Pixel": [
      [2024, ["Pixel 9","Pixel 9 Pro","Pixel 9 Pro XL","Pixel 9 Pro Fold"]],
      [2025, ["Pixel 9a","Pixel 10","Pixel 10 Pro","Pixel 10 Pro XL","Pixel 10 Pro Fold"]],
      [2026, ["Pixel 10a","Pixel 11","Pixel 11 Pro","Pixel 11 Pro XL","Pixel 11 Pro Fold"]]
    ]
  };

  const TRENDING_NAMES = new Set([
    "Samsung Galaxy S25 Ultra",
    "Apple iPhone 16 Pro",
    "Motorola Edge 60 Pro",
    "Samsung Galaxy A56",
    "Xiaomi 15T Pro"
  ]);

  function slug(s) {
    return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function makeMlListings(name, baseArs, brand) {
    const q = encodeURIComponent(name);
    return [
      { title: `${name} Liberado Nuevo`, priceArs: Math.round(baseArs * 0.96), seller: `${brand} Oficial`, installments: "6 cuotas sin interés", freeShipping: true, url: `https://listado.mercadolibre.com.ar/${q}` },
      { title: `${name} Garantía Oficial Argentina`, priceArs: baseArs, seller: "MercadoLíder Platinum", installments: "12 cuotas", freeShipping: true, url: `https://listado.mercadolibre.com.ar/${q}` },
      { title: `${name} Envío Full + Factura A`, priceArs: Math.round(baseArs * 1.07), seller: "TechStore AR", installments: "6 cuotas sin interés", freeShipping: true, url: `https://listado.mercadolibre.com.ar/${q}` }
    ].sort((a, b) => a.priceArs - b.priceArs);
  }

  function buildPhone(brand, model, year) {
    const m = model.toLowerCase();
    const isFlagship = /ultra|pro max|fold|pura|mate|xiaomi 1[3-7]|iphone 1[5-8] pro|s2[4-6]|edge [5-7]0 ultra|x[235]00|pixel (9|10|11) pro/.test(m);
    const isMid = /pro|plus|fe|edge|a5|a3|note 1[3-5] pro|f[6-9]|x[6-8]|v[3-7]0|g8|g7|9a|10a/.test(m);
    const isBudget = /a0|a1|c6|c7|c8|y0|y1|y2|g0|g1|g2|a3|13c|14c|15c/.test(m);

    const priceArs = isFlagship ? 1950000 : isMid ? 780000 : isBudget ? 290000 : 520000;
    const ramMin = isFlagship ? 12 : isMid ? 8 : isBudget ? 4 : 6;
    const ramMax = isFlagship ? 16 : isMid ? 12 : isBudget ? 6 : 8;
    const storageMin = isFlagship ? 256 : isMid ? 128 : 64;
    const storageMax = isFlagship ? 1024 : isMid ? 512 : 256;
    const batteryMah = brand === "Apple" ? (isFlagship ? 4400 : 3500) : /power/.test(m) ? 6000 : 5000;

    let displayName = model;
    if (brand === "Samsung" && !m.startsWith("galaxy")) displayName = `Samsung Galaxy ${model}`;
    else if (brand === "Apple" && !m.startsWith("iphone")) displayName = `Apple ${model}`;
    else if (brand === "Motorola" && !m.startsWith("moto")) displayName = `Motorola ${model}`;
    else if (brand === "Google Pixel" && !m.startsWith("google")) displayName = `Google ${model}`;
    else if (!m.startsWith(brand.toLowerCase())) displayName = `${brand} ${model}`;

    const id = `ph-${slug(brand)}-${slug(model)}`;
    const international = brand === "Huawei" || brand === "Google Pixel";
    const refurbished = year <= 2022 && (brand === "Apple" || brand === "Samsung");

    const processor =
      brand === "Apple"
        ? "Apple A-Series Bionic / Pro"
        : brand === "Google Pixel"
        ? "Google Tensor"
        : isFlagship
        ? "Snapdragon 8 Series / Dimensity 9400"
        : isMid
        ? "Snapdragon 7 / Dimensity 7300–8400"
        : "MediaTek Helio / Snapdragon 6";

    return {
      id,
      type: "phone",
      brand,
      brandLogo: PHONE_LOGOS[brand] || "",
      model,
      name: displayName,
      year,
      priceArs,
      trending: TRENDING_NAMES.has(displayName),
      international,
      refurbished,
      ramMin,
      ramMax,
      storageMin,
      storageMax,
      processor,
      batteryMah,
      charging: isFlagship ? "45W–100W" : isMid ? "33W–67W" : "18W–25W",
      screen: isFlagship ? '6.7"–6.9" OLED/AMOLED 120Hz' : isMid ? '6.67" AMOLED 120Hz' : '6.6" LCD/IPS 90Hz',
      camera: isFlagship ? "50–200 MP Triple + Teleobjetivo" : isMid ? "50–108 MP Dual/Triple" : "50 MP Principal",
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
      searchPhotoQuery: `${displayName} official png`,
      mlListings: makeMlListings(displayName, priceArs, brand)
    };
  }

  const PHONES = [];
  Object.entries(PHONE_GROUPS).forEach(([brand, years]) => {
    years.forEach(([year, models]) => {
      models.forEach((model) => PHONES.push(buildPhone(brand, model, year)));
    });
  });

  window.PHONE_LOGOS = PHONE_LOGOS;
  window.PHONES = PHONES;
})();
