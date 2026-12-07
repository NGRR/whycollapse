# Contratos de integración: no interferir con la administración de Squarespace

## Fronteras de propiedad

| Capa | Dueño operativo | Permitido | Prohibido por defecto |
|---|---|---|---|
| Plantilla / presentación | ProteaSquarespace, si se aprueba | Estilos y componentes delimitados | Sustituir el render del CMS |
| Blog | Squarespace CMS | Estilizar las tarjetas y enlazar contenido de la colección vigente | Publicar artículos duplicados en HTML, alterar slugs o reemplazar colección sin autorización |
| Formulario | Squarespace Form Block | Estilos CSS seguros, validación visual accesible | Interceptar `submit`, falsificar éxito, acceder a endpoints internos o almacenar respuestas en GitHub |
| Páginas y editor | Squarespace | Bloques nativos, componentes insertados acotados | Eliminar `data-content-field`/`squarespace.main-content` o campos de bloque |
| Navegación | Squarespace + rail Protea | Rail espejo que resuelve anclas reales | Romper el menú CMS o cambiar orden de navegación global sin autorización |
| Datos y credenciales | Cliente / Squarespace | Inventario redactado y controles mínimos | Secrets, tokens, cookies, capturas sensibles y datos de contactos en repositorio público |

## Garantías funcionales mínimas

1. **Blog:** conservar colección sistema `blog` cuando se use; Squarespace mantiene su código de sistema. Una personalización de `.list`/`.item` solo cambia el render, no reemplaza el editor; requiere prueba de edición y URLs.
2. **Formulario:** mantener el bloque nativo real y sus destinos. No asumir que modificar estilos implica preservar la entrega: ejecutar un envío de prueba con cuenta autorizada y comprobar recepción.
3. **Campos abiertos:** en Developer Mode preservar las regiones CMS, `data-content-field="main-content"`, `{squarespace.main-content}` y los IDs de `squarespace:block-field` existentes. Evitar cambios de `lock-layout` sin plan de contenido.
4. **Ajax Brine:** init/destroy de canvas y observadores sin listener duplicado; probar navegación entre blog, home y formulario como visitante no autenticado.
5. **Migración de plantilla:** antes de cambiar Margot u otra plantilla, comparar soporte de Index, navegación, pie y edición de contenido. Preview no es un staging perfecto.
6. **Versiones:** los cambios de contenido del panel se registran en bitácora; no aparecen automáticamente en Git.

## Criterio para un bloqueo

Si la solución exige tocar un archivo CMS protegido, abrir una orden de cambio con prueba A/B, alcance exacto, impacto sobre blog/formulario y aprobación explícita antes de editar.

