# Protea 4.1 · revisión en Margot 7.0 · 16 diciembre 2026 (Chile)

Página visible por enlace, fuera de navegación y con noindex. Noindex no ofrece privacidad. No se sustituyó la portada.
https://www.protea.blue/protea-v41-migracion-review

## Registro

- Referencia de solo lectura 160041c, inventario en src/manifest.json. Respaldos cotejados previamente por tamaño y SHA-256. El XML y los archivos de custodia se mantienen fuera de este cambio.
- 895a450 y dde6b41 incorporaron la adaptación modular y las reglas de Brine. El desarrollo usa módulos. En Squarespace se instala únicamente la compilación autónoma. No cargar integrations/brine.js como script de producción.
- Se corrigió el desplazamiento de cabecera y se aislaron estilos en Shadow DOM. Los selectores externos apuntan a la colección de REVIEW. Se ocultan cabecera móvil, escritorio y pie de plantilla durante el montaje. Las siete zonas son provisionales.
- R1 y R2 fallaron al pedir imágenes mediante scripts secundarios. Sus archivos quedan inactivos en el administrador. R3 integra los bytes de las ocho capas PNG y cuatro WebP, UIkit CSS, las dos fuentes, estilos y motores en un archivo. No se utiliza el decorado vertebra.png de páginas blancas heredadas. Los enlaces de licencia en los comentarios no producen tráfico.
- Actualidad consulta /blog al montar y muestra las cuatro primeras entradas públicas de la lista de Brine con título, fecha y enlace. Depende del marcado BlogList-item y BlogList-item-title y de la caché de Squarespace. Revisar si cambia la plantilla. El formulario de REVIEW es un bloque nativo con almacenamiento, aviso configurado y reCAPTCHA. No se cambió ningún formulario anterior.

## Reproducción e instalación

Desde la raíz del checkout, preparar ui.css y uikit.txt de uikit/uikit v3.21.16 (dist/css/uikit.min.css y LICENSE.md). De google/fonts usar ofl/montserrat/Montserrat[wght].ttf y ofl/roboto/Roboto[wdth,wght].ttf como montserrat.ttf y roboto.ttf, con cada OFL.txt como montserrat.txt y roboto.txt. Cotejar insumos con deploy/inputs41.sha256. Solo se necesitan para compilar.

~~~sh
sha256sum -c ProteaSquarespace/deploy/inputs41.sha256
node ProteaSquarespace/tests/check41.mjs
python3 ProteaSquarespace/deploy/build41.py dist
node --check dist/protea41-home-r3.js
~~~

R3 de origen pesa 19463440 bytes. SHA-256 local 25aecb54b64dbf22835bbc946a85aa51cd189932fd364049e03cf1902625ecd3. El tamaño puede retrasar la precarga en conexiones lentas. Al actualizar, cambiar la versión del archivo, subir por Archivo al administrador de Squarespace, verificar la ruta y conservar la versión anterior. En Páginas → No enlazadas → PROTEA V4.1 — MIGRACIÓN REVIEW → Avanzado usar una sola inyección de página.

~~~html
<style>body#collection-6b233cc20fc7fb66446dc970{margin-top:0!important}body#collection-6b233cc20fc7fb66446dc970 .Mobile,body#collection-6b233cc20fc7fb66446dc970 .Header{display:none!important}</style>
<script defer src="/s/protea41-home-r3.js"></script>
~~~

Conservar el bloque Formulario en el editor. El montaje requiere el ID y slug de REVIEW. Convertirla en portada requiere una adaptación independiente. Para revertir, retirar el fragmento completo y recargar. Se restaura la plantilla y el bloque nativo permanece. Para retirar toda la prueba deshabilitar REVIEW, sin eliminar archivos ni registros. Para revertir una actualización futura restaurar la referencia R3. No volver a R1 ni R2.

## Evidencias y límites

- Node comprobó dos Canvas, 18 destinos únicos y 12 originales por hash Git. La sintaxis del paquete pasó node --check.
- tests/evidence-41/original.jpg muestra la referencia. En Chrome 1363 × 936, Hero x132 y0 1216 × 936, titular x196 y219 392 × 192, CTA x196 y576 297 × 64 y rail 132 × 936 coincidieron. El Canvas de REVIEW midió 935 px de alto frente a 936 de referencia. Sin certificación de equivalencia píxel a píxel.
- final.jpg, actualidad.jpg y contacto.jpg corresponden a R3. Chrome mostró el Hero, los estados 05 y 07 con evolución de Protea Viva, cuatro entradas reales y campos nativos. Retorno a 01 verificado por URL. El único script Protea observado fue /s/protea41-home-r3.js. Sin errores de Protea observados en esa ejecución. Se registró un error de extensión ajena. El aviso de cookies se mantuvo visible.
- Las pruebas adaptativas preliminares son anteriores a R3. Pendientes en R3 la matriz de Safari y Chrome, tablet y móvil en ambas orientaciones, movimiento reducido, tiempos de precarga en red lenta, puntero y recorrido completo de subsecciones, regresión del resto del sitio, envío con recepción autorizada y renovación tras publicación real. No se publicó una entrada de prueba ni se envió el formulario. Fase abierta.
