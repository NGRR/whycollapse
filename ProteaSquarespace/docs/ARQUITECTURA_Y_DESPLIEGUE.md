# Arquitectura de código y despliegue sin perder el CMS

**Decisión:** desarrollar en `whycollapse/ProteaSquarespace` y conservar en Squarespace la administración nativa de blog, formulario, contactos y configuraciones del editor. No confundir GitHub Pages con una conexión oficial de plantilla.

## 1. Dos modos posibles — escoger solo después de auditoría y pruebas

| Modo | Qué se controla en Git | Conserva actualizaciones de plantilla Squarespace | Riesgos |
|---|---|---|---|
| **A — Brine/Margot 7.0 sin Developer Mode (preferido inicialmente)** | CSS/JS/assets propios, alojados en GitHub Pages; un adaptador y las inserciones autorizadas en Squarespace | **Sí**, mientras la plantilla nativa mantenga soporte; el código propio debe seguirse probando | No acceso a `site.region`, dependencias del DOM y bloques del editor |
| **B — Brine/Margot 7.0 con Developer Mode** | Archivos de plantilla (regiones, estilos, scripts, JSON-T) en el Git conectado a Squarespace, más componentes propios en whycollapse | **No**, se congela el fork de la plantilla; siguen actualizaciones generales de plataforma | Un push puede afectar el sitio vivo; desconectar no es un rollback seguro |

**No conectar o desplegar automáticamente.** La única autorización actual es redactar la arquitectura y los eventos de mantenimiento.

### Modo A: flujo de preferencia

`whycollapse/ProteaSquarespace/src` → revisión/QA → versión fijada en `releases/X.Y.Z/` → GitHub Pages HTTPS → actualización **manual y auditada** de referencias a la versión en Code Injection o bloques HTML autorizados de Squarespace → prueba → registro de release.

- La página de inicio, textos, artículos y formulario siguen editables desde el CMS.
- Usar CSS encapsulado y JS con montaje/desmontaje idempotente; no depender de clases internas no documentadas sin una prueba de compatibilidad.
- Las URL de assets en producción deben contener un identificador de versión **real**, preferentemente ruta `releases/X.Y.Z/`; no confiar en `?v=` sobre un archivo mutable como garantía de rollback.
- Si Code Injection no basta para el hero o la navegación, documentar el bloqueador y evaluar Modo B.
- Publicar archivos bajo GitHub Pages sin convertir el repositorio público en depósito de secretos, datos de formulario ni activos con licencia restringida.

### Modo B: solo si se aprueba Developer Mode

Squarespace genera una copia de la plantilla 7.0 y un repositorio Git asociado al sitio. Obtener primero la URL real y clonar el código, sin asumir que una subcarpeta de whycollapse se sincroniza automáticamente. El repositorio de destino puede ser diferente.

`whycollapse/ProteaSquarespace/src` → cambios revisados y comparados con plantilla clonada → sincronización **selectiva** de solo los archivos autorizados → revisión de diferencias y controles → aprobación explícita → `git push` manual hacia el repositorio asociado a Squarespace → smoke tests → registro de SHA y rollback por nuevo commit correctivo.

**Lista de exclusión por defecto:**
- `template.conf` y configuración de `systemCollections`.
- `collections/`, en especial `blog.list`, `blog.item` y `blog.conf`, salvo cambio de presentación expresamente aprobado.
- Regiones/`site.region`, `navigation.block`, `data-content-field`, `squarespace.main-content` y `squarespace:block-field`.
- Código interno de Squarespace, formularios, Contacts, datos de usuarios y configuración del panel.
- Recursos ajenos a Protea y cualquier archivo no identificado.

La primera instalación de un hook de página o de una región necesitará revisión individual porque puede afectar la edición nativa. No usar un `rsync --delete`, ni despliegues con force push, ni sincronización de directorios completos sin comparación.

## 2. ¿Cambiar a una plantilla limpia?

**Sí es posible probar otra plantilla en 7.0 antes de activar Developer Mode**, incluida una opción de estética mínima. Squarespace también documenta una **Developer Base Template** de marcado y estilos mínimos. Pero una plantilla limpia **no garantiza compatibilidad futura**.

- Base Template + Developer Mode = más control propio, menos prestaciones y mantenimiento automático de plantilla. La base también queda congelada al activar Developer Mode.
- Otra plantilla 7.0 nativa = sigue recibiendo sus actualizaciones específicas mientras no se active Developer Mode, pero puede cambiar semántica de páginas Index, navegación, cabecera y bloques. La vista previa no aísla todos los cambios de contenido.
- Migración 7.0→7.1 = camino estratégico distinto, con plataforma moderna, sin Developer Mode clásico y proceso **irreversible** tras publicarse. No ejecutarlo dentro de esta migración sin proyecto y autorización independientes.

**Recomendación provisional:** conservar Brine/Margot como base actual mientras se prueba el Modo A. Cambiar de plantilla solo si una incompatibilidad demostrada impide reproducir Protea o si existe una mejora verificable de mantenibilidad; antes, comparar las páginas Index, blog, formularios, CSS y propiedades de navegación. El duplicado de respaldo no se modifica.

## 3. Contratos de aceptación para desplegar

- Comparar con V4.1 azul, no V4.2; el EAI retirado no reaparece.
- Hero canvas, Protea Viva, rail y navegación funcionando con Ajax activo/desactivado según el modo elegido.
- Una nueva entrada del blog aparece mediante la colección existente; su edición sigue disponible en Squarespace.
- Form Block realiza un envío real, conserva notificaciones y registro y no usa `mailto` como sustituto.
- No hay scripts duplicados, cambios en SEO/robots ni efectos colaterales en otras páginas.
- Validar escritorio, móvil, caché y recuperación a la versión anterior.
- Registrar alcance, SHA origen, versión destino, comprobaciones, responsable y reversión.

## 4. Fuentes oficiales consultadas (2026-12-07)

- https://developers.squarespace.com/quick-start/
- https://developers.squarespace.com/beginner-tutorial
- https://developers.squarespace.com/collections
- https://developers.squarespace.com/open-block-field
- https://support.squarespace.com/hc/en-us/articles/206545717-Squarespace-Developer-Platform-FAQ
- https://support.squarespace.com/hc/en-us/articles/205815598-Switching-templates-in-version-7-0
- https://support.squarespace.com/hc/en-us/articles/360038270572-Move-from-version-7-0-to-version-7-1-using-the-update-tool

