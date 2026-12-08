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
