# Bitácora de ejecución de Work — ProteaSquarespace

**Inicio de control:** 2026-12-07. Registro inicial desde conversaciones y Git; no implica cambios comprobados en el panel privado de Squarespace.

| Objetivo | Estado inicial | Evidencia | Pendiente |
|---|---|---|---|
| 01 Auditoría Core | PENDIENTE | 7.0 Brine/Margot confirmado por propietario | Inspección de panel, permisos y SEO |
| 02 Duplicado | REVIEW | Duplicado ya creado por propietario | Verificar secciones, URL e integridad, sin modificarlo |
| 03 Vencimiento | VALIDADO (fecha declarada) | 2026-12-21; avisos previos 14/18/20-12 | Comprobar fechas en Squarespace |
| 04–05 Respaldo / restauración | PENDIENTE | Documentos de arquitectura en Git, **sin copia comprobada de CMS** | Exportación técnica, capturas, plan de restauración |
| 06–28 Desarrollo y cierre | PENDIENTE | Sin evidencia de cambios ejecutados por Work en Core | Ejecutar Plan Maestro V1.4 |

**Head inicial de Git:** `bb3360a5ebe83cd43f44205b70e6a89a600a5468`. No significa aprobación del sitio.

## Registro de checkpoints (Work debe añadir filas sin borrar historial)

| Fecha Chile | Objetivo | Acción / estado anterior | Archivo o ajuste CMS | SHA / prueba / captura | Resultado | Estado | Riesgo y rollback |
|---|---|---|---|---|---|---|---|
| 2026-12-07 | Inicio | Plan V1.4 vigente | `ProteaSquarespace/` | `bb3360a5ebe83cd43f44205b70e6a89a600a5468` | Core aún sin auditar desde este control | REVIEW | No aplica |

Usar estados `PENDIENTE`, `EN CURSO`, `BLOQUEADO`, `REVIEW`, `VALIDADO`, `APPROVED`. La auditoría externa no marca `APPROVED` por Work; requiere decisión del propietario.

**Próxima revisión obligatoria:** objetivos 01–05 y evaluación de ruta sin Developer Mode, antes de alteraciones significativas del Core. No incluir secretos ni datos personales en este archivo.

## Revisión del original y ensayo parcial

Fase 1 EN CURSO. Inventario de índices ampliado y recursos de Libro conservados. Fase 2 EN CURSO. Ensayo de extracción y hash satisfactorio para 42 archivos. Persisten 24 fallos de adquisición y no se ha restaurado la página completa. Fase 3 pendiente por la puerta de respaldo. Fase 4 pendiente de comprobar ajustes en editor. Véanse [registro de extracción](EXTRACCIONES_CORE_20261207.md) y [auditoría](01_AUDITORIA_CORE.md).
