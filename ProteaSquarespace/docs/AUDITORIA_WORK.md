# AUDITORÍA WORK — ProteaSquarespace

**Fecha:** 2026-12-07 · **Estado:** protocolo vigente; cambios del Core por Work pendientes de evaluación.  
**Baseline:** `main` en `bb3360a5ebe83cd43f44205b70e6a89a600a5468` al establecer la auditoría.  
**Plan rector:** [Plan Maestro Work V1.4](../PLAN_MAESTRO_WORK_v1.4.md) · **Riesgos:** [SQ-001–SQ-024](EVENTOS_CONTINUIDAD.md).

## Objetivo y alcance

Auditar cambios verificables de Work en `NGRR/whycollapse` y documentación de Squarespace sin afirmar acceso automático a su navegador ni al CMS privado. La automatización diaria de ChatGPT revisa GitHub a las **09:00 America/Santiago**; ID `Automation_8129c1ef4d1881918d14e7ac2dc1a2e9`. Es **solo lectura**, no GitHub Actions y no despliega. Notificar solo nuevos hallazgos comprobables.

El duplicado de Squarespace es respaldo **inmutable** hasta **2026-12-21**. Todo desarrollo en Core `duck-iguana-m6b2.squarespace.com`, Squarespace 7.0 Brine/Margot; fuente visual `protea_vivo/v4.1/` azul, sin EAI (CHANGE-019). Developer Mode, publicación de portada y reindexación requieren aprobación expresa.

## Evidencia que Work debe aportar

Actualizar [WORK_ESTADO.md](WORK_ESTADO.md) después de cada objetivo o intervención importante, con: **objetivo, fecha, estado, URL o selector, situación anterior, cambios realizados, archivos, SHA, captura o prueba, resultado, riesgo, responsable y rollback**. Sin pruebas no declarar `VALIDADO`, sin aprobación expresa no declarar `APPROVED`.

Para cada commit, adjuntar diff y SHA anterior/nuevo. Para ediciones hechas desde el CMS Squarespace, documentar la acción y capturas saneadas: Git **no versiona** publicaciones ni configuraciones del panel. No publicar credenciales, secretos, tokens, cookies ni datos personales.

## Gates de control y política de detención

| Gate | Condición antes de avanzar | Bloqueo |
|---|---|---|
| **A / Backup** | Duplicado revisado; inventario de Core; backup técnico independiente; rollback inicial | No alterar significativamente el Core sin resguardo |
| **B / Motores** | Hero, Protea Viva, rail y navegación comprobados en escritorio/móvil, Ajax Brine, console | No copiar masivamente secciones si fallan motores |
| **C / CMS** | Blog nativo editable + entrada autorizada reflejada en Actualidad; Form Block con envío, notificación y registro reales | No declarar listo un blog estático, un `mailto` o una recepción no verificada |
| **D / Publicación** | Comparativas visuales, responsive, enlaces, SEO y aprobación expresa | No sustituir portada pública ni reindexar |
| **E / Trial** | Antes de 2026-12-21 tener respaldo duradero y recuperación probada | No depender solo del duplicado de prueba |
| **F / Git de plantilla** | Comparativa Modo A/B, riesgo, permisos, reversión y autorización expresa | No activar Developer Mode, cambiar plantilla o hacer push al repositorio Squarespace |

Si se detecta una regresión crítica, recomendar **suspender el cambio afectado**, documentar la causa y preparar reparación o rollback autorizado. **El auditor no ejecuta restauraciones automáticamente**.

## Matriz de auditoría de cada tipo de intervención

- **CSS:** scope Protea, sin colisiones globales Brine, retícula, breakpoints, contraste y ausencia de desbordes.
- **JS:** sin listeners/animaciones duplicadas por Ajax; init/destroy seguro, fallback, `prefers-reduced-motion`, consola y dependencias.
- **Activos:** rutas HTTPS verificadas, nombres, integridad, rendimiento, licencia, original V4.1 intacto.
- **Blog:** colección y URL del CMS inalteradas, editorial editable; aparición en Actualidad tras publicación autorizada.
- **Form Block:** campos y recepción nativos sin interceptar `submit`; pruebas registradas sin datos personales.
- **Seguridad:** no secretos ni datos de clientes en repositorio público, permisos mínimos.
- **SEO:** registrar anterior y nuevo; desindexación controlada ≠ privacidad.
- **Deploy:** rama revisada, release recuperable, no auto-deploy al Core, diferencia registrada entre código Git y cambios CMS.
- **Fuente:** no importar estilos V4.2, no restituir esquema EAI, no alterar componentes protegidos.

## Severidad

- **P0:** caída total, compromiso de seguridad, pérdida de datos o recepción real de consultas fallida.
- **P1:** cambio no aprobado de producción, blog/navegación/motor crítico roto, riesgo inminente de backup.
- **P2:** fallos parciales, degradación visible, falta de prueba esencial.
- **P3:** avisos de plataforma, deuda técnica, riesgo potencial no confirmado.

Formato de hallazgo: `ID | fecha | P0–P3 | evidencia SHA/URL | situación | impacto | propuesta de corrección | responsable | estado`.

**Límite:** no existe vigilancia en tiempo real de la sesión Work. Si Work omite registrar un cambio privado del CMS, el auditor no puede corroborarlo solo con GitHub. La vigilancia reduce riesgos verificables; no promete error cero.
