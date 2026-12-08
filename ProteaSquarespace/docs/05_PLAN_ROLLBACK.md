# Plan de restauración del Core original

**Estado al 7 de diciembre de 2026, Santiago:** procedimiento en REVIEW, recuperación offline comprobada para los archivos Git disponibles. Ensayo en Squarespace pendiente. El destino de una futura reversión autorizada es el [Core original](https://duck-iguana-m6b2.squarespace.com/) de [protea.blue](https://www.protea.blue/), 7.0 Brine/Margot.

## Preparación y decisión

1. El propietario autoriza una intervención concreta, con alcance, ventana, operador CMS y verificador. El operador confirma el Core por dominio, plantilla e IDs del editor; mantiene fuera del ensayo el duplicado de emergencia.
2. Abrir una ficha con hora de Santiago, incidente, primera versión que falla, última conocida buena, IDs y rutas afectadas. Capturar antes de escribir el estado **actual** de cada campo, bloque, referencia de release, destino y medio que se tocará. Guardar ese estado fuera de Git si contiene información privada. Coordinar la ventana con quien administra el trabajo visual y editorial para preservar cambios posteriores al snapshot de diciembre.
3. Verificar las fuentes del estado bueno por hash o referencia de inventario y preparar tanto la restauración como su deshacer. Si falta alguna pieza necesaria, falla una huella o el alcance es incierto, detener esa operación y escalar al propietario. Con el contenido vivo presente, favorecer la corrección del campo o componente afectado. Ante pérdida general, inventariar primero y reconstruir en el orden de dependencias: medios, contenido y colecciones, navegación, presentación e integraciones. Corregir antes una capa de CSS/JS si es la que impide operar el sitio.
4. Aplicar un cambio a la vez y guardar evidencia antes de avanzar. Si falla cualquier comprobación esencial, deshacer las acciones ejecutadas en orden inverso, reponiendo el estado actual capturado en el paso 2. Ante caída, pérdida de datos, fallo de entrega real o imposibilidad de revertir, detener el ensayo y escalar como P0. Conservar los objetos y registros CMS para diagnóstico. Ninguna fase requiere activar Developer Mode.

## Procedimientos por capa

| Capa | Recuperación autorizada | Comprobación y deshacer |
| --- | --- | --- |
| **CSS global** | Abrir CSS personalizado del Core, desde Páginas → Herramientas para sitios web → CSS personalizado según el registro de Work. Guardar el campo actual íntegro. Leer y verificar `css/core.css` del commit `ad41de3c28ab9fa0be535c911315bc06a1203c1b` (blob y SHA-256 en el inventario). Restaurar el bloque anterior si está delimitado. Ante reversión autorizada de toda la hoja, revisar las diferencias posteriores y restaurar el texto exacto. Confirmar la referencia de la OTF y su disponibilidad antes de evaluar fidelidad. | Ver menú, títulos del Blog, pie, contraste y desbordes en escritorio/móvil, una página ajena al cambio y errores al compilar. Si falla, reponer el texto íntegro capturado antes de intervenir. |
| **JavaScript / inyecciones** | Identificar el punto responsable: campo global, página o colección, Code Block, embed o referencia externa de una versión aprobada. Guardar texto, orden y URLs vigentes. Reponer el fragmento anterior verificado o quitar únicamente la inserción de la versión que falló. Tratar los cinco campos globales vacíos como evidencia fechada de Work. Vaciar un campo sólo si se comprobó su estado previo y se autorizó ese cambio. Para inyección por página o embed aún sin respaldo, detener y completar su ficha. | Ver carga directa y transición Ajax Brine de ida y vuelta, teclado, consola/red, una sola instancia de cada motor afectado y funciones de páginas no intervenidas. Reponer el campo o la referencia HTTPS capturados al inicio si la prueba falla. |
| **Medios y fuentes** | Recuperar localmente desde el ZIP verificado y unir los dos CSV por ID. Conservar IDs 39 y 41 en el mapa aunque compartan bytes. Localizar primero el recurso en el Core; conservar la URL vigente si sirve y corresponde a los mismos bytes esperados. Si falta, cargar el binario verificado mediante el control nativo pertinente y registrar URL anterior → URL nueva → bloque. Restaurar alt, enlaces, escala, recorte y posición desde la ficha. Para OTF, PDFs, video u otros medios fuera del ZIP, exigir archivo utilizable y permiso; registrar alternativa o bloqueo. | Ver HTTP, MIME, red, reproducción/descarga, fuentes y aspecto responsive. Las variantes del CDN pueden tener bytes diferentes al archivo de origen. Ante fallo, volver a vincular el elemento anterior y conservar el cargado para revisión. |
| **Páginas e Index** | Identificar ID, slug, tipo, padre Index, visibilidad y orden. Conservar la página existente y reparar sus bloques clásicos por sección. Si falta, reconstruir bajo el padre correcto en una superficie de revisión autorizada y con visibilidad controlada. Usar HTML y medios del XML/ZIP donde existan y las fichas de Work para bloques, pie y medios omitidos. Para `/marcelo` (58), exigir ficha del editor; para `/pgina-nueva-1` (57), recuperar el embed desde la evidencia verificada y probar la dependencia externa antes de vincularlo. Reservar los cambios de slug y portada para la ventana autorizada. | Comparar texto, orden, enlaces, imágenes, metadatos y editor a 390 y 1440 px como mínimo. Si falla, reponer bloques y ajustes capturados; retirar de navegación una reconstrucción nueva si se vinculó durante la ventana. |
| **Blog y Actualidad** | Identificar la colección nativa original y sus entradas por ID de editor y ruta. Mantener la colección vigente y recuperar por entrada faltante. Usar el XML como fuente de HTML, enlaces y metadatos disponibles y los CSV/ZIP para medios. Comparar fecha, zona horaria, autor vigente, extracto, categorías, etiquetas, imagen destacada, estado y slug con la ficha. Conservar la conexión nativa de Actualidad si existe. Reconstruir entradas ausentes en borrador y revisar antes de cualquier publicación autorizada. | Comprobar recuentos contra la colección y contra el subconjunto de 23 entradas exportadas, edición nativa, URLs públicas y actualización de Actualidad con una acción de prueba autorizada. Deshacer sólo la intervención en el artículo o referencia de Actualidad, conservando publicaciones y cambios editoriales concurrentes. |
| **Navegación** | Capturar primero posición y destino anterior. Reponer las entradas y los padres Index por ID y orden según `sitemap.csv` y la evidencia disponible. Contrastar los homónimos de No enlazadas; respetar el enlace Libro a `https://www.protea.blue/marcelo/` y el estado de menús secundario y de pie documentado. Validar destinos antes de mover entradas. Registrar aparte cualquier redirección aprobada. | Ver menú, menú móvil, teclado, anclas, rutas públicas y recorrido Ajax. Ante fallo, reponer los movimientos, enlaces y selecciones de la ventana en orden inverso. |
| **Configuración y CMS** | Recuperar ajustes individualmente en su panel: estilos, Ajax, SEO/visibilidad, redirecciones y conexiones según inventario vigente. Si existe Form Block, restaurar esquema, campos requeridos, confirmación, almacenamiento, notificaciones y antispam desde su propio editor. El custodio verifica y reconecta proveedores por sus controles oficiales si se autoriza. Tratar permisos, facturación, dominio/DNS, claves y cambios de indexación como intervenciones con autorización de alcance propio. | Revisar HTTP, canonical, robots, sitemap y conexiones según el cambio. Para Form Block, envío autorizado con datos sintéticos, confirmación, recepción real y registro efectivo, sin exponer respuestas. Ante fallo, reponer ajustes documentados y revisar el estado de integración con su responsable. [Contratos CMS](CONTRATOS_CMS.md) |

## Límites de plataforma

- Squarespace documenta la exportación en XML para WordPress de tipos de contenido seleccionados y una sola colección Blog. Quedan fuera, entre otros, los Index, borradores, ajustes de estilo, CSS y contenido en encabezados y pies específicos de página. Su documentación excluye usar este archivo para trasladar contenido entre dos sitios Squarespace. El importador documentado para WordPress espera un archivo generado por WordPress; el éxito de una importación tampoco restauraría configuración ni composición de Brine. Para Core, usar el XML como evidencia de reconstrucción manual. [Exportar contenido](https://support.squarespace.com/hc/en-us/articles/206566687-Exporting-your-site) · [Importar desde WordPress](https://support.squarespace.com/hc/en-us/articles/206543957-Importing-content-from-WordPress-Blogger-or-Tumblr)
- El checkout vuelve a entregar archivos versionados. La administración, IDs del CMS, permisos, respuestas de formularios, servicios conectados, suscripción, versión de plantilla y navegación se administran en los paneles correspondientes. La visibilidad No enlazada, por sí sola, deja la página fuera del menú; los controles de acceso se verifican como visitante según corresponda. [Plan Maestro](../PLAN_MAESTRO_WORK_v1.4.md) · [Contratos CMS](CONTRATOS_CMS.md)
- La fidelidad de un iframe o de una URL de CDN depende de terceros. La recuperación se prueba con medios custodiados y rutas verificadas. El paso de restauración en el CMS se documenta con su evidencia propia, además de las comprobaciones offline.

## Ensayo y registro de resultados

Desde la raíz del repositorio, con Git, Python 3.11 o posterior y Node.js 24 para sintaxis JS:

```sh
python3 ProteaSquarespace/tests/verificar_integridad.py
python3 -B ProteaSquarespace/tests/verificar_sintaxis_js.py
python3 -B -m unittest discover -s ProteaSquarespace/tests -v
git diff --exit-code --name-status 160041c336d3dfc87b9de2815d261f3b8b070e25 -- protea_vivo/v4.1 protea_vivo/v4.2

(
  set -eu
  backup=ProteaSquarespace/backups/2026-12-07-pre-migracion
  stage=$(mktemp -d)
  python3 ProteaSquarespace/tests/verificar_integridad.py --recuperar-en "$stage/recuperado"
  for f in css/core.css blog/articulos-texto.json paginas/paginas-texto.json \
      recursos/adjuntos-exportados.csv recursos/integridad-cdn.csv; do
    cmp "$backup/$f" "$stage/recuperado/$f"
  done
)
```

Resultados locales con Python 3.12.14 y Node.js 24.22.3:

| Control | Resultado |
| --- | --- |
| Integridad y comparación Git | Aprobadas. Se verificaron el CSS por blob, 23 artículos, 14 páginas y 22 registros de adjuntos, y ambos árboles visuales protegidos. |
| Sintaxis JS | Aprobada en 18 archivos y 4 bloques inline. Los scripts externos y la ejecución en navegador quedan fuera del alcance. |
| Suite sintética | 7 de 7 pruebas aprobadas. Incluye recuperación de CSS, texto, XML y binarios sintéticos, conservación de IDs con el mismo binario, rechazo de huellas incorrectas y adjuntos faltantes o ambiguos, limpieza tras fallo y protección de un destino existente. |
| Ensayo con archivos Git del respaldo | Se materializaron 5 archivos en un directorio nuevo y `cmp` confirmó coincidencia byte a byte de los 5. |
| Ensayo con XML y ZIP originales | Pendiente por falta de acceso a sus archivos en Codex. Se conserva el resultado previo de Work y sus hashes. |
| Ensayo en Squarespace | Pendiente de alcance y autorización futura. |

Con acceso a los originales, usar las rutas privadas existentes. `--recuperar-en` crea una carpeta nueva, conserva el XML byte a byte en `blog/exportacion-original.xml` y extrae sólo los adjuntos del inventario a `recursos/adjuntos/`. Verifica el ZIP completo y cada adjunto por tamaño y SHA-256. Mantener el ZIP original en su custodia privada.

```sh
stage=$(mktemp -d)
python3 ProteaSquarespace/tests/verificar_integridad.py \
  --xml "/ruta/privada/Squarespace-Wordpress-Export-12-08-2026 (1).xml" \
  --zip-adjuntos "/ruta/privada/Protea-adjuntos-CDN.zip" \
  --recuperar-en "$stage/recuperado"
```

Después del ensayo offline con originales y de completar los faltantes críticos, el responsable CMS somete al propietario un ensayo de reversión localizado de CSS y, si existe un punto JS autorizado, otro de su referencia. Usar una superficie de acceso controlado autorizada dentro del Core. Preparar revisión de escritorio/móvil y retorno al estado previo; extender a una muestra representativa de página, recurso, Blog y formulario según el impacto y los permisos. Registrar en la [bitácora](WORK_ESTADO.md) fecha, operador, autorización, artefactos y hashes, IDs, evidencia del estado anterior/restaurado, pruebas, deshacer y resultado. Gate E y el respaldo completo quedan pendientes hasta acreditar recuperación y custodia sin depender de la prueba del duplicado.
