# Catálogo de eventos que pueden interrumpir Protea Squarespace

**Versión del catálogo:** 2026-12-07 · **Estado:** reglas documentadas, monitoreo automático aún no implementado.

### Modelo de criticidad

- **P0 — Continuidad:** caída total, pérdida o recepción defectuosa de formularios, compromiso de credenciales o borrado de contenidos. Comprobar inmediatamente y aplicar contingencia autorizada.
- **P1 — Funcionalidad clave:** blog sin actualizar, navegación rota, canvas o assets críticos fallando, despliegue incompatible.
- **P2 — Calidad/compatibilidad:** degradación móvil, cambio estético inesperado, discrepancias menores de estilos o metadatos.
- **P3 — Preventivo:** anuncio de cambios de proveedor, vencimientos futuros y deuda técnica sin falla observable.

Un **aviso de documentación modificada no demuestra una falla**; exige revisión para clasificar impacto.

| ID | Evento / superficie | Señal y comprobación | Impacto potencial | Nivel inicial | Acción / recuperación |
|---|---|---|---|---|---|
| SQ-001 | Cambios de marcado DOM, clases o wrappers de Squarespace | Diferencia visual + comparación de selectores usados | Rail, layout, cards, tipografía | P1 | Revisar adaptación CSS; revertir versión propia si es necesario |
| SQ-002 | Cambios de JavaScript interno y ciclo Ajax de Brine | Consola, navegación entre páginas sin recarga, init duplicado | Hero, canvas, menú y analítica | P1 | Ajustar lifecycle/escuchas, fallback sin romper contenido |
| SQ-003 | Cambio de JSON-T, regiones o template.conf (Developer Mode) | Error Developer, comentario `SQUARESPACE_JSONT_ERROR`, página negra | Caída total o pérdida de edición | P0 | Revertir commit de plantilla por nueva publicación validada; nunca desconectar Developer Mode como rollback |
| SQ-004 | Cambio o retirada de compatibilidad con Developer Mode 7.0 | Aviso oficial, cambio contractual/funcional | Pérdida de capacidad de publicar cambios | P1 | Congelar releases, evaluar Modo A o proyecto 7.1; respaldo de código |
| SQ-005 | Revisión/discontinuación de plantilla Brine/Margot | Notas oficiales y compatibilidad de plantilla | Riesgo de obsolescencia visual/editorial | P2 | Matriz de compatibilidad; proyecto de migración separado |
| SQ-006 | Error Git de plantilla, autorización o 60 días sin push | Comprobar remote real, autenticación, último push | Bloqueo del despliegue | P1 | Revisar conexión conforme a soporte; no commits vacíos ni reconexión irreflexiva |
| SQ-007 | Cambio de colecciones/blog y publicación | Crear/verificar artículo de prueba autorizado, revisar listados | Actualidad no actualiza, enlaces rotos | P1 | Revertir adaptador de presentación, conservar colección nativa |
| SQ-008 | Form Block: entregabilidad, almacenamiento o notificaciones | Envío controlado con acuse, registro CMS y correo recibido | Pérdida de oportunidades y datos de contacto | **P0** | Canal de contacto temporal visible; restaurar notificaciones y validar nuevamente |
| SQ-009 | Cambios de editor/blocks, LayoutEngine o bloque abierto | Probar edición/publicación de contenido y campo de bloque | Cliente no puede editar | P1 | Restaurar `data-content-field`/bloque; evitar cambios estructurales en plantilla |
| SQ-010 | CSS/LESS compilado inválido | Inspeccionar final de `/site.css` y consola | Página sin estilos o con desbordamientos | P1 | Revertir release CSS/LESS y corregir errores de compilación |
| SQ-011 | Cambio o retirada de scripts/CDN externos (UIkit, fuentes) | HTTP, consola, SRI/CSP si corresponde | Carruseles, iconos, tipografía | P1 | Migrar dependencia versionada o fallback |
| SQ-012 | GitHub Pages, ruta, caché o cabeceras de assets | HTTP 404, MIME, CORS, CSS/JS fallando | Sitio sin componentes Protea | P1 | Volver a release anterior, corregir rutas, mantener HTML nativo usable |
| SQ-013 | Imágenes, recursos de Squarespace o URLs externas | HTTP 4xx, inspección visual y assets faltantes | Fotografías/portada/logo ausentes | P2 | Recuperar activo original con derechos, re-vincular y verificar |
| SQ-014 | Cambios de navegadores y API canvas/rendering | Test Chrome/Safari/Firefox y móvil | Animación lenta o defectuosa | P2 | Reducir carga / corregir motor y preservar contenido accesible |
| SQ-015 | Cambios de formulario por privacidad, cookies o antispam | Validación consentimientos y formularios | Envíos bloqueados o incumplimientos | P0 | Revisar configuración, textos legales y prueba autorizada |
| SQ-016 | SEO, robots, canonical o indexación global | Inspección de meta/robots, Search Console cuando se conecte | Pérdida de descubribilidad | P1 | Restaurar configuración aprobada; distinguir noindex de bloqueo de rastreo |
| SQ-017 | Cambios en analítica/GTM o carga Ajax | Pruebas de eventos con consentimiento | Datos incompletos o duplicados | P2 | Corregir eventos y scripts sin doble inserción |
| SQ-018 | Seguridad: credenciales, permisos, dependencias vulnerables | Alertas seguridad, auditoría accesos | Compromiso de sitio/datos | **P0** | Revocar acceso comprometido, rotar claves, registrar incidente; sin secretos en Git |
| SQ-019 | Cuenta, renovación Core, dominio, DNS o HTTPS | Panel facturación y vencimientos; prueba TLS/DNS | Pérdida de servicio o acceso | P0/P3 según proximidad | Aviso anticipado; no renovar/cambiar sin autorización |
| SQ-020 | Cambios en términos de desarrollador/API/documentación oficial | Diff semántico y fecha/versión de docs | Obligaciones nuevas o ruptura futura | P3→P1 tras evaluación | Registrar cambio, evaluar alcance contractual y compatibilidad |
| SQ-021 | Interrupción general de servicio Squarespace | Página de estado y HTTP propios | Sitio/blog/formulario inaccesibles | P0 | Distinguir incidencia del proveedor de fallo local; informar y seguir estado |
| SQ-022 | Migración 7.0→7.1 o sustitución de plantilla | Solicitud de cambio mayor / vista previa | Pérdida de template, Index o comportamientos | P0 como cambio de alto riesgo | Proyecto separado con baseline, backups, prueba y aprobación; irreversible al publicar 7.1 |
| SQ-023 | Expiración del duplicado o pérdida de respaldos | 21-12-2026 y comprobación de copia durable | Menor capacidad de recuperación | P1 | Completar export técnico sin datos privados, validar restauración; no contratar automáticamente |
| SQ-024 | Cambios CMS por editor fuera de Git | Diferencia entre bitácora y estado público | Drift; rollback documental incompleto | P2 | Inventariar ediciones y registrar revisión manual; Git no detecta todo el CMS |

## Revisión y gestión de cada evento

1. **Detectar:** URL, fecha, versión, observación y resultado de la última comprobación.
2. **Clasificar:** confirmar incidencia real vs. aviso informativo; P0/P1/P2/P3.
3. **Contener:** no publicar cambios automáticos; mantener blog y formulario nativos disponibles.
4. **Diagnosticar:** separar causa Squarespace/Brine, código Protea, GitHub Pages, DNS, red o navegador.
5. **Corregir:** ticket, rama y revisión, comparación visual, envío real si involucra formulario, rollback previsto.
6. **Cerrar:** evidencia, SHA/versiones, estado del servicio y comunicado al cliente.

Ninguna alerta garantiza restauración automática. La documentación del proveedor puede cambiar sin notificación previa.

## Fuentes oficiales de vigilancia

- https://developers.squarespace.com/custom-code/about
- https://developers.squarespace.com/error-reporting
- https://support.squarespace.com/hc/en-us/articles/206545717-Squarespace-Developer-Platform-FAQ
- https://support.squarespace.com/hc/en-us/articles/115000253288-Ajax-loading-in-version-7-0
- https://www.squarespace.com/developer-terms
- https://www.squarespace.com/developer-policy
- https://status.squarespace.com/
- https://githubstatus.com/

