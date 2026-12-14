// Todo el contenido editable vive acá. Para rebrandear otra fábrica de piletas, cambiá solo este archivo.
const CONFIG = {
  nombre: "Piletas West",
  lema: ["Diseñadas para disfrutar", "Hechas para durar"],
  whatsapp: "5491124914912",   // 11 2491-4912 (flyers de Instagram)
  instagram: "piletaswest",
  email: "westpiletas@gmail.com",
  pin: "1234",                 // PIN del panel (demo). En producción el panel va con login real (Supabase).
  // precio: null = no se muestra. El dueño lo carga desde el panel. // PENDIENTE CLIENTE
  modelos: [
    { id: "mini",     titulo: "Mini piscina",       medidas: "3,50 × 2,25", prof: "0,65", largo: 3.5, ancho: 2.25, tipo: "mini",    precio: null },
    { id: "rec500",   titulo: "Minimalista 500",    medidas: "5 × 3",       prof: "1,40", largo: 5,   ancho: 3,    tipo: "rec",     precio: null },
    { id: "romana",   titulo: "Romana 650",         medidas: "6,50 × 3,15", prof: "1,50", largo: 6.5, ancho: 3.15, tipo: "romana",  precio: null },
    { id: "rect700",  titulo: "Rectangular 700",    medidas: "7 × 2,75",    prof: "1,40", largo: 7,   ancho: 2.75, tipo: "rec",     precio: null },
    { id: "abanico",  titulo: "Escalera abanico 780", medidas: "7,80 × 3,30", prof: "1,20 a 1,70", largo: 7.8, ancho: 3.3, tipo: "abanico", precio: null },
    { id: "min900",   titulo: "Minimalista 900",    medidas: "9 × 3,40",    prof: "1,50", largo: 9,   ancho: 3.4,  tipo: "rec",     precio: null },
    { id: "playa930", titulo: "Playa húmeda 930",   medidas: "9,30 × 3,80", prof: "1,25 a 1,80", largo: 9.3, ancho: 3.8, tipo: "playa", precio: null },
    { id: "playa8x3", titulo: "Playa húmeda 8 × 3", medidas: "8 × 3",       prof: "1 a 1,60", largo: 8, ancho: 3, tipo: "playa", precio: null }
  ],
  obras: [
    { img: "img/obra-3.webp",          titulo: "Pileta verde instalada" },
    { img: "img/promo-8x3.webp",       titulo: "Pileta 8 × 3 con playa húmeda" },
    { img: "img/obra-2.webp",          titulo: "Pileta en jardín" },
    { img: "img/obra-1.webp",          titulo: "Pileta llenándose" },
    { img: "img/modelos-medidas.webp", titulo: "Modelos y medidas" },
    { img: "img/obra-4.webp",          titulo: "Pileta con deck" },
    { img: "img/promo-verano.webp",    titulo: "Pileta para este verano" },
    { img: "img/obra-5.webp",          titulo: "Playa húmeda 8 × 3" }
  ]
};
