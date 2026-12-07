# CHANGE-022 — Plan maestro V1.4, CMS nativo y traspaso a Work

**Fecha:** 2026-12-07. **Estado:** READY FOR WORK / REVIEW. Repositorio: `NGRR/whycollapse`.

## Decisión consolidada

`ProteaSquarespace/` es la fuente del código propio. El Blog y los formularios **se implementan y administran desde el CMS de Squarespace 7.0 Brine/Margot**. La protección significa que los releases de código no pueden alterar la lógica nativa de publicación, envío, almacenamiento ni notificaciones; toda versión requiere pruebas de regresión. No confundir protección con inmovilidad frente a cambios de plataforma.

## Archivos

- `ProteaSquarespace/PLAN_MAESTRO_WORK_v1.4.md`: documento integral de 28 objetivos; reemplaza las instrucciones de los archivos locales v1.0–v1.3.
- `ProteaSquarespace/README.md`: referencia explícita al plan canónico.
- `ProteaSquarespace/docs/CONTRATOS_CMS.md`: aclaración operativa y pruebas CMS.

## Estado operativo

- El usuario confirmó duplicado creado como respaldo inmutable, con prueba hasta 21-12-2026.
- Trabajo futuro exclusivamente en Core `duck-iguana-m6b2.squarespace.com`; desindexación temporal controlada y aprobación de portada y reindexación.
- No se ha activado Developer Mode ni configurado conexión Git, automatización de despliegue, monitor, formulario ni modificación del Core en este cambio.
- El plan prioriza Modo A sin Developer Mode; Modo B requiere prueba de necesidad y autorización expresa.

## Verificación

Documento completo con 28 objetivos y contrato 2.6, control de fuentes y cambios solo documentales. Verificar `main` en el commit y comparar archivos afectados.