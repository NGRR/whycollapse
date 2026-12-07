# Propuesta de mantención para cliente Protea

**Objeto:** asegurar continuidad del sitio Squarespace, no vender la promesa de que el framework del proveedor permanece inmóvil.

## Niveles de servicio

| Servicio | Esencial | Evolutivo |
|---|---|---|
| Verificación de sitio, assets, blog, formulario y navegación | Mensual + ante incidente | Quincenal + ante incidente |
| Seguimiento de anuncios Squarespace y dependencias propias | Mensual | Quincenal |
| Inventario de modificaciones y release log | Sí | Sí |
| Respaldo técnico del código y comprobación de restauración | Mensual | Mensual |
| Corrección de errores menores (bolsa horaria pactada) | Sí, alcance limitado | Mayor bolsa horaria pactada |
| Mejoras UX, rendimiento y prevención de obsolescencia | Según cotización | Incluidas dentro de bolsa |
| Publicación de contenidos del cliente | No salvo acuerdo | Opcional |
| Migración a 7.1, rediseño o reescritura de plantilla | Proyecto adicional | Proyecto adicional |

## Acuerdos contractuales necesarios

1. Titularidad de dominio, Core y cuentas permanece en cliente; definir titularidad/licencias del código original y del código personalizado.
2. Permisos mínimos y MFA; acceso temporal revocable; no compartir credenciales.
3. Canal de soporte y prioridad P0/P1/P2/P3; horas de operación, primera respuesta y escalamiento, **sin prometer plazo fijo de resolución del proveedor**.
4. Describir qué se mantiene: componentes Protea, compatibilidad externa y flujo de publicación propio; Squarespace mantiene el núcleo del CMS.
5. Excluir interrupciones del proveedor, pérdida de datos fuera del alcance del backup, desarrollo de nuevas funciones, gastos externos, rediseños y cambios mayores de versión salvo contratación.
6. Determinar cuota, horas incluidas, tarifa fuera de bolsa, aprobación de compras, propiedad de entregables, confidencialidad, seguridad, término del servicio y entrega de accesos.
7. Ningún deploy, cambio de plan, DNS o publicación sin aprobación prevista por contrato.

## Entregable mensual

- Estado del servicio; uptime observado y límites de medición.
- Eventos `SQ-001...SQ-024` detectados y clasificación.
- Cambios de documentación oficial con implicancias; ninguna modificación material → registrar sin cambios.
- Commits/releases y restauración verificada o pendiente.
- Salud de blog y recepción del formulario.
- Riesgos siguientes 30/60/90 días y necesidades de decisión del cliente.

Este documento es una propuesta de alcance, **no** un acuerdo de prestación firmado ni un compromiso de monitoreo ya activo.

