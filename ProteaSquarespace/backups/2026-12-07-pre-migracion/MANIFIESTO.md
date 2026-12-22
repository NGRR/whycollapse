# Respaldo previo a la migración

Estado parcial · 7 de diciembre de 2026.

| Elemento | Evidencia y alcance |
|---|---|
| CSS global del Core | css/core.css, commit ad41de3c28ab9fa0be535c911315bc06a1203c1b, blob e0690f5955d7b97b6d821d503e7c45e5ad0c03fe. Lectura de vuelta desde main y comparación íntegra del texto archivado satisfactoria. |
| Code Injection global | El editor del Core mostró una línea vacía en cada uno de los cinco campos: encabezado, pie, bloqueo, confirmación y estado de pedido. La inspección no cubre las inyecciones por página. |
| Portada | Comparación del texto principal renderizado del Core y de la copia satisfactoria tras normalizar espacios y excluir tiempos y controles del reproductor. Sin prueba de identidad de archivos multimedia. |

## Recuperación de la hoja de estilos

Leer css/core.css desde el commit indicado. En el Core, abrir Páginas → Herramientas para sitios web → CSS personalizado. Ante una reversión autorizada, resguardar primero los cambios posteriores y restaurar el contenido íntegro. Comprobar encabezados, menú móvil, pie y títulos de Blog en escritorio y móvil. El CSS referencia una fuente OTF remota cuyo binario sigue pendiente de archivo. La prueba realizada recuperó el texto desde GitHub; la reaplicación en Squarespace queda pendiente.

Faltan las exportaciones editoriales, los recursos binarios, las capturas y el ensayo de recuperación del sitio.

## Actualización posterior · Tarea 04 · 7 de diciembre de 2026, Santiago

El cierre de la sección anterior refleja el estado del registro inicial. Work documentó después la exportación del Blog del Core original, los derivados de lectura y la recuperación de 22 binarios del CDN fuera del CMS. Codex revisó el árbol de `main` en `160041c336d3dfc87b9de2815d261f3b8b070e25` y probó la recuperación offline del material versionado.

| Elemento | Estado y verificación |
| --- | --- |
| CSS personalizado | Conservado en `css/core.css`. Codex comprobó el blob histórico y la recuperación byte a byte. OTF remota pendiente. |
| Editorial en Git | `blog/articulos-texto.json` y `paginas/paginas-texto.json` recuperados offline. 23 artículos, 14 páginas y 12 cuerpos de página de lectura. IDs 57 y 58 requieren el iframe de JSFiddle y el contenido de Libro, respectivamente. |
| XML original | `Squarespace-Wordpress-Export-12-08-2026 (1).xml`, 338 371 bytes, fuera de Git. SHA-256 registrado por Work `a47afb305234a92df41334b60f001042c186c02b551f95af8608d255e5d84fb2`. Codex carece de acceso al archivo original. |
| ZIP original | `Protea-adjuntos-CDN.zip`, fuera de Git. SHA-256 registrado por Work `17592ed90841e075bba12944e071e5b7aa2d4c50da0abf5900ddc57f3b02ea05`. Work verificó 22 adjuntos, 22 541 667 bytes en archivos extraídos. Codex sólo verificó y recuperó los dos CSV. |
| Inyecciones, navegación y configuración | Observaciones parciales de Work. Faltan inventario de páginas por ID y capturas, inyecciones por página/colección, código de bloques y ajustes completos de CMS. |
| Recuperación | Cinco archivos Git recuperados byte a byte y siete pruebas locales con entradas sintéticas aprobadas. Quedan pendientes el acceso privado comprobado a los originales, los recursos faltantes y el ensayo autorizado en Squarespace. |

El respaldo técnico procede del Core original. El duplicado de emergencia queda inmutable y su prueba vence el 21 de diciembre de 2026. Estado del respaldo **parcial**. [Inventario y riesgos](../../docs/04_INVENTARIO_RESPALDO.md) · [Extracciones pendientes](../../docs/04_EXTRACCIONES_PENDIENTES_WORK.md) · [Rollback y resultados](../../docs/05_PLAN_ROLLBACK.md)
