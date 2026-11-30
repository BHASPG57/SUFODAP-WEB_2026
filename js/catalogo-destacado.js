/*---------------------------------------------------------------------
  Catálogo Visual de Tienda SUFODAP (2 productos por categoría y marca)
---------------------------------------------------------------------*/

const PRODUCTOS_TIENDA = [
  // ================= DESTACADO TEMPORADA =================
  {
    id: "equipo-temporada",
    nombre: "Equipo de Temporada Ryzen 5 8600G + Monitor 100Hz",
    categoria: "PC de Escritorio",
    subcategoria: "",
    marca: "AMD",
    precio: "$2.760.000",
    imagen: "images/seccpcescritorio.PNG"
  },

  // ================= 1. PROCESADORES =================
  {
    id: "proc-intel-1",
    nombre: "Intel Core i9-14900KF",
    categoria: "Procesadores",
    subcategoria: "",
    marca: "INTEL",
    precio: "$2.760.000",
    imagen: "ftstienda/Intel/Intel Core i9-14900KF.png"
  },
  {
    id: "proc-intel-2",
    nombre: "Intel Core i5-14600K",
    categoria: "Procesadores",
    subcategoria: "",
    marca: "INTEL",
    precio: "Cotizar precio",
    imagen: "ftstienda/Intel/Intel Core i5-14600K.png"
  },
  {
    id: "proc-ryzen-1",
    nombre: "AMD Ryzen™ 9 9950X3D",
    categoria: "Procesadores",
    subcategoria: "",
    marca: "RYZEN",
    precio: "$2.950.000",
    imagen: "ftstienda/Ryzen/AMD Ryzen™ 9 9950X3D.png"
  },
  {
    id: "proc-ryzen-2",
    nombre: "RYZEN 5 5600G 6 Núcleos - 12 Hilos AM4",
    categoria: "Procesadores",
    subcategoria: "",
    marca: "RYZEN",
    precio: "$580.000",
    imagen: "ftstienda/Ryzen/RYZEN 5 5600G 6 Nucleos - 12 Hilos AM4.png"
  },

  // ================= 2. TARJETAS GRÁFICAS =================
  // Nvidia - ASUS
  {
    id: "gpu-nv-asus-1",
    nombre: "ASUS Dual GeForce RTX 4060 8GB OC",
    categoria: "Tarjetas Gráficas",
    subcategoria: "Nvidia",
    marca: "ASUS",
    precio: "Cotizar precio",
    imagen: "ftstienda/Tarjetas Graficas/Nvidia/ASUS/ASUS Dual RTX 4060.png"
  },
  {
    id: "gpu-nv-asus-2",
    nombre: "ASUS TUF Gaming GeForce RTX 4070 SUPER",
    categoria: "Tarjetas Gráficas",
    subcategoria: "Nvidia",
    marca: "ASUS",
    precio: "Cotizar precio",
    imagen: "ftstienda/Tarjetas Graficas/Nvidia/ASUS/ASUS TUF RTX 4070.png"
  },
  // Nvidia - MSI
  {
    id: "gpu-nv-msi-1",
    nombre: "MSI GeForce RTX 4060 Ventus 2X Black 8GB",
    categoria: "Tarjetas Gráficas",
    subcategoria: "Nvidia",
    marca: "MSI",
    precio: "Cotizar precio",
    imagen: "ftstienda/Tarjetas Graficas/Nvidia/MSI/MSI RTX 4060 Ventus.png"
  },
  {
    id: "gpu-nv-msi-2",
    nombre: "MSI GeForce RTX 4070 Gaming X Slim",
    categoria: "Tarjetas Gráficas",
    subcategoria: "Nvidia",
    marca: "MSI",
    precio: "Cotizar precio",
    imagen: "ftstienda/Tarjetas Graficas/Nvidia/MSI/MSI RTX 4070 Gaming.png"
  },
  // Nvidia - GIGABYTE
  {
    id: "gpu-nv-gigabyte-1",
    nombre: "Gigabyte GeForce RTX 4060 Eagle OC 8GB",
    categoria: "Tarjetas Gráficas",
    subcategoria: "Nvidia",
    marca: "GIGABYTE",
    precio: "Cotizar precio",
    imagen: "ftstienda/Tarjetas Graficas/Nvidia/Gigabyte/Gigabyte RTX 4060 Eagle.png"
  },
  {
    id: "gpu-nv-gigabyte-2",
    nombre: "AORUS GeForce RTX 4070 Ti Master 12GB",
    categoria: "Tarjetas Gráficas",
    subcategoria: "Nvidia",
    marca: "GIGABYTE",
    precio: "Cotizar precio",
    imagen: "ftstienda/Tarjetas Graficas/Nvidia/Gigabyte/AORUS RTX 4070 Ti.png"
  },
  // Radeon - XFX
  {
    id: "gpu-rad-xfx-1",
    nombre: "XFX Speedster SWFT 210 Radeon RX 7600 8GB",
    categoria: "Tarjetas Gráficas",
    subcategoria: "Radeon",
    marca: "XFX",
    precio: "Cotizar precio",
    imagen: "ftstienda/Tarjetas Graficas/Radeon/XFX/XFX RX 7600.png"
  },
  {
    id: "gpu-rad-xfx-2",
    nombre: "XFX Speedster QICK 319 Radeon RX 7700 XT",
    categoria: "Tarjetas Gráficas",
    subcategoria: "Radeon",
    marca: "XFX",
    precio: "Cotizar precio",
    imagen: "ftstienda/Tarjetas Graficas/Radeon/XFX/XFX RX 7700 XT.png"
  },
  // Radeon - SAPPHIRE
  {
    id: "gpu-rad-sapphire-1",
    nombre: "Sapphire PULSE Radeon RX 7600 8GB GDDR6",
    categoria: "Tarjetas Gráficas",
    subcategoria: "Radeon",
    marca: "SAPPHIRE",
    precio: "Cotizar precio",
    imagen: "ftstienda/Tarjetas Graficas/Radeon/Sapphire/Sapphire RX 7600.png"
  },
  {
    id: "gpu-rad-sapphire-2",
    nombre: "Sapphire NITRO+ Radeon RX 7800 XT 16GB",
    categoria: "Tarjetas Gráficas",
    subcategoria: "Radeon",
    marca: "SAPPHIRE",
    precio: "Cotizar precio",
    imagen: "ftstienda/Tarjetas Graficas/Radeon/Sapphire/Sapphire RX 7800 XT.png"
  },
  // Radeon - POWER COLOR
  {
    id: "gpu-rad-powercolor-1",
    nombre: "PowerColor Fighter Radeon RX 6600 8GB",
    categoria: "Tarjetas Gráficas",
    subcategoria: "Radeon",
    marca: "POWER COLOR",
    precio: "Cotizar precio",
    imagen: "ftstienda/Tarjetas Graficas/Radeon/PowerColor/PowerColor RX 6600.png"
  },
  {
    id: "gpu-rad-powercolor-2",
    nombre: "PowerColor Hellhound Radeon RX 7700 XT",
    categoria: "Tarjetas Gráficas",
    subcategoria: "Radeon",
    marca: "POWER COLOR",
    precio: "Cotizar precio",
    imagen: "ftstienda/Tarjetas Graficas/Radeon/PowerColor/PowerColor RX 7700 XT.png"
  },
  // Intel ARC - ASROCK
  {
    id: "gpu-arc-asrock-1",
    nombre: "ASRock Intel Arc A750 Challenger D 8GB",
    categoria: "Tarjetas Gráficas",
    subcategoria: "Intel ARC",
    marca: "ASROCK",
    precio: "Cotizar precio",
    imagen: "ftstienda/Tarjetas Graficas/Intel Arc/ASRock/ASRock Arc A750.png"
  },
  {
    id: "gpu-arc-asrock-2",
    nombre: "ASRock Intel Arc A770 Phantom Gaming 16GB",
    categoria: "Tarjetas Gráficas",
    subcategoria: "Intel ARC",
    marca: "ASROCK",
    precio: "Cotizar precio",
    imagen: "ftstienda/Tarjetas Graficas/Intel Arc/ASRock/ASRock Arc A770.png"
  },
  // Intel ARC - GUNNIR
  {
    id: "gpu-arc-gunnir-1",
    nombre: "GUNNIR Intel Arc A750 Photon 8GB OC",
    categoria: "Tarjetas Gráficas",
    subcategoria: "Intel ARC",
    marca: "GUNNIR",
    precio: "Cotizar precio",
    imagen: "ftstienda/Tarjetas Graficas/Intel Arc/Gunnir/GUNNIR Arc A750.png"
  },
  {
    id: "gpu-arc-gunnir-2",
    nombre: "GUNNIR Intel Arc A770 Flux 16GB OC",
    categoria: "Tarjetas Gráficas",
    subcategoria: "Intel ARC",
    marca: "GUNNIR",
    precio: "Cotizar precio",
    imagen: "ftstienda/Tarjetas Graficas/Intel Arc/Gunnir/GUNNIR Arc A770.png"
  },

  // ================= 3. MEMORIAS RAM =================
  // GSKILL
  {
    id: "ram-gskill-1",
    nombre: "G.Skill Trident Z5 RGB 32GB (2x16GB) DDR5",
    categoria: "Memorias RAM",
    subcategoria: "",
    marca: "GSKILL",
    precio: "Cotizar precio",
    imagen: "ftstienda/RAM/GSkill/GSkill Trident Z5 RGB.png"
  },
  {
    id: "ram-gskill-2",
    nombre: "G.Skill Trident Z Neo 16GB (2x8GB) DDR4",
    categoria: "Memorias RAM",
    subcategoria: "",
    marca: "GSKILL",
    precio: "Cotizar precio",
    imagen: "ftstienda/RAM/GSkill/GSkill Trident Z Neo.png"
  },
  // CORSAIR
  {
    id: "ram-corsair-1",
    nombre: "Corsair Vengeance RGB Pro 16GB (2x8GB) DDR4",
    categoria: "Memorias RAM",
    subcategoria: "",
    marca: "CORSAIR",
    precio: "Cotizar precio",
    imagen: "ftstienda/RAM/Corsair/Corsair Vengeance RGB Pro.png"
  },
  {
    id: "ram-corsair-2",
    nombre: "Corsair Vengeance DDR5 32GB (2x16GB) 6000MHz",
    categoria: "Memorias RAM",
    subcategoria: "",
    marca: "CORSAIR",
    precio: "Cotizar precio",
    imagen: "ftstienda/RAM/Corsair/Corsair Vengeance DDR5.png"
  },
  // PATRIOT
  {
    id: "ram-patriot-1",
    nombre: "Patriot Viper Steel 16GB (2x8GB) DDR4 3200MHz",
    categoria: "Memorias RAM",
    subcategoria: "",
    marca: "PATRIOT",
    precio: "Cotizar precio",
    imagen: "ftstienda/RAM/Patriot/Patriot Viper Steel.png"
  },
  {
    id: "ram-patriot-2",
    nombre: "Patriot Viper Venom RGB 32GB (2x16GB) DDR5",
    categoria: "Memorias RAM",
    subcategoria: "",
    marca: "PATRIOT",
    precio: "Cotizar precio",
    imagen: "ftstienda/RAM/Patriot/Patriot Viper Venom.png"
  },
  // KINGSTON
  {
    id: "ram-kingston-1",
    nombre: "Kingston FURY Beast 16GB (2x8GB) DDR4 3200MHz",
    categoria: "Memorias RAM",
    subcategoria: "",
    marca: "KINGSTON",
    precio: "Cotizar precio",
    imagen: "ftstienda/RAM/Kingston/Kingston Fury Beast DDR4.png"
  },
  {
    id: "ram-kingston-2",
    nombre: "Kingston FURY Beast RGB 32GB (2x16GB) DDR5",
    categoria: "Memorias RAM",
    subcategoria: "",
    marca: "KINGSTON",
    precio: "Cotizar precio",
    imagen: "ftstienda/RAM/Kingston/Kingston Fury Beast DDR5.png"
  },
  // SAMSUNG
  {
    id: "ram-samsung-1",
    nombre: "Memoria RAM Samsung 16GB DDR4 3200MHz",
    categoria: "Memorias RAM",
    subcategoria: "",
    marca: "SAMSUNG",
    precio: "Cotizar precio",
    imagen: "ftstienda/RAM/Samsung/Samsung RAM DDR4.png"
  },
  {
    id: "ram-samsung-2",
    nombre: "Memoria RAM Samsung 16GB DDR5 4800MHz",
    categoria: "Memorias RAM",
    subcategoria: "",
    marca: "SAMSUNG",
    precio: "Cotizar precio",
    imagen: "ftstienda/RAM/Samsung/Samsung RAM DDR5.png"
  },

  // ================= 4. MOTHER BOARDS =================
  // GIGABYTE
  {
    id: "mb-gigabyte-1",
    nombre: "AORUS Gigabyte Z690 Elite",
    categoria: "Mother Boards",
    subcategoria: "",
    marca: "GIGABYTE",
    precio: "$1.270.000",
    imagen: "ftstienda/Mother Boards/Gigabyte/AORUS Gigabyte Z690 elite.png"
  },
  {
    id: "mb-gigabyte-2",
    nombre: "Gigabyte B550 AORUS Elite V2",
    categoria: "Mother Boards",
    subcategoria: "",
    marca: "GIGABYTE",
    precio: "Cotizar precio",
    imagen: "images/b550elite.png"
  },
  // ASUS
  {
    id: "mb-asus-1",
    nombre: "ASUS TUF Gaming B550M-PLUS WiFi II",
    categoria: "Mother Boards",
    subcategoria: "",
    marca: "ASUS",
    precio: "Cotizar precio",
    imagen: "ftstienda/Mother Boards/ASUS/ASUS TUF B550M.png"
  },
  {
    id: "mb-asus-2",
    nombre: "ASUS ROG Strix B650-A Gaming WiFi AM5",
    categoria: "Mother Boards",
    subcategoria: "",
    marca: "ASUS",
    precio: "Cotizar precio",
    imagen: "ftstienda/Mother Boards/ASUS/ASUS ROG B650.png"
  },
  // ASROCK
  {
    id: "mb-asrock-1",
    nombre: "ASRock B550M Pro4 Micro-ATX AM4",
    categoria: "Mother Boards",
    subcategoria: "",
    marca: "ASROCK",
    precio: "Cotizar precio",
    imagen: "ftstienda/Mother Boards/ASRock/ASRock B550M Pro4.png"
  },
  {
    id: "mb-asrock-2",
    nombre: "ASRock B650M PG Riptide WiFi AM5",
    categoria: "Mother Boards",
    subcategoria: "",
    marca: "ASROCK",
    precio: "Cotizar precio",
    imagen: "ftstienda/Mother Boards/ASRock/ASRock B650M Riptide.png"
  },

  // ================= 5. FUENTES DE PODER =================
  // COUGAR
  {
    id: "psu-cougar-1",
    nombre: "Fuente Cougar VTE 600W 80 Plus Bronze",
    categoria: "Fuentes de Poder",
    subcategoria: "",
    marca: "COUGAR",
    precio: "Cotizar precio",
    imagen: "ftstienda/Fuentes/Cougar/Cougar VTE 600W.png"
  },
  {
    id: "psu-cougar-2",
    nombre: "Fuente Cougar GEX 750W 80 Plus Gold Modular",
    categoria: "Fuentes de Poder",
    subcategoria: "",
    marca: "COUGAR",
    precio: "Cotizar precio",
    imagen: "ftstienda/Fuentes/Cougar/Cougar GEX 750W.png"
  },
  // AZZA
  {
    id: "psu-azza-1",
    nombre: "Fuente AZZA PSAZ 650W 80 Plus Bronze",
    categoria: "Fuentes de Poder",
    subcategoria: "",
    marca: "AZZA",
    precio: "Cotizar precio",
    imagen: "ftstienda/Fuentes/AZZA/AZZA 650W Bronze.png"
  },
  {
    id: "psu-azza-2",
    nombre: "Fuente AZZA PSAZ 750W ARGB 80 Plus Bronze",
    categoria: "Fuentes de Poder",
    subcategoria: "",
    marca: "AZZA",
    precio: "Cotizar precio",
    imagen: "ftstienda/Fuentes/AZZA/AZZA 750W ARGB.png"
  },
  // CORSAIR
  {
    id: "psu-corsair-1",
    nombre: "Fuente Corsair CX650 650W 80 Plus Bronze",
    categoria: "Fuentes de Poder",
    subcategoria: "",
    marca: "CORSAIR",
    precio: "Cotizar precio",
    imagen: "ftstienda/Fuentes/Corsair/Corsair CX650.png"
  },
  {
    id: "psu-corsair-2",
    nombre: "Fuente Corsair RM750e 750W 80 Plus Gold Modular",
    categoria: "Fuentes de Poder",
    subcategoria: "",
    marca: "CORSAIR",
    precio: "Cotizar precio",
    imagen: "ftstienda/Fuentes/Corsair/Corsair RM750e.png"
  },
  // XPG
  {
    id: "psu-xpg-1",
    nombre: "Fuente XPG Pylon 650W 80 Plus Bronze",
    categoria: "Fuentes de Poder",
    subcategoria: "",
    marca: "XPG",
    precio: "Cotizar precio",
    imagen: "ftstienda/Fuentes/XPG/XPG Pylon 650W.png"
  },
  {
    id: "psu-xpg-2",
    nombre: "Fuente XPG Core Reactor 750W 80 Plus Gold",
    categoria: "Fuentes de Poder",
    subcategoria: "",
    marca: "XPG",
    precio: "Cotizar precio",
    imagen: "ftstienda/Fuentes/XPG/XPG Core Reactor 750W.png"
  },
  // THERMALTAKE
  {
    id: "psu-thermaltake-1",
    nombre: "Fuente Thermaltake Smart 600W 80 Plus White",
    categoria: "Fuentes de Poder",
    subcategoria: "",
    marca: "THERMALTAKE",
    precio: "Cotizar precio",
    imagen: "ftstienda/Fuentes/Thermaltake/Thermaltake Smart 600W.png"
  },
  {
    id: "psu-thermaltake-2",
    nombre: "Fuente Thermaltake Toughpower GF1 750W Gold",
    categoria: "Fuentes de Poder",
    subcategoria: "",
    marca: "THERMALTAKE",
    precio: "Cotizar precio",
    imagen: "ftstienda/Fuentes/Thermaltake/Thermaltake GF1 750W.png"
  },

  // ================= 6. ALMACENAMIENTO INTERNO =================
  // HDD - SEAGATE
  {
    id: "hdd-seagate-1",
    nombre: "Disco Duro Seagate Barracuda 1TB 7200RPM",
    categoria: "Almacenamiento Interno",
    subcategoria: "HDD",
    marca: "SEAGATE",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/HDD/Seagate 1TB.png"
  },
  {
    id: "hdd-seagate-2",
    nombre: "Disco Duro Seagate Barracuda 2TB SATA 3",
    categoria: "Almacenamiento Interno",
    subcategoria: "HDD",
    marca: "SEAGATE",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/HDD/Seagate 2TB.png"
  },
  // HDD - WESTERN DIGITAL
  {
    id: "hdd-wd-1",
    nombre: "Disco Duro WD Blue 1TB 7200RPM SATA",
    categoria: "Almacenamiento Interno",
    subcategoria: "HDD",
    marca: "WESTERN DIGITAL",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/HDD/WD Blue 1TB.png"
  },
  {
    id: "hdd-wd-2",
    nombre: "Disco Duro WD Blue 2TB 3.5 SATA 6Gb/s",
    categoria: "Almacenamiento Interno",
    subcategoria: "HDD",
    marca: "WESTERN DIGITAL",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/HDD/WD Blue 2TB.png"
  },
  // HDD - TOSHIBA
  {
    id: "hdd-toshiba-1",
    nombre: "Disco Duro Toshiba P300 1TB 7200RPM",
    categoria: "Almacenamiento Interno",
    subcategoria: "HDD",
    marca: "TOSHIBA",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/HDD/Toshiba P300 1TB.png"
  },
  {
    id: "hdd-toshiba-2",
    nombre: "Disco Duro Toshiba P300 2TB Alto Rendimiento",
    categoria: "Almacenamiento Interno",
    subcategoria: "HDD",
    marca: "TOSHIBA",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/HDD/Toshiba P300 2TB.png"
  },

  // SSD 2.5 - PATRIOT
  {
    id: "ssd25-patriot-1",
    nombre: "SSD Patriot P210 512GB SATA III 2.5",
    categoria: "Almacenamiento Interno",
    subcategoria: "SSD 2.5",
    marca: "PATRIOT",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/SSD 2.5/Patriot P210 512GB.png"
  },
  {
    id: "ssd25-patriot-2",
    nombre: "SSD Patriot Burst Elite 960GB SATA 2.5",
    categoria: "Almacenamiento Interno",
    subcategoria: "SSD 2.5",
    marca: "PATRIOT",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/SSD 2.5/Patriot Burst 960GB.png"
  },
  // SSD 2.5 - CRUCIAL
  {
    id: "ssd25-crucial-1",
    nombre: "DISCO CRUCIAL BX500 1TB SSD 2.5",
    categoria: "Almacenamiento Interno",
    subcategoria: "SSD 2.5",
    marca: "CRUCIAL",
    precio: "$580.000",
    imagen: "ftstienda/Almacenamiento Interno/SSD 2.5/DISCO CRUCIAL BX500 1TB.png"
  },
  {
    id: "ssd25-crucial-2",
    nombre: "DISCO CRUCIAL BX500 480GB SSD 2.5",
    categoria: "Almacenamiento Interno",
    subcategoria: "SSD 2.5",
    marca: "CRUCIAL",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/SSD 2.5/Crucial BX500 480GB.png"
  },
  // SSD 2.5 - SAMSUNG
  {
    id: "ssd25-samsung-1",
    nombre: "SSD Samsung 870 EVO 500GB SATA 2.5",
    categoria: "Almacenamiento Interno",
    subcategoria: "SSD 2.5",
    marca: "SAMSUNG",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/SSD 2.5/Samsung 870 EVO 500GB.png"
  },
  {
    id: "ssd25-samsung-2",
    nombre: "SSD Samsung 870 EVO 1TB SATA 2.5",
    categoria: "Almacenamiento Interno",
    subcategoria: "SSD 2.5",
    marca: "SAMSUNG",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/SSD 2.5/Samsung 870 EVO 1TB.png"
  },
  // SSD 2.5 - KINGSTON
  {
    id: "ssd25-kingston-1",
    nombre: "SSD Kingston A400 480GB SATA III 2.5",
    categoria: "Almacenamiento Interno",
    subcategoria: "SSD 2.5",
    marca: "KINGSTON",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/SSD 2.5/Kingston A400 480GB.png"
  },
  {
    id: "ssd25-kingston-2",
    nombre: "SSD Kingston A400 960GB SATA III 2.5",
    categoria: "Almacenamiento Interno",
    subcategoria: "SSD 2.5",
    marca: "KINGSTON",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/SSD 2.5/Kingston A400 960GB.png"
  },

  // SSD M.2 - PATRIOT
  {
    id: "m2-patriot-1",
    nombre: "SSD M.2 NVMe Patriot P300 512GB PCIe Gen3",
    categoria: "Almacenamiento Interno",
    subcategoria: "SSD M.2",
    marca: "PATRIOT",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/SSD M.2/Patriot P300 512GB.png"
  },
  {
    id: "m2-patriot-2",
    nombre: "SSD M.2 NVMe Patriot Viper VP4300 Lite 1TB",
    categoria: "Almacenamiento Interno",
    subcategoria: "SSD M.2",
    marca: "PATRIOT",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/SSD M.2/Patriot VP4300 1TB.png"
  },
  // SSD M.2 - CRUCIAL
  {
    id: "m2-crucial-1",
    nombre: "SSD M.2 NVMe Crucial P3 Plus 500GB Gen4",
    categoria: "Almacenamiento Interno",
    subcategoria: "SSD M.2",
    marca: "CRUCIAL",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/SSD M.2/Crucial P3 Plus 500GB.png"
  },
  {
    id: "m2-crucial-2",
    nombre: "SSD M.2 NVMe Crucial P3 Plus 1TB Gen4",
    categoria: "Almacenamiento Interno",
    subcategoria: "SSD M.2",
    marca: "CRUCIAL",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/SSD M.2/Crucial P3 Plus 1TB.png"
  },
  // SSD M.2 - SAMSUNG
  {
    id: "m2-samsung-1",
    nombre: "SSD M.2 NVMe Samsung 980 500GB PCIe 3.0",
    categoria: "Almacenamiento Interno",
    subcategoria: "SSD M.2",
    marca: "SAMSUNG",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/SSD M.2/Samsung 980 500GB.png"
  },
  {
    id: "m2-samsung-2",
    nombre: "SSD M.2 NVMe Samsung 990 PRO 1TB PCIe 4.0",
    categoria: "Almacenamiento Interno",
    subcategoria: "SSD M.2",
    marca: "SAMSUNG",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/SSD M.2/Samsung 990 PRO 1TB.png"
  },
  // SSD M.2 - KINGSTON
  {
    id: "m2-kingston-1",
    nombre: "SSD M.2 NVMe Kingston NV2 500GB PCIe 4.0",
    categoria: "Almacenamiento Interno",
    subcategoria: "SSD M.2",
    marca: "KINGSTON",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/SSD M.2/Kingston NV2 500GB.png"
  },
  {
    id: "m2-kingston-2",
    nombre: "SSD M.2 NVMe Kingston NV2 1TB PCIe 4.0",
    categoria: "Almacenamiento Interno",
    subcategoria: "SSD M.2",
    marca: "KINGSTON",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Interno/SSD M.2/Kingston NV2 1TB.png"
  },

  // ================= 7. CHASIS (DIRECTO POR MARCA) =================
  // COOLER MASTER
  {
    id: "chasis-cm-1",
    nombre: "Chasis Cooler Master MasterBox Q300L (Micro-ATX)",
    categoria: "Chasis",
    subcategoria: "",
    marca: "COOLER MASTER",
    precio: "Cotizar precio",
    imagen: "ftstienda/Chasis/Cooler Master/Cooler Master Q300L.png"
  },
  {
    id: "chasis-cm-2",
    nombre: "Chasis Cooler Master CMP 520 ARGB (ATX)",
    categoria: "Chasis",
    subcategoria: "",
    marca: "COOLER MASTER",
    precio: "Cotizar precio",
    imagen: "ftstienda/Chasis/Cooler Master/Cooler Master CMP 520.png"
  },
  // XPG
  {
    id: "chasis-xpg-1",
    nombre: "Chasis XPG Valor Air Mid-Tower 4x120mm (ATX)",
    categoria: "Chasis",
    subcategoria: "",
    marca: "XPG",
    precio: "Cotizar precio",
    imagen: "ftstienda/Chasis/XPG/XPG Valor Air.png"
  },
  {
    id: "chasis-xpg-2",
    nombre: "Chasis XPG Starker Air Vidrio Templado (ATX)",
    categoria: "Chasis",
    subcategoria: "",
    marca: "XPG",
    precio: "Cotizar precio",
    imagen: "ftstienda/Chasis/XPG/XPG Starker Air.png"
  },
  // GIGABYTE
  {
    id: "chasis-gigabyte-1",
    nombre: "Chasis Gigabyte C200 Glass RGB (ATX)",
    categoria: "Chasis",
    subcategoria: "",
    marca: "GIGABYTE",
    precio: "Cotizar precio",
    imagen: "ftstienda/Chasis/Gigabyte/Gigabyte C200 Glass.png"
  },
  {
    id: "chasis-gigabyte-2",
    nombre: "Chasis AORUS C300 Glass RGB (ATX)",
    categoria: "Chasis",
    subcategoria: "",
    marca: "GIGABYTE",
    precio: "Cotizar precio",
    imagen: "ftstienda/Chasis/Gigabyte/AORUS C300 Glass.png"
  },
  // WATTANA
  {
    id: "chasis-wattana-1",
    nombre: "Chasis Gamer Wattana Obelisk ARGB (ATX)",
    categoria: "Chasis",
    subcategoria: "",
    marca: "WATTANA",
    precio: "Cotizar precio",
    imagen: "ftstienda/Chasis/Wattana/Wattana Obelisk.png"
  },
  {
    id: "chasis-wattana-2",
    nombre: "Chasis Gamer Wattana Heka Vidrio Templado (Micro-ATX)",
    categoria: "Chasis",
    subcategoria: "",
    marca: "WATTANA",
    precio: "Cotizar precio",
    imagen: "ftstienda/Chasis/Wattana/Wattana Heka.png"
  },
  // THERMALTAKE
  {
    id: "chasis-tt-1",
    nombre: "Chasis Thermaltake S100 TG Snow (Micro-ATX)",
    categoria: "Chasis",
    subcategoria: "",
    marca: "THERMALTAKE",
    precio: "Cotizar precio",
    imagen: "ftstienda/Chasis/Thermaltake/Thermaltake S100.png"
  },
  {
    id: "chasis-tt-2",
    nombre: "Chasis Thermaltake V250 TG ARGB (ATX)",
    categoria: "Chasis",
    subcategoria: "",
    marca: "THERMALTAKE",
    precio: "Cotizar precio",
    imagen: "ftstienda/Chasis/Thermaltake/Thermaltake V250.png"
  },
  // POWER GROUP
  {
    id: "chasis-pg-1",
    nombre: "Chasis Power Group L25 Vidrio Templado (ATX)",
    categoria: "Chasis",
    subcategoria: "",
    marca: "POWER GROUP",
    precio: "Cotizar precio",
    imagen: "ftstienda/Chasis/Power Group/Power Group L25.png"
  },
  {
    id: "chasis-pg-2",
    nombre: "Chasis Power Group X12 RGB (Micro-ATX)",
    categoria: "Chasis",
    subcategoria: "",
    marca: "POWER GROUP",
    precio: "Cotizar precio",
    imagen: "ftstienda/Chasis/Power Group/Power Group X12.png"
  },

  // ================= 8. REFRIGERACIÓN =================
  // Aire - COOLER MASTER
  {
    id: "ref-aire-cm-1",
    nombre: "Disipador Cooler Master Hyper 212 Spectrum V3",
    categoria: "Refrigeración",
    subcategoria: "Aire",
    marca: "COOLER MASTER",
    precio: "Cotizar precio",
    imagen: "ftstienda/Refrigeracion/Aire/Cooler Master Hyper 212.png"
  },
  {
    id: "ref-aire-cm-2",
    nombre: "Disipador Cooler Master Hyper 620S Dual Tower",
    categoria: "Refrigeración",
    subcategoria: "Aire",
    marca: "COOLER MASTER",
    precio: "Cotizar precio",
    imagen: "ftstienda/Refrigeracion/Aire/Cooler Master Hyper 620S.png"
  },
  // Aire - COUGAR
  {
    id: "ref-aire-cougar-1",
    nombre: "Disipador Cougar Forza 50 Essential",
    categoria: "Refrigeración",
    subcategoria: "Aire",
    marca: "COUGAR",
    precio: "Cotizar precio",
    imagen: "ftstienda/Refrigeracion/Aire/Cougar Forza 50.png"
  },
  {
    id: "ref-aire-cougar-2",
    nombre: "Disipador Cougar Forza 85 ARGB",
    categoria: "Refrigeración",
    subcategoria: "Aire",
    marca: "COUGAR",
    precio: "Cotizar precio",
    imagen: "ftstienda/Refrigeracion/Aire/Cougar Forza 85.png"
  },
  // Líquida - COOLER MASTER
  {
    id: "ref-liq-cm-1",
    nombre: "Refrigeración Líquida Cooler Master MasterLiquid 240L",
    categoria: "Refrigeración",
    subcategoria: "Líquida",
    marca: "COOLER MASTER",
    precio: "Cotizar precio",
    imagen: "ftstienda/Refrigeracion/Liquida/Cooler Master 240L.png"
  },
  {
    id: "ref-liq-cm-2",
    nombre: "Refrigeración Líquida Cooler Master MasterLiquid 360L",
    categoria: "Refrigeración",
    subcategoria: "Líquida",
    marca: "COOLER MASTER",
    precio: "Cotizar precio",
    imagen: "ftstienda/Refrigeracion/Liquida/Cooler Master 360L.png"
  },
  // Líquida - COUGAR
  {
    id: "ref-liq-cougar-1",
    nombre: "Refrigeración Líquida Cougar Poseidon GT 240 ARGB",
    categoria: "Refrigeración",
    subcategoria: "Líquida",
    marca: "COUGAR",
    precio: "Cotizar precio",
    imagen: "ftstienda/Refrigeracion/Liquida/Cougar Poseidon 240.png"
  },
  {
    id: "ref-liq-cougar-2",
    nombre: "Refrigeración Líquida Cougar Aqua ARGB 360",
    categoria: "Refrigeración",
    subcategoria: "Líquida",
    marca: "COUGAR",
    precio: "Cotizar precio",
    imagen: "ftstienda/Refrigeracion/Liquida/Cougar Aqua 360.png"
  },
  // Líquida - GIGABYTE
  {
    id: "ref-liq-gigabyte-1",
    nombre: "Refrigeración Líquida AORUS Waterforce X 240",
    categoria: "Refrigeración",
    subcategoria: "Líquida",
    marca: "GIGABYTE",
    precio: "Cotizar precio",
    imagen: "ftstienda/Refrigeracion/Liquida/AORUS Waterforce 240.png"
  },
  {
    id: "ref-liq-gigabyte-2",
    nombre: "Refrigeración Líquida Gigabyte Gaming 360 ARGB",
    categoria: "Refrigeración",
    subcategoria: "Líquida",
    marca: "GIGABYTE",
    precio: "Cotizar precio",
    imagen: "ftstienda/Refrigeracion/Liquida/Gigabyte Gaming 360.png"
  },

  // ================= 9. MONITORES =================
  // LG
  {
    id: "mon-lg-1",
    nombre: "Monitor Gamer LG UltraGear 24\" 144Hz 1ms IPS",
    categoria: "Monitores",
    subcategoria: "",
    marca: "LG",
    precio: "Cotizar precio",
    imagen: "ftstienda/Monitores/LG/LG UltraGear 24.png"
  },
  {
    id: "mon-lg-2",
    nombre: "Monitor Gamer LG UltraGear 27\" 144Hz 1ms",
    categoria: "Monitores",
    subcategoria: "",
    marca: "LG",
    precio: "Cotizar precio",
    imagen: "images/27gn65r.jpg"
  },
  // SAMSUNG
  {
    id: "mon-samsung-1",
    nombre: "Monitor Gamer Samsung Odyssey G3 24\" 144Hz",
    categoria: "Monitores",
    subcategoria: "",
    marca: "SAMSUNG",
    precio: "Cotizar precio",
    imagen: "ftstienda/Monitores/Samsung/Samsung Odyssey G3 24.png"
  },
  {
    id: "mon-samsung-2",
    nombre: "Monitor Curvo Samsung Odyssey G5 27\" QHD 165Hz",
    categoria: "Monitores",
    subcategoria: "",
    marca: "SAMSUNG",
    precio: "Cotizar precio",
    imagen: "ftstienda/Monitores/Samsung/Samsung Odyssey G5 27.png"
  },
  // GIGABYTE
  {
    id: "mon-gigabyte-1",
    nombre: "Monitor Gamer Gigabyte G24F 2 24\" 180Hz IPS",
    categoria: "Monitores",
    subcategoria: "",
    marca: "GIGABYTE",
    precio: "Cotizar precio",
    imagen: "ftstienda/Monitores/Gigabyte/Gigabyte G24F 2.png"
  },
  {
    id: "mon-gigabyte-2",
    nombre: "Monitor Gamer Gigabyte GS27QC 27\" Curvo 165Hz",
    categoria: "Monitores",
    subcategoria: "",
    marca: "GIGABYTE",
    precio: "Cotizar precio",
    imagen: "ftstienda/Monitores/Gigabyte/Gigabyte GS27QC.png"
  },
  // ASUS
  {
    id: "mon-asus-1",
    nombre: "Monitor Gamer ASUS TUF Gaming VG249Q1A 23.8\" 165Hz",
    categoria: "Monitores",
    subcategoria: "",
    marca: "ASUS",
    precio: "Cotizar precio",
    imagen: "ftstienda/Monitores/ASUS/ASUS TUF VG249Q1A.png"
  },
  {
    id: "mon-asus-2",
    nombre: "Monitor Gamer ASUS ROG Strix XG27ACS 27\" 180Hz",
    categoria: "Monitores",
    subcategoria: "",
    marca: "ASUS",
    precio: "Cotizar precio",
    imagen: "ftstienda/Monitores/ASUS/ASUS ROG XG27ACS.png"
  },
  // AOC
  {
    id: "mon-aoc-1",
    nombre: "Monitor Gamer AOC 24G2SPE 24\" 165Hz 1ms IPS",
    categoria: "Monitores",
    subcategoria: "",
    marca: "AOC",
    precio: "Cotizar precio",
    imagen: "ftstienda/Monitores/AOC/AOC 24G2SPE.png"
  },
  {
    id: "mon-aoc-2",
    nombre: "Monitor Gamer Curvo AOC C27G2Z 27\" 240Hz",
    categoria: "Monitores",
    subcategoria: "",
    marca: "AOC",
    precio: "Cotizar precio",
    imagen: "ftstienda/Monitores/AOC/AOC C27G2Z.png"
  },

  // ================= 10. TECLADO =================
  // LOGITECH
  {
    id: "tec-logitech-1",
    nombre: "Teclado Mecánico Logitech G Pro TKL",
    categoria: "Teclado",
    subcategoria: "",
    marca: "LOGITECH",
    precio: "Cotizar precio",
    imagen: "ftstienda/Teclado/Logitech/Logitech G Pro.png"
  },
  {
    id: "tec-logitech-2",
    nombre: "Teclado Gamer Logitech G213 Prodigy RGB",
    categoria: "Teclado",
    subcategoria: "",
    marca: "LOGITECH",
    precio: "Cotizar precio",
    imagen: "ftstienda/Teclado/Logitech/Logitech G213.png"
  },
  // XPG
  {
    id: "tec-xpg-1",
    nombre: "Teclado Mecánico XPG Summoner RGB Cherry MX",
    categoria: "Teclado",
    subcategoria: "",
    marca: "XPG",
    precio: "Cotizar precio",
    imagen: "ftstienda/Teclado/XPG/XPG Summoner.png"
  },
  {
    id: "tec-xpg-2",
    nombre: "Teclado Gamer XPG Mage Mecánico RGB",
    categoria: "Teclado",
    subcategoria: "",
    marca: "XPG",
    precio: "Cotizar precio",
    imagen: "ftstienda/Teclado/XPG/XPG Mage.png"
  },
  // RAZER
  {
    id: "tec-razer-1",
    nombre: "Teclado Gamer Razer Ornata V3 X",
    categoria: "Teclado",
    subcategoria: "",
    marca: "RAZER",
    precio: "Cotizar precio",
    imagen: "ftstienda/Teclado/Razer/Razer Ornata V3.png"
  },
  {
    id: "tec-razer-2",
    nombre: "Teclado Mecánico Razer BlackWidow V3",
    categoria: "Teclado",
    subcategoria: "",
    marca: "RAZER",
    precio: "Cotizar precio",
    imagen: "ftstienda/Teclado/Razer/Razer BlackWidow V3.png"
  },
  // REDRAGON
  {
    id: "tec-redragon-1",
    nombre: "Teclado Mecánico Redragon Kumara K552 RGB",
    categoria: "Teclado",
    subcategoria: "",
    marca: "REDRAGON",
    precio: "Cotizar precio",
    imagen: "ftstienda/Teclado/Redragon/Redragon Kumara K552.png"
  },
  {
    id: "tec-redragon-2",
    nombre: "Teclado Mecánico Inalámbrico Redragon Dragonborn K630",
    categoria: "Teclado",
    subcategoria: "",
    marca: "REDRAGON",
    precio: "Cotizar precio",
    imagen: "ftstienda/Teclado/Redragon/Redragon Dragonborn K630.png"
  },

  // ================= 11. MOUSE =================
  // LOGITECH
  {
    id: "mouse-logitech-1",
    nombre: "MOUSE G502 HERO K/DA PARA JUEGOS DE ALTO RENDIMIENTO",
    categoria: "Mouse",
    subcategoria: "",
    marca: "LOGITECH",
    precio: "Cotizar precio",
    imagen: "ftstienda/Mouse/Logitech/MOUSE G502 HERO KDA.png"
  },
  {
    id: "mouse-logitech-2",
    nombre: "Mouse Gamer Logitech G203 Lightsync RGB",
    categoria: "Mouse",
    subcategoria: "",
    marca: "LOGITECH",
    precio: "Cotizar precio",
    imagen: "ftstienda/Mouse/Logitech/Logitech G203.png"
  },
  // RAZER
  {
    id: "mouse-razer-1",
    nombre: "Mouse Gamer Razer DeathAdder Essential",
    categoria: "Mouse",
    subcategoria: "",
    marca: "RAZER",
    precio: "Cotizar precio",
    imagen: "ftstienda/Mouse/Razer/Razer DeathAdder Essential.png"
  },
  {
    id: "mouse-razer-2",
    nombre: "Mouse Gamer Razer Cobra RGB Ultra Ligero",
    categoria: "Mouse",
    subcategoria: "",
    marca: "RAZER",
    precio: "Cotizar precio",
    imagen: "ftstienda/Mouse/Razer/Razer Cobra.png"
  },
  // REDRAGON
  {
    id: "mouse-redragon-1",
    nombre: "Mouse Gamer Redragon Cobra M711 Chroma RGB",
    categoria: "Mouse",
    subcategoria: "",
    marca: "REDRAGON",
    precio: "Cotizar precio",
    imagen: "ftstienda/Mouse/Redragon/Redragon Cobra M711.png"
  },
  {
    id: "mouse-redragon-2",
    nombre: "Mouse Gamer Inalámbrico Redragon Storm Pro M808",
    categoria: "Mouse",
    subcategoria: "",
    marca: "REDRAGON",
    precio: "Cotizar precio",
    imagen: "ftstienda/Mouse/Redragon/Redragon Storm Pro.png"
  },

  // ================= 12. ALMACENAMIENTO EXTERNO =================
  // Disco Duro Externo - TOSHIBA
  {
    id: "ext-hdd-toshiba-1",
    nombre: "Disco Duro Externo Toshiba Canvio Basics 1TB USB 3.0",
    categoria: "Almacenamiento Externo",
    subcategoria: "Disco Duro Externo",
    marca: "TOSHIBA",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Externo/HDD/Toshiba Canvio 1TB.png"
  },
  {
    id: "ext-hdd-toshiba-2",
    nombre: "Disco Duro Externo Toshiba Canvio Basics 2TB USB 3.0",
    categoria: "Almacenamiento Externo",
    subcategoria: "Disco Duro Externo",
    marca: "TOSHIBA",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Externo/HDD/Toshiba Canvio 2TB.png"
  },
  // Disco Externo SSD - ADATA
  {
    id: "ext-ssd-adata-1",
    nombre: "SSD Externo ADATA SD620 512GB USB 3.2",
    categoria: "Almacenamiento Externo",
    subcategoria: "Disco Externo SSD",
    marca: "ADATA",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Externo/SSD/ADATA SD620 512GB.png"
  },
  {
    id: "ext-ssd-adata-2",
    nombre: "SSD Externo ADATA SE760 1TB USB-C",
    categoria: "Almacenamiento Externo",
    subcategoria: "Disco Externo SSD",
    marca: "ADATA",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Externo/SSD/ADATA SE760 1TB.png"
  },
  // USB - KINGSTON
  {
    id: "ext-usb-kingston-1",
    nombre: "Memoria USB Kingston DataTraveler Exodia 64GB USB 3.2",
    categoria: "Almacenamiento Externo",
    subcategoria: "USB",
    marca: "KINGSTON",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Externo/USB/Kingston Exodia 64GB.png"
  },
  {
    id: "ext-usb-kingston-2",
    nombre: "Memoria USB Kingston DataTraveler Exodia 128GB USB 3.2",
    categoria: "Almacenamiento Externo",
    subcategoria: "USB",
    marca: "KINGSTON",
    precio: "Cotizar precio",
    imagen: "ftstienda/Almacenamiento Externo/USB/Kingston Exodia 128GB.png"
  },

  // ================= 13. PORTÁTILES =================
  // LENOVO
  {
    id: "port-lenovo-1",
    nombre: "Portátil Gamer Lenovo LOQ 15\" Core i5 RTX 4050",
    categoria: "Portátiles",
    subcategoria: "",
    marca: "LENOVO",
    precio: "Cotizar precio",
    imagen: "ftstienda/Portatiles/Lenovo/Lenovo LOQ 15.png"
  },
  {
    id: "port-lenovo-2",
    nombre: "Portátil Lenovo IdeaPad Slim 3 Ryzen 5 16GB RAM",
    categoria: "Portátiles",
    subcategoria: "",
    marca: "LENOVO",
    precio: "Cotizar precio",
    imagen: "ftstienda/Portatiles/Lenovo/Lenovo IdeaPad Slim 3.png"
  },
  // ASUS
  {
    id: "port-asus-1",
    nombre: "Portátil Gamer ASUS TUF Gaming F15 Core i5 RTX 3050",
    categoria: "Portátiles",
    subcategoria: "",
    marca: "ASUS",
    precio: "Cotizar precio",
    imagen: "ftstienda/Portatiles/ASUS/ASUS TUF F15.png"
  },
  {
    id: "port-asus-2",
    nombre: "Portátil ASUS VivoBook 15 Ryzen 7 16GB SSD 512GB",
    categoria: "Portátiles",
    subcategoria: "",
    marca: "ASUS",
    precio: "Cotizar precio",
    imagen: "ftstienda/Portatiles/ASUS/ASUS VivoBook 15.png"
  },
  // MSI
  {
    id: "port-msi-1",
    nombre: "Portátil Gamer MSI Thin 15 Core i5 RTX 4050 144Hz",
    categoria: "Portátiles",
    subcategoria: "",
    marca: "MSI",
    precio: "Cotizar precio",
    imagen: "ftstienda/Portatiles/MSI/MSI Thin 15.png"
  },
  {
    id: "port-msi-2",
    nombre: "Portátil Gamer MSI Cyborg 15 Core i7 RTX 4060",
    categoria: "Portátiles",
    subcategoria: "",
    marca: "MSI",
    precio: "Cotizar precio",
    imagen: "ftstienda/Portatiles/MSI/MSI Cyborg 15.png"
  },
  // GIGABYTE
  {
    id: "port-gigabyte-1",
    nombre: "Portátil Gamer Gigabyte G5 KF5 Core i5 RTX 4060",
    categoria: "Portátiles",
    subcategoria: "",
    marca: "GIGABYTE",
    precio: "Cotizar precio",
    imagen: "ftstienda/Portatiles/Gigabyte/Gigabyte G5 KF5.png"
  },
  {
    id: "port-gigabyte-2",
    nombre: "Portátil Gamer Gigabyte AORUS 15 Core i7 RTX 4070",
    categoria: "Portátiles",
    subcategoria: "",
    marca: "GIGABYTE",
    precio: "Cotizar precio",
    imagen: "ftstienda/Portatiles/Gigabyte/AORUS 15.png"
  },
  // HP
  {
    id: "port-hp-1",
    nombre: "Portátil Gamer HP Victus 15 Ryzen 5 RTX 3050",
    categoria: "Portátiles",
    subcategoria: "",
    marca: "HP",
    precio: "Cotizar precio",
    imagen: "ftstienda/Portatiles/HP/HP Victus 15.png"
  },
  {
    id: "port-hp-2",
    nombre: "Portátil HP Pavilion 15 Core i5 16GB SSD 512GB",
    categoria: "Portátiles",
    subcategoria: "",
    marca: "HP",
    precio: "Cotizar precio",
    imagen: "ftstienda/Portatiles/HP/HP Pavilion 15.png"
  },

  // ================= 14. ALL IN ONE =================
  // LENOVO
  {
    id: "aio-lenovo-1",
    nombre: "All In One Lenovo IdeaCentre AIO 3 24\" Ryzen 5",
    categoria: "All In One",
    subcategoria: "",
    marca: "LENOVO",
    precio: "Cotizar precio",
    imagen: "ftstienda/All In One/Lenovo/Lenovo IdeaCentre AIO 3.png"
  },
  {
    id: "aio-lenovo-2",
    nombre: "All In One Lenovo ThinkCentre Neo 30a 24\" Core i5",
    categoria: "All In One",
    subcategoria: "",
    marca: "LENOVO",
    precio: "Cotizar precio",
    imagen: "ftstienda/All In One/Lenovo/Lenovo ThinkCentre Neo.png"
  },
  // ASUS
  {
    id: "aio-asus-1",
    nombre: "All In One ASUS A3402 23.8\" Core i5 16GB SSD 512GB",
    categoria: "All In One",
    subcategoria: "",
    marca: "ASUS",
    precio: "Cotizar precio",
    imagen: "ftstienda/All In One/ASUS/ASUS A3402.png"
  },
  {
    id: "aio-asus-2",
    nombre: "All In One ASUS M3402 23.8\" Ryzen 5 16GB SSD 512GB",
    categoria: "All In One",
    subcategoria: "",
    marca: "ASUS",
    precio: "Cotizar precio",
    imagen: "ftstienda/All In One/ASUS/ASUS M3402.png"
  },
  // HP
  {
    id: "aio-hp-1",
    nombre: "All In One HP 24-cb1005la 23.8\" Core i5 8GB SSD 512GB",
    categoria: "All In One",
    subcategoria: "",
    marca: "HP",
    precio: "Cotizar precio",
    imagen: "ftstienda/All In One/HP/HP All In One 24.png"
  },
  {
    id: "aio-hp-2",
    nombre: "All In One HP Pavilion 27\" Core i7 16GB SSD 1TB",
    categoria: "All In One",
    subcategoria: "",
    marca: "HP",
    precio: "Cotizar precio",
    imagen: "ftstienda/All In One/HP/HP Pavilion 27 AIO.png"
  }
];