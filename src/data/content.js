/**
 * Dragon Ball — ¿Justicia o Poder?
 * Capa de Datos: catálogo centralizado de imágenes, textos, stats y encuadres.
 * No contiene lógica de DOM ni de animación.
 * Todas las imágenes son archivos locales dentro de /img.
 */

export const content = {
  /* Fondos panorámicos 16:9 (1920 × 1080 o superior)
     position / mobilePosition → background-position de encuadre */
  heroes: {
    gokuBlack: {
      id: "goku-black-bg",
      img: "img/hero-goku-black.jpg",
      position: "50% 46%",
      mobilePosition: "50% 46%"
    },
    goku: {
      id: "goku-bg",
      img: "img/hero-goku.jpg",
      position: "58% 45%",
      mobilePosition: "68% 42%"
    },
    gohan: {
      id: "gohan-bg",
      img: "img/hero-gohan.jpg",
      position: "62% 28%",
      mobilePosition: "62% 28%"
    }
  },

  /* Doble carrusel infinito — fila superior (11 escenas) */
  marqueeRow1: [
    { alt: "Goku Ultra Instinto, mirada plateada", label: "Goku Ultra Instinto", img: "img/galeria-01.jpg" },
    { alt: "Goku Ultra Instinto frente al cosmos violeta", label: "Ultra Instinto · Cosmos", img: "img/galeria-02.jpg" },
    { alt: "Goku Super Saiyajin Blue envuelto en energía azul", label: "Goku Super Saiyajin Blue", img: "img/galeria-03.jpg" },
    { alt: "Goku Super Saiyajin 3 frente al dragón oscuro", label: "Goku SSJ 3 vs. dragón", img: "img/galeria-04.jpg", position: "50% 50%" },
    { alt: "Goku Kaioken envuelto en aura carmesí", label: "Goku Kaioken", img: "img/galeria-05.jpg" },
    { alt: "Goku Super Saiyajin Blue con mirada decidida", label: "Goku Blue decidido", img: "img/galeria-06.jpg" },
    { alt: "Goku Ultra Instinto con aura plateada", label: "Ultra Instinto · Aura", img: "img/galeria-07.jpg" },
    { alt: "Goku Super Saiyajin sonriendo entre luz dorada", label: "Goku Super Saiyajin", img: "img/galeria-08.jpg" },
    { alt: "Goku Super Saiyajin elevando su Ki", label: "Super Saiyajin · Ki", img: "img/galeria-09.jpg" },
    { alt: "Goku Super Saiyajin entre sombras", label: "Super Saiyajin · Sombras", img: "img/galeria-10.jpg" },
    { alt: "Gohan Super Saiyajin 2 cargando un Kamehameha", label: "Gohan SSJ 2 · Kamehameha", img: "img/galeria-11.jpg" }
  ],

  /* Doble carrusel infinito — fila inferior (11 escenas distintas) */
  marqueeRow2: [
    { alt: "Vegeta Super Saiyajin herido en luz dorada", label: "Vegeta Super Saiyajin", img: "img/galeria-12.jpg" },
    { alt: "Vegeta Super Saiyajin Blue liberando su grito", label: "Vegeta Blue · Grito", img: "img/galeria-13.jpg" },
    { alt: "Gohan Super Saiyajin con mirada decidida", label: "Gohan Super Saiyajin", img: "img/galeria-14.jpg" },
    { alt: "Gohan Beast desatando un puñetazo entre llamas", label: "Gohan Beast", img: "img/galeria-15.jpg" },
    { alt: "Goten y Trunks Super Saiyajin listos para fusionarse", label: "Goten y Trunks SSJ", img: "img/galeria-16.jpg" },
    { alt: "Vegito Super Saiyajin Dios entre llamas", label: "Vegito Super Saiyajin Dios", img: "img/galeria-17.jpg" },
    { alt: "Vegito Blue concentrando su energía", label: "Vegito Blue", img: "img/galeria-18.jpg" },
    { alt: "Guerreros Z y fusiones del universo 7 reunidos", label: "Guerreros Z · U7", img: "img/galeria-19.jpg" },
    { alt: "Goku Ultra Instinto en pleno combate", label: "Ultra Instinto · Combate", img: "img/galeria-20.jpg" },
    { alt: "Shenron emergiendo entre nubes de tinta", label: "Shenron · Tinta", img: "img/galeria-21.jpg", position: "54% 50%" },
    { alt: "Goku niño sentado en un bosque mágico", label: "Goku niño · Bosque", img: "img/galeria-22.jpg" }
  ],

  /* Marquesina tipográfica */
  kanjiWords: [
    { text: "超サイヤ人ロゼ", outline: false },
    { text: "Goku Black", outline: true },
    { text: "界王拳", outline: false },
    { text: "Duelo", outline: true },
    { text: "ドラゴンボール", outline: false },
    { text: "Goku", outline: true },
    { text: "身勝手の極意", outline: false },
    { text: "Justicia", outline: true },
    { text: "カメハメ波", outline: false },
    { text: "Zamasu", outline: true },
    { text: "孫悟空", outline: false },
    { text: "魔人ブウ", outline: true }
  ],

  /* Tarjetas del scroll horizontal — arte 16:9 (1920 × 1080 / superiores) */
  duelCards: [
    {
      num: "01",
      badge: "Kaioshin caído",
      title: "Juicio Divino",
      desc: "Zamasu desciende con un halo de luz prestada y una convicción inquebrantable: purgar el universo para restaurar un orden que considera sagrado.",
      accent: "#a855f7",
      img: "img/duelo-01-zamasu.jpg",
      alt: "Zamasu en primer plano con mirada desafiante y aura púrpura",
      position: "50% 42%",
      width: 1920,
      height: 1080,
      stats: [
        { name: "Poder Divino", value: 97 },
        { name: "Precisión", value: 93 },
        { name: "Convicción", value: 100 }
      ]
    },
    {
      num: "02",
      badge: "Fusión Potara",
      title: "Final Kamehameha",
      desc: "Dos guerreros en un solo cuerpo. Vegito Blue concentra el Ki de Goku y Vegeta en una descarga capaz de doblegar la voluntad de un dios.",
      accent: "#38bdf8",
      img: "img/duelo-02-vegito-blue.jpg",
      alt: "Vegito Blue gritando mientras concentra su aura azul",
      position: "55% 42%",
      width: 5760,
      height: 3240,
      stats: [
        { name: "Fuerza", value: 99 },
        { name: "Velocidad", value: 97 },
        { name: "Control de Ki", value: 98 }
      ]
    },
    {
      num: "03",
      badge: "Maldad Pura",
      title: "Instinto de Caos",
      desc: "Sin código ni lealtad, Majin Buu pelea desde el puro impulso. Cada risa anuncia una energía rosada que desborda los límites del campo de batalla.",
      accent: "#d946ef",
      img: "img/duelo-03-majin-buu.jpg",
      alt: "Majin Buu elevando el puño entre relámpagos rosados",
      position: "46% 55%",
      width: 1920,
      height: 1080,
      stats: [
        { name: "Energía", value: 98 },
        { name: "Regeneración", value: 100 },
        { name: "Impulso", value: 97 }
      ]
    },
    {
      num: "04",
      badge: "Saiyajin Divino",
      title: "Filo Carmesí",
      desc: "Con el cuerpo de Goku y el alma de un Kaioshin, Goku Black convierte la luz divina en una hoja de energía rosa. Su calma es tan peligrosa como su filo.",
      accent: "#f43f5e",
      img: "img/duelo-04-goku-black.jpg",
      alt: "Goku Black Super Saiyajin Rosé concentrando energía carmesí en su mano",
      position: "50% 45%",
      width: 3840,
      height: 2160,
      stats: [
        { name: "Poder", value: 97 },
        { name: "Velocidad", value: 98 },
        { name: "Determinación", value: 99 }
      ]
    }
  ],

  /* Línea de tiempo vertical (16:10) */
  timeline: [
    {
      chapter: "Capítulo 01",
      saga: "Saga Namek",
      title: "Cielo Carmesí",
      desc: "En un Namek al borde del colapso, Goku despierta el poder legendario del Super Saiyajin frente a Freezer y concentra su último Kamehameha entre relámpagos.",
      accent: "#f43f5e",
      img: "img/cronica-01-cielo-carmesi.jpg",
      alt: "Goku Super Saiyajin concentrando su energía bajo un cielo carmesí",
      position: "50% 50%",
      width: 1280,
      height: 800
    },
    {
      chapter: "Capítulo 02",
      saga: "Saga Majin Buu",
      title: "Cicatrices y Voluntad",
      desc: "Bajo el sello Majin, Vegeta recuerda lo que realmente importa y desata una batalla que redefine su destino para siempre.",
      accent: "#a855f7",
      img: "img/cronica-02-cicatrices-voluntad.jpg",
      alt: "Vegeta enfrentando su destino en una batalla decisiva",
      position: "50% 50%",
      width: 1280,
      height: 800
    },
    {
      chapter: "Capítulo 03",
      saga: "Torneo de la Fuerza",
      title: "Torneo del Poder",
      desc: "En el Torneo de la Fuerza, Goku despierta el Ultra Instinto frente a Jiren: dos voluntades al límite que hacen temblar los cimientos del universo.",
      accent: "#38bdf8",
      img: "img/cronica-03-torneo-poder.jpg",
      alt: "Goku Ultra Instinto frente a Jiren en el Torneo de la Fuerza",
      position: "50% 50%",
      width: 1280,
      height: 800
    }
  ],

  /* Showcase Piccolo: 2 piezas principales + trío editorial */
  piccolo: {
    main: {
      img: "img/piccolo-principal.jpg",
      alt: "Piccolo de pie con los brazos cruzados frente a un cielo de nubes",
      position: "50% 50%",
      width: 1217,
      height: 2042
    },
    float: {
      img: "img/piccolo-flotante.jpg",
      alt: "Orange Piccolo extendiendo la mano con su energía contenida",
      position: "50% 50%",
      width: 900,
      height: 1200
    },
    trio: [
      {
        title: "Calma",
        subtitle: "Meditación en la meseta",
        img: "img/piccolo-calma.jpg",
        alt: "Piccolo sereno con turbante mientras una energía púrpura lo rodea",
        position: "50% 32%",
        width: 1080,
        height: 1920
      },
      {
        title: "Alerta",
        subtitle: "Lectura del campo",
        img: "img/piccolo-alerta.jpg",
        alt: "Piccolo en guardia, gritando con el puño cerrado",
        position: "50% 30%",
        width: 864,
        height: 1280
      },
      {
        title: "Despertar",
        subtitle: "Poder Namekiano",
        img: "img/piccolo-despertar.jpg",
        alt: "Piccolo despertando su poder Namekiano entre luz blanca",
        position: "45% 50%",
        width: 900,
        height: 675
      }
    ]
  }
};

/* Total real de escenas del archivo visual (se muestra en el contador de la galería). */
export const sceneCount = (() => {
  const { heroes, marqueeRow1, marqueeRow2, duelCards, timeline, piccolo } = content;
  return (
    Object.keys(heroes).length +
    marqueeRow1.length +
    marqueeRow2.length +
    duelCards.length +
    timeline.length +
    (piccolo.main ? 1 : 0) +
    (piccolo.float ? 1 : 0) +
    piccolo.trio.length
  );
})();

/* Fuentes de los fondos de héroe para la precarga real del preloader. */
export const heroSources = Object.values(content.heroes).map((hero) => hero.img);
