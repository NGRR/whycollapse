# ProteaSquarespace — código y continuidad del sitio Squarespace

**Estado:** ARQUITECTURA APROBABLE / DOCUMENTACIÓN IMPLEMENTADA, **NO** CONEXIÓN NI DESPLIEGUE.  
**Core:** https://duck-iguana-m6b2.squarespace.com/ · Squarespace **7.0 Brine / Margot** · plan Core anual (fin de período informado: 2027-06-12).  
**Duplicado:** respaldo inmutable creado por el propietario; prueba vence **2026-12-21**. No desarrollar ni activar Developer Mode allí.
**Referencia visual:** `protea_vivo/v4.1/` azul; el esquema EAI fue retirado en CHANGE-019.

## Plan maestro para Work

**Documento vigente:** [PLAN_MAESTRO_WORK_v1.4.md](PLAN_MAESTRO_WORK_v1.4.md), 28 objetivos. Es la orden operativa que sustituye las versiones 1.0–1.3 generadas en la conversación. No activar Developer Mode sin aprobación.

## Supervisión independiente de Work

- [Protocolo de auditoría y gates](docs/AUDITORIA_WORK.md)
- [Bitácora de checkpoints y evidencias](docs/WORK_ESTADO.md)
- Verificación de GitHub diaria a las 09:00 (Chile), de solo lectura; no sustituye inspección del panel privado Squarespace.

## Regla de arquitectura

`NGRR/whycollapse/ProteaSquarespace/` es la **fuente de verdad de los cambios propios**: CSS, JS, assets con derechos verificados, manifiestos, versiones, pruebas, documentación e historial de mantenimiento. **Squarespace conserva la propiedad operativa del contenido CMS**: artículos de blog, formularios y sus respuestas, páginas editoriales y configuración del panel.

**Implementar y configurar el Blog y el Form Block desde Squarespace**: la protección CMS significa que las actualizaciones del código propio no modifican la publicación de artículos, los envíos, las notificaciones ni el almacenamiento nativo. Se comprueba después de cada release. No duplicar artículos ni interceptar envíos del Form Block desde JS personalizado. No copiar el CMS de Squarespace como si estuviera versionado por Git. No hacer push directo desde `main` hacia un repositorio Squarespace que publique en el Core.

## Estructura propuesta

- `src/`: shell HTML/CSS de revisión con tokens y retícula V4.1. El [sistema visual base](docs/09_DESIGN_SYSTEM.md) documenta su preview local, comparación con V4.1 y pruebas.
- `releases/<versión>/`: activos inmutables por versión, cuando se establezca publicación mediante GitHub Pages.
- `integrations/`: adaptadores necesarios para montar componentes en páginas existentes, sin reemplazar el motor del CMS.
- `docs/ARQUITECTURA_Y_DESPLIEGUE.md`: flujo principal y dos modos de integración.
- `docs/CONTRATOS_CMS.md`: fronteras inalterables del editor, blog y formulario.
- `docs/EVENTOS_CONTINUIDAD.md`: eventos priorizados por impacto y procedimiento.
- `docs/MONITOREO_Y_ALERTAS.md`: señales y cadencias, **sin monitoreo activado todavía**.
- `docs/SERVICIO_MANTENCION.md`: base de servicio y entregables.
- `deploy/README.md`: condiciones de publicación y reversión.

Hasta completar la auditoría no cambiar ni reinstalar Margot, activar Developer Mode, conectar cuentas Git, modificar DNS, introducir scripts ni desindexar automáticamente.

## Documentación precedente

`protea_squarespace/` (minúsculas) conserva el primer borrador CHANGE-020 como referencia histórica. La ruta operativa canónica para nuevas intervenciones es **`ProteaSquarespace/`**. No crear nuevas implementaciones en la ruta anterior.

