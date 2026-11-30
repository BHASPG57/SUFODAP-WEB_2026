/*---------------------------------------------------------------------
  Catálogo destacado de tienda.html y vista individual producto.html
---------------------------------------------------------------------*/

const PRODUCTOS_TIENDA = [
  {
    id: "equipo-temporada",
    nombre: "Equipo de Temporada Ryzen 5 8600G + Monitor 100Hz",
    categoria: "PC de Escritorio",
    marca: "AMD",
    precio: "$2.760.000",
    imagen: "images/seccpcescritorio.PNG",
    descripcion: "Equipo completo armado y probado por técnicos de SUFODAP, ideal para gaming competitivo, diseño y productividad con gráficos Radeon integrados y monitor de 100Hz."
  },
  {
    id: "ryzen-9-9950x3d",
    nombre: "AMD Ryzen™ 9 9950X3D",
    categoria: "Procesadores",
    marca: "RYZEN",
    precio: "$2.950.000",
    imagen: "ftstienda/Ryzen/AMD Ryzen™ 9 9950X3D.png",
    descripcion: "Procesador AMD Ryzen 9 9950X3D con tecnología 3D V-Cache de última generación para máximo rendimiento en videojuegos exigentes y estaciones de trabajo."
  },
  {
    id: "intel-i9-14900kf",
    nombre: "Intel Core i9-14900KF",
    categoria: "Procesadores",
    marca: "INTEL",
    precio: "$2.760.000",
    imagen: "ftstienda/Intel/Intel Core i9-14900KF.png",
    descripcion: "Procesador Intel Core i9 de 14ª generación desbloqueado (LGA 1700), diseñado para gaming extremo, renderizado 3D y multitarea intensiva."
  },
  {
    id: "aorus-z690-elite",
    nombre: "AORUS Gigabyte Z690 Elite",
    categoria: "Mother Boards",
    marca: "GIGABYTE",
    precio: "$1.270.000",
    imagen: "ftstienda/Mother Boards/Gigabyte/AORUS Gigabyte Z690 elite.png",
    descripcion: "Tarjeta madre Gigabyte Z690 AORUS Elite con diseño térmico avanzado, soporte PCIe 5.0 y conectividad de alta velocidad para procesadores Intel."
  },
  {
    id: "mouse-g502-kda",
    nombre: "Mouse Logitech G502 HERO K/DA",
    categoria: "Periféricos",
    marca: "LOGITECH",
    precio: "Cotizar precio",
    imagen: "ftstienda/Mouse/Logitech/MOUSE G502 HERO KDA.png",
    descripcion: "Mouse gamer Logitech G502 HERO edición especial K/DA con sensor HERO 25K de hasta 25.600 DPI, 11 botones programables y sistema de pesas ajustables."
  },
  {
    id: "gigabyte-b550-aorus",
    nombre: "Gigabyte B550 AORUS Elite V2",
    categoria: "Mother Boards",
    marca: "GIGABYTE",
    precio: "Cotizar precio",
    imagen: "images/b550elite.png",
    descripcion: "Board gamer AMD AM4 con VRM digital robusto, disipadores térmicos extendidos, doble ranura M.2 NVMe y audio de alta fidelidad."
  },
  {
    id: "ryzen-5-5600g",
    nombre: "RYZEN 5 5600G 6 Núcleos - 12 Hilos AM4",
    categoria: "Procesadores",
    marca: "RYZEN",
    precio: "$580.000",
    imagen: "ftstienda/Ryzen/RYZEN 5 5600G 6 Nucleos - 12 Hilos AM4.png",
    descripcion: "Procesador AMD Ryzen 5 5600G socket AM4 con 6 núcleos, 12 hilos y gráficos integrados Radeon Vega 7. Incluye disipador original."
  },
  {
    id: "crucial-bx500-1tb",
    nombre: "Disco Sólido SSD Crucial BX500 1TB",
    categoria: "Almacenamiento Interno",
    marca: "CRUCIAL",
    precio: "$580.000",
    imagen: "ftstienda/Almacenamiento Interno/SSD 2.5/DISCO CRUCIAL BX500 1TB.png",
    descripcion: "Unidad de estado sólido SSD SATA 2.5 de 1TB Crucial BX500 para acelerar el arranque del sistema operativo y carga de juegos."
  },
  {
    id: "msi-b650m-project-zero",
    nombre: "MSI B650M PROJECT ZERO WIFI AM5",
    categoria: "Mother Boards",
    marca: "MSI",
    precio: "$1.040.000",
    imagen: "ftstienda/Mother Boards/MSI/MSI B650M PROJECT ZERO WIFI AM5.png",
    descripcion: "Tarjeta madre Micro-ATX AM5 DDR5 con conectores traseros Project Zero para ensambles limpios sin cables visibles y Wi-Fi integrado."
  }
];