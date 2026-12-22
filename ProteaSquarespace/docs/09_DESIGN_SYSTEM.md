# Sistema visual base de ProteaSquarespace

**Estado** · REVIEW. Fuente V4.1 azul en el árbol `b870e51bea1d9a52e0e940ea5aa33776b5018b12`. La rama nace del [merge del PR #1](https://github.com/NGRR/whycollapse/commit/160041c336d3dfc87b9de2815d261f3b8b070e25). El [shell independiente](../src/index.html) muestra la apertura, los siete destinos del rail y una muestra del contenido original.

## Tokens y retícula

| Elemento | Valor extraído y uso en el shell |
| --- | --- |
| Azul y naranja | `#0759F4` para el fondo narrativo y el rail, `#002A86` para azul profundo, `#001133` para cabecera y pie, `#020826` para el hero, `#0786F8` para el énfasis del hero, `#FF5A00` para rótulos y foco. Texto blanco, gris azulado de apoyo `#DCECFF` y tinta `#071226` en el rail. [Paleta V4](../../protea_vivo/v4.1/v4.css#L1) · [CSS del hero](../../protea_vivo/v4.1/assets/css/protea-live.css#L2055) |
| Tipografía | Montserrat para títulos y rótulos, Roboto para lectura y Georgia itálica para el énfasis y la cita del hero. Se conserva la solicitud de pesos de V4.1. El H1 en escritorio usa `clamp(36px, 3.55cqw, 62px)` equivalente a los `vw` originales a ancho completo. [Tipografías](../../protea_vivo/v4.1/index.html#L8) · [H1 escritorio](../../protea_vivo/v4.1/assets/css/protea-consolidacion.css#L167) |
| Retícula y separación | Rail externo de **132 px** con siete filas. Desde **960 px**, cinco columnas iguales dentro del área de lectura, con marcador y figura en la primera y panel del relato de la segunda a la quinta. Ancho máximo de 1440 px y gutters laterales de 40 px en escritorio. [Rail](../../protea_vivo/v4.1/v4-ui.css#L887) · [Retícula](../../protea_vivo/v4.1/v41.css#L76) |
| Cortes de 640 y 960 px | Por debajo de 960 px se apila el relato, se ocultan los marcadores y aparecen cabecera y menú móvil. Por debajo de 640 px el hero usa la escala compacta y la muestra de tarjetas ocupa una columna. Desde 640 px se activa el tratamiento intermedio y se prueban dos columnas de tarjetas. Los cortes se aplican al ancho disponible del montaje mediante `@container`; coinciden con el viewport cuando el shell ocupa toda la página. [Escala compacta](../../protea_vivo/v4.1/assets/css/protea-live.css#L2219) |

Los cinco módulos conservan responsabilidades acotadas. [`tokens.css`](../src/css/tokens.css) define la paleta, familias y medidas. [`layout.css`](../src/css/layout.css) define el contenedor y la retícula. [`sections.css`](../src/css/sections.css) da tratamiento al hero y paneles. [`components.css`](../src/css/components.css) contiene rail, menú, botones, marcadores y tarjetas. [`responsive.css`](../src/css/responsive.css) aplica las dos transiciones. El selector raíz `[data-protea-page]` limita el alcance del CSS. El rail es sticky dentro del shell, así que su posición termina con el componente.

## Comparación visual con V4.1

Capturas de Chromium con los mismos tamaños, zoom al 100 %, fuentes cargadas y preferencia de movimiento reducido. En la primera sección se llevó el mismo destino, `#colapso`, al área visible de cada versión.

| Vista | V4.1 original | Shell |
| --- | --- | --- |
| Hero · 1440 × 900 | [Captura](evidencias/sistema-visual/base-1440-hero.jpg) | [Captura](evidencias/sistema-visual/shell-1440-hero.jpg) |
| Primer panel · 1440 × 900 | [Captura](evidencias/sistema-visual/base-1440-cuerpo.jpg) | [Captura](evidencias/sistema-visual/shell-1440-cuerpo.jpg) |
| Hero · 390 × 844 | [Captura](evidencias/sistema-visual/base-390-hero.jpg) | [Captura](evidencias/sistema-visual/shell-390-hero.jpg) |
| Primer panel · 390 × 844 | [Captura](evidencias/sistema-visual/base-390-cuerpo.jpg) | [Captura](evidencias/sistema-visual/shell-390-cuerpo.jpg) |

| Medición | V4.1 → shell |
| --- | --- |
| Escritorio, 1440 px | Rail `132 → 132 px`, cinco columnas de `245,59 → 245,59 px`, inicio del H2 en `475,19 → 475,19 px`, H1 `51,12 → 51,12 px`. |
| Escritorio, 1920 px | Ancho de lectura `1440 → 1440 px` con cinco columnas de `288 → 288 px`. |
| Móvil, 390 px | Cabecera `67 → 66 px`, inicio del H2 en `38 → 38 px`, H1 `34 → 34 px`. El panel se apila en ambas vistas. |

El CTA toma el azul `#0759F4` de la paleta V4.1 para subir el contraste con texto blanco de 3,64:1 a 5,61:1. El menú de la muestra usa `details` nativo. Los tres [fotogramas WebP](../src/assets/preview/) se obtuvieron de los canvas V4.1 en ejecución local y solo ilustran la apertura y la reserva de Protea Viva. La dinámica del hero y Protea Viva, el seguimiento de scroll, las subsecciones del rail, el contenido editorial completo y el montaje en Brine siguen pendientes de su fase de integración.

## Reproducción y pruebas

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory ProteaSquarespace/src
# Abrir http://127.0.0.1:3000/ en la misma máquina
```

```sh
python3 ProteaSquarespace/tests/verificar_integridad.py
python3 -B ProteaSquarespace/tests/verificar_sintaxis_js.py
python3 -B -m unittest discover -s ProteaSquarespace/tests -v
python3 -B ProteaSquarespace/tests/verificar_sistema_visual.py
```

La última prueba usa Chrome o Chromium instalado y evalúa 320, 390, 639, 640, 768, 959, 960, 1024, 1440 y 1920 px. Comprueba cambios de retícula, proporción del panel, ausencia de desbordamiento horizontal, menú móvil, destinos y IDs únicos, cinco hojas CSS y tres imágenes decodificables. La prueba de aislamiento aplica estilos simulados de Brine dentro y fuera de un contenedor de 768 px en un viewport de 1440 px. Comprueba que el shell usa sus propios estilos y respeta el ancho del montaje. Se verificó también por teclado el primer foco, el salto al contenido y la apertura del menú móvil en Chromium. Los resultados automáticos aparecen en **Checks** del PR. La prueba de CSS real y Ajax en el Core queda pendiente de autorización y del cierre de los controles de respaldo. [Workflow](../../.github/workflows/protea-squarespace-integridad.yml) · [Prueba de Chromium](../tests/verificar_sistema_visual.py)
