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

## Correctivo de custodia y recuperación del Core original

Se localizaron los originales especificados por el PR #3 y se conservaron en la carpeta privada Protea del propietario. Los enlaces recuperables se entregaron en el chat autorizado. No se repitió la exportación ni la descarga de los adjuntos.

| Original | Bytes | SHA-256 comprobado sobre el original |
|---|---:|---|
| XML WordPress de Squarespace | 338371 | a47afb305234a92df41334b60f001042c186c02b551f95af8608d255e5d84fb2 |
| Protea-adjuntos-CDN.zip | 22542236 | 17592ed90841e075bba12944e071e5b7aa2d4c50da0abf5900ddc57f3b02ea05 |
| Protea_Core_Libro_editor.zip | 1647758 | 0682e9e2229fdc41c9f596e3469fe135286c64dac33af9bc3b82b9f5ae848c40 |

Ensayo local en carpeta nueva: ZIP extraído, 22/22 archivos coinciden por ID, tamaño y SHA-256 con el índice. XML abierto y leído: 23 artículos, 14 páginas y 22 adjuntos. La custodia persistente confirmó la creación y el tamaño de cada original. La relectura desde custodia falló antes de descargar porque el lector no pudo reservar un directorio de destino. Falta comparar hashes de los bytes releídos desde custodia y confirmar acceso desde la sesión de Codex receptora.

Libro: se seleccionó la entrada Libro de No enlazadas en el editor del original y se comprobó su destino /marcelo, colección 6a1cf444bddf62635f68daa8. La ficha privada contiene texto renderizado, inventario de enlaces, 19 elementos de imagen y cuatro identificadores de bloque en el documento incluido el pie. Se conservó el HTML renderizado del bloque principal y dos capturas de página completa a 1440×900 y 390×844, junto a fecha y URL. El HTML fuente editable, la cobertura binaria de medios y los ajustes del Core continúan abiertos. Las capturas cubren Libro. La auditoría de las otras páginas, inyecciones por página, blog y formulario sigue pendiente. El ZIP de 42 recursos del checkpoint anterior es independiente.

## Correctivo de relectura desde custodia privada · 7 de diciembre de 2026 (Chile)

Se creó una carpeta nueva y escribible. El servicio privado reconoció las cuatro referencias, preparó cuatro transferencias y devolvió cero elementos indisponibles. Para cada transferencia ofreció descarga autenticada en vez de colocar los bytes directamente en el directorio. Conteos de este ensayo: 4 preparadas, 0 descargadas, 0 huellas recalculadas desde destino, 0 archivos extraídos. La reserva del directorio quedó resuelta.

| Objeto | Bytes declarados por custodia | SHA-256 de referencia previa (pendiente de relectura) |
|---|---:|---|
| XML original | 338371 | a47afb305234a92df41334b60f001042c186c02b551f95af8608d255e5d84fb2 |
| ZIP de 22 adjuntos | 22542236 | 17592ed90841e075bba12944e071e5b7aa2d4c50da0abf5900ddc57f3b02ea05 |
| Evidencias del editor Libro | 1647758 | 0682e9e2229fdc41c9f596e3469fe135286c64dac33af9bc3b82b9f5ae848c40 |
| Paquete independiente de 42 recursos | 12663981 | 352b9e0f11bb0c4535b4e7ab2fd7c3068c4768e31cd60dc9cbe7afb9275f3483 |

Bloqueo observado antes de transferir datos: Windows devolvió ResourceUnavailable («El sistema no tiene acceso al archivo») al iniciar python.exe para las cuatro transferencias. El alias python3.exe produjo el mismo error. El lector de custodia requiere ese intérprete para descargar e instalar cada archivo con su identidad privada. Operación pendiente: ejecutar la materialización en un entorno autorizado con el lector operativo, contrastar los cuatro pares tamaño/huella y ensayar extracción a destinos vacíos. La sesión actual confirmó acceso a los registros; el acceso a bytes desde la sesión receptora de Codex queda sin acreditar. Los identificadores de acceso y enlaces temporales se excluyen de este registro.
