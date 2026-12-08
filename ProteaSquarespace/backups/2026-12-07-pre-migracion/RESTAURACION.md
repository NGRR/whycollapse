# Recuperación comprobada del respaldo parcial

## Adjuntos

Se extrajo Protea-adjuntos-CDN.zip en un directorio nuevo. Se compararon tamaño y SHA-256 de cada archivo con integridad.csv. Resultado: 22 de 22 coincidieron. SHA-256 del ZIP probado: 17592ed90841e075bba12944e071e5b7aa2d4c50da0abf5900ddc57f3b02ea05. Las extensiones corresponden al contenido servido por el CDN. Para reconstruir la asociación con la URL, unir el identificador del manifiesto con recursos/adjuntos-exportados.csv.

## Artículos

El archivo blog/articulos-texto.json contiene el identificador, el título y el texto de cada uno de los 23 artículos exportados. Verificación de lectura íntegra desde main tras el commit d987bf1b805ab00656f229aaf3cc54a8fedeb475. Para recuperar formato y enlaces se requiere el XML original; el JSON conserva una versión de lectura con enlaces y correos saneados. Las operaciones de recuperación se probaron fuera del CMS. Queda pendiente el ensayo controlado en el Core correspondiente al objetivo 05.
