# Guía 10 — Experimentos AR con MindAR + Three.js

Dos juegos de Realidad Aumentada en el navegador, 100% estáticos, listos para desplegar en GitHub Pages.

**Por:** Mariam Gutiérrez · Catalina Quijano · William Peña

---

## 🎮 Contenido

- **Juego 1 — Portafolio AR** (`/ej1/`): Image tracking con MindAR. Apunta la cámara a la imagen objetivo (`assets/targets/card.png`) y aparece un avatar 3D, íconos clickables y una galería.
- **Juego 2 — Face Filters** (`/ej2/`): Face tracking con MindAR. Prueba accesorios 3D (gafas, sombreros, aretes) en tiempo real, toma foto y compártela.

---

## 🛠 Stack

- HTML + CSS + JavaScript (sin build step, sin frameworks)
- [MindAR](https://github.com/hiukim/mind-ar-js) — image & face tracking
- [Three.js](https://threejs.org/) — render 3D
- Tipografía: Fraunces (display) + Outfit (body) vía Google Fonts

---

## 🚀 Probar en local

```bash
cd public
python3 -m http.server 8000
```

Abrir: <http://localhost:8000/>

> La cámara requiere HTTPS o `localhost`. Por eso `file://` no funciona.

---

## 🌍 Deploy en GitHub Pages

El repo ya incluye `.github/workflows/deploy.yml` que despliega automáticamente a GitHub Pages cada push a `main`.

### Pasos:
1. Push el código al repo en GitHub.
2. En GitHub → **Settings** → **Pages**.
3. En "Source", elige **GitHub Actions**.
4. El próximo push a `main` desplegará automáticamente.
5. La URL será: `https://<usuario>.github.io/<repo>/`

Como GitHub Pages da HTTPS automático, la cámara funcionará sin problemas.

---

## 📁 Estructura

```
public/                  # Lo que se sirve (raíz del sitio)
  index.html             # Landing principal
  shared.css             # Design system común (variables CSS)
  ej1/
    index.html           # Overlay de instrucciones + AR container
    main.js              # Lógica MindAR + Three.js (image tracking)
  ej2/
    index.html           # Overlay de instrucciones + UI face filters
    main.js              # Lógica MindAR + Three.js (face tracking)
  libs/                  # MindAR + Three.js (sin CDN, local)
  assets/                # Targets .mind, modelos 3D, imágenes
.github/
  workflows/deploy.yml   # CI/CD a GitHub Pages
```

---

## 🎨 Decisiones de diseño

- **Estética**: *playful orgánico*. Pasteles saturados, formas blob animadas, tipografía characterful, mucho radius.
- **Paleta**: coral (`#FF6B6B`), mint (`#4ECDC4`), lavanda (`#C8B6FF`), amarillo sol (`#FFD93D`), cream (`#FAF6F2`).
- **Microcopia**: lúdica, en segunda persona.
- **Cada juego usa una paleta complementaria distinta** (coral para Ej1, lavanda para Ej2) para diferenciarlos visualmente.

---

## 📷 Imagen objetivo del Juego 1

El target compilado es `public/assets/targets/card.mind` (creado a partir de `card.png`). Para probar:

1. Abre `card.png` en otra pantalla o imprímela.
2. Apunta tu cámara a la imagen.
3. Aparecen los elementos AR sobre ella.

---

## 📝 Créditos del contenido AR

- **Estructura base de los assignments** y modelos 3D iniciales (gafas, sombreros, aretes, avatar softmind, occluder): [curso oficial de MindAR](https://github.com/hiukim/mind-ar-js-doc) de Hiukim.
- **Modelo Crown** (Juego 2): [Quaternius](https://quaternius.com/) vía [Poly.pizza](https://poly.pizza/m/i0PZVuVlYv) — licencia **CC0**. Agregado como aporte propio del grupo para cumplir el milestone "add your own" del Ejercicio 2.
- **Mockups del portafolio** (Juego 1): generados a mano por el grupo (SVG → PNG) con la paleta y tipografía del sistema de diseño.
- **Diseño, microcopy, landing, overlays e identidad visual**: trabajo propio del grupo.
