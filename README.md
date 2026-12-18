<div align="center">

<a href="https://usxg4.github.io/dragon-ball-web/" target="_blank" rel="noopener noreferrer">
  <img src="docs/preview/hero-goku-black.jpg" alt="DRAGON BALL — ¿Justicia o Poder? Portada interactiva" width="100%" />
</a>

<br />
<br />

# DRAGON BALL — ¿Justicia o Poder?

**Experiencia web interactiva de dirección creativa, narrativa cinematográfica e ingeniería frontend a 60 FPS.**

<p>
  <a href="https://usxg4.github.io/dragon-ball-web/" target="_blank" rel="noopener noreferrer">
    <img src="https://img.shields.io/badge/EXPLORAR_EN_PRODUCCIÓN-USXG4.GITHUB.IO-BE123C?style=for-the-badge&logo=githubpages&logoColor=white&labelColor=0D1117" alt="Explorar en producción" />
  </a>
  <img src="https://img.shields.io/badge/ARQUITECTURA-N--CAPAS_ES_MODULES-0D1117?style=for-the-badge&labelColor=1F2937" alt="Arquitectura N-Capas" />
  <img src="https://img.shields.io/badge/RENDIMIENTO-60_FPS_VERIFICADO-0D1117?style=for-the-badge&labelColor=1F2937" alt="60 FPS Verificado" />
  <img src="https://img.shields.io/badge/PRODUCCIÓN-0_BUNDLERS_%C2%B7_0_NPM-0D1117?style=for-the-badge&labelColor=1F2937" alt="Cero bundlers" />
</p>

<p>
  <a href="#qué-es">Qué es</a> &nbsp;·&nbsp;
  <a href="#cómo-se-ve">Cómo se ve</a> &nbsp;·&nbsp;
  <a href="#cómo-se-construyó">Cómo se construyó</a> &nbsp;·&nbsp;
  <a href="#tecnologías">Tecnologías</a> &nbsp;·&nbsp;
  <a href="#cómo-funciona">Cómo funciona</a> &nbsp;·&nbsp;
  <a href="#arquitectura-del-sistema">Arquitectura</a> &nbsp;·&nbsp;
  <a href="#hitos-técnicos-y-rendimiento">Rendimiento</a> &nbsp;·&nbsp;
  <a href="#ejecución-y-despliegue">Despliegue</a>
</p>

</div>

---

## Qué es

**DRAGON BALL — ¿Justicia o Poder?** es una plataforma web interactiva diseñada bajo estándares de estudio creativo digital (*flagship showcase*). El sitio articula ocho capítulos visuales en un recorrido continuo guiado por scroll, combinando tipografía display de gran formato, composición horizontal fijada en GPU, microinteracciones reactivas y un motor propio de partículas de energía.

El producto fue concebido para demostrar que es posible entregar una experiencia cinematográfica de alta complejidad visual con **arquitectura limpia, estándares web nativos y 60 FPS sostenidos**, prescindiendo de frameworks pesados, bundlers o dependencias externas en tiempo de ejecución.

