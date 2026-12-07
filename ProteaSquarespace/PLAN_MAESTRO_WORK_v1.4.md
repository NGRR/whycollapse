---
title: "Protea — Plan maestro de migración a Squarespace"
document_id: "PROTEA-SQ-MIGRATION-001"
version: "1.4 — contrato CMS nativo y fuente ProteaSquarespace"
issued: "2026-12-07"
language: "es-CL"
status: "READY FOR WORK / REVIEW"
owner: "Dirección de arte Protea"
source_repository: "https://github.com/NGRR/whycollapse"
source_version: "protea_vivo/v4.1/"
working_site: "https://duck-iguana-m6b2.squarespace.com/"
backup_trial_expires: "2026-12-21"
squarespace_version: "7.0 — confirmado por propietario"
squarespace_template_family: "Brine"
squarespace_template: "Margot"
developer_mode_authorized: false
canonical_code_directory: "ProteaSquarespace/"
cms_native_blog: true
cms_native_form: true
production_auto_deploy: false
---

# PROTEA — PLAN MAESTRO DE MIGRACIÓN A SQUARESPACE

> **Instrucción principal para ChatGPT Work:** ejecutar este documento como orden de trabajo vinculante. Comenzar con la auditoría del **sitio Core existente** y la comprobación del **duplicado ya creado**. **No volver a duplicar el sitio**, no utilizar el duplicado como entorno de desarrollo y no contratar otra suscripción. Construir la versión azul de Protea V4.1 **dentro del sitio Core activo** con respaldos y verificaciones por etapas. No sustituir la portada pública ni reactivar indexación sin autorización explícita. Registrar progreso, incidencias, pruebas y estados objetivos; hacer commits verificables de los cambios de código en GitHub.


## Resumen operativo de la V1.4

**Ya acordado:** sitio 7.0 Brine/Margot, Core activo como único entorno de construcción, duplicado de respaldo inmutable ya creado y vencimiento confirmado por el propietario para **2026-12-21**. No repetir duplicación. El plan Core fue informado como vigente hasta **2027-06-12**. El sitio activo se mantendrá temporalmente desindexado tras auditoría SEO; publicar/cambiar portada o reindexar requiere autorización.

