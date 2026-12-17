# REVIEW R7 · 17 diciembre 2026

Conferencias conserva los seis temas de la referencia 4.1. Los enlaces del libro apuntan a /marcelo/. Las invitaciones generales y las consultas sobre la conferencia insignia llevan a Conversemos con contexto visible, ayuda específica y asunto nativo. Sin nuevo envío real. Foto pendiente de acceso al original de Drive.

Actualidad consulta /blog en cada carga, busca hasta cuatro entradas y sus imágenes y admite un segundo intento por JSON si no obtiene artículos. Si ambos fallan muestra un enlace al blog y un control para reintentar. En la sesión real hubo cuatro imágenes cargadas antes y después del cambio. No se reprodujo el fallo intermitente comunicado. Experiencia mantiene los 71 logos y elimina las cifras en pestañas y paneles.

El lienzo de Protea Viva usa altura dinámica más 20 píxeles y origen vertical en -10. Se amplió el ancho de la geometría original. No cambia el Hero. Se verificaron ambos bordes en REVIEW y en Chrome local con cuatro tamaños. Pruebas locales con respuestas simuladas de blog y formulario. Safari pendiente.

Para reconstruir, generar R6 según DESPLIEGUE_R6.md y ejecutar desde la raíz node ProteaSquarespace/deploy/review7.cjs y node ProteaSquarespace/tests/review7.cjs con Playwright y Chrome. Subir dist41/protea41-home-r7.js a los archivos de Squarespace y sustituir la cabecera de REVIEW por deploy/review-r7.html. Revertir restaurando deploy/review-contact41.html y manteniendo R6 alojado. SHA-256 del paquete R7 instalado b41c25b4e8feee7947e932c6da667f84866e09b1df645b9dbbb9eadebd239462.