| Dimensión | Especificación |
| :--- | :--- |
| **Despliegue en vivo** | **[usxg4.github.io/dragon-ball-web](https://usxg4.github.io/dragon-ball-web/)** |
| **Patrón de diseño** | Arquitectura modular en N capas (`data` · `core` · `views` · `motion` · `styles`) |
| **Activos de producción** | 37 recursos gráficos locales optimizados (`3.97 MB` totales, reducción del `61.4%`) |
| **Fluidez certificada** | `p50: 16.7 ms` · `p95: 16.8 ms` · `0 Long Tasks` · `0` errores HTTP/Consola |
| **Cobertura responsive** | Escritorio (`1440×900`), Laptop (`1280×720`), Móvil (`390×844`) y `prefers-reduced-motion` |

---

## Cómo se ve

Capturas directas del entorno en producción en escritorio y dispositivo móvil:

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/preview/goku-gallery.jpg" alt="Escena Goku y doble carrusel infinito" width="100%" />
      <br /><br />
      <strong>01 · Escena Goku &amp; Doble Carrusel Infinito</strong><br />
      <sub>Composición 16:9 sin recorte sobre retrato principal, tarjeta biográfica de alto contraste y 22 escenas en dos filas opuestas con entrada escalonada y pausa automática fuera del viewport.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/preview/duel-horizontal.jpg" alt="Sección Duelo fijada en scroll horizontal con HUD" width="100%" />
      <br /><br />
      <strong>02 · Duelo Horizontal Fijado (Pin GPU)</strong><br />
      <sub>Recorrido lateral sincronizado a la rueda del ratón sobre cuatro lecturas del poder, con HUD dinámico (<code>01 / 04</code>), barras de atributos por <code>scaleX</code> y aislamiento de pintado por tarjeta.</sub>
    </td>
  </tr>
  <tr>
    <td width="64%" valign="top">
      <img src="docs/preview/footer-brand.jpg" alt="Cierre editorial ¿Justicia o Poder? y firma USXG4" width="100%" />
      <br /><br />
      <strong>03 · Cierre Editorial &amp; Identidad de Autor</strong><br />
      <sub>Resolución tipográfica de alto contraste, retorno suave al inicio cancelable por interacción del usuario y firma ejecutiva <code>USXG4 · Euliser Urrego</code>.</sub>
    </td>
    <td width="36%" align="center" valign="top">
      <img src="docs/preview/mobile-hero.jpg" alt="Vista móvil 390x844 de la portada Goku Black" width="72%" />
      <br /><br />
      <strong>04 · Experiencia Móvil</strong><br />
      <sub>Adaptación nativa a <code>390×844</code> con <code>scrollX = 0</code> y jerarquía preservada.</sub>
    </td>
  </tr>
</table>

---

## Cómo se construyó

El desarrollo se ejecutó en cuatro fases de ingeniería orientadas a control total del rendimiento y cero deuda técnica:

1. **Diseño de arquitectura desacoplada:** Se separó el proyecto en capas independientes mediante **ES Modules nativos**, aislando los datos editoriales (`src/data/content.js`), utilidades de infraestructura (`src/core/`), renderizado puro del DOM (`src/views/`), coreografía de movimiento (`src/motion/`) y sistema de estilos modulares (`src/styles/`).
2. **Sistema de diseño por tokens:** Toda la paleta, escala tipográfica, ritmos y z-index residen en `tokens.css`, permitiendo hojas de estilo independientes por sección sin conflictos globales ni necesidad de preprocesadores.
3. **Motor de animación sin bloqueos:** Se alojaron localmente **GSAP 3 + ScrollTrigger** para eliminar latencias de CDN y garantizar disponibilidad determinista. Cada transición fue diseñada exclusivamente sobre propiedades de compositor (`transform` y `opacity`).
4. **Auditoría y optimización en navegador real:** El producto final fue perfilado con **Playwright + Chromium** bajo ráfagas rápidas de rueda de ratón (caché deshabilitada), reduciendo el peso de galería de `10.28 MB` a `3.97 MB`, eliminando lecturas de layout durante el scroll y llevando las *Long Tasks* a cero.

---

## Tecnologías

| Tecnología | Capa | Propósito y decisión técnica |
| :--- | :--- | :--- |
| **HTML5 Semántico** | Estructura | Landmarks accesibles, precarga prioritaria de imagen LCP (`preload`) y metadatos optimizados. |
| **CSS3 Modular + Tokens** | Diseño | Arquitectura `tokens → base → sections → layout`, `contain: layout style paint` y máscaras de borde sin compilación. |
| **JavaScript ES2022 (ES Modules)** | Lógica | Modularidad nativa en navegador con **0 dependencias npm** y **0 bundlers** en producción. |
| **GSAP 3 + ScrollTrigger (Local)** | Coreografía | Pin horizontal calibrado, líneas de tiempo sincronizadas, `scrub` fluido y control de prioridades de refresco. |
| **HTML5 Canvas 2D** | Interacción | Motor de estela luminosa de energía Ki con sprite pre-renderizado, limpieza por región sucia y reposo a `0%` CPU. |
| **GitHub Pages + `.nojekyll`** | Infraestructura | Entrega estática global sobre HTTPS directo desde `main` con rutas 100% relativas. |

---

## Cómo funciona

La aplicación opera bajo un ciclo de arranque determinista que garantiza **cero flashes sin estilo (FOUC)**, precarga real de activos y una entrada fluida desde el primer frame:

```mermaid
flowchart LR
    A["1. Bootstrap<br/>src/main.js"] --> B["2. Hidratación Pura<br/>data → views (6 módulos)"]
    B --> C["3. Precarga &amp; Decode<br/>37 assets + fuentes"]
    C --> D["4. Preparación Motion<br/>Detrás del telón 100%"]
    D --> E["5. Apertura de Telón<br/>Reveal letra por letra"]
    E --> F["6. Runtime 60 FPS<br/>ScrollTrigger + Cursor Ki"]

    style A fill:#0D1117,stroke:#374151,color:#F9FAFB
    style B fill:#0D1117,stroke:#374151,color:#F9FAFB
    style C fill:#1F2937,stroke:#BE123C,color:#F9FAFB
    style D fill:#0D1117,stroke:#374151,color:#F9FAFB
    style E fill:#881337,stroke:#BE123C,color:#FFFFFF
    style F fill:#0D1117,stroke:#F59E0B,color:#F9FAFB
```

- **Hidratación declarativa:** `src/main.js` inyecta el catálogo de `content.js` a través de seis renderizadores puros (`heroView`, `marqueeView`, `duelView`, `timelineView`, `piccoloView` y `brandView`).
- **Precarga con decodificación real:** `src/core/dom.js` deduplica las 37 fuentes únicas y ejecuta una cola controlada de `img.decode()` junto a las fuentes tipográficas, alimentando un preloader monotónico (`scaleX`) sin saltos porcentuales.
- **Montaje oculto de ScrollTrigger:** Antes de abrir el telón, toda la geometría del pin horizontal y los triggers se calculan detrás de la capa opaca. Al levantarse el telón, **Goku Black** inicia su secuencia letra por letra sin frames perdidos.
- **Compositor GPU continuo:** Durante la navegación, `#duelo`, `#cronica`, `#piccolo` y la navbar operan sobre rangos cacheados y transformaciones GPU, pausando automáticamente marquesinas y efectos cuando abandonan el viewport.

---

## Arquitectura del sistema

Separación estricta de responsabilidades bajo un modelo en **N capas**:

```mermaid
graph TB
    subgraph ENTRY["Orquestación"]
        HTML["index.html"]
        MAIN["src/main.js"]
    end

    subgraph DATA["Capa de Datos"]
        CONTENT["src/data/content.js<br/>Catálogo · Encuadres · Stats · Marca"]
    end

    subgraph CORE["Capa de Núcleo"]
        DOM["src/core/dom.js<br/>DOM · img.decode() · trackAssets"]
        CURSOR["src/core/cursor.js<br/>Motor Canvas 2D Ki"]
    end

    subgraph VIEWS["Capa de Presentación"]
        VIEWS_MOD["heroView · marqueeView · duelView<br/>timelineView · piccoloView · brandView"]
    end

    subgraph MOTION["Capa de Coreografía"]
        MOTION_MOD["preloaderMotion · heroMotion<br/>horizontalDuel · scrollReveals"]
    end

    subgraph STYLES["Sistema de Estilos"]
        CSS["tokens.css → base.css → sections/*.css → layout.css"]
    end

    HTML --> MAIN
    HTML --> CSS
    MAIN --> DATA
    MAIN --> CORE
    MAIN --> VIEWS
    MAIN --> MOTION
    VIEWS --> DATA
    VIEWS --> CORE
    MOTION --> CORE
```

### Estructura de directorios

```text
dragon-ball-web/
├── index.html                      # Documento semántico, preload LCP y carga modular
├── .nojekyll                       # Despliegue estático directo en GitHub Pages
├── lib/                            # Librerías de animación locales (sin dependencias CDN)
│   ├── gsap.min.js
│   └── ScrollTrigger.min.js
├── img/                            # 37 activos visuales optimizados (3.97 MB totales)
├── docs/preview/                   # Capturas verificadas de producción (desktop y móvil)
└── src/
    ├── main.js                     # Punto de entrada y composición de capas
    ├── data/
    │   └── content.js              # Fuente única de verdad (contenido editorial y marca)
    ├── core/
    │   ├── dom.js                  # Utilidades DOM y cola de precarga con img.decode()
    │   └── cursor.js               # Motor Canvas 2D de energía Ki con reposo 0% CPU
    ├── views/                      # Renderizadores puros de presentación
    │   ├── heroView.js
    │   ├── marqueeView.js
    │   ├── duelView.js
    │   ├── timelineView.js
    │   ├── piccoloView.js
    │   └── brandView.js
    ├── motion/                     # Coreografía GSAP + ScrollTrigger aislada
    │   ├── preloaderMotion.js
    │   ├── heroMotion.js
    │   ├── horizontalDuel.js
    │   └── scrollReveals.js
    └── styles/                     # CSS modular basado en tokens
        ├── tokens.css
        ├── base.css
        ├── layout.css
        └── sections/               # hero · marquee · duel · metrics · timeline · piccolo · final
```

---

## Hitos técnicos y rendimiento

Métricas verificadas en entorno real (**Chromium + caché deshabilitada**) durante navegación completa y ráfagas rápidas de rueda en `#duelo`:

| Métrica | Resultado verificado | Ingeniería aplicada |
| :--- | :--- | :--- |
| **Cadencia en Duelo horizontal** | **`p50: 16.7 ms` · `p95: 16.8 ms`** | Geometría cacheada en `refresh`, `force3D` selectivo, `contain: layout style paint` y `scrub` calibrado. |
| **Bloqueos del hilo principal** | **`0 Long Tasks (> 50 ms)`** | Cero `getBoundingClientRect()` en scroll, sustitución de `width/height` por `scaleX/scaleY` y retiro de `filter: blur` animados. |
| **Estabilidad del Preloader** | **Máx. `3 pts / frame`** | Progreso monotónico con velocidad acotada y barra acelerada por GPU (`scaleX`). |
| **Optimización de activos** | **`10.28 MB → 3.97 MB (-61.4%)`** | Compresión y dimensionado calibrado de 37 imágenes locales preservando nitidez y encuadres. |
| **Eficiencia del Cursor Ki** | **`0 ops / frame` en reposo** | Sprite pre-renderizado (sin `shadowBlur`), limpieza por región sucia y suspensión automática de `rAF`. |
| **Integridad en producción** | **`0` errores · `0` HTTP 404** | 68/68 peticiones exitosas bajo `/dragon-ball-web/` y `scrollX = 0` en escritorio, laptop y móvil. |

---

## Ejecución y despliegue

Al operar con **ES Modules nativos**, el proyecto debe servirse desde un servidor HTTP local.

### 1. Clonar el repositorio

```bash
git clone [https://github.com/Usxg4/dragon-ball-web.git](https://github.com/Usxg4/dragon-ball-web.git)
cd dragon-ball-web
```

### 2. Ejecutar en local

```bash
# Python 3
python -m http.server 4173

# Node.js
npx serve -l 4173 .
```

También funciona directamente abriendo `index.html` con **Live Server** en Visual Studio Code.

### 3. Producción

Despliegue continuo en **GitHub Pages** desde la rama `main` (`/root`):  
**[https://usxg4.github.io/dragon-ball-web/](https://usxg4.github.io/dragon-ball-web/)**

---

<div align="center">

### Euliser Urrego · USXG4

**Dirección Creativa &amp; Desarrollo Frontend**  
*Concepto, dirección de arte, arquitectura modular y optimización de rendimiento.*

<p>
  <a href="https://github.com/Usxg4" target="_blank" rel="noopener noreferrer">
    <img src="https://img.shields.io/badge/GITHUB-USXG4-0D1117?style=for-the-badge&logo=github&logoColor=white&labelColor=1F2937" alt="GitHub USXG4" />
  </a>
  <a href="https://usxg4.github.io/dragon-ball-web/" target="_blank" rel="noopener noreferrer">
    <img src="https://img.shields.io/badge/VER_EN_VIVO-DRAGON_BALL_WEB-BE123C?style=for-the-badge&logo=githubpages&logoColor=white&labelColor=0D1117" alt="Ver proyecto en vivo" />
  </a>
</p>

<sub>© 2026 Euliser Urrego · USXG4</sub>

</div>
