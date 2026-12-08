# Auditoría técnica de ProteaSquarespace

- **Fecha en Santiago** · 7 de diciembre de 2026
- **Estado** · REVIEW para arquitectura. Integridad local VALIDADA según el alcance de las pruebas.
- **Base auditada** · `NGRR/whycollapse`, `main` en `6c41118fcdfe6202d33e80569d84a07d12f58f5e`. La comparación en GitHub y el checkout de Codex coincidieron con la revisión previa. Rama de trabajo `codex/protea-squarespace-auditoria`. [Commit base](https://github.com/NGRR/whycollapse/commit/6c41118fcdfe6202d33e80569d84a07d12f58f5e)

Se auditó el árbol Git siguiendo [AGENTS.md](../../AGENTS.md), el [Plan Maestro V1.4](../PLAN_MAESTRO_WORK_v1.4.md) y [CHANGE-019](../../docs/protea/04_CHANGELOG/CHANGE-019.md). La evidencia sobre el panel de Squarespace se atribuye a los registros de Work. Esta tarea se ejecutó en Git y en el entorno de Codex, con cero escrituras en el Core, el duplicado, Developer Mode, Blog, Form Block, DNS y ajustes editoriales. El cambio incorpora documentación y una prueba ejecutable.

## Respaldo e inventario de Work

Los registros fechados y los commits de respaldo avanzan más allá de las notas iniciales de `WORK_ESTADO.md`, `MANIFIESTO.md` y `EXPORTACION.md`. Para cada hito se usó el registro específico más reciente y se contrastó con los archivos presentes.

| Hito | Evidencia y comprobación | Pendiente |
| --- | --- | --- |
| **01 · Core** | Work observó 7.0 Brine/Margot, renovación el 12 de junio de 2027 y siete entradas principales. El respaldo contiene el CSS global, cuyo blob `e0690f5955d7b97b6d821d503e7c45e5ad0c03fe` se verificó localmente. Work vio vacíos los cinco campos globales de Code Injection. [Auditoría](01_AUDITORIA_CORE.md) · [CSS](../backups/2026-12-07-pre-migracion/MANIFIESTO.md) | Permisos efectivos, facturación del plan Core, Ajax, estado de Developer Mode, inyecciones por página, SEO, integraciones y revisión efectiva de Blog y Form Block. Identificar por ID las entradas repetidas entre navegación y páginas no enlazadas. Falta `docs/01B_DECISION_TECNICA_DESARROLLO.md` con evidencia de la prueba del Modo A. |
| **02 · Duplicado** | Work documentó coincidencia de siete entradas principales, su orden, subpáginas Index y diez entradas no enlazadas. También comparó el texto principal de la portada. El enlace Libro de la copia apunta al dominio público. [Inventario](02_VERIFICACION_DUPLICADO.md) · [Comparación de portada](../backups/2026-12-07-pre-migracion/MANIFIESTO.md) | Verificar identidad y ubicación para una futura recuperación, y contrastar artículos, imágenes, CSS e inyecciones. La coincidencia estructural y el texto de portada cubren una parte del respaldo. |
| **03 · Vencimiento** | Work verificó en el panel la fecha del **21 de diciembre de 2026**, sin hora visible. Registró tres avisos activos para el 14, 18 y 20 de diciembre a las 08:00 de Santiago. [Vencimiento y avisos](03_VENCIMIENTO_RESPALDO.md) | Confirmar entrega cuando corresponda y disponibilidad tras el vencimiento. Se conservan los avisos existentes. |
| **04 · Exportación editorial** | Git conserva los JSON de lectura. La prueba confirmó **23 artículos con texto y 14 páginas únicas**, 12 con texto. El ID 57, `/pgina-nueva-1`, se conserva como referencia a un iframe de JSFiddle. El ID 58, `/marcelo`, llegó con el cuerpo HTML vacío. Work registró el SHA-256 del XML WordPress original en el equipo del propietario. [Exportación](../backups/2026-12-07-pre-migracion/blog/EXPORTACION.md) · [Cobertura](../backups/2026-12-07-pre-migracion/paginas/cobertura.md) | Conservar el XML en almacenamiento privado duradero con acceso comprobado. Recuperar del Core el cuerpo, la composición y los medios de Libro. Identificar el propietario y la disponibilidad del iframe. Los JSON cubren texto de lectura saneado. Preservar formato y enlaces requiere el XML. |
| **04 · Medios y configuración** | Dos CSV enlazan los mismos **22 IDs**, con URL HTTPS y huellas SHA-256 registradas para **22 541 667 bytes**. Work verificó 22 de 22 archivos tras extraer el ZIP. Los IDs 39 y 41 comparten huella y mantienen referencias independientes. [Inventario de URLs](../backups/2026-12-07-pre-migracion/recursos/adjuntos-exportados.csv) · [Recuperación registrada](../backups/2026-12-07-pre-migracion/RESTAURACION.md) | Comprobar ubicación privada duradera del ZIP original y conservar el resto de medios fuera de la exportación, incluida la OTF COACHELLA según sus permisos de uso. Faltan el `sitemap.csv` del Core, capturas por página en escritorio y móvil e inventario saneado de configuración e inyecciones por página. |
| **05 · Rollback** | Work recuperó texto CSS desde Git y comprobó adjuntos fuera del CMS. El manifiesto registra cómo recuperar la hoja. [Restauración parcial](../backups/2026-12-07-pre-migracion/RESTAURACION.md) | Falta `docs/05_PLAN_ROLLBACK.md` con responsables, alcance, reversión de CSS y JS y ensayo controlado en Core. El XML y el ZIP originales quedan fuera de Git y del entorno auditable de esta tarea. |

**Antes del 21 de diciembre** queda pendiente comprobar acceso duradero a los artefactos originales, cubrir Libro y verificar una recuperación controlada. El Gate A permite seguir auditando y el Gate E sigue pendiente. No hace falta repetir la duplicación, la exportación registrada ni la descarga de los 22 adjuntos ya comprobados por Work. La prioridad es custodiar los artefactos existentes y completar los huecos.

## Dependencias efectivas de V4.1 azul

El punto de entrada es [`protea_vivo/v4.1/index.html`](../../protea_vivo/v4.1/index.html). La home funciona como HTML, CSS y JavaScript de navegador. `package.json` de la raíz define preview y build estático sin dependencias declaradas. `tools/build-static.mjs` copia la construcción raíz de `protea_vivo/` y no empaqueta ni V4.1 ni ProteaSquarespace como fuente canónica de un release. [Configuración Node](../../package.json) · [Build existente](../../tools/build-static.mjs)

| Dependencia | Comportamiento y decisión propuesta |
| --- | --- |
| CSS y tipografías | Tras UIkit, el orden es `protea.css`, `protea-live.css`, `protea-consolidacion.css`, `v4.css`, `v4-ui.css` y `v41.css`. Extraer la cascada efectiva, incluidos `#001133`, `#0759F4`, `#FF5A00`, los azules intermedios y degradados. Montserrat 400/500/600/700 y Roboto 300/400/500/700 se cargan desde Google Fonts. Aislar los estilos de etiquetas, `body`, botones y clases `.uk-*`. En escritorio, `v41.css` aplica cinco columnas desde 960 px, con figura y marcador en la primera, contenido en las cuatro restantes y rail externo. En móvil, el contenido se apila. Verificar los límites 640 y 960 px, incluyendo 639/640 y 959/960. [Capa V4.1](../../protea_vivo/v4.1/v41.css) |
| UIkit 3.21.16 | CSS, motor e iconos desde jsDelivr. Aporta rejillas y utilidades, panel móvil `uk-toggle`/`uk-offcanvas`/`uk-close`, iconos, `uk-slideshow` en referencias y logos, y `uk-switcher` en Experiencia. El script inline adapta autoplay a movimiento reducido y actualiza las galerías al mostrar un panel. Resolver cada caso con bloques nativos o módulos acotados tras comprobar equivalencia de teclado, foco, gestos y contenido. La prueba en Brine decidirá si algún comportamiento necesita una dependencia adicional. [Home](../../protea_vivo/v4.1/index.html) |
| Hero | `assets/js/protea.js` usa Canvas 2D, `#observatorio` y `#protea-canvas`, puntero, visibilidad, resize y animación. Las ocho capas PNG de `components/hero/assets/` suman **11 328 721 bytes**. `v4-loader.js` espera capas, fuentes y primer frame, escribe clases globales en `html` y `body`, y dispone de salida por timeout. Consolidar un único controlador de precarga circunscrito al componente. Mantener `hero-diagnostics.js` para QA. Comprobar fallo de imagen, movimiento reducido y carga en móvil sin alterar los PNG. [Motor](../../protea_vivo/v4.1/assets/js/protea.js) · [Precarga](../../protea_vivo/v4.1/v4-loader.js) |
| Protea Viva | `assets/js/protea-viva-background.js` requiere `#protea-viva-canvas`, su contenedor, `#colapso`, la `.consolidation-grid` de inicio y `.consolidation-footer` como fin del tramo. Calcula progreso por scroll y ancla el organismo al centro del primer quinto en escritorio. El bloque inline `window.PROTEA_VIVA_CONFIG` **v17** se ejecuta antes del motor y dirige a `assets/img/protea-viva/`. Las tres etapas y el frame final suman **1 582 538 bytes**. El archivo separado v16 queda fuera de la carga efectiva y las rutas por defecto `assets/*.webp` no corresponden a las texturas de la home. Fijar configuración y URLs del release en el adaptador. [Motor](../../protea_vivo/v4.1/assets/js/protea-viva-background.js) · [Configuración efectiva](../../protea_vivo/v4.1/index.html#L458) |
| Navegación e interacciones | `v4.js` coordina rail, offsets, menú móvil, revelados, equipo y controles de referencias. También contiene el asistente heredado que abre `mailto:`. Extraer únicamente las responsabilidades visuales autorizadas. El rail enlaza siete secciones narrativas y el hero mantiene su ancla propia. Conservar los rótulos laterales y los cuatro destinos de Qué hacemos. El esquema EAI queda fuera del montaje según CHANGE-019. [Script](../../protea_vivo/v4.1/v4.js) |
| Medios editoriales y terceros | Dos retratos apuntan a miniaturas de Drive y `v4-loader.js` ajusta sus tamaños. Tratar disponibilidad, derechos y estabilidad antes de incorporar copias. Fotografías, logos y referencias locales siguen identificados en V4.1. Mantener el contenido editorial en bloques nativos y reservar `assets/` para recursos que el código necesite. Queda pendiente verificar carga, MIME, caché, permisos y CORS cuando corresponda. [Medios HTML](../../protea_vivo/v4.1/index.html#L62) · [Ajuste Drive](../../protea_vivo/v4.1/v4-loader.js#L367) |

## Arquitectura propuesta · Modo A

Conservar Margot en Brine 7.0 y usar una página Index de revisión en el Core cuando el respaldo lo permita. El criterio para evaluar Modo B es un bloqueo reproducible de fidelidad o montaje que Modo A no resuelva. Modo B requiere conocer el estado real del panel, documentar la reversión y obtener autorización expresa para Developer Mode. [Arquitectura vigente](ARQUITECTURA_Y_DESPLIEGUE.md) · [Contratos CMS](CONTRATOS_CMS.md)

```text
ProteaSquarespace/
  src/
    css/             tokens.css, layout.css, sections.css, components.css, responsive.css
    js/              hero.js, protea-viva.js, navigation.js, interactions.js
    assets/          hero/, protea-viva/, medios de interfaz aprobados y manifiesto
  integrations/      adaptador de Brine y contrato de montaje de la página
  releases/<versión>/  artefactos inmutables para una activación manual autorizada
  tests/             integridad local, sintaxis JavaScript y pruebas negativas
```

1. **CSS.** Cada regla de página se ancla a un ámbito propio, propuesto como `[data-protea-page]` o sus puntos de montaje en secciones Index. Declarar tokens dentro de ese ámbito. Mantener la cascada en el orden indicado en el árbol y probarla junto al CSS existente. Los títulos, textos, imágenes y botones editoriales se conservan en bloques clásicos editables.
2. **JS.** El adaptador de Brine pasa el elemento raíz, los anclajes DOM y la base HTTPS del release a cada módulo. Hero y Protea Viva exponen ciclos independientes de montaje y desmontaje. El adaptador mantiene una instancia por raíz y cancela listeners, observadores, timers y frames cuando el DOM se reemplaza. Probar carga directa, ida y vuelta con Ajax, edición y una página ajena al montaje. La navegación nativa de Squarespace conserva su ámbito. El rail propio se limita al relato V4.1.
3. **Recursos.** El manifiesto de release debe incluir ruta, origen en V4.1 y su SHA, tamaño, SHA-256, tipo y permiso cuando corresponda. Resolver las rutas desde la versión fija, pues las relativas del motor original se resolverían respecto de la página Squarespace. Verificar acceso desde un navegador sin sesión y compatibilidad HTTPS antes de elegir GitHub Pages u otro alojamiento aprobado. `whycollapse` figura como repositorio privado en GitHub.
4. **CMS y reversión.** Actualidad se vincula a la colección Blog nativa mediante Summary Block si la instancia lo admite. Contacto utiliza Form Block nativo y el CSS solo adapta su presentación. En cada release autorizado se comprueba una actualización visible de Actualidad y un envío con confirmación, notificación y registro reales. Registrar SHA, versión y referencia previa. La reversión repone esa referencia o retira el punto de montaje propio.

La propuesta de estructura y los contratos quedan listos para revisión. Los módulos, el adaptador, el manifiesto de release y el montaje quedan pendientes de implementación. [Protocolo de despliegue y reversión](../deploy/README.md)

## Pruebas y alcance del PR

```sh
python3 ProteaSquarespace/tests/verificar_integridad.py
python3 -B ProteaSquarespace/tests/verificar_sintaxis_js.py
python3 -B -m unittest discover -s ProteaSquarespace/tests -v

# Con acceso a los originales de Work, en almacenamiento autorizado
python3 ProteaSquarespace/tests/verificar_integridad.py --xml /ruta/al/original.xml --zip-adjuntos /ruta/al/original.zip
```

- **Integridad.** El verificador requiere Git y Python 3.11 o posterior. Comprueba árboles protegidos frente al commit auditado, IDs, anclas, referencias locales de la home y CSS, las ocho capas y cuatro texturas, el CSS archivado, los JSON y la correspondencia de los CSV. Los árboles de V4.1 y V4.2 en la base son `b870e51bea1d9a52e0e940ea5aa33776b5018b12` y `d8ededda2369ba0535d3ac644cdfac8fb3baaf0e`, respectivamente.
- **Sintaxis JavaScript.** Se usa `node --check` con Node.js 24 en los archivos locales `.js`, `.mjs` y `.cjs` y en los scripts inline de V4.1, V4.2 y `ProteaSquarespace/`. La comprobación actual cubre 18 archivos y cuatro bloques inline. Los scripts externos quedan fuera del análisis.
- **Pruebas negativas.** Tres casos sintéticos comprueban el código de salida 1 ante huellas XML/ZIP erróneas, la detección de un adjunto alterado con el mismo tamaño y el rechazo de cambios en los originales mediante un repositorio temporal. La verificación de los respaldos XML y ZIP reales se mantiene como comprobación local opcional.
- **GitHub Actions.** Una comprobación de solo lectura se ejecuta al abrir, reabrir o actualizar PR que afecten a `ProteaSquarespace/`, a cualquiera de los dos árboles protegidos o al workflow. Compara primero las versiones originales con la base del PR. Luego ejecuta los tres comandos anteriores con Python 3.12 y Node.js 24. El resultado aparece en **Checks** del PR y el detalle por control figura en el resumen de la ejecución. Las pruebas usan la biblioteca estándar y archivos sintéticos. [Workflow](../../.github/workflows/protea-squarespace-integridad.yml)
- **Próximas pruebas independientes del CMS.** Con el primer montaje local, automatizar cambio de ancho, anclas, teclado, visibilidad y movimiento reducido, fallo de imagen y dos ciclos de montar/desmontar. Verificar un canvas por motor y ausencia de actividad residual tras desmontar. Luego, con acceso autorizado al Core, comparar 390/768/960/1024/1440/1920 px, Ajax directo y de retorno, edición, consola/red, contraste, foco y persistencia de Blog y Form Block.

## Pendientes por objetivo

| Objetivos del plan | Estado tras la auditoría |
| --- | --- |
| 01–05 | Avances de Work y faltantes enumerados en el inventario. Prioridad para custodia y recuperación antes del vencimiento del duplicado. |
| 06–08 | PENDIENTE. Diagnóstico SEO y registro de exclusión, página REVIEW y matriz Core ↔ V4.1. Faltan `docs/06_SEO_ESTADO_INICIAL_Y_EXCLUSION.md`, `docs/08_MATRIZ_CONTENIDOS.csv` y su resumen. |
| 09–11 | REVIEW de la propuesta modular. Quedan la extracción del sistema de diseño en `docs/09_DESIGN_SYSTEM.md`, el shell responsive, el adaptador y la validación de aislamiento en Brine. |
| 12–21 | PENDIENTE. Motores, navegación, secciones editoriales, Actualidad con Blog y Contacto con Form Block. Avanzar según Gates B y C. |
| 22–24 | PENDIENTE. QA de navegador, responsive, rendimiento, accesibilidad y comparativa visual `docs/24_COMPARATIVA_VISUAL.md`. Las pruebas de esta rama cubren integridad local. |
| 25–28 | PENDIENTE la revisión de dirección de arte y el cierre operativo. Portada y reindexación quedan BLOQUEADAS hasta aprobación, QA y autorización de publicación. Falta `docs/27_REINDEXACION.md`. |
| Entorno reutilizable | La instancia actual guardó la revisión 2 con el repo de la cuenta NGRR, `refs/heads/main` y montaje `/workspace/whycollapse`. Se comprobó el checkout en el SHA base. Queda pendiente publicar una configuración reutilizable desde **Settings → Codex Cloud → Environments**. Esta sesión usa un entorno sin configuración de origen, y el control disponible guardó la instancia actual. |
