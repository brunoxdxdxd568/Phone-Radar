(() => {
  const NB_LOGOS = {
    Lenovo: "img/logos/lenovo.png",
    HP: "img/logos/hp.png",
    Apple: "img/logos/apple.png",
    Dell: "img/logos/dell.png",
    ASUS: "img/logos/asus.png",
    Samsung: "img/logos/samsung.png",
    Acer: "img/logos/acer.png",
    MSI: "img/logos/msi.png",
    EXO: "img/logos/exo.png",
    Gigabyte: "img/logos/gigabyte.png"
  };

  const NB_GROUPS = {
    Lenovo: [
      "IdeaPad 1 15AMN7","IdeaPad 1 15IAU7","IdeaPad 3 14ALC6","IdeaPad 3 15ITL6","IdeaPad 3 15IAU7","IdeaPad 3 15ABA7",
      "IdeaPad Slim 3 14IAH8","IdeaPad Slim 3 15AMN8","IdeaPad Slim 3 15IAN8","IdeaPad Slim 3 15ABR8","IdeaPad Slim 3 15IRH8",
      "IdeaPad Slim 5 14IRL8","IdeaPad Slim 5 16IRL8","IdeaPad Slim 5 16IMH9","IdeaPad 5 Pro 14ACN6","IdeaPad 5 Pro 16ACH6","IdeaPad 5 Pro 16IRH8",
      "IdeaPad Gaming 3 15ACH6","IdeaPad Gaming 3 15IAH7","IdeaPad Gaming 3 15ARH7",
      "LOQ 15IRH8","LOQ 15APH8","LOQ 15IRX9","LOQ 15IAX9","LOQ 15ARP9",
      "Legion 5 15ACH6H","Legion 5 15IAH7H","Legion 5 Pro 16ITH6H","Legion 5 Pro 16ARH7H","Legion Slim 5 16APH8","Legion Slim 5 16IRH8",
      "Legion Pro 5 16IRX8","Legion Pro 5 16IRX9","Legion Pro 7 16IRX8H","Legion Pro 7 16IRX9H",
      "ThinkPad E14 Gen 4","ThinkPad E14 Gen 5","ThinkPad E15 Gen 4","ThinkPad E16 Gen 1","ThinkPad L14 Gen 3",
      "ThinkPad T14 Gen 3","ThinkPad T14 Gen 4","ThinkPad T14s Gen 4","ThinkPad X1 Carbon Gen 10","ThinkPad X1 Carbon Gen 11","ThinkPad X1 Carbon Gen 12",
      "ThinkBook 14 G4","ThinkBook 15 G4","ThinkBook 16 G6","Yoga Slim 7i Pro"
    ],
    HP: [
      "HP 15-ef2500","HP 15-dy2700","HP 15-fd0000","HP 15-fc0000","HP 240 G8","HP 240 G9","HP 250 G9","HP 250 G10","HP 255 G9","HP 255 G10",
      "Pavilion 14-dv2000","Pavilion 15-eg2000","Pavilion 15-eg3000","Pavilion 15-eh2000","Pavilion 15-eh3000","Pavilion Plus 14","Pavilion Aero 13",
      "Pavilion x360 14-ek0000","Pavilion x360 14-ek1000","Pavilion x360 15-er1000",
      "Envy x360 13-bf0000","Envy x360 14-es0000","Envy x360 15-fe0000","Envy 16-h1000",
      "Spectre x360 13.5","Spectre x360 14-eu0000","Spectre x360 16-f2000","Spectre x360 16-aa0000",
      "ProBook 440 G9","ProBook 440 G10","ProBook 450 G9","ProBook 450 G10","EliteBook 640 G10","EliteBook 840 G9","EliteBook 840 G10","EliteBook 845 G10",
      "Dragonfly G4","ZBook Firefly 14 G10",
      "Victus 15-fa0000","Victus 15-fa1000","Victus 15-fb0000","Victus 15-fb2000","Victus 16-r0000","Victus 16-s0000",
      "Omen 16-wd0000","Omen 16-xf0000","Omen Transcend 14","Omen Transcend 16"
    ],
    Apple: [
      'MacBook Air M1 (2020)','MacBook Air 13" M2 (2022)','MacBook Air 15" M2 (2023)','MacBook Air 13" M3 (2024)','MacBook Air 15" M3 (2024)',
      'MacBook Air 13" M4 (2025)','MacBook Air 15" M4 (2025)','MacBook Air 13" M5 (2026)','MacBook Air 15" M5 (2026)',
      'MacBook Pro 13" M1','MacBook Pro 13" M2','MacBook Pro 14" M1 Pro','MacBook Pro 16" M1 Pro','MacBook Pro 16" M1 Max',
      'MacBook Pro 14" M2 Pro','MacBook Pro 16" M2 Pro','MacBook Pro 16" M2 Max','MacBook Pro 14" M3','MacBook Pro 14" M3 Pro','MacBook Pro 14" M3 Max',
      'MacBook Pro 16" M3 Pro','MacBook Pro 16" M3 Max','MacBook Pro 14" M4','MacBook Pro 14" M4 Pro','MacBook Pro 16" M4 Max'
    ],
    Dell: [
      "Inspiron 14 5420","Inspiron 14 5430","Inspiron 14 5440","Inspiron 15 3511","Inspiron 15 3515","Inspiron 15 3520","Inspiron 15 3525","Inspiron 15 3530","Inspiron 15 3535",
      "Inspiron 15 5510","Inspiron 15 5515","Inspiron 16 5620","Inspiron 16 5630","Inspiron 16 5640","Inspiron 16 7630",
      "Vostro 3420","Vostro 3520","Vostro 3525","Vostro 3530","Vostro 5620","Vostro 5630",
      "Latitude 3420","Latitude 3440","Latitude 3520","Latitude 3540","Latitude 5430","Latitude 5440","Latitude 5540","Latitude 7430","Latitude 7440","Latitude 9440",
      "XPS 13 9315","XPS 13 9320 Plus","XPS 13 9340","XPS 14 9440","XPS 15 9520","XPS 15 9530","XPS 16 9640","XPS 17 9730",
      "Dell G15 5520","Dell G15 5525","Dell G15 5530","Dell G16 7630","Alienware m16 R2","Alienware x16 R2"
    ],
    ASUS: [
      "Vivobook 14 X1404","Vivobook 15 X1502","Vivobook 15 X1504","Vivobook 15 M1502","Vivobook 16 X1605","Vivobook Go 14 E1404","Vivobook Go 15 E1504",
      "Vivobook S 14 S5406","Vivobook S 15 S5504","Vivobook S 15 S5506","Vivobook S 16 S5606","Vivobook Pro 15 OLED K6502","Vivobook Pro 15 OLED N6506","Vivobook Pro 16X OLED",
      "Zenbook 14 OLED UX3402","Zenbook 14 OLED UM3402","Zenbook 14 OLED UX3405","Zenbook 14 OLED UM3406","Zenbook 14X OLED","Zenbook S 13 OLED UX5304",
      "Zenbook S 14 UX5406","Zenbook S 16 UM5606","Zenbook Duo UX8406","Zenbook Pro 14 OLED",
      "TUF Gaming F15 FX506","TUF Gaming F15 FX507","TUF Gaming A15 FA506","TUF Gaming A15 FA507","TUF Gaming A14 FA401","TUF Gaming A16 FA617","TUF Gaming F16 FX607","TUF Dash F15 FX517",
      "ROG Zephyrus G14 GA402","ROG Zephyrus G14 GA403","ROG Zephyrus G16 GU603","ROG Zephyrus G16 GU605","ROG Strix G15 G513","ROG Strix G16 G614","ROG Strix G18 G814",
      "ROG Strix Scar 16 G634","ROG Strix Scar 18 G834","ROG Flow X13","ROG Flow Z13",
      "ExpertBook B1 B1402","ExpertBook B1 B1502","ExpertBook B5","ExpertBook B9 OLED","ProArt P16 H7606","ProArt PX13 HN7306","Chromebook Plus CX34","Chromebook Flip CX5","Chromebook CM14"
    ],
    Samsung: [
      "Galaxy Book2 15.6","Galaxy Book2 Pro 13.3","Galaxy Book2 Pro 15.6","Galaxy Book2 Pro 360 13.3","Galaxy Book2 Pro 360 15.6","Galaxy Book2 360",
      "Galaxy Book3 15.6","Galaxy Book3 360 13.3","Galaxy Book3 360 15.6","Galaxy Book3 Pro 14","Galaxy Book3 Pro 16","Galaxy Book3 Pro 360 16","Galaxy Book3 Ultra 16",
      "Galaxy Book4 15.6","Galaxy Book4 360 15.6","Galaxy Book4 Pro 14","Galaxy Book4 Pro 16","Galaxy Book4 Pro 360 16","Galaxy Book4 Ultra 16","Galaxy Book4 Edge 14","Galaxy Book4 Edge 16",
      "Galaxy Book5 Pro 14","Galaxy Book5 Pro 16","Galaxy Book5 Pro 360","Galaxy Book Go 14","Galaxy Book Go 5G","Galaxy Chromebook2","Galaxy Chromebook Plus"
    ],
    Acer: [
      "Aspire 3 A314-23P","Aspire 3 A315-24P","Aspire 3 A315-58","Aspire 3 A315-59","Aspire 3 A315-510P","Aspire 5 A514-55","Aspire 5 A514-56P","Aspire 5 A515-57","Aspire 5 A515-58M","Aspire 5 A515-48M",
      "Aspire 7 A715-76G","Aspire Vero 14","Aspire Vero 15","Aspire Go 15",
      "Swift 3 SF314-512","Swift Go 14 SFG14-71","Swift Go 14 SFG14-73","Swift Go 16 SFG16-71","Swift X 14 SFX14-71G","Swift X 14 SFX14-72G","Swift Edge 16","TravelMate P2","TravelMate P4","TravelMate P6",
      "Nitro 5 AN515-57","Nitro 5 AN515-58","Nitro 5 AN515-46","Nitro V 15 ANV15-51","Nitro V 15 ANV15-41","Nitro V 16 ANV16-41","Nitro 16 AN16-41","Nitro 16 AN16-51","Nitro 17 AN17-51",
      "Predator Helios Neo 16 PHN16-71","Predator Helios Neo 16 PHN16-72","Predator Helios 16 PH16-71","Predator Helios 16 PH16-72","Predator Helios 18 PH18-71",
      "Predator Triton 14","Predator Triton 16","Predator Triton Neo 16","Extensa 15 EX215-54","Extensa 15 EX215-55","Chromebook Plus 515"
    ],
    MSI: [
      "Modern 14 C12M","Modern 14 C13M","Modern 15 B12M","Modern 15 B13M","Modern 15 F13M","Prestige 13 AI Evo","Prestige 14 AI Studio","Prestige 14 Evo","Prestige 16 AI Evo","Prestige 16 Studio",
      "Summit E13 Flip Evo","Summit E14 Evo","Summit E16 AI Studio",
      "Thin GF63 12UC","Thin GF63 12VE","Thin 15 B12UC","Thin 15 B13UC","Cyborg 14 A13VF","Cyborg 15 A12VE","Cyborg 15 A13VF","Sword 15","Sword 16 HX","Crosshair 16 HX","Pulse 15 B13V","Pulse 16 AI",
      "Katana GF66 12UC","Katana 15 B12V","Katana 15 B13V","Katana 17 B13V","Katana A15 AI","Katana A17 AI",
      "Stealth 14 AI Studio","Stealth 16 AI Studio","Stealth 18 AI Studio","Raider GE68 HX","Raider GE78 HX","Raider 18 HX","Vector GP68 HX","Vector 16 HX","Creator Z16 HX Studio","CreatorPro M16","Titan 18 HX"
    ],
    EXO: [
      "Smart T33","Smart T38","Smart T55","Smart T58","Smart XQ3","Smart XQ3h","Smart XQ3C","Smart XL4","Smart XL4-F3142","Smart XL4-F3182",
      "Smart XR5","Smart XR5-F7165","Smart XR5-S5145","Smart XR8","Smart XS4","Smart R33","Smart R40","Smart Q14","Smart Q15","Smart L33e","Smart L37","Smart L55","Wings K14","Wings S14"
    ],
    Gigabyte: [
      "Gigabyte G5 GD","Gigabyte G5 GE","Gigabyte G5 KE","Gigabyte G5 ME","Gigabyte G5 KF","Gigabyte G5 MF","Gigabyte G5 KF5","Gigabyte G5 MF5","Gigabyte G6 KF","Gigabyte G6 MF","Gigabyte G6X 9KG","Gigabyte G6X 9MG",
      "Aorus 15 BKF","Aorus 15 BMF","Aorus 15 BSF","Aorus 15 9KF","Aorus 15 9MF","Aorus 15X ASF","Aorus 15X AKF","Aorus 16X 9KG","Aorus 16X ASG","Aorus 16X AKG","Aorus 17 BSF","Aorus 17H BXF","Aorus 17X AZF",
      "Aero 14 OLED BMF","Aero 16 OLED BSF","Aero 16 OLED BKF","Aero 16 XE5","Aero 17 YE5"
    ]
  };

  function slug(s) {
    return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function makeMlListings(name, baseArs, brand) {
    const q = encodeURIComponent(name);
    return [
      { title: `${name} Nueva Caja Sellada`, priceArs: Math.round(baseArs * 0.96), seller: `${brand} Oficial`, installments: "6 cuotas sin interés", freeShipping: true, url: `https://listado.mercadolibre.com.ar/${q}` },
      { title: `${name} Garantía Oficial AR`, priceArs: baseArs, seller: "MercadoLíder Platinum", installments: "12 cuotas", freeShipping: true, url: `https://listado.mercadolibre.com.ar/${q}` },
      { title: `${name} Envío Full`, priceArs: Math.round(baseArs * 1.07), seller: "TechStore AR", installments: "6 cuotas sin interés", freeShipping: true, url: `https://listado.mercadolibre.com.ar/${q}` }
    ].sort((a, b) => a.priceArs - b.priceArs);
  }

  const seenIds = new Set();
  const NOTEBOOKS = [];

  Object.entries(NB_GROUPS).forEach(([brand, models]) => {
    models.forEach((model) => {
      const m = model.toLowerCase();
      const isGaming = /legion|loq|gaming|victus|omen|alienware|g15|g16|rog|tuf|nitro|predator|katana|raider|stealth|vector|cyborg|thin|sword|crosshair|pulse|aorus|g5|g6/.test(m);
      const isPro = /pro|ultra|max|xps|zenbook|spectre|x1 carbon|dragonfly|aero|creator|prestige|summit|edge|studio/.test(m);
      const isOled = /oled|zenbook|aero|galaxy book[345] pro|galaxy book[34] ultra/.test(m);
      const isMiniLed = brand === "Apple" && /macbook pro 1[46]/.test(m);
      const isBasic = brand === "EXO" || /ideapad 1|hp 240|hp 250|hp 255|aspire 3|extensa|chromebook|go /.test(m);
      const hasHdd = /hp 250 g9|ideapad 3 15itl6|inspiron 15 3511/.test(m);

      let id = `nb-${slug(brand)}-${slug(model)}`;
      if (seenIds.has(id)) id = `${id}-${seenIds.size + 1}`;
      seenIds.add(id);

      const fullName = m.startsWith(brand.toLowerCase()) ? model : `${brand} ${model}`;
      const priceArs = isGaming ? 1850000 : isPro ? 2050000 : isBasic ? 650000 : 1090000;
      const screenType = isOled ? "OLED" : isMiniLed ? "Mini-LED" : isBasic ? "LCD" : "IPS";

      NOTEBOOKS.push({
        id,
        type: "notebook",
        brand,
        brandLogo: NB_LOGOS[brand] || "",
        model,
        name: fullName,
        year: /2026|m5/.test(m) ? 2026 : /2025|m4|book5/.test(m) ? 2025 : 2024,
        priceArs,
        international: brand === "Samsung" && /book[45]/.test(m),
        refurbished: /2020|m1|g8|2021/.test(m),
        ramGb: isGaming || isPro ? 16 : isBasic ? 8 : 16,
        storageGb: hasHdd ? 1000 : isGaming || isPro ? 1000 : isBasic ? 256 : 512,
        storageType: hasHdd ? "HDD" : "SSD",
        processor: brand === "Apple" ? (m.includes("m5") ? "Apple M5" : m.includes("m4") ? "Apple M4" : m.includes("m3") ? "Apple M3" : m.includes("m2") ? "Apple M2" : "Apple M1") : isGaming ? "Intel Core i7 / Ryzen 7 H-Series" : isPro ? "Intel Core Ultra 7 / i7" : isBasic ? "Intel Core i3 / Celeron" : "Intel Core i5 / Ryzen 5",
        batteryHours: brand === "Apple" ? 17 : isGaming ? 5 : isPro ? 12 : isBasic ? 7 : 9,
        screenType,
        screenDetail: `${/13/.test(m) ? '13.3"' : /14/.test(m) ? '14"' : /16/.test(m) ? '16"' : /17|18/.test(m) ? '17.3"' : '15.6"'} ${screenType}`,
        extras: isGaming ? "GPU dedicada · Teclado retroiluminado" : isPro ? "Chasis aluminio · Carga rápida" : "Wi-Fi · Garantía",
        scores: {
          oficina: isPro ? 95 : isGaming ? 86 : isBasic ? 72 : 85,
          gaming: isGaming ? 92 : isPro ? 62 : isBasic ? 28 : 44,
          bateria: brand === "Apple" ? 97 : isGaming ? 52 : isPro ? 86 : 74,
          comodidad: brand === "Apple" ? 96 : isPro ? 92 : isGaming ? 64 : 82,
          diseno: brand === "Apple" ? 97 : isPro ? 93 : isGaming ? 78 : 74,
          barato: isBasic ? 95 : isGaming || isPro ? 40 : 72
        },
        image: `img/notebooks/${id}.png`,
        mlListings: makeMlListings(fullName, priceArs, brand)
      });
    });
  });

  window.NB_LOGOS = NB_LOGOS;
  window.NOTEBOOKS = NOTEBOOKS;
})();
