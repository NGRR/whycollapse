# REVIEW · contenidos 4.1 · 17 diciembre 2026

Compilación y prueba local de R4. La revisión automática de acceso al editor detuvo el despliegue por límite de uso. REVIEW conserva R3. Ningún envío, publicación ni cambio del sitio en esta iteración.

## Alcance

Se extraen el cuerpo y pie completos de protea_vivo/v4.1/index.html. Se reutilizan los Canvas, estilos, precarga y navegación de F01 y las rutinas de v4.js para pasos, equipo y aparición. Los controles de pestañas y diapositivas se conectan dentro de la raíz aislada. Los textos del prototipo se compilan con la página. Los párrafos de apertura admiten filas nativas marcadas con data-protea-slot y el ID de sección. No hay migración automática de todos los textos a bloques.

El blog sigue el orden de /blog y toma cuatro títulos, fechas y miniaturas. Si falta portada del listado consulta la entrada y busca og:image o una imagen del sitio. Si no hay imagen disponible conserva el enlace. Validar con las publicaciones reales. Conversemos mantiene las cuatro etapas y emplea Nombre y apellido y Enviar solicitud para el bloque Squarespace. Se pasan correo, nombre, apellido, asunto y un mensaje con situación, señales, organización y aceptación. Se mantienen la validación y el mecanismo de entrega del bloque. Verificar los selectores, la respuesta del bloque y reCAPTCHA en REVIEW antes de considerar entregado. El código no confirma éxito por su cuenta.

## Instalación y vuelta atrás

En la raíz del checkout preparar stage/ con los insumos indicados en FASE01.md y dist/js/uikit-icons.min.js de UIkit 3.21.16. Descargar los originales PNG de Drive referenciados por los dos img del equipo en index.html. Codificarlos en base64 sin prefijo de datos como stage/marcelo.b64 (imagen_2026-09-11_3.png) y stage/madis.b64 (imagen_2026-09-11_6.png). Node 24 y Playwright con Chrome.

~~~sh
node ProteaSquarespace/deploy/build-content41.cjs
node ProteaSquarespace/tests/content41.cjs
~~~

Subir los tres JS de dist41 a Archivos en Squarespace y verificar sus rutas /s/. Conservar el bloque nativo. Reemplazar la inyección de página R3 exclusivamente en REVIEW por deploy/review-head.html, sin combinar versiones. Revertir restaurando el fragmento exacto de FASE01.md. No borrar los archivos previos. El CSS inicial se aplica antes de montar la interfaz. A los 20 s o ante un fallo del script libera el contenido nativo como contingencia. Los dos paquetes editoriales son asíncronos. Total sin comprimir 41,12 MB. Evaluar red móvil antes de producción.

## Evidencia

tests/evidence-41/r4/ contiene capturas y results.json de Chrome local, sin red, en movimiento reducido. Se retuvo la descarga principal para verificar la ocultación inicial. Se decodificaron 83 imágenes, incluidos los 71 logos. Se probaron cuatro anchos, pestañas de organizaciones, avance de referencias, validación, revisión y envío a un formulario simulado y cuatro portadas de prueba. No se detectó verde dominante en texto, fondo y borde superior de elementos visibles según el criterio del test. No incluye píxeles de imágenes, marcas, pseudo-elementos ni la plantilla real. Comparar visualmente tras instalar. Pendientes navegador Safari y validación en Squarespace.

