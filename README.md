<div align="center">

# DRAGON BALL — ¿Justicia o Poder?

**Un ensayo visual interactivo sobre la delgada línea entre la justicia y el poder.**  
Dirección creativa, narrativa editorial y frontend de alto rendimiento sin frameworks ni bundlers.

![HTML5](https://img.shields.io/badge/HTML5-111827?style=for-the-badge&logo=html5&logoColor=E34F26)
![CSS3](https://img.shields.io/badge/CSS3-B91C1C?style=for-the-badge&logo=css&logoColor=white)
![ES Modules](https://img.shields.io/badge/ES_MODULES-F59E0B?style=for-the-badge&logo=javascript&logoColor=111827)
![GSAP 3](https://img.shields.io/badge/GSAP_3-111827?style=for-the-badge&logo=greensock&logoColor=F59E0B)
![ScrollTrigger](https://img.shields.io/badge/SCROLLTRIGGER-9F1239?style=for-the-badge&logo=greensock&logoColor=white)
![60 FPS](https://img.shields.io/badge/60_FPS-D97706?style=for-the-badge&logo=speedtest&logoColor=white)
![GitHub Pages Live](https://img.shields.io/badge/GITHUB_PAGES_LIVE-111827?style=for-the-badge&logo=githubpages&logoColor=F59E0B)

<br />

<a href="https://usxg4.github.io/dragon-ball-web/">
  <img src="https://img.shields.io/badge/VER_LANDING_PAGE_EN_VIVO-usxg4.github.io%2Fdragon--ball--web-BE123C?style=for-the-badge&logo=githubpages&labelColor=111827&logoColor=F59E0B" alt="Ver landing page en vivo" />
</a>

### [usxg4.github.io/dragon-ball-web](https://usxg4.github.io/dragon-ball-web/)

</div>

<br />

<div align="center">
  <img src="docs/preview/hero-goku-black.jpg" alt="Portada de Dragon Ball — ¿Justicia o Poder? con Goku Black revelado" width="100%" />
</div>

## Vista previa

| Goku & doble carrusel | Duelo horizontal | Cierre & marca |
| :---: | :---: | :---: |
| <img src="docs/preview/goku-gallery.jpg" alt="Escena de Goku con tarjeta biográfica e inicio del doble carrusel de galería" width="100%" /> | <img src="docs/preview/duel-horizontal.jpg" alt="Sección de Duelo fijada en la tarjeta 01 de Zamasu con HUD de progreso" width="100%" /> | <img src="docs/preview/footer-brand.jpg" alt="Cierre ¿Justicia o Poder? y footer con la marca USXG4 · Euliser Urrego" width="100%" /> |
| **Escena Goku + galería infinita**<br /><sub>Retrato cinematográfico, tarjeta biográfica y 22 escenas en dos filas opuestas.</sub> | **Duelo fijado + HUD**<br /><sub>Cuatro lecturas del poder en scroll horizontal con estadísticas animadas.</sub> | **Veredicto + firma personal**<br /><sub>Cierre dramático y footer con USXG4 · Euliser Urrego.</sub> |

## Aspectos destacados

- **Arquitectura modular en N capas** — `core`, `data`, `views`, `motion` y `styles` orquestados con ES Modules nativos. Cero bundler y cero dependencias npm en producción: solo HTML, CSS y JavaScript del estándar.
- **Rendimiento a 60 FPS** — Precarga con `img.decode()`, preloader monotónico, pin horizontal acelerado por GPU (`scaleX`) y geometría cacheada. `0` Long Tasks durante la navegación y 37 imágenes optimizadas.
- **Cursor interactivo de energía Ki** — Partículas dibujadas en Canvas 2D con reposo inteligente: 0% de CPU cuando el puntero está inmóvil.
- **Accesibilidad y responsive** — Respeta `prefers-reduced-motion`, usa navegación semántica y mantiene la jerarquía editorial en `1440×900`, `1280×720` y `390×844`.

<div align="center">
  <img src="docs/preview/mobile-hero.jpg" alt="Vista móvil 390 × 844 de la portada Goku Black" width="210" />
  <br />
  <sub>Vista móvil · 390 × 844</sub>
</div>

## Arquitectura del proyecto

```text
dragon-ball-web/
├── index.html                  # Documento semántico y punto de entrada
├── .nojekyll                   # Despliegue estático directo en GitHub Pages
├── lib/
│   ├── gsap.min.js             # Motor de animación
│   └── ScrollTrigger.min.js    # Orquestación de scroll
├── img/                        # 37 imágenes optimizadas (héroes, galería, duelos, crónica)
├── src/
│   ├── main.js                 # Bootstrap y composición de módulos
│   ├── core/
│   │   ├── dom.js              # Helpers de DOM y precarga con img.decode()
│   │   └── cursor.js           # Cursor Ki en Canvas 2D con reposo inteligente
│   ├── data/
│   │   └── content.js          # Contenido editorial centralizado
│   ├── views/
│   │   ├── heroView.js
│   │   ├── marqueeView.js
│   │   ├── duelView.js
│   │   ├── timelineView.js
│   │   ├── piccoloView.js
│   │   └── brandView.js
│   ├── motion/
│   │   ├── preloaderMotion.js
│   │   ├── heroMotion.js
│   │   ├── horizontalDuel.js
│   │   └── scrollReveals.js
│   └── styles/
│       ├── tokens.css          # Variables de diseño (color, tipografía, ritmo)
│       ├── base.css
│       ├── layout.css
│       └── sections/           # hero, marquee, duel, metrics, timeline, piccolo, final
└── docs/preview/               # Capturas reales para documentación
```

## Ejecución local

Los ES Modules requieren servirse por HTTP. Cualquiera de estas opciones levanta el proyecto en segundos:

```bash
# Python
python -m http.server 4173
# → http://localhost:4173

# Node
npx serve .
```

En VS Code también basta con abrir `index.html` usando **Live Server**.

**Producción:** despliegue automático desde la rama `main` con GitHub Pages (`.nojekyll` incluido) → **[usxg4.github.io/dragon-ball-web](https://usxg4.github.io/dragon-ball-web/)**.

<br />

<div align="center">

### Euliser Urrego <sub>(USXG4)</sub>

**Dirección Creativa & Desarrollo Frontend**  
Concepto, diseño editorial, arquitectura frontend y animación.

<a href="https://github.com/Usxg4">
  <img src="https://img.shields.io/badge/GitHub-Usxg4-111827?style=for-the-badge&logo=github&logoColor=white" alt="Perfil de GitHub de Usxg4" />
</a>
<a href="https://usxg4.github.io/dragon-ball-web/">
  <img src="https://img.shields.io/badge/LANDING_PAGE_EN_VIVO-BE123C?style=for-the-badge&logo=githubpages&labelColor=111827&logoColor=F59E0B" alt="Landing page en vivo" />
</a>

<br /><br />

<sub>© 2026 Euliser Urrego · USXG4</sub>

</div>
