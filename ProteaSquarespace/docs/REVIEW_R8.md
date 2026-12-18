# REVIEW R8 · 18 de diciembre de 2026

Página de trabajo https://www.protea.blue/protea-v41-migracion-review

Paquete activo https://www.protea.blue/s/protea41-home-r8.js

SHA-256 2d041e6c0a1784f5b0f6c7ce119ef4d541f1f5f40a33f05c004d77978e6a8426 · 19 093 176 bytes. El paquete de Squarespace conserva los trazados de logo.ai como SVG, la foto original DC307808.webp y el código R8. La página no requiere GitHub.

## Recuperación sin repetir el trabajo

En el equipo del proyecto ya se generaron dist41/protea41-home-r8.js, ProteaSquarespace/src/js/review8.js, deploy/logo8.cjs, deploy/protea8.svg, deploy/review8.cjs, tests/review8.cjs y tests/evidence-41/r8. Al reconectar, conservar la carpeta local y añadir estos archivos al respaldo. Este commit contiene la cabecera instalada, la plantilla de correo y una utilidad de recuperación. La sesión se desconectó antes de transferir los demás archivos.

Desde la raíz, con Node 20 o superior, ejecutar `node ProteaSquarespace/deploy/recover-review8.cjs`. Lee dist41 o descarga el paquete alojado en Squarespace si falta. Comprueba el hash y genera un directorio nuevo con el código original, la foto, el logo y un candidato R8b que prioriza el cuerpo del artículo, evita el título repetido, elimina residuos de botones sociales y recupera la portada. La sintaxis de la utilidad se comprobó. Falta ejecutar la extracción y probar el candidato en Chrome y Safari antes de instalarlo. No confundir R8b con el archivo activo. Mantener la ruta de R8 y sus archivos mientras se valida R8b. Para volver a R7, restaurar deploy/review-r7.html en la cabecera avanzada de REVIEW.

## Evidencias y límites

Chrome local con entradas y envío simulados. Anchos 1440, 390, 844 y 768. Se verificaron bloqueo inicial con rueda, retirada de la precarga, 71 logos, apertura y cierre de diálogos, transición del formulario al envío simulado con asunto de Marcelo y reducción del área visible de 390 × 844 a 390 × 430 con el campo activo. No equivale a una prueba con teclado físico o Safari iOS.

En la página real se observó overflow hidden con el logo de precarga y visible tras retirarlo, logo del Hero cargado, foto a 2048 × 1152, cuatro portadas en Actualidad, una sola instancia de Conversemos, invitación contextual, menú de siete secciones y 20 entradas en la vista del blog. Dos artículos mostraron título duplicado y se detectó texto de redes sociales en el cuerpo. La vista está dentro de REVIEW. La colección pública y sus entradas siguen intactas.

La plantilla HTML de prueba usa imagen MIME inline con Content-ID protea8@protea.blue. Se envió una muestra ficticia solo a la cuenta de prueba. No se configuró un reenvío automático ni se sustituyó el formato nativo de Squarespace. Escapar valores y verificar direcciones antes de integrar esta plantilla con un remitente transaccional. Las notificaciones siguen dirigidas a la casilla provisional.