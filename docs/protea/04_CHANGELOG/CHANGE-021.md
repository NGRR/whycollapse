# CHANGE-021 — ProteaSquarespace como fuente de mantenimiento y eventos de continuidad

**Fecha:** 2026-12-07 · **Estado:** REVIEW / documentación, sin cambios productivos.

## Decisión y alcance

El desarrollo propio de Protea en Squarespace residirá en `NGRR/whycollapse/ProteaSquarespace/`. La carga de CSS/JS/assets se realizará mediante un flujo versionado con publicación manual, sin tocar la lógica del blog ni del formulario nativos. Se documentan dos opciones: Brine/Margot 7.0 sin Developer Mode (preferencia inicial para mantener actualizaciones de plantilla), o Developer Mode con repositorio Squarespace separado y control por Git si el diseño lo exige y existe aprobación expresa.

La Developer Base Template mínima existe, pero **no** conserva actualizaciones de plantilla al usarse con Developer Mode; cambiar a otra plantilla 7.0 requiere evaluación previa y no equivale a migrar 7.1.

## Archivos creados

- `ProteaSquarespace/README.md`
- `ProteaSquarespace/docs/ARQUITECTURA_Y_DESPLIEGUE.md`
- `ProteaSquarespace/docs/CONTRATOS_CMS.md`
- `ProteaSquarespace/docs/EVENTOS_CONTINUIDAD.md`
- `ProteaSquarespace/docs/MONITOREO_Y_ALERTAS.md`
- `ProteaSquarespace/docs/SERVICIO_MANTENCION.md`
- `ProteaSquarespace/deploy/README.md`

Se mantiene `protea_squarespace/` como documentación histórica de CHANGE-020, sin añadirle código nuevo.

## Fuentes

Squarespace Developer Quick Start, Beginner Tutorial, Developer Platform FAQ, System Collections, Open Block Field, ayuda sobre cambio de plantillas 7.0 y migración 7.1, Developer Terms y Developer Policy (consultadas 2026-12-07).

## Validación y límites

Cambio exclusivamente documental. No se ha activado Developer Mode ni modificado Core, duplicado, artículos, formularios, DNS, code injection, GitHub Actions o assets de V4.1/V4.2. Monitores y avisos automáticos del sitio quedan por configurar después de auditoría y aprobación. Verificar commit real en `main` y diffs.

