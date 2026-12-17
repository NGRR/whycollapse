# Conversemos en REVIEW · 17 de diciembre de 2026

Se conserva el paquete R6 alojado en Squarespace. La cabecera de página deploy/review-contact41.html reemplaza íntegramente la de deploy/review-r6.html exclusivamente en REVIEW. El ajuste conserva el texto introductorio y reasigna al formulario guiado la única ranura del bloque de contacto. El bloque nativo mantiene el envío, las notificaciones y la protección antispam.

## Evidencia

Con destinatario temporal confirmado tras reabrir el bloque, QA41-1712 recorrió los cuatro pasos con dos señales. El panel Remitentes de formularios mostró un envío en Protea · Conversemos · REVIEW. La ficha contenía nombre y apellido, correo, asunto con organización y mensaje con situación, señales, organización y constancia de privacidad. Gmail recibió la notificación a las 10:52 de Chile. No se guardan direcciones en este repositorio.

El envío real mostró simultáneamente la confirmación nativa y un estado pendiente porque Squarespace mantiene el elemento form con la clase react-form-contents--submitted. Se corrigió la cabecera y se verificó la carga con un solo formulario visible. El cierre corregido se probó con una simulación local de esa respuesta en Chrome, sin generar un segundo registro. Safari y el desafío interactivo de reCAPTCHA no se comprobaron en esta prueba.

## Reproducción y reversión

Con dist41/protea41-home-r6.js reconstruido según DESPLIEGUE_R6.md, copiar deploy/review-contact41.html en dist41/ y ejecutar `node ProteaSquarespace/tests/contact41.cjs` desde la raíz con Playwright y Chrome. La prueba intercepta las solicitudes localmente.

Restaurar deploy/review-r6.html en la cabecera avanzada de REVIEW para revertir el código. El destinatario se administra por separado en el bloque nativo, Contenido → Notificación por correo electrónico. Antes de publicar como portada, sustituir la casilla provisional por la institucional aprobada y verificar la recepción. No modificar los bloques de otras páginas.
