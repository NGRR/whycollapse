# REVIEW · 17 de diciembre de 2026 · R6 instalada

https://www.protea.blue/protea-v41-migracion-review

La página no enlazada 6b233cc20fc7fb66446dc970 conserva su slug y su bloque de contacto. Se sustituyó exclusivamente su inyección avanzada. La portada principal no cambió. R4 y R5 fallaron al descargar los paquetes secundarios, aunque el selector los registró. No se conoce la causa exacta. Quedan inactivos.

## Reproducción y reversión

Partir del procedimiento de CONTENIDOS_R4.md. Con Node 24, sharp y Playwright disponibles ejecutar desde la raíz

~~~sh
node ProteaSquarespace/deploy/build-content41.cjs
node ProteaSquarespace/deploy/single41.cjs
node ProteaSquarespace/tests/content41.cjs r6
~~~

Se instalaron /s/protea41-home-r6.js y el contenido de deploy/review-r6.html. El JS local mide 19 047 362 bytes y su SHA-256 es b26adac1e5bafd047fb8dd87641ad195a4b6bf8ed1c73bf38b4b35687a64b4ba. Los motores siguen siendo los de la adaptación 4.1. Las capas PNG y logos se conservan o se comprimen sin pérdida con validación de píxeles visibles. Las imágenes editoriales usan WebP de calidad 87 cuando reduce el tamaño. No se cambiaron dimensiones. Se excluye el recurso heredado vertebra de páginas blancas. GitHub y Drive solo intervienen al preparar los insumos. La carga inicial sigue siendo pesada para red lenta.

Para revertir, restaurar en REVIEW el fragmento R3 de FASE01.md. No combinar scripts ni eliminar archivos. Para desactivar el montaje, retirar toda la inyección de la página.

## Verificaciones

En el sitio real, navegador integrado, se registró un solo script Protea R6, dos Canvas y 83 imágenes con src. Al navegar a Equipo se observaron seis retratos decodificados. Las cuatro portadas de Actualidad mostraron anchos naturales de 1843, 2500, 780 y 1398 px. Los ocho primeros logos de Empresas tenían dimensiones positivas. El rail marcó 05 y 07 en sus secciones. Cuatro pasos del formulario, botón #ff5a00, fila nativa en contacto-final y foco en situación al intentar avanzar en blanco. Se verificó que cabecera y pie de la plantilla estaban ocultos después del montaje y el pie 4.1 medía 535 px en escritorio. Sin errores de consola observados en esa ejecución. Sin desborde horizontal en 390×844, 844×390, 768×1024, 1024×768 y 1440×900. No se pudo guardar la captura del navegador integrado.

tests/evidence-41/r6 contiene resultados y capturas locales de Chrome con datos simulados, incluida la retención del script durante el arranque. Pendientes el arranque en frío en red lenta, Safari, entrega del formulario y actualización después de una nueva publicación real. No se enviaron mensajes ni se añadieron artículos.
