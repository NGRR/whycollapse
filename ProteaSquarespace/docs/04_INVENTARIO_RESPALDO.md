# Inventario del respaldo del Core original

**Corte de Codex:** 7 de diciembre de 2026, Santiago. **Estado:** respaldo parcial. Base revisada `160041c336d3dfc87b9de2815d261f3b8b070e25` en `main`, tras el PR #1. Fuente del respaldo: [sitio público de Protea](https://www.protea.blue/) y [Core original](https://duck-iguana-m6b2.squarespace.com/), 7.0 Brine/Margot según Work.

Las verificaciones de Codex cubren el árbol Git, la integridad offline y la búsqueda de los archivos en el checkout y en los directorios compartidos del entorno. Las observaciones del editor y de los archivos originales se atribuyen a Work. El duplicado de emergencia queda inmutable y fuera del proceso de extracción y recuperación. Su prueba vence el **21 de diciembre de 2026** según el registro previo. [Auditoría del Core](01_AUDITORIA_CORE.md) · [Verificación histórica del duplicado](02_VERIFICACION_DUPLICADO.md) · [Vencimiento](03_VENCIMIENTO_RESPALDO.md)

## Archivos presentes en el árbol base

Las rutas de esta tabla son relativas a [`backups/2026-12-07-pre-migracion/`](../backups/2026-12-07-pre-migracion/MANIFIESTO.md).

| Archivo | Procedencia y evidencia | Clase y uso en recuperación |
| --- | --- | --- |
| `MANIFIESTO.md` | Bitácora de Work para CSS e inyección global del Core; incluye una comparación histórica de portada. | Evidencia e instrucciones; la comparación sólo cubrió el texto renderizado. |
| `RESTAURACION.md` | Work extrajo el ZIP y comparó 22 archivos; también leyó el JSON de los artículos desde Git. | Evidencia de recuperación fuera de Squarespace. El `integridad.csv` citado allí se corresponde por ID con el registro Git `recursos/integridad-cdn.csv`. |
| `css/core.css` | CSS personalizado del editor del Core, commit `ad41de3c28ab9fa0be535c911315bc06a1203c1b`, blob `e0690f5955d7b97b6d821d503e7c45e5ad0c03fe`. Codex comprobó el blob y recuperó 2 702 bytes idénticos. SHA-256 `5fc3e7e2e98b83327512f4d01843f5a5e030486acb9c55ac5315d40d8450685f`. | Respaldo de la hoja íntegra. La hoja referencia la OTF remota; estilos del sitio y recursos binarios se recuperan por separado. |
| `blog/EXPORTACION.md` | Work registró la exportación nativa del Core con la colección Blog seleccionada. | Inventario de cobertura e integridad del XML, sin el archivo original. |
| `blog/articulos-texto.json` | Derivado saneado del XML del Core, commit `d987bf1b805ab00656f229aaf3cc54a8fedeb475`. Codex verificó 23 IDs únicos y 23 textos presentes. | Respaldo de lectura parcial. Cada fila conserva ID, título y texto; recuperar estructura, HTML, enlaces y metadatos disponibles desde el XML. |
| `paginas/cobertura.md` | Work contrastó el cuerpo del XML de los IDs 57 y 58. | Inventario de excepciones. El ID 57, `/pgina-nueva-1`, depende de JSFiddle; el ID 58, `/marcelo`, llegó con cuerpo vacío. |
| `paginas/paginas-texto.json` | Derivado saneado del XML del Core. Codex comprobó 14 IDs únicos y 12 textos presentes, con las dos excepciones documentadas. | Respaldo de lectura parcial. Para bloques, composición, metadatos y recursos se necesita el XML disponible y fichas del editor. |
| `recursos/adjuntos-exportados.csv` | IDs y URLs HTTPS de 22 referencias del XML del Core, incorporados en `16c8c8c`. | Inventario de origen CDN. Unir por ID con el segundo CSV para asociar nombre recuperado y referencias. |
| `recursos/integridad-cdn.csv` | Work caracterizó los bytes del CDN del Core y registró tamaño y SHA-256 en `0957e5c`. Codex verificó correspondencia de IDs, nombres y metadatos, con 22 541 667 bytes declarados. Los IDs 39 y 41 tienen huella idéntica y conservan identidad separada. | Inventario de integridad. La comprobación de bytes requiere el ZIP original. |

## Originales fuera de Git

| Artefacto | Ubicación y verificación registrada por Work | Uso y estado en Codex |
| --- | --- | --- |
| `Squarespace-Wordpress-Export-12-08-2026 (1).xml` | Descargas del equipo del propietario según el registro de Work. 338 371 bytes. SHA-256 `a47afb305234a92df41334b60f001042c186c02b551f95af8608d255e5d84fb2`. Work leyó 23 artículos y 14 páginas publicados y 22 registros heredados de adjuntos. | Original con el HTML y los metadatos que llegaron a la exportación. Sin archivo accesible en las ubicaciones de Codex verificadas; falta custodia privada duradera con acceso comprobado. |
| `Protea-adjuntos-CDN.zip` | Empaquetado por Work con archivos del CDN de las 22 referencias del Core. Ubicación privada exacta por confirmar con el custodio. SHA-256 `17592ed90841e075bba12944e071e5b7aa2d4c50da0abf5900ddc57f3b02ea05`. Work verificó 22 de 22 por tamaño y huella tras extraerlos. | Respaldo binario parcial con verificación previa de Work. Sin archivo accesible en las ubicaciones de Codex verificadas; volver a verificar el ZIP existente cuando se autorice el acceso. |