**Nueva decisión integrada:** `ProteaSquarespace/` es la ruta **canónica** de desarrollo propio en `whycollapse`; `protea_squarespace/` se conserva solo como documentación histórica. **CMS protegido = CMS nativo implementado desde Squarespace y no reemplazado por actualizaciones de código**. Blog, Form Block, formularios/entradas, usuarios y datos NO son archivos Git. El catálogo [SQ-001..SQ-024](https://github.com/NGRR/whycollapse/blob/main/ProteaSquarespace/docs/EVENTOS_CONTINUIDAD.md) prescribe la vigilancia posterior.

**Primer hito de Work:** acceder con sesión autorizada, verificar duplicado, exportaciones posibles y permisos, obtener baseline técnico con respaldo Git antes del 21-12-2026, crear bitácora y revisar el Modo A antes de cualquier discusión de Developer Mode. No generar cambios de pago ni afectar el backup.

## 0. Estado inicial y decisiones consolidadas

Este documento prevalece sobre cualquier instrucción anterior que sugiera desarrollar sobre el duplicado o crear un nuevo sitio Squarespace de producción.

| Recurso | Rol definitivo | Estado de partida / restricción |
|---|---|---|
| `duck-iguana-m6b2.squarespace.com` | **Sitio Core activo: único entorno de construcción y destino final** | Suscripción Core anual pagada. Trabajar directamente aquí con control de cambios, preservando la página original hasta la aprobación. |
| Sitio Squarespace duplicado por el propietario | **Respaldo de la web anterior a la migración, inmutable** | **YA CREADO** por el usuario. Work debe localizarlo, verificarlo y registrar su URL, pero no volver a duplicar ni editarlo. |
| Duplicado en prueba | Respaldo temporal | **Caduca el 21 de diciembre de 2026**, fecha informada por el propietario. No contratar ni renovar automáticamente. |
| `NGRR/whycollapse`, rama `main` | Repositorio técnico, recursos, documentación, código migrado y restauración | Mantener las versiones originales intactas; desarrollar en `ProteaSquarespace/`. |
| `protea_vivo/v4.1/` | **Referencia visual y de comportamiento principal** | Versión azul; no confundir con V4.2 blanca y roja. |
| `protea_vivo/v4.2/` | Otra propuesta, no es fuente de migración | No extraer su estética ni su motor recoloreado. |
| Squarespace Blog | CMS de artículos | Crear o aprovechar la colección nativa y gestionar artículos allí; Git solo controla apariencia y adaptadores. |
| Squarespace Form Block | Captura y registro nativo de consultas | Configurar el Form Block real desde el editor, con destino y almacenamiento propios del CMS; Git no intercepta envíos. |

**Suscripción Core informada:** EUR 216,00 anual, 12 de junio de 2026 a 12 de junio de 2027, asociada al sitio `duck-iguana-m6b2.squarespace.com`. No asumir que se aplica a otros sitios: cada sitio tiene suscripción independiente.

**Confirmación posterior del propietario:** sitio Core en **Squarespace versión 7.0, familia Brine, plantilla Margot**. Ya NO debe figurar como una incógnita del plan. Developer Mode 7.0 es compatible con el plan Core, pero **la activación aún NO está autorizada**. Mantener el duplicado como respaldo inmutable y aplicar los cambios solo en el sitio Core activo, con los controles descritos.


**Avisos de vencimiento:** en la conversación se registró la programación de avisos para **14, 18 y 20 de diciembre de 2026**. Work no debe duplicarlos sin comprobar su existencia; debe verificar el vencimiento real en Squarespace y conservar los avisos existentes.

**Estado inicial de hitos:**

- Objetivo 02 (duplicación): **ejecutado por el usuario**, **integridad por verificar**. Nunca repetir la operación.
- Objetivo 03 (fecha de expiración): **fecha conocida, 21-12-2026**; revisar el panel del duplicado y los avisos existentes.
- Objetivos 01 y 04–28: **pendientes de comprobación / ejecución**, salvo evidencia adicional obtenida en Squarespace.
- No hay constancia aquí de que el sitio Core esté ya desindexado, ni de que su código esté respaldado en GitHub. **No declararlos hechos sin inspección**.

## 1. Objetivo, autoridad y reglas invariantes

**Misión:** reconstruir Protea **V4.1 azul** en el sitio Core existente de Squarespace, respetando composición, fotografía, tipografía, contenido, hero, Protea Viva y navegación; convertir Actualidad y el contacto en funcionalidades de Squarespace; conservar un respaldo independiente y un procedimiento de restauración efectivo.

**Autoridad y prioridades:** la dirección de arte del propietario decide qué se aprueba visualmente. La jerarquía de decisión es: instrucción explícita vigente → este plan → manifiesto y órdenes aprobadas → fuente visual V4.1 → límites técnicos reales de Squarespace. No inventar autorizaciones ni inferir `APPROVED` del hecho de guardar o desplegar.

**Reglas obligatorias:**

1. El duplicado es un **respaldo inmutable**. No editarlo, usarlo para pruebas ni conectarlo a dominio, ni contratarle un plan.
2. El desarrollo se realiza en el **sitio Core activo**, con una página de migración identificable y resguardos antes de cada cambio. El sitio activo no equivale a publicar de inmediato la nueva portada.
3. No eliminar ni sustituir la página principal actual hasta la aprobación final. No alterar DNS, dominio, titularidad, facturación ni permisos de acceso sin autorización expresa.
4. Mantener el Core **fuera de indexación durante la migración**, pero **auditar primero** su estado SEO real y el impacto potencial. La desindexación no equivale a privacidad y puede ser asíncrona; no aplicar una combinación contradictoria de bloqueo de rastreo y `noindex` sin analizar si un buscador necesita leer la directiva. Registrar mecanismo y rollback. No declarar desaparición instantánea de resultados.
5. No replicar toda la web dentro de un solo Code Block. Usar contenidos editables de Squarespace para el contenido editorial y encapsular únicamente funciones especiales.
6. No cargar la V4.2 monocromática. **No reincorporar el esquema EAI** que se retiró por `CHANGE-019`. Los cinco atributos y las 21 variables del IAO sí continúan.
7. No sustituir los dos motores canvas por imágenes estáticas sin documentar el problema y obtener aprobación. Mantener hero y Protea Viva **independientes**.
8. No inventar personas, clientes, indicadores, testimonios, fotografías, textos de productos, formas de contacto, resultados del formulario ni datos de analítica.
9. No subir datos personales de formularios, contraseñas, tokens, claves de integración, cookies o URLs temporales al repositorio GitHub público.
10. No alterar rutas de artículos, páginas indexadas, configuraciones de dominio o integraciones sin evaluación de impacto y plan de reversión.
11. No instalar una dependencia o plugin solo para imitar un comportamiento que puede implementarse con recursos nativos o scripts propios pequeños. No asumir que UIkit completo es inocuo dentro de Squarespace.
12. Todo cambio en código con permiso de escritura debe cerrarse con commit y verificación de `main`; cualquier excepción o bloqueo se documenta sin afirmar falsamente que se publicó.
13. Ejecutar fases progresivamente; registrar resultados reales, no solo intenciones. Ante bloqueo parcial, avanzar en objetivos independientes.

### 1.1 Fuentes verificables obligatorias

- Repositorio: <https://github.com/NGRR/whycollapse>
- Rama de trabajo y consulta: `main` (verificar HEAD al comenzar, **no usar un SHA supuesto**).
- Referencia visual: <https://ngrr.github.io/whycollapse/protea_vivo/v4.1/>
- Directorio: <https://github.com/NGRR/whycollapse/tree/main/protea_vivo/v4.1>
- `AGENTS.md`
- `docs/protea/MANIFIESTO.md`
- `docs/protea/00_BASELINE/README.md`
- `docs/protea/03_REFERENCIAS/GITHUB_CONECTOR_Y_COMMITS.md`
- `docs/protea/04_CHANGELOG/CHANGE-019.md`
- `protea_vivo/v4.1/README.md`
- Fuente de contraste adicional: página Squarespace existente, inspeccionada mediante navegador autenticado de Work.

**Importante:** la documentación histórica de Protea puede describir retículas más antiguas (tercios, cuartos). Para **V4.1 concreta**, comprobar el CSS y JS vigentes: la retícula de escritorio descrita en su implementación actual es **1/5 para Protea Viva/marcador y 4/5 para contenido**, con rail externo. Una referencia histórica no autoriza volver atrás.

## 2. Método operativo y puntos de control

### 2.1 Fases

- Fase I — Continuidad y respaldo: **01–05**.
- Fase II — Protección del Core y diagnóstico: **06–08**.
- Fase III — Sistema visual: **09–11**.
- Fase IV — Reconstrucción editorial y motores: **12–19**.
- Fase V — Funciones Squarespace nativas: **20–21**.
- Fase VI — Calidad y revisión: **22–24**.
- Fase VII — Aprobación, publicación y cierre: **25–28**.

### 2.2 Estados autorizados

`PENDIENTE`, `EN CURSO`, `BLOQUEADO`, `REVIEW`, `VALIDADO`, `APPROVED`.

`VALIDADO` significa que pasó una prueba técnica con evidencia. `APPROVED` requiere la autorización expresa del propietario/dirección de arte cuando se refiere a decisiones visuales o publicación.

### 2.3 Control antes de cada cambio

1. Confirmar sitio y página correctos en el editor Squarespace.
2. Documentar estado anterior (captura, HTML/CSS o configuración según corresponda).
3. Revisar si el cambio afecta contenido global, header, blog, SEO, formularios, páginas ajenas o visibilidad pública.
4. Aplicar solo el cambio autorizado.
5. Probar en navegador de escritorio y móvil, además de inspeccionar errores de consola cuando sea posible.
6. Registrar resultado, riesgos y procedimiento de reversión.
7. Cuando haya código versionado: verificar HEAD, commitear, verificar nuevo HEAD y referenciar SHA real.

### 2.4 Puertas de calidad / *gates*

- **GATE A:** no implementar cambios significativos en Core hasta verificar duplicado, inventario, exportación técnica mínima y rollback inicial.
- **GATE B:** no migrar masivamente secciones sin validar primero hero, rail y Protea Viva en Squarespace.
- **GATE C:** no dar por terminado Actualidad sin una prueba de publicación/actualización real del Blog; no dar por terminado Contacto sin una prueba de envío registrado y notificado.
- **GATE D:** no sustituir la página de inicio ni reactivar indexación hasta aprobación expresa y QA de escritorio/móvil.
- **GATE E:** antes del 21-12-2026 verificar el valor real del respaldo temporal y que exista un respaldo técnico no dependiente de que la prueba siga activa.

---

## 2.5 Puerta técnica obligatoria: Squarespace 7.0 · Brine/Margot · Developer Mode

**Dato confirmado por el propietario:** `duck-iguana-m6b2.squarespace.com` = **Squarespace 7.0, familia Brine, plantilla Margot**. Es una decisión de arquitectura ya resuelta. El plan Core es compatible con Developer Mode 7.0 según la FAQ oficial. **NO activar Developer Mode ni conectar GitHub todavía:** ambas operaciones afectan al entorno Core activo y la activación requiere aprobación explícita posterior a la auditoría y al respaldo técnico.

**Fuentes oficiales:** [Developer Platform FAQ](https://support.squarespace.com/hc/es/articles/206545717-Squarespace-Developer-Platform-FAQ), [Quick Start](https://developers.squarespace.com/quick-start), [Beginner Tutorial](https://developers.squarespace.com/beginner-tutorial), [Brine Template Family](https://support.squarespace.com/hc/es/articles/212512738-Familia-de-plantillas-Brine), [Brine Ajax](https://support.squarespace.com/hc/en-us/articles/115000253288-Ajax-loading-in-version-7-0), [Developer Terms](https://www.squarespace.com/developer-terms).

### 2.5.1 Evaluar dos rutas de arquitectura sin modificar el sitio

**Ruta A — Personalización acotada en Brine sin Developer Mode (reversible, menos impacto):** conservar Margot como plantilla administrada, utilizar Páginas Index de Brine (secciones apiladas), editor clásico 7.0, CSS personalizado y Code Injection; cargar motores Hero/Protea Viva desde URLs HTTPS versionadas en `NGRR/whycollapse`. Mantener Blog y Form Blocks nativos. Requiere adaptación de JS y scope por página, pero no toma control total de la plantilla.

**Ruta B — Developer Mode 7.0 (mayor control de plantilla, mayor riesgo):** con autorización expresa, generar un fork de la plantilla Margot/Brine y conectar **un repositorio de plantilla independiente** a GitHub desde el panel oficial; inspeccionar archivos `.region`, `template.conf`, `.block`, `.list`, `.item`, `/styles`, `/scripts` y `/assets`; conservar las inserciones CMS mediante `squarespace.main-content`/JSON-T y presentar el blog como colección nativa. No confundir el repositorio de plantilla con un respaldo de la base de datos, contenidos del CMS, ajustes de suscripción ni formularios. La integración GitHub no aporta backend de correo ni código del lado del servidor.

**GATE DEV:** elegir A o B mediante matriz de fidelidad, reversibilidad y riesgo de regresión, y elevar a aprobación explícita **antes** de activar B. Que el sitio sea 7.0 no equivale a permiso de activar Developer Mode.

### 2.5.2 Riesgos específicos que Work debe auditar

1. **Activación:** Squarespace bifurca la plantilla actual para hacerla editable; desaparece la capacidad de cambiar de plantilla y ya no se reciben actualizaciones de plantilla. La FAQ advierte que contenido precargado podría desaparecer al activarlo. Hacer capturas e inventario antes de operar.
2. **Desconexión:** desactivar Developer Mode o desconectar GitHub puede eliminar personalizaciones, ajustes de estilo, layouts, recursos, encabezados/pies, navegación y colecciones personalizadas. NO considerar el botón Desactivar como mecanismo de rollback. Documentar restauración manual desde respaldo y Git.
3. **Cambios en vivo:** el tutorial oficial muestra que `git push` actualiza el sitio vinculado. Una rama de prueba o un commit en GitHub **no equivalen a un staging independiente en Squarespace**. Antes del primer push, documentar el punto de montaje, la visibilidad de la página y el impacto global; prohibido un push de prueba que cambie cabecera/pie o navegación pública sin autorización adecuada.
4. **Repositorio GitHub:** la conexión oficial puede crear su propio repositorio nuevo. No forzar a Squarespace a utilizar `NGRR/whycollapse` como repositorio de plantilla, ni reemplazar su `main`. Registrar URL, propietario, visibilidad, control de accesos y flujo de copia/mirror hacia `ProteaSquarespace/` de `whycollapse` cuando proceda y esté autorizado.
5. **Editor Brine:** no usar instrucciones de Fluid Engine ni selectores `data-sqsp-section=fluid-engine` de 7.1. Brine utiliza **Páginas Index** (secciones apiladas) y el **editor clásico de bloques**. Confirmar cómo sus estilos de content inset, contenido a ancho completo, banners, imágenes y galería afectan la retícula Protea.
6. **Ajax en Brine:** puede estar activado por defecto para visitantes; el navegador puede reemplazar contenido sin recargar todos los scripts, provocando canvas ausente, listeners duplicados, fallos de anclas o analítica incompleta. Probar navegación directa y Ajax; desarrollar inicialización/desmontaje idempotente o justificar desactivar Ajax tras medir efectos. El editor autenticado puede comportarse distinto del visitante.
7. **HTML/CMS:** Developer Mode no permite editar mediante Git el contenido guardado en el CMS ni modificar herramientas del editor o bloques preexistentes; sí permite personalizar la plantilla y presentación de colecciones con JSON-T. Para Actualidad, usar el Blog de Squarespace y Summary Block 7.0 o renderizado JSON-T validado. Para Contacto, usar Form Block nativo con almacenamiento y notificaciones probadas.
8. **Duplicado:** sigue siendo respaldo **inmutable**, con vencimiento informado el 21-12-2026. No activar Developer Mode en el duplicado para prolongar su prueba, aunque la documentación señale que una prueba con Developer Mode puede no caducar; eso cambiaría el respaldo.

### 2.5.3 Secuencia de la decisión técnica

- Auditar el estado actual de Developer Mode **sin activarlo**, la plantilla Margot, Code Injection, estilos, páginas Index, blog, formulario, navegación y Ajax.
- Verificar el respaldo duplicado e iniciar el respaldo técnico durable en `NGRR/whycollapse`.
- Construir una prueba reversible sin Developer Mode para hero, Protea Viva y navegación **donde no afecte la página pública**; medir fidelidad y restricciones.
- Preparar `docs/01B_DECISION_TECNICA_DESARROLLO.md` con evaluación comparada Ruta A/B, beneficios concretos de B, archivos de plantilla previstos, riesgos, rollback, alcance de publicación y autorización pendiente.
- Si se elige B y existe autorización explícita: conectar el repositorio de plantilla **sin borrar ni reconfigurar el existente**, clonar y guardar el código original exacto antes del primer cambio; establecer un flujo Git y validación sobre componentes que no rompan el sitio público.
- Si B no está autorizado o aumenta excesivamente el riesgo: continuar con Ruta A y no detener el resto de la migración.

**Regla de interpretación:** una referencia anterior de este plan a “Fluid Engine” o “variables 7.1” debe leerse como *no aplicable al Core confirmado*. Para este sitio rigen las estructuras y herramientas de Brine 7.0; no migrar de versión a 7.1 sin nueva autorización específica.

### Condiciones contractuales que debe cumplir Work

1. **Autorización del cliente:** las herramientas de desarrollo se usan profesionalmente en representación de Protea; asegurar que el usuario tiene autoridad para operar el sitio y aceptar el acuerdo cuando corresponda. Para un desarrollador no estadounidense, el acuerdo identifica a Squarespace Ireland como contraparte.
2. **Solo interfaces documentadas:** prohibido usar endpoints privados, cookies sustraídas, scraping abusivo, ingeniería inversa, evadir límites de API o automatización de métodos no autorizados. Navegar mediante la interfaz autenticada autorizada, con revisión humana de acciones de riesgo.
3. **Credenciales y datos:** no publicar ni copiar tokens, contraseñas, OAuth secrets ni respuestas personales del formulario en `NGRR/whycollapse`; mínimo privilegio, MFA, TLS y minimización de datos. El blog y Form Block seguirán en el CMS nativo.
4. **Incidentes:** si se crea una integración de developer product que gestione datos personales y se detecta un incidente de seguridad cubierto por Developer Terms §7.3, avisar a Squarespace a `security@squarespace.com` y `legal@squarespace.com` a más tardar en 72 horas desde conocerlo, además de las demás notificaciones legales aplicables. Escalarlo al propietario sin ocultarlo.
5. **Propiedad y continuidad:** Squarespace conserva la propiedad de plataforma/herramientas; el desarrollador conserva los derechos de sus desarrollos conforme a los términos. No hay garantía de estabilidad de herramientas personalizadas; conservar código original, versión, rollback y pruebas de regresión.
6. **Responsabilidad y resolución de controversias:** el acuerdo contiene exenciones de garantía, limitaciones de responsabilidad, indemnización y cláusula de arbitraje individual para desarrolladores, con excepciones conforme a legislación aplicable. La §16.4 prevé opt-out dentro de 30 días según sus condiciones; no asumir que equivale al contrato Core de alojamiento.

**Nota de alcance:** si el usuario únicamente administra su web mediante las herramientas del editor y no construye una aplicación externa/integración, no asumir automáticamente que todas las obligaciones diseñadas para *Developer Products* aplican idénticamente a cada bloque CSS. Verificar el uso y régimen concreto antes de suscribir servicios o activar funciones.

**MCP Squarespace:** la integración oficial publicada para asistentes expone actualmente herramientas de **dominios y comercio**, no una API pública de edición completa de páginas Fluid Engine/Blog. No atribuirle funciones de migración editorial que no documenta. Fuente: [Squarespace MCP Overview](https://developers.squarespace.com/mcp/overview).

**Importante:** el duplicado que expira el **21-12-2026** sigue siendo **respaldo inmutable**. No activar Developer Mode en el duplicado para intentar extender su prueba, aunque la documentación mencione pruebas Developer Mode de 7.0 sin vencimiento; no es una estrategia de respaldo autorizada y podría cambiar su estructura.

**Entregable adicional de OBJETIVO 01:** `docs/01B_DECISION_TECNICA_DESARROLLO.md` con versión confirmada Brine/Margot 7.0, estado Developer Mode, decisión Ruta A/B, consecuencias, fuentes, riesgos y autorización requerida. NO activar Developer Mode en el Core hasta aprobación expresa. El duplicado y GitHub se mantienen separados.

---


## 2.6. Contrato definitivo CMS ↔ ProteaSquarespace (aclaración del propietario)

**La «protección» no significa congelar ni bloquear el blog o los formularios. Significa implementar y conservar **sus funciones nativas dentro de Squarespace** y evitar que las actualizaciones de código de Protea les sustituyan el backend, la edición o el envío.** Se deben cumplir **ambas** condiciones: construir/configurar desde Squarespace y preservar su autonomía durante cada release del código propio.

| Área | Implementación y administración | Controlado desde `whycollapse/ProteaSquarespace/` | Nunca reemplazar con el deploy |
|---|---|---|---|
| **Blog** | Crear solo si no existe la colección, o reutilizar el Blog actual; editar/publicar artículos, categorías, imágenes, slugs y fechas en Squarespace (incluida su app si es compatible) | Estilo de tarjetas de Actualidad, tipografía, espaciados, componentes visuales; conexión nativa tipo Summary o render autorizado | Colección, base de datos, publicación, editor, rutas de artículos y su acceso al CMS |
| **Formulario** | Crear/configurar el **Form Block** en Squarespace: campos, validaciones, destino de avisos, almacenamiento y mensaje real de éxito | CSS encapsulado de campos, botones y entorno visual Protea; elementos explicativos separados | Procesamiento `submit`, antispam, registro, notificaciones, datos de visitantes, respuestas almacenadas |
| **Páginas/editor** | Bloques clásicos/Index Pages y metadatos en Squarespace 7.0 | Animaciones, rail, hero, sistemas de cotas y presentación específicos | Campos de contenido de plantilla, navegación nativa, páginas de terceros o contenidos editables |
| **Configuración operativa** | Suscripción, dominio, SEO, correo, permisos e integraciones en panel Squarespace | Inventario y pruebas sin secretos ni datos privados | Facturación, DNS, permisos, robots ni configuración global no aprobada |

**La separación es una política y un conjunto de pruebas, no una garantía absoluta de inmunidad a cambios del proveedor.** Si Squarespace cambia DOM, plantillas, APIs o bloques, un estilo de Protea puede fallar; los controles de regresión deben descubrirlo. Si Developer Mode llega a aprobarse, evitar modificaciones a `template.conf`, colecciones `blog.*`, campos de contenido y regiones que mantienen edición. Cualquier excepción requiere expediente, diffs y aprobación.

**Contrato de pruebas obligatorio tras cada release:** abrir un artículo existente, comprobar su edición y una publicación autorizada, ver actualización de Actualidad y enlaces; abrir formulario nativo, comprobar todos los campos, enviar datos de prueba autorizados y verificar éxito, aviso y registro real. Si esas pruebas fallan, revertir únicamente el código Protea sin borrar contenidos ni datos CMS.

**Camino preferente:** **Modo A (Margot/Brine gestionada + assets versionados publicados desde GitHub Pages)**. No activar Developer Mode hasta demostrar limitación real que justifique Modo B y obtener aprobación explícita. El código se mantiene en `ProteaSquarespace/`; ningún `git push` sobre `whycollapse/main` debe publicar cambios en el sitio Core automáticamente.

**Fuente adicional ya documentada:** `ProteaSquarespace/docs/CONTRATOS_CMS.md`, `ARQUITECTURA_Y_DESPLIEGUE.md`, `EVENTOS_CONTINUIDAD.md`, `MONITOREO_Y_ALERTAS.md`, `SERVICIO_MANTENCION.md` y `deploy/README.md`. Verificar el estado efectivo de esos archivos en la rama antes de operar.

# FASE I. RESPALDO Y CONTINUIDAD

## OBJETIVO 01 — Auditar Core y cuenta Squarespace

**Acciones:** acceder a la cuenta y abrir el sitio `duck-iguana-m6b2.squarespace.com`; confirmar su identidad, **versión 7.0 Brine/Margot ya declarada por el propietario**, plan Core y permisos; comprobar si el menú «Developer Mode» está realmente disponible, SIN ACTIVARLO; auditar herramientas de plantilla 7.0, Páginas Index, editor clásico y Ajax; inventariar páginas, navegación, colecciones Blog, artículos, categorías, imágenes, formularios, Contactos (sin extraer datos privados), CSS personalizado, Code Injection, dominios, SEO, analítica e integraciones. Registrar qué cambios son locales y cuáles son globales. Revisar el sitio actual también desde la URL pública.

**Entregable:** `docs/01_AUDITORIA_CORE.md`.

**Aceptación:** inventario verificable, capturas y registro de permisos y límites. Sin cambios destructivos.

## OBJETIVO 02 — Verificar el duplicado YA CREADO, sin duplicar nuevamente

**Acciones:** localizar el duplicado en la cuenta del propietario; verificar que corresponde al sitio anterior a la migración; registrar nombre/URL y estructura; comparar páginas, imágenes, navegación, blog, recursos, CSS y Code Injection con la versión actual; anotar elementos no duplicados, como integraciones autenticadas, información de Contacts, analítica o configuraciones específicas de facturación/dominio. Mantenerlo **sin editar**.

**Entregable:** `docs/02_VERIFICACION_DUPLICADO.md`.

**Aceptación:** copia comprobada y sus límites registrados. Si el duplicado está incompleto, primero ampliar el respaldo técnico; nunca declarar que Squarespace garantiza restauración de un clic.

## OBJETIVO 03 — Registrar vencimiento y controlar alertas

**Dato conocido:** prueba duplicada vence el **21-12-2026**. Confirmar la fecha en el panel del **duplicado**, no en la suscripción Core.

**Acciones:** registrar fecha/hora visible, URL de la prueba, posibilidad real de extensión, estado de disponibilidad y restricciones después del vencimiento; comprobar los recordatorios ya previstos para **14, 18 y 20 de diciembre** sin generar duplicados. No aceptar cobros, ampliaciones de pago ni nuevas suscripciones por cuenta propia.

**Entregable:** `docs/03_VENCIMIENTO_RESPALDO.md`.

**Aceptación:** fecha verificada y alertas existentes confirmadas o bloqueo descrito.

## OBJETIVO 04 — Crear el respaldo técnico en GitHub

**Ruta propuesta:**

```text
ProteaSquarespace/
  backups/
    2026-12-07-pre-migracion/
      MANIFIESTO.md
      sitemap.csv
      paginas/
      capturas/
      recursos/
      css/
      scripts/
      blog/
      configuracion/
      RESTAURACION.md
```

**Acciones:** capturar cada página en escritorio/móvil; extraer textos, orden de secciones, metadatos, menú y enlaces; copiar archivos gráficos descargables con integridad comprobada; guardar código CSS/JS/Code Injection y una lista de configuraciones sanitizada; exportar el contenido del blog en el formato real que Squarespace permita y describir los tipos de contenido no cubiertos. Crear un manifiesto de hashes y rutas cuando sea viable. Evitar duplicar archivos binarios innecesariamente dentro del repositorio, pero garantizar que exista una fuente durable y reproducible. Proteger todo dato personal, secreto y conexión privada.

**Entregable:** respaldo técnico utilizable, manifiesto y SHA de commit real.

**Aceptación:** verificar lectura de archivos y recuperación de una muestra de recursos; especificar con precisión qué NO puede restaurarse automáticamente desde GitHub.

## OBJETIVO 05 — Establecer y probar el rollback

**Escenarios:** error visual de sección, CSS global roto, inicialización duplicada de canvas, formulario sin recepción, navegación/scroll fallido, pérdida de una página y regresión general. Para cada uno, documentar el estado previo, procedimiento de desactivación o restauración y prueba de recuperación. El duplicado ofrece una **referencia recuperable**, no necesariamente un mecanismo automático de importación sobre el Core. Preservar la copia anterior hasta cierre aprobado.

**Entregable:** `docs/05_PLAN_ROLLBACK.md`.

**Aceptación:** pasos claros y al menos una prueba controlada de reversión no destructiva en el sitio Core.

# FASE II. PROTECCIÓN DEL CORE Y DIAGNÓSTICO

## OBJETIVO 06 — Gestionar la desindexación temporal del Core

**Decisión del propietario:** trabajar en el **Core actual** manteniendo su contenido fuera de indexación mientras se ejecuta la migración.

**Acciones:** auditar indexación previa, posibles URLs posicionadas, dominio conectado y Search Console; documentar el riesgo de pérdida temporal de tráfico/visibilidad; identificar controles disponibles de Squarespace para bloqueo de rastreadores y `noindex`; escoger una secuencia compatible, porque una directiva `noindex` puede no ser leída si previamente se bloquea el rastreo. Aplicar solamente la configuración autorizada, verificarla mediante inspección de página/HTTP/configuración y anotar límites (Google puede conservar resultados antiguos; desindexado no significa privado). Guardar procedimiento exacto para revertir después de publicar.

**Entregable:** `docs/06_SEO_ESTADO_INICIAL_Y_EXCLUSION.md`.

**Aceptación:** configuración documentada y verificable; sin cambios de DNS ni facturación. Si la desindexación afectaría un activo comercial crítico no identificado previamente, registrar la repercusión antes de ejecutarla.

## OBJETIVO 07 — Preparar la página REVIEW en el Core

**Acciones:** crear dentro del sitio Core una página de trabajo `PROTEA V4.1 — MIGRACIÓN REVIEW`, claramente distinta de la portada actual; mantener la portada anterior sin sustitución; restringir visibilidad de la página de pruebas mediante el mecanismo efectivo de Squarespace y excluirla de los menús/índice. Recordatorio: **Not linked** no equivale a control privado. Evitar cambios globales de estilos hasta tener un plan de impacto. No usar un segundo sitio para desarrollo.

**Entregable:** URL interna y captura del espacio de trabajo.

**Aceptación:** página de trabajo editable en Core y portada previa intacta.

## OBJETIVO 08 — Crear matriz de contenido Squarespace ↔ V4.1

**Acciones:** comparar página existente y V4.1, texto a texto y recurso a recurso; detectar novedades del Core no presentes en GitHub; registrar para cada pieza `CONSERVAR / MIGRAR / ADAPTAR / REVISAR / NO INCORPORAR`, motivo y riesgo. No introducir texto nuevo ni reemplazar automáticamente contenido más actual por una versión antigua.

**Entregable:** `docs/08_MATRIZ_CONTENIDOS.csv` y resumen MD.

**Aceptación:** cada sección y recurso tiene destino y tratamiento especificados.

# FASE III. SISTEMA VISUAL Y ARQUITECTURA

## OBJETIVO 09 — Recuperar el sistema de diseño azul

**Fuentes CSS:** `assets/css/protea.css`, `assets/css/protea-live.css`, `assets/css/protea-consolidacion.css`, `v4.css`, `v4-ui.css`, `v41.css` (de V4.1).

**Acciones:** extraer tokens efectivos y prioridades de CSS: azul noche, azules de interfaz, naranja, contrastes, degradados de la versión azul, fuentes Montserrat y Roboto, escalas de títulos, botones, cards, retratos, reglas responsive y estados. Referencias iniciales verificables por fuente: `#001133`, `#0759F4`, `#FF5A00`; no reducir toda la paleta a tres valores. Identificar CSS sobreescrito y reglas que no deberían importarse a Squarespace. Diseñar estilos compartidos limitados a las clases/atributos de Protea.

**Entregable:** `docs/09_DESIGN_SYSTEM.md` y CSS modular.

**Aceptación:** comparación visual de tokens y componentes con la fuente V4.1; sin cambios accidentales a blog externo o portada actual.

## OBJETIVO 10 — Migrar retícula y breakpoints

**Acciones:** reproducir rail externo, cuerpo de cinco columnas y reserva del primer quinto para figura/marcadores en escritorio; cuatro quintos para contenido. En móvil apilar contenido y adaptar la figura según la implementación V4.1, sin reservar un quinto rígido. Contrastar breakpoints originales (640 y 960 px) con la estructura Squarespace. Evitar superposiciones y desbordamiento horizontal.

**Entregable:** shell visual responsive.

**Aceptación:** composición y orden de lectura validados en varias anchuras; sin cambios de contenido para resolver fallos de layout.

## OBJETIVO 11 — Organizar el código Squarespace sin contaminación global

**Estructura sugerida:**

```text
ProteaSquarespace/
  README.md
  css/
    tokens.css
    layout.css
    sections.css
    components.css
    responsive.css
  js/
    hero.js
    protea-viva.js
    navigation.js
    interactions.js
  assets/
  docs/
```

**Acciones:** conservar `ProteaSquarespace/` como fuente de código propia y mantener componentes Squarespace nativos editables; aislar CSS bajo un montaje específico Protea; no importar `html/head/body` originales al Code Block; crear inicialización **idempotente** (sin canvas/listeners/eventos duplicados), documentar cargas y dependencias HTTPS y probar convivencia con scripts Squarespace. Usar bloques nativos para títulos, párrafos, imágenes, botones, listas, tarjetas y blog; código propio solo para elementos no replicables. No incrustar secretos.

**Entregable:** arquitectura versionada con instrucciones de montaje, despliegue manual, reversión y lista de componentes CMS que no pueden alterarse.

**Aceptación:** código mantenible, separación de presentación, contenido y motor.

# FASE IV. SECCIONES Y MOTORES

## OBJETIVO 12 — Reconstruir el hero original (protegido)

**Archivos fuente:** `assets/js/protea.js`, `components/hero/assets/`, `v4-loader.js`; identificadores originales `#observatorio`, `#protea-canvas`.

**Acciones:** montar el canvas como componente aislado; preservar ocho capas de assets de referencia (`bg_far.png`, `bg_mid.png`, `base_sharp.png`, `network_far.png`, `network_mid.png`, `network_near.png`, `glow_far.png`, `glow_mid.png`), lente, parallax/puntero, textos, CTA, precarga y comportamiento móvil. No modificar las imágenes para que carguen: corregir rutas y permisos. Adaptar controlador de carga a Squarespace sin crear dos motores simultáneos. Añadir fallback solo ante fallo real y respetar `prefers-reduced-motion`.

**Entregable:** hero azul operativo en la página REVIEW.

**Aceptación:** comparativa de composición y movimiento con V4.1, carga sin errores de red/consola y sin saltos graves de layout.

## OBJETIVO 13 — Integrar Protea Viva original

**Archivo fuente:** `assets/js/protea-viva-background.js`. Requiere `#protea-viva-canvas`, comienzo `#colapso`, fin de relato (`.consolidation-footer` original) y coordenadas de retícula. El motor usa progreso de scroll, tiempo y texturas de crecimiento.

**Acciones:** adaptar puntos de montaje/fin al DOM real de Squarespace; conservar motor **azul original de V4.1**, geografía del primer quinto, textura final y etapas; comprobar que las rutas a `stage-03-bud.webp`, `stage-05-petals.webp`, `stage-07-bloom.webp` y `final-frame.webp` resuelven a archivos reales (la configuración efectiva puede sobrescribir rutas por defecto); asegurar 1 sola instancia, cálculo de resize, scroll y uso contenido/canvas. Preservar comportamiento móvil original; no importar recoloraciones de V4.2.

**Entregable:** organismo animado en Core, visible y funcional.

**Aceptación:** progresión real por scroll, ubicación correcta y ausencia de invasión del texto.

## OBJETIVO 14 — Navegación rail, marcadores y menú móvil

**IDs principales:** `observatorio`, `colapso`, `becoming-adaptive`, `iao`, `conferencias`, `actualidad`, `experiencia`, `contacto-final`.

**Acciones:** reproducir siete destinos narrativos del rail con subsecciones y estados de scroll; resolver offset de anclas en Squarespace; conservar nombres y orden; adaptar menú móvil, foco, control por teclado y compatibilidad con lectores de pantalla. Conservar componentes sin IDs duplicados. No reemplazar el header de otras páginas inadvertidamente.

**Entregable:** navegación funcional escritorio/móvil.

**Aceptación:** todos los saltos, subsecciones y estados activos comprobados.

## OBJETIVO 15 — Protea, quiénes somos y equipo

**Acciones:** reconstruir presentación institucional y retratos del equipo; preservar fotografías y relación nombre/rol, tratamientos cromáticos ya integrados y composición de cards; reproducir carrusel móvil si existe, sin filtros duplicados ni imágenes inventadas. Conservar contenido más actual comprobado en Squarespace si corresponde.

**Entregable:** sección Protea/equipo editable y fiel.

**Aceptación:** identidad y correspondencia de perfiles e imágenes revisadas.

## OBJETIVO 16 — Qué hacemos

**Etapas V4.1:** Comprender/DIAGNOS, Entrenar/TRAINING, Experimentar/LAB, Sostener/HUB.

**Acciones:** reproducir secuencia, textos, recursos y resultados; hacer contenido editorial editable; conservar anclas `comprender`, `entrenar`, `experimentar`, `sostener`; restaurar estados gráficos y comportamiento responsive.

**Entregable:** cuatro etapas.

**Aceptación:** secuencia, texto y anclas fieles sin duplicación.

## OBJETIVO 17 — IAO

**Acciones:** reconstruir descripción, cinco atributos (Anticipación, Agilidad, Aprendizaje, Adecuación y Antifragilidad), referencia a 21 variables, qué mide, qué entrega, método, CTA. **No reincorporar el esquema EAI eliminado por CHANGE-019**; archivos residuales de ese componente no son autorización para volver a cargarlo. No inventar métricas ni fórmulas.

**Entregable:** sección IAO editable.

**Aceptación:** contenido íntegro sin esquema retirado.

## OBJETIVO 18 — Conferencias / Adaptive Thinking

**Acciones:** reconstruir presentación de Marcelo Lasagna, conferencia insignia, seminarios y formatos, fotografías, referencias y testimonios verificables, CTA. Reproducir carruseles, controles y adaptaciones responsive. No crear autorizaciones, citas ni duraciones ficticias; registrar incertidumbres editoriales.

**Entregable:** sección Conferencias funcional.

**Aceptación:** contenido y testimonios con atribución respaldada, sin fallos de interacción.

## OBJETIVO 19 — Experiencia

**Acciones:** reconstruir categorías y galerías de organizaciones, tabs y presentaciones de logos; verificar conteos antes de publicarlos (el HTML original muestra grupos de empresas, universidades, administraciones y organismos); respetar identidad de cada marca y proporciones, sin recortes o recreaciones arbitrarias.

**Entregable:** sección Experiencia.

**Aceptación:** conteos, categorías y logos corresponden a activos verificables.

# FASE V. BLOG Y CONTACTO NATIVOS

## OBJETIVO 20 — Actualidad conectada al Blog Squarespace

**Situación original:** en V4.1 Actualidad son tarjetas de categorías editoriales estáticas, no una colección dinámica.

**Acciones:** localizar la colección Blog existente y auditar artículos, slugs, fechas, categorías, autores e imágenes; **no duplicar** colección si ya existe. Conectar Summary Block o equivalente nativo realmente disponible a esa colección; mostrar de 3 a 6 publicaciones, con imagen, título, fecha/extracto y enlace; adaptar tarjetas al sistema azul; mantener archivo y páginas de artículo administrables en Squarespace. Categorías previstas en V4.1: Artículos, Conferencias, Noticias y Entrevistas; no imponerlas ni reemplazar etiquetas existentes sin revisar los artículos. Probar una publicación de prueba no pública o cambio autorizado y comprobar que Actualidad se actualiza automáticamente. Evitar URLs duplicadas, pérdida SEO o clonación manual de contenido.

**Entregable:** Actualidad funcional + guía para publicar desde editor/app.

**Aceptación:** publicación/actualización verificable sin editar HTML de la home. El artículo sigue modificándose desde Squarespace y un release de CSS/JS no altera su colección, slug ni método de publicación.

## OBJETIVO 21 — Formulario real con almacenamiento y notificación

**Situación original:** `protea_vivo/v4.1/index.html` contiene `form[data-contact-form="protea"]`; el script `v4.js` usa `mailto:contacto@protea.blue`. Este mecanismo **no envía ni registra automáticamente**.

**Acciones:** implementar **Form Block nativo Squarespace** y adaptar su aspecto al azul Protea; incluir situación/desafío, señales (cinco opciones originales), organización, nombre, correo, aceptación de privacidad. Preservar condiciones originales: situación, organización, nombre, correo y privacidad obligatorios, salvo instrucción editorial posterior. Mantener la estructura conceptual situación → organización → contacto → revisión; si la versión nativa no soporta un asistente de cuatro pantallas, priorizar una captura fiable y registrar la diferencia; no simular un backend con endpoints no documentados. Verificar que `contacto@protea.blue` es destino autorizado y que la política de privacidad sigue vigente. Configurar notificaciones de administración, almacenamiento, mensaje de confirmación y anti-spam disponible. Separar notificación al administrador de autorespuesta al visitante (no activar servicios de pago sin permiso). Probar envío con datos de prueba inocuos, comprobar **recibo real** y registro Squarespace, y borrar/limitar esos datos conforme a la política aplicable.

**Entregable:** formulario real + evidencia de recepción + manual de revisión de respuestas.

**Aceptación:** no se declara `ENVIADO` sin confirmación de la plataforma; no depende de que el visitante tenga cliente de correo. El Form Block es nativo y sigue administrándose desde Squarespace; un release del código Protea no altera su procesamiento, almacenamiento ni notificaciones.

# FASE VI. CONTROL DE CALIDAD

## OBJETIVO 22 — Responsive y navegadores

**Anchuras de control:** 390, 768, 960, 1024, 1440 y 1920 px. Verificar también Safari iOS y Chrome Android cuando sea posible. Probar hero, Protea Viva, menú, rail, retratos, galerías, CTA, blog, formulario y pie. Sin desbordamiento horizontal, objetos inaccesibles, cortes de texto, deformación de logos o controles fuera del viewport.

**Entregable:** capturas y matriz responsive.

**Aceptación:** todas las funciones críticas utilizables a cada ancho, con diferencias justificadas.

## OBJETIVO 23 — Rendimiento, accesibilidad y seguridad

**Acciones:** comprobar peso de assets, solicitudes fallidas, inicialización JS, carga diferida, canvases fuera de pantalla, fuentes, layout shifts, compatibilidad CSS; contrastes, estructura h1–h6, alt text, labels, foco visible, teclado, `prefers-reduced-motion`; HTTPS, CORS de assets, permisos y secretos. Confirmar que el código propio no interrumpe el editor ni otras páginas. No introducir datos de visitantes en repositorio público.

**Entregable:** reporte QA técnico con hallazgos y correcciones.

**Aceptación:** sin defectos bloqueantes ni incidentes de privacidad/seguridad. Se prueba regresión CMS real después de cambios visuales: Blog visible/actualizable y formulario que recibe, notifica y almacena.

## OBJETIVO 24 — Comparación visual y auditoría de regresiones

**Acciones:** producir capturas de V4.1 y Core migrado, iguales viewport/estado de scroll, para hero inicial/interacción, Protea Viva en varias etapas, sección equipo, Qué hacemos, IAO, Conferencias, Actualidad, Experiencia, Contacto, footer y estados móviles. Clasificar cada diferencia: `CORRECTA`, `ADAPTACIÓN JUSTIFICADA`, `REGRESIÓN`, `PENDIENTE DE APROBACIÓN`. No introducir cambios globales para resolver una regresión local.

**Entregable:** `docs/24_COMPARATIVA_VISUAL.md` con evidencias.

**Aceptación:** regresiones críticas corregidas y diferencias de plataforma justificadas.

# FASE VII. APROBACIÓN, PUBLICACIÓN Y CIERRE

## OBJETIVO 25 — Validación final de dirección de arte

**Acciones:** entregar URL de trabajo, comparativa visual, matriz 01–28, pruebas blog/contacto, registro de releases de `ProteaSquarespace/`, riesgos y limitaciones, documentación de restauración y SHAs; solicitar aprobación específica del cambio de portada. Ningún guardado o commit por sí mismo convierte REVIEW en APPROVED.

**Entregable:** acta/informe de revisión.

**Aceptación:** aprobación expresa o lista concreta de correcciones.

## OBJETIVO 26 — Sustituir la portada bajo autorización

**Acciones SOLO tras aprobación:** verificar respaldo y rollback; configurar página migrada como inicio dentro del Core; revisar enlaces y rutas, asegurar presencia de Blog y Form Block, comprobar CSS/JS, navegación, contacto, analítica y desempeño en público; no cambiar dominio ni suscripción salvo que sea estrictamente necesario y autorizado. Documentar momento de sustitución y realizar *smoke test* inmediatamente.

**Entregable:** sitio Core público con nuevo diseño aprobado y rollback disponible.

**Aceptación:** sitio principal funcional y autorización documentada.

## OBJETIVO 27 — Restablecer indexación y continuidad SEO

**Acciones SOLO tras autorización de publicación:** documentar/retirar bloqueo temporal de rastreo y `noindex` de las páginas que deben indexarse; verificar URLs, canonical, sitemap, robots, metadatos, redirecciones, Search Console y analítica. Evitar duplicidades de propiedades/tag. Solicitar rastreo donde corresponda y comprobar la configuración efectiva. No garantizar posicionamiento o reinclusión inmediata: depende de buscadores.

**Entregable:** `docs/27_REINDEXACION.md`.

**Aceptación:** sitio indexable de nuevo cuando corresponde y exclusiones temporales retiradas.

## OBJETIVO 28 — Cerrar respaldo, documentación y administración

**Acciones:** **antes del 21-12-2026**, revisar completitud del backup técnico GitHub y comprobar que seguirá accesible después de que venza la prueba del duplicado. No pagar por mantener el duplicado ni eliminarlo por cuenta propia. Entregar manual de administración: publicar artículos, actualizar textos/imágenes, gestionar formularios, modificar assets, diagnosticar canvases, revertir CSS/JS, restaurar página y revisar SEO. Registrar estado de la copia de prueba, ruta de archivos y SHA final.

**Entregable:** paquete documental, respaldo técnico y guía operativa, incluidos contratos CMS, catálogo SQ-001..SQ-024 y protocolo de alertas/deploy controlado.

**Aceptación:** mantenimiento posible sin depender de la prueba del duplicado y sin pérdida conocida de datos imprescindibles; Blog y Form Block continúan administrables desde Squarespace tras futuras actualizaciones de código propias (sujeto a pruebas de compatibilidad).

---

## 3. Detalles técnicos comprobados en V4.1

### 3.1 Estructura de HTML y navegación

El `index.html` de V4.1 contiene estas secciones principales reales:

| Área | ID | Observación |
|---|---|---|
| Hero | `observatorio` | Canvas y CTA protegidos. |
| Protea / equipo | `colapso` | Sección 01 del rail. |
| Qué hacemos | `becoming-adaptive` | Sección 02, cuatro etapas internas. |
| IAO | `iao` | Sección 03, no reincorporar EAI. |
| Conferencias | `conferencias` | Sección 04, referencias y carruseles. |
| Actualidad | `actualidad` | Sección 05, actualmente editorial estática. |
| Experiencia | `experiencia` | Sección 06, galerías de organizaciones. |
| Contacto | `contacto-final` | Sección 07, formulario original `mailto:`. |

### 3.2 Scripts originales del documento

- UIkit 3.21.16 desde CDN (CSS, JS e íconos): **auditar necesidad por componente**; evitar cargar el paquete completo en Squarespace si entra en conflicto con funciones nativas.
- `hero-diagnostics.js` — diagnósticos; no trasladar instrumentos de depuración sin necesidad.
- `assets/js/protea.js` — motor del hero.
- `v4-loader.js` — precarga y entrada del hero.
- `assets/js/protea-viva-background.js` — motor del organismo.
- `v4.js` — navegación, revelados, carruseles y formulario heredado.
- CSS: `assets/css/protea.css`, `assets/css/protea-live.css`, `assets/css/protea-consolidacion.css`, `v4.css`, `v4-ui.css`, `v41.css`.

### 3.3 Dependencias y límites de integración

- El motor del hero busca `#protea-canvas` dentro de `#observatorio` y carga varias imágenes por rutas relativas bajo `components/hero/assets/`.
- El motor Protea Viva busca `#protea-viva-canvas`, su contenedor, `#colapso`, `.consolidation-footer` y `.consolidation-grid`. **Esos selectores no existirán automáticamente en bloques Squarespace**: montar la estructura o parametrizar el motor, sin cambiar el aspecto esperado.
- Ambos motores pueden generar bucles de animación: prevenir doble inicialización si Squarespace actualiza el DOM dinámicamente al editar o navegar.
- La home contiene bloques ricos, carruseles UIkit y formularios progresivos: dividir por responsabilidad antes de migrar; no importar JavaScript de navegación y `mailto:` intacto.
- La retícula V4.1 de escritorio usa rail externo + primer quinto organismo/marcadores + cuatro quintos de contenido. El comportamiento móvil debe revisarse en código, no inferirse de capturas de escritorio.
- La implementación Squarespace debe manejar `prefers-reduced-motion`, carga de medios, ausencia de HTML original, rutas HTTPS, CORS y el ciclo de vida del editor.

### 3.4 Contenido editorial que no se debe inventar

- Personas y fotografía del equipo, incluidos retratos ya tratados cromáticamente.
- Referencias de Marcelo Lasagna y testimonios con atribución real.
- Nombres y logotipos de organizaciones.
- Conteos por categoría y atributos del IAO.
- Dirección `contacto@protea.blue` y política de privacidad: **están en el código de V4.1**, pero verificar que continúan siendo vigentes y autorizados antes de activar notificaciones.
- Categorías de Actualidad: **Artículos, Conferencias, Noticias, Entrevistas** (son tarjetas estáticas en la fuente; no asumir que Squarespace ya tiene estas categorías).

## 4. Matriz de progreso inicial

> Work debe copiar esta tabla a su registro operativo y actualizarla después de cada objetivo. La información es el **estado conocido de partida**, no un resultado de auditoría en Squarespace.

| ID | Objetivo | Estado inicial | Dependencia / nota |
|---|---|---|---|
| 01 | Auditar Core | PENDIENTE | Acceso al sitio Core. |
| 02 | Verificar duplicado | REVIEW | **Ya duplicado por usuario; no repetir**. |
| 03 | Verificar vencimiento/avisos | REVIEW | Expira **21-12-2026**, avisos declarados 14/18/20. |
| 04 | Respaldo técnico GitHub | PENDIENTE | Prioridad alta antes del vencimiento. |
| 05 | Plan de restauración | PENDIENTE | Depende de 01, 02 y 04. |
| 06 | Desindexación temporal Core | PENDIENTE | Evaluar indexación previa y riesgo. |
| 07 | Página REVIEW en Core | PENDIENTE | No usar duplicado como desarrollo. |
| 08 | Matriz contenido | PENDIENTE | Fuentes Core y V4.1. |
| 09 | Sistema visual azul | PENDIENTE | CSS V4.1. |
| 10 | Retícula responsive | PENDIENTE | Rail + 1/5 + 4/5. |
| 11 | Arquitectura componentes | PENDIENTE | Delimitar CSS/JS. |
| 12 | Hero | PENDIENTE | Conservar motor y assets. |
| 13 | Protea Viva | PENDIENTE | Motor azul V4.1. |
| 14 | Navegación | PENDIENTE | Anclas y mobile. |
| 15 | Protea / Equipo | PENDIENTE | Retratos y textos reales. |
| 16 | Qué hacemos | PENDIENTE | Cuatro etapas. |
| 17 | IAO | PENDIENTE | Sin esquema EAI. |
| 18 | Conferencias | PENDIENTE | Fotografías, testimonios. |
| 19 | Experiencia | PENDIENTE | Logos y conteos verificables. |
| 20 | Blog Squarespace | PENDIENTE | Colección nativa. |
| 21 | Formulario nativo | PENDIENTE | Prueba de envío real. |
| 22 | QA responsive | PENDIENTE | 390/768/960/1024/1440/1920. |
| 23 | Rendimiento / a11y / seguridad | PENDIENTE | Sin errores críticos. |
| 24 | Comparativa visual | PENDIENTE | Fuente V4.1 vs Squarespace. |
| 25 | Aprobación arte | PENDIENTE | Autorización explícita. |
| 26 | Cambio de portada | BLOQUEADO | Requiere objetivo 25 aprobado. |
| 27 | Reindexación | BLOQUEADO | Solo tras publicación aprobada. |
| 28 | Documentación y cierre | PENDIENTE | Revisar backup antes de 21-12. |

## 5. Formato de evidencia y cierre de cada objetivo

Usar esta ficha para cada objetivo:

```markdown
### OBJETIVO NN — [Título]
- Estado: PENDIENTE | EN CURSO | BLOQUEADO | REVIEW | VALIDADO | APPROVED
- URL / página Squarespace:
- Estado previo / captura:
- Acciones efectivamente ejecutadas:
- Componentes / selectores / archivos cambiados:
- Prueba realizada y resultado:
- Diferencias frente a V4.1:
- Riesgos e impacto global:
- Procedimiento de reversión:
- Commit GitHub (SHA verificado, si aplica):
- Pendientes bloqueantes y no bloqueantes:
- Próximo objetivo ejecutable:
```

**No declarar éxito de:** duplicación, exportación, commit, recepción de correo, desindexación, publicación ni recuperación si no hay evidencia verificable de la operación.

## 6. Entregables de cierre

1. Sitio Core reconstruido con la versión azul Protea V4.1.
2. Copia duplicada inmutable identificada, con URL y fecha de expiración verificadas.
3. Respaldo técnico durable en `NGRR/whycollapse`, con manifiesto y restauración.
4. Hero azul animado y Protea Viva operativos, sin recoloración V4.2.
5. Navegación, rail, responsive y contenido editorial completos.
6. Actualidad conectada al blog administrable en Squarespace.
7. Formulario nativo con recepción y registro real comprobados.
8. Pruebas QA de contenido, accesibilidad, performance, seguridad y responsive.
9. Comparación visual documentada con V4.1.
10. Código encapsulado y versionado; commits verificados.
11. Manual editorial/técnico para el cliente.
12. Procedimiento de rollback.
13. Aprobación explícita para la portada definitiva.
14. Registro de desindexación y su reversión tras publicar.
15. Informe final con estado de los 28 objetivos, incidencias y pendientes.

---

## 7. Instrucción final para Work

**Lee todo este Markdown y ejecútalo como plan maestro V1.4.** Aclaración prioritaria: el Blog y el formulario se **implementan/configuran desde el CMS de Squarespace** y deben seguir operando allí; `whycollapse/ProteaSquarespace/` modifica su **presentación**, nunca el motor de publicación, envío ni almacenamiento. El código no se despliega automáticamente a Core desde GitHub. Comenzar auditando el sitio y verificando la copia existente; no activar Developer Mode sin autorización.  No vuelvas a duplicar el sitio: el duplicado ya existe y caduca el 21 de diciembre de 2026; debes **verificarlo y preservarlo** como respaldo del sitio anterior. Todas las modificaciones se realizan en el sitio Core activo `duck-iguana-m6b2.squarespace.com`, con medidas para evitar pérdida de datos y sin sustituir anticipadamente la portada. El Core debe mantenerse desindexado durante la construcción, previa auditoría del impacto SEO y con un procedimiento documentado para recuperar indexación. La fuente visual obligatoria es `protea_vivo/v4.1/` azul. El blog y el formulario deben ser nativos de Squarespace. Prioriza completar el respaldo técnico antes del vencimiento de la prueba. Trabaja por objetivos; después de cada uno valida, documenta y actualiza el seguimiento. No solicites confirmaciones redundantes. Solo requiere aprobación explícita para pagos, cambios contractuales, dominio/DNS, eliminación irreversible, sustitución de la portada, publicación definitiva y decisiones editoriales/visuales no autorizadas.


---

## 8. Continuidad técnica y mantención del cliente

**Esta sección es parte integral del plan V1.4 y no implica activar tareas de monitoreo ni despliegue.** Las reglas operativas precisas viven en `ProteaSquarespace/docs/` y prevalecen ante resúmenes históricos.

### 8.1. Arquitectura de repositorios y fuente de verdad

- **Repositorio de plantilla Squarespace (solo si se aprueba Developer Mode):** el repositorio Git conectado oficialmente a Squarespace 7.0 Brine/Margot contiene los archivos efectivos `.region`, `template.conf`, JSON-T, `/styles`, `/scripts`, `/assets` y `/collections` que procedan. Hacer `git push` puede publicar cambios en el Core activo. No presumir que es un staging ni sobrescribir un repositorio existente. Confirmar permisos y política de ramas, y registrar la URL exacta.
- **`NGRR/whycollapse` (`main`):** documentación, matriz de contenido, diseños protegidos de `protea_vivo/v4.1/`, fuentes propias bajo `ProteaSquarespace/`, manifiestos y snapshots saneados. Mantener el código que se controla en plantilla espejado mediante un proceso revisado de solo lectura o Pull Request; no realizar sincronización bidireccional automática ni auto-push al Core.
- **Squarespace CMS:** fuente de verdad de páginas, publicaciones, formulario y configuraciones editoriales. No declarar que Git rastrea cambios en el CMS; mantener bitácora de ediciones y evidencias periódicas (sin información personal).

### 8.2. Alertas por categoría

| Código | Cambio / señal | Detección | Salida | Periodicidad propuesta |
|---|---|---|---|---|
| A-CODE | Cambios en CSS/JS/JSON-T de repositorios | Commits, PR, reglas de revisión y GitHub Actions | Notificación de revisión y SHA | Inmediata por evento |
| A-DEPLOY | Estado del sitio y componentes públicos | Pruebas HTTP, recursos críticos, rutas y comprobaciones del navegador | Issue/alerta; nunca deploy automático | Diario / tras cada release |
| A-DOC | Cambios en docs oficiales Squarespace | Suscripción a avisos de developers.squarespace.com y revisión de páginas de referencia, con diffs útiles | Issue etiquetado `plataforma` | Semanal |
| A-CMS | Cambios en páginas, artículos, navegación o ajustes hechos en el panel | Bitácora editorial + auditoría de URLs y snapshots públicos; revisión directa del editor con permiso | Registro de diferencias; seguimiento | Semanal o mensual |
| A-BILL | Suscripción, vencimiento, dominio, certificados y servicios de terceros | Fechas verificadas en los paneles + recordatorios | Avisos de calendario | 30/7/1 días previos |
| A-GIT | Advertencia oficial por períodos de 60 días sin `push` en Developer Mode | Auditoría de último push y estado de conexión | Aviso para revisión **manual** | Mensual |

**Límites de monitoreo:** las páginas de documentación pueden cambiar su HTML sin cambio técnico relevante; normalizar el contenido y generar revisión humana para evitar falsos positivos. Sin API de administración de contenido documentada para este fin, no prometer detección inmediata de todos los cambios en Squarespace. Los controles del sitio público no pueden inspeccionar páginas privadas ni ajustes administrativos. No usar scraping autenticado frágil o APIs internas no documentadas para simular esa capacidad.

### 8.3. Control de despliegue

1. Abrir issue de cambio con objetivo, alcance, riesgo y evidencia anterior.
2. Crear rama de trabajo y Pull Request; revisar exclusivamente los archivos afectados.
3. Ejecutar comprobaciones de sintaxis, integridad de recursos y regresión visual con checklist.
4. Aprobar cambio por responsable técnico y, para modificaciones de dirección de arte, por el propietario.
5. Registrar versión, SHA, fecha, responsables y plan de reversión.
6. **Desplegar a Squarespace solo mediante acción manual autorizada** al repositorio conectado; verificar resultado en el Core.
7. Conservar un release y snapshot de la versión anterior y comprobar el envío de formularios cuando sean afectados.

Nunca conectar automáticamente `whycollapse/main` a la publicación en vivo; la sincronización del repositorio de plantilla debe tener revisión y aprobación. Desactivar Developer Mode no es un método seguro de rollback.

### 8.4. Documentación que debe mantener el servicio

- `MANIFIESTO_SQUARESPACE.md`: plan, plantilla, versión, dominio y dependencias, sin claves.
- `INVENTARIO_COMPONENTES.md`: qué se edita en CMS y qué mediante código.
- `BITACORA_CORE.md`: fechas, cambios editoriales, cambios técnicos, autor y evidencia.
- `RELEASES.md`: versión, commit, incidencia, pruebas y reversión.
- `RUNBOOK.md`: procedimientos para fallas de hero, canvas, Ajax, blog, formulario, indexación y restauración.
- `ALERTAS.md`: fuentes, frecuencia, responsables, último resultado y umbrales.
- `MANTENCION_CLIENTE.md`: alcance, servicio y exclusiones.

Las bitácoras y capturas del panel deben omitir respuestas de formularios, claves, tokens y otros datos personales. Un GitHub público no es una bóveda de credenciales ni respaldo íntegro de Squarespace.

### 8.5. Oferta de mantención al cliente

**Servicio base mensual:** revisión de salud de web y dominio, controles de navegación y formularios, inspección de fallos de CSS/JS, seguimiento de avisos de Squarespace/GitHub, respaldos técnicos y un informe mensual con hallazgos, cambios y recomendaciones. Correcciones menores solo dentro de bolsa de horas expresamente contratada.

**Servicio evolutivo:** base + revisión quincenal, correcciones de compatibilidad de Brine/Margot, ajustes de diseño, nuevas tarjetas/secciones con alcance autorizado, mejoras de rendimiento y acompañamiento editorial. Horas y respuesta a incidentes se pactan por escrito.

**Intervenciones extraordinarias:** rediseños mayores, migración 7.0→7.1, nuevos sistemas, reconstrucción tras pérdida de datos, integraciones de terceros y incidentes complejos se presupuestan fuera del abono.

El contrato debe indicar propiedad y accesos al código, frecuencia de respaldo, horas incluidas, ventanas de soporte, tiempos de **primera respuesta** por severidad (no promesas de resolución), límites de responsabilidad, confidencialidad, dependencia de Squarespace, autorizaciones de despliegue y condiciones de salida/traspaso. Squarespace no ofrece soporte para reparar código personalizado, por lo que debe existir asignación de responsabilidad técnica.

### 8.6. Criterios de aceptación de este addendum

- Registro de repositorio conectado **solo cuando exista y esté autorizado**; no inferir su URL.
- Inventario de fuentes y responsables de alertas, cada una con prueba documentada.
- GitHub Actions u otra automatización: solo activar después de validar permisos, destinatarios, frecuencia y coste, y probar una ejecución manual; el monitoreo no puede hacer `git push` a producción.
- Dos ensayos de restauración localizados (ej. CSS y JS) documentados sin desactivar Developer Mode.
- Informe mensual prototipo listo para compartir con el cliente.
- OBJETIVO 28 ampliado: transferencia operativa, monitoreo y mantención mensual; no inferir APPROVED hasta aceptación del cliente.

**Fuentes para mantenimiento:** https://developers.squarespace.com/quick-start · https://support.squarespace.com/hc/en-us/articles/206545717-Squarespace-Developer-Platform-FAQ · https://docs.github.com/en/actions/concepts/workflows-and-actions/notifications-for-workflow-runs · https://developers.squarespace.com/ .