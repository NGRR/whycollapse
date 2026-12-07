# Protea · continuidad Squarespace 7.0 Brine/Margot

**Estado:** REVIEW / DOCUMENTACIÓN. Sin activación de Developer Mode ni despliegues.

- **Core activo:** https://duck-iguana-m6b2.squarespace.com/ · Core anual vigente hasta 12-06-2027 · único entorno de construcción.
- **Copia duplicada:** respaldo **inmutable** de la web anterior; el propietario informó vencimiento de prueba para **21-12-2026**. No usar como staging.
- **Fuente visual:** `protea_vivo/v4.1/` (azul). No reincorporar EAI retirado (CHANGE-019).
- **Este repositorio:** historial técnico, backups saneados, documentación, componentes personalizados y control de revisiones. **No contiene necesariamente el CMS de Squarespace.**

## Arquitectura de mantenimiento

Leer [MANTENCION_Y_MONITOREO.md](docs/MANTENCION_Y_MONITOREO.md).

Developer Mode de Squarespace 7.0 es una **opción aún pendiente de aprobación expresa**. Si se activa, el repositorio Git de la plantilla conectado oficialmente a Squarespace **separado de `whycollapse/main`** puede publicar en vivo al hacer `push`. Nunca habilitar sincronización de despliegue automática. Para reflejar código en `whycollapse`, hacer respaldo/mirror de solo lectura o PR con revisión; no sincronización bidireccional.

Los artículos, bloques de CMS, formularios y configuraciones editados desde el panel requieren inventario y auditoría complementarios: Git no los versiona automáticamente.

No publicar secretos, respuestas de formularios ni datos personales. La activación del monitoreo y el servicio al cliente requieren definir accesos y responsables.
