(() => {
  function makeMlListings(name, baseArs, store = "Tienda Oficial") {
    const q = encodeURIComponent(name);
    const items = [
      {
        title: `${name} Nueva Caja Sellada`,
        priceArs: Math.round(baseArs * 0.95),
        seller: store,
        installments: "6 cuotas sin interés",
        freeShipping: true,
        url: `https://listado.mercadolibre.com.ar/${q}`
      },
      {
        title: `${name} Garantía Oficial AR`,
        priceArs: Math.round(baseArs * 1.0),
        seller: "MercadoLíder Platinum",
        installments: "12 cuotas",
        freeShipping: true,
        url: `https://listado.mercadolibre.com.ar/${q}`
      },
      {
        title: `${name} Envío Full + Factura A`,
        priceArs: Math.round(baseArs * 1.08),
        seller: "NotebookCenter AR",
        installments: "6 cuotas sin interés",
        freeShipping: true,
        url: `https://listado.mercadolibre.com.ar/${q}`
      }
    ];
    return items.sort((a, b) => a.priceArs - b.priceArs);
  }

  const RAW_NOTEBOOKS = [
    {
      id: "nb-len-ideapad-slim3",
      brand: "Lenovo",
      model: "IdeaPad Slim 3 15IRH8",
      year: 2024,
      priceArs: 920000,
      international: false,
      refurbished: false,
      ramGb: 16,
      storageGb: 512,
      storageType: "SSD",
      processor: "Intel Core i5-13420H",
      batteryHours: 9,
      screenType: "IPS",
      screenDetail: '15.6" FHD IPS',
      extras: "Teclado retroiluminado · Wi-Fi 6 · 1.6 kg",
      scores: { oficina: 88, gaming: 42, bateria: 80, comodidad: 84, diseno: 78 },
      image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&q=80"
    },
    {
      id: "nb-len-legion-5",
      brand: "Lenovo",
      model: "Legion Pro 5 16IRX9",
      year: 2024,
      priceArs: 2890000,
      international: false,
      refurbished: false,
      ramGb: 32,
      storageGb: 1000,
      storageType: "SSD",
      processor: "Intel Core i7-14700HX",
      batteryHours: 6,
      screenType: "IPS",
      screenDetail: '16" WQXGA IPS 240Hz',
      extras: "RTX 4070 8GB · 2.5 kg",
      scores: { oficina: 92, gaming: 96, bateria: 58, comodidad: 66, diseno: 84 },
      image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&q=80"
    },
    {
      id: "nb-hp-250-g9-hdd",
      brand: "HP",
      model: "HP 250 G9 (1TB HDD)",
      year: 2023,
      priceArs: 690000,
      international: false,
      refurbished: false,
      ramGb: 8,
      storageGb: 1000,
      storageType: "HDD",
      processor: "Intel Core i3-1215U",
      batteryHours: 7,
      screenType: "LCD",
      screenDetail: '15.6" HD LCD',
      extras: "Ideal oficina básica · 1.74 kg",
      scores: { oficina: 72, gaming: 25, bateria: 68, comodidad: 78, diseno: 65 },
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80"
    },
    {
      id: "nb-ap-mba-m3",
      brand: "Apple",
      model: 'MacBook Air 13" M3',
      year: 2024,
      priceArs: 1950000,
      international: false,
      refurbished: false,
      ramGb: 16,
      storageGb: 512,
      storageType: "SSD",
      processor: "Apple M3 8-Core",
      batteryHours: 18,
      screenType: "IPS",
      screenDetail: '13.6" Liquid Retina IPS',
      extras: "Sin ventilador · 1.24 kg · MagSafe 3",
      scores: { oficina: 98, gaming: 58, bateria: 99, comodidad: 98, diseno: 97 },
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80"
    },
    {
      id: "nb-ap-mbp-m3-refurb",
      brand: "Apple",
      model: 'MacBook Pro 14" M3 (Reacond.)',
      year: 2023,
      priceArs: 2150000,
      international: false,
      refurbished: true,
      ramGb: 16,
      storageGb: 512,
      storageType: "SSD",
      processor: "Apple M3 Pro",
      batteryHours: 17,
      screenType: "Mini-LED",
      screenDetail: '14.2" Liquid Retina XDR Mini-LED 120Hz',
      extras: "HDMI · Lector SD · 1.61 kg",
      scores: { oficina: 98, gaming: 74, bateria: 96, comodidad: 90, diseno: 98 },
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80"
    },
    {
      id: "nb-asus-zenbook-14",
      brand: "ASUS",
      model: "Zenbook 14 OLED UX3405",
      year: 2024,
      priceArs: 1780000,
      international: false,
      refurbished: false,
      ramGb: 16,
      storageGb: 1000,
      storageType: "SSD",
      processor: "Intel Core Ultra 7 155H",
      batteryHours: 15,
      screenType: "OLED",
      screenDetail: '14" 3K OLED 120Hz',
      extras: "1.2 kg · Thunderbolt 4",
      scores: { oficina: 95, gaming: 56, bateria: 92, comodidad: 96, diseno: 95 },
      image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&q=80"
    },
    {
      id: "nb-dell-g15",
      brand: "Dell",
      model: "G15 5530",
      year: 2024,
      priceArs: 1850000,
      international: false,
      refurbished: false,
      ramGb: 16,
      storageGb: 512,
      storageType: "SSD",
      processor: "Intel Core i7-13650HX",
      batteryHours: 5,
      screenType: "IPS",
      screenDetail: '15.6" FHD IPS 165Hz',
      extras: "RTX 4060 8GB · 2.8 kg",
      scores: { oficina: 84, gaming: 91, bateria: 48, comodidad: 58, diseno: 76 },
      image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&q=80"
    },
    {
      id: "nb-sm-gb4-pro",
      brand: "Samsung",
      model: "Galaxy Book4 Pro 14",
      year: 2024,
      priceArs: 2290000,
      international: true,
      refurbished: false,
      ramGb: 16,
      storageGb: 512,
      storageType: "SSD",
      processor: "Intel Core Ultra 7 155H",
      batteryHours: 14,
      screenType: "OLED",
      screenDetail: '14" AMOLED 2X Táctil 120Hz',
      extras: "1.23 kg · Envío Internacional",
      scores: { oficina: 94, gaming: 52, bateria: 90, comodidad: 95, diseno: 94 },
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80"
    },
    {
      id: "nb-acer-nitro-v15",
      brand: "Acer",
      model: "Nitro V 15 ANV15-51",
      year: 2024,
      priceArs: 1490000,
      international: false,
      refurbished: false,
      ramGb: 16,
      storageGb: 512,
      storageType: "SSD",
      processor: "Intel Core i5-13420H",
      batteryHours: 6,
      screenType: "IPS",
      screenDetail: '15.6" FHD IPS 144Hz',
      extras: "RTX 4050 6GB · 2.1 kg",
      scores: { oficina: 82, gaming: 86, bateria: 56, comodidad: 68, diseno: 75 },
      image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&q=80"
    },
    {
      id: "nb-msi-modern-14",
      brand: "MSI",
      model: "Modern 14 C13M",
      year: 2024,
      priceArs: 840000,
      international: false,
      refurbished: false,
      ramGb: 16,
      storageGb: 512,
      storageType: "SSD",
      processor: "Intel Core i5-1335U",
      batteryHours: 8,
      screenType: "IPS",
      screenDetail: '14" FHD IPS',
      extras: "1.4 kg · Ultra liviana",
      scores: { oficina: 86, gaming: 40, bateria: 76, comodidad: 90, diseno: 82 },
      image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&q=80"
    },
    {
      id: "nb-exo-xr5",
      brand: "EXO",
      model: "Smart XR5",
      year: 2024,
      priceArs: 620000,
      international: false,
      refurbished: false,
      ramGb: 8,
      storageGb: 256,
      storageType: "SSD",
      processor: "Intel Core i5-1235U",
      batteryHours: 7,
      screenType: "LCD",
      screenDetail: '15.6" FHD LCD',
      extras: "Garantía local Argentina · 1.65 kg",
      scores: { oficina: 76, gaming: 30, bateria: 68, comodidad: 79, diseno: 68 },
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80"
    },
    {
      id: "nb-gb-g5-kf",
      brand: "Gigabyte",
      model: "G5 KF",
      year: 2024,
      priceArs: 1690000,
      international: false,
      refurbished: false,
      ramGb: 16,
      storageGb: 512,
      storageType: "SSD",
      processor: "Intel Core i5-12500H",
      batteryHours: 5,
      screenType: "IPS",
      screenDetail: '15.6" FHD IPS 144Hz',
      extras: "RTX 4060 8GB · 1.99 kg",
      scores: { oficina: 80, gaming: 89, bateria: 50, comodidad: 70, diseno: 76 },
      image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&q=80"
    }
  ];

  const NOTEBOOKS = RAW_NOTEBOOKS.map((n) => {
    const name = n.model.toLowerCase().startsWith(n.brand.toLowerCase())
      ? n.model
      : `${n.brand} ${n.model}`;
    return {
      ...n,
      type: "notebook",
      name,
      mlListings: makeMlListings(name, n.priceArs, `${n.brand} Oficial`)
    };
  });

  window.RAW_NOTEBOOKS = RAW_NOTEBOOKS;
  window.NOTEBOOKS = NOTEBOOKS;
})();
