# CHANGE-024 — Respaldo del Core original y recuperación offline

**Fecha en Santiago:** 7 de diciembre de 2026. **Base:** `160041c336d3dfc87b9de2815d261f3b8b070e25`. **Rama:** `codex/protea-core-rollback-original`.

El manifiesto inicial registraba el CSS, observaciones del editor y pendientes. Se añadió un inventario de los nueve archivos históricos, de los artefactos privados y de los faltantes, con procedencia, comprobación y riesgos P0–P3. El manifiesto conserva sus registros previos. [Inventario](../../../ProteaSquarespace/docs/04_INVENTARIO_RESPALDO.md) · [Manifiesto](../../../ProteaSquarespace/backups/2026-12-07-pre-migracion/MANIFIESTO.md)

El plan documenta restauración manual de CSS, JavaScript, medios, páginas, Blog, navegación y configuración en Brine/Margot. Work cuenta con instrucciones de lectura y custodia para completar los huecos usando el Core original. [Plan de rollback](../../../ProteaSquarespace/docs/05_PLAN_ROLLBACK.md) · [Extracciones pendientes](../../../ProteaSquarespace/docs/04_EXTRACCIONES_PENDIENTES_WORK.md)

El verificador incorpora `--recuperar-en`. En Codex se recuperaron cinco archivos Git byte a byte. Pasaron el verificador existente, la comprobación de sintaxis de 18 archivos JS y cuatro bloques inline, y siete pruebas unitarias con entradas sintéticas. Los árboles V4.1 y V4.2 coincidieron con la base. Se reutiliza el workflow integrado en el PR #1. [Verificador](../../../ProteaSquarespace/tests/verificar_integridad.py) · [Pruebas nuevas](../../../ProteaSquarespace/tests/test_recuperacion_offline.py)

**Estado:** respaldo parcial. Pendientes la custodia privada con acceso probado al XML y ZIP, los faltantes críticos del Core y un ensayo de restauración autorizado. Esta tarea se ejecutó en Git y offline, con cero escrituras en Squarespace, cero despliegues y sin intervención sobre el duplicado.