Se comprobó la ausencia de ambos nombres en el árbol Git y en el sistema de archivos de `/workspace`, incluidos `library-files`, `shared/downloads` y `scratch`. La sesión carece de acceso al directorio Descargas del equipo del propietario. La comprobación Git incluye los registros y sus hashes, y el ensayo sintético incluye XML y ZIP de prueba. [Exportación](../backups/2026-12-07-pre-migracion/blog/EXPORTACION.md) · [Recuperación previa](../backups/2026-12-07-pre-migracion/RESTAURACION.md)

## Cobertura del CMS y faltantes

| Capa | Evidencia actual | Qué falta para poder recuperarla |
| --- | --- | --- |
| Navegación y portada | Work registró orden principal: Inicio `/`, Cómo `/cmo`, Qué `/que`, Quién `/quin`, Nous `/nous`, Blog `/blog` y Libro con enlace a `https://www.protea.blue/marcelo/`. Navegación secundaria y pie vacíos según esa observación. | `sitemap.csv` con IDs del editor, padres Index, destinos, estados y orden. Distinguir Inicio, Blog y Libro de sus homónimos en No enlazadas y capturar composición por página. Distinguir navegación del pie de los bloques que componen el pie. |
| Inyecciones y JavaScript | Work observó vacíos los cinco campos de Code Injection global: encabezado, pie, bloqueo, confirmación y estado de pedido. | Estado de inyección por página/colección y código de bloques, embeds, scripts externos y orden de carga. Confirmar desviaciones respecto de los cinco estados archivados. El JS de V4.1 pertenece a la referencia visual y carece de evidencia como respaldo del JS original del Core. |
| Medios adicionales | El CSS archiva la referencia a MADE Coachella Thin OTF y el XML inventaría 22 adjuntos. | Binario de fuente y permiso de uso/archivo, recursos visuales fuera del XML y relación página/bloque con logo, favicon, fondos, videos, galerías, PDFs y capturas pertinentes. |
| Libro y JSFiddle | IDs 58 y 57, respectivamente. El XML conserva la referencia al iframe, con revisión `5`, pero su funcionamiento depende de un tercero. | En Libro, extraer composición, textos, enlaces y medios desde el editor del Core. Para el iframe, verificar disponibilidad, propietario, versión y derecho a conservar el código; documentar alternativa aprobable si falta acceso. |
| Blog y Actualidad | Exportados 23 artículos de la colección elegida. Work observó el enlace `/blog`. | ID y ajustes de colección, estado de entradas no cubiertas, metadatos y medios faltantes; confirmar en Core si existe un Summary Block y a qué colección apunta. |
| Configuración | Work registró versión, plantilla y observaciones parciales de cuenta y páginas. | Valores para estilos, Ajax, SEO, redirecciones, visibilidad, dominios, integraciones y permisos. Confirmar si existe Form Block; si existe, capturar esquema, destinos y estado de conexiones de forma privada y sin respuestas. |

## Riesgos y criterio de cierre

Clasificación alineada con la [auditoría de Work](AUDITORIA_WORK.md). P0 indica impacto ante el incidente descrito. Esta revisión no observó un incidente activo del CMS.

| Prioridad | Riesgo | Cierre y responsable |
| --- | --- | --- |
| P0 | Pérdida de datos CMS, entregas de formularios o exposición de respaldos y credenciales durante una recuperación. | Propietario y responsable CMS: custodia de acceso restringido y comprobación efectiva del formulario si existe. Gestionar accesos e integraciones en los servicios de origen. |
| P1 | El XML o ZIP dejan de estar disponibles antes de cerrar Gate E; la prueba del duplicado vence el 21 de diciembre. | Propietario y Work: custodiar los mismos originales y repetir verificación offline de acceso y huellas desde el destino privado. |
| P1 | Libro, navegación, Blog o inyección crítica quedan sin fuente suficiente; una reconstrucción afecta el Core. | Work completa las extracciones; responsable CMS ensaya una restauración no destructiva con autorización expresa y evidencia. |
| P2 | Sustitución visual incompleta por medios, tipografía OTF, estilos o capturas faltantes; iframe dependiente de un tercero. | Work y propietario: acreditar derechos y recuperar fuentes; registrar una alternativa aprobada si el tercero no habilita recuperación. Elevar a P1 si bloquea una ruta crítica. |
| P3 | Disponibilidad del duplicado tras el vencimiento; cambios futuros de plataforma. | Propietario: registrar estado mediante los controles vigentes y mantener la recuperación técnica independiente de la prueba. |

El respaldo sigue parcial hasta comprobar custodia y lectura de los originales, completar Libro, dependencias y configuración indispensable, y obtener evidencia de restauración autorizada según los Gates A y E. Registrar las exclusiones aceptadas por el propietario y su alternativa operativa. [Extracciones pendientes de Work](04_EXTRACCIONES_PENDIENTES_WORK.md) · [Plan de rollback](05_PLAN_ROLLBACK.md)
