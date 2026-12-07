# Plan de monitoreo y avisos (especificación, no activo)

Separar **cambios de código**, **alteraciones de contenido CMS** y **cambios de plataforma**.

| Circuito | Origen observable | Cadencia recomendada | Aviso |
|---|---|---|---|
| Código Protea | PR, merge, release, falla de tests en whycollapse | Por evento | GitHub Issue + notificación al responsable |
| Plantilla (si Developer Mode) | SHA remoto, cambios no programados, estado Git | Tras despliegue y mensual | Incidencia de deriva o acceso |
| Sitio público | Home, blog, contacto, recursos estáticos, CSS/JS, TLS | Diario y post-release | P0/P1 por disponibilidad y error |
| Formulario | Prueba de recepción **autorizada**, correo y registro | Tras cambios y periódica acordada | P0 si falla; no usar datos reales |
| Blog | Artículos nuevos y tarjetas de Actualidad | Semanal y post-publicación | P1 por divergencia |
| Docs Squarespace | Página de cambios, Developer FAQ, API/Terms, soporte | Semanal | Diferencia textual → revisión humana, no alarma automática |
| Editor Squarespace | Inventario manual/automatización de navegador autorizada | Mensual | Reporte de configuración y drift |
| Seguridad/dependencias | GitHub advisories, revisión código y permisos | Mensual y ante alerta crítica | P0 si explotación / compromiso |
| Facturación y backups | Panel de cliente y fechas verificadas | 30/7/1 días antes | Recordatorios |

### Guardas operativas

- **Estado actual:** no existen workflows recurrentes ni credenciales configuradas por este documento.
- Primera fase: auditoría manual y establecimiento de baseline/capturas. Segunda: checks públicos de solo lectura y GitHub Actions. Tercera: notificaciones privadas al responsable.
- No hacer polling a APIs no documentadas ni automatizar la UI autenticada sin autorización.
- No monitorear ni benchmarkear internamente las Developer Tools de Squarespace contra los Developer Terms; usar documentación oficial, página de estado y pruebas razonables del **sitio propio**.
- Ningún monitor debe tener permiso de despliegue por defecto. La tarea programada **detecta, no corrige ni publica**.
- Confirmar destinatarios, acceso a repositorio, límites, costes y manejo de datos antes de habilitar workflows.

### Campos mínimos de una alerta

`event_id, timestamp_utc, origin, url, previous_observation, current_observation, severity, confidence, release_sha, impact, owner, next_action, state`.

No incluir tokens, cookies, contraseñas, respuestas ni datos de contacto del público.

El reporte mensual debe indicar eventos ocurridos, falsos positivos, pendientes de proveedor, correcciones y decisiones pendientes.

