# CHANGE-020 — modelo de continuidad Squarespace y mantenimiento

Fecha: 2026-12-07. Estado **REVIEW / documentación**.

## Solicitud
Preparar en `NGRR/whycollapse` una fórmula de actualización de plantilla Squarespace Brine/Margot 7.0, avisos de cambios en código/Core/documentación y una base para servicio de mantención al cliente.

## Alcance
- Añadidos `protea_squarespace/README.md` y `protea_squarespace/docs/MANTENCION_Y_MONITOREO.md`.
- Descritos fuentes de verdad, repositorio de plantilla independiente (condicionado), espejo con revisión, no auto-deploy, avisos A-CODE/A-DEPLOY/A-DOC/A-CMS/A-BILL/A-GIT, registros y dos modalidades de mantención.
- No se editan versiones `protea_vivo/`, GitHub Actions, datos privados, archivos de producción ni Squarespace.

## Validación y pendientes
- Verificación estática del contenido y commit Git. Sin activación de Developer Mode ni sincronización Git-Squarespace.
- Pendientes de auditoría del Core: URL real del repositorio de plantilla, responsables, permisos, reportes públicos, pruebas visuales y confirmación de destinatarios para alertas.
- La copia de Squarespace permanece como respaldo inmutable con vencimiento 21-12-2026; construcción solo en Core activo.
