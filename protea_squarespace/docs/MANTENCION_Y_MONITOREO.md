# Operación y mantención de Protea en Squarespace

**Versión de diseño:** V4.1 azul. **Plataforma confirmada:** Squarespace 7.0 · Brine · Margot · Core.

## 1. Fuentes de verdad

| Sistema | Contenido | Límite |
|---|---|---|
| Squarespace Core | Páginas, artículos, formulario, configuración editorial | Git no observa cambios internos del CMS |
| Git asociado a Developer Mode, solo si se aprueba | Archivos efectivos de plantilla (`.region`, `template.conf`, JSON-T, CSS, JS) | `push` puede afectar el sitio vivo |
| `NGRR/whycollapse` | Código propio, V4.1, respaldo, changelog, pruebas, registros | No es exportación integral ni rollback automático de Squarespace |

Antes de activar Developer Mode: auditoría, respaldo en GitHub, evaluación reversibilidad, autorización del cliente. No desactivar Developer Mode como método de restauración: Squarespace advierte pérdidas de personalizaciones.

## 2. Estrategia Git

1. Mantener la plantilla conectada a Squarespace en un repositorio independiente identificado por URL efectiva, propietario y permisos.
2. Conservar en `whycollapse` el manifiesto de versión, SHA de referencia, archivos propios y espejo histórico de plantilla **solo tras inspeccionar derechos y contenido**, preferentemente por Pull Request.
3. Crear rama de trabajo y issue, validar CSS/JS/JSON-T, probar responsividad y registrar reversión.
4. Aprobación humana antes de cualquier envío al repositorio que publica el Core. Ningún `push` automático desde `whycollapse/main`.
5. Registrar release: objetivo, archivos, SHA, fecha, responsable, impacto, evidencias y rollback.
6. La documentación Squarespace señala posible reconexión tras **60 días sin push** en Developer Mode; auditar estado mensualmente, sin introducir commits vacíos ni cambios artificiales.

## 3. Monitor de cambios y alertas (DISEÑO; NO ACTIVADO)

| Código | Evento | Método | Aviso | Cadencia objetivo |
|---|---|---|---|---|
| A-CODE | PR/commit en código Protea | Notificaciones y checks GitHub | Autor / revisor | Por evento |
| A-DEPLOY | Caídas, errores de assets/rutas, fallos de UI | Comprobaciones HTTP y pruebas visuales autorizadas | Issue y alerta | Diario / post-release |
| A-DOC | Cambio en docs oficiales de Squarespace | Suscripción a actualizaciones oficiales + revisión de docs con diffs de contenido normalizado | Issue etiquetado `plataforma` | Semanal |
| A-CMS | Artículos, bloques y settings de Squarespace | Bitácora manual + snapshot público; inspección autorizada de editor | Registro de diferencia | Mensual |
| A-BILL | Vencimientos y servicios | Fechas verificadas en paneles | Recordatorios | 30 / 7 / 1 días antes |
| A-GIT | Riesgo de desconexión por inactividad de Git | Revisión del último push real y estado en el panel | Aviso manual | Mensual |

**Límites:** no hay detección inmediata garantizada de cambios privados en el editor. No usar APIs internas no documentadas ni captura autenticada de credenciales. El HTML público sirve para detectar señales de cambio, no para restaurar colecciones ni ajustes. La comparación de documentación debe filtrar ruido de markup y requerir revisión humana. Verificar fuentes y permisos antes de activar tareas.

**Seguridad:** no almacenar credenciales, datos de Contacts, respuestas del formulario, cookies, capturas sensibles ni tokens en un repositorio público. Usar permisos mínimos; revisar seguridad y licencias de activos. No automatizar despliegues ni pagos.

## 4. Registros obligatorios

- `MANIFIESTO_SQUARESPACE.md`: URLs, versión, plantilla, dependencias, dominios, responsables (sin secretos).
- `INVENTARIO_COMPONENTES.md`: parte nativa vs. parte personalizada.
- `BITACORA_CORE.md`: ediciones de CMS y ajustes de panel.
- `RELEASES.md`: SHA, alcance, pruebas, resultado y restauración.
- `RUNBOOK.md`: incidentes en hero, Protea Viva, navegación, Ajax, blog, formulario y SEO.
- `ALERTAS.md`: fuente de cada aviso, fecha del último control, evidencia y destinatario.
- `MANTENCION_CLIENTE.md`: niveles de servicio, alcance, exclusiones y condiciones.

La creación de estos archivos operativos ocurre cuando se audita el Core; no inventar valores ni credenciales.

## 5. Procedimiento por cambio

1. Ticket con objetivo, selectores, riesgo, evidencia anterior y estado de respaldo.
2. Implementación en rama o en CMS con copia reversible de la sección.
3. Revisión funcional y visual según el tipo de cambio.
4. Aprobación técnica y dirección de arte cuando corresponda.
5. Publicación manual autorizada, prueba de sitio y registro de resultado.
6. Informe al cliente y actualización del changelog.

Las operaciones editoriales de Squarespace se registran en bitácora separada: no presuponer que un commit refleja esas operaciones.

## 6. Servicio al cliente propuesto

**Plan esencial mensual:** verificación de disponibilidad, enlaces, assets, navegación, formulario, alertas oficiales y GitHub; respaldo técnico y reporte de estado. Correcciones menores dentro de horas pactadas.

**Plan evolutivo:** esencial + revisión quincenal, mantenimiento preventivo de compatibilidad de Brine/Margot y dependencias, mejoras de rendimiento, ajustes visuales y acompañamiento editorial con alcance autorizado.

**Fuera de abono:** migración mayor 7.0→7.1, nuevas integraciones, rediseños y reconstrucción ante pérdida de datos compleja. Presupuestar independientemente.

Formalizar horas, tiempos de primera respuesta por criticidad (sin garantía de resolución), ventana de atención, propiedad del código, permisos, confidencialidad, gastos de terceros, procedimiento de salida y autorizaciones de despliegue.

## 7. Puntos de aprobación

La implementación de GitHub Actions para monitoreo requiere confirmar destinatarios, frecuencias, repositorios, credenciales y costos; probar ejecución manual antes de programarla. La plantilla **no** está conectada ni Developer Mode activado por este documento.

La prueba del duplicado vence **21-12-2026** según el propietario; preparar backup durable antes de esa fecha. La suscripción Core anual finaliza **12-06-2027** según datos aportados; confirmar renovaciones desde facturación.

## Documentación técnica oficial

- https://developers.squarespace.com/quick-start
- https://developers.squarespace.com/beginner-tutorial
- https://support.squarespace.com/hc/en-us/articles/206545717-Squarespace-Developer-Platform-FAQ
- https://docs.github.com/en/actions/concepts/workflows-and-actions/notifications-for-workflow-runs
