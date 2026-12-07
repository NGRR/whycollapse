# Protocolo de entrega y rollback de ProteaSquarespace

**DESPLIEGUE DESHABILITADO HASTA AUTORIZACIÓN.**

El código editado en `whycollapse/ProteaSquarespace` es el origen de cambios; el CMS de Squarespace sigue siendo la fuente de contenido.

## Modo A: recursos externos sin Developer Mode

1. Preparar componente en `src/`, revisar en PR, pruebas visuales/funcionales.
2. Construir release con rutas inmutables `releases/X.Y.Z/`, verificar que GitHub Pages sirve HTML/CSS/JS correctamente bajo HTTPS.
3. Confirmar snippet inicial de montaje e impacto por página.
4. Autorizar, actualizar referencias de release en Squarespace y guardar.
5. Verificar home, artículo nuevo del blog, formulario nativo, Ajax, móvil, consola, SEO.
6. Rollback: volver a la referencia anterior de release, sin cambiar contenidos CMS.

## Modo B: template Git oficial Squarespace 7.0 (condicional)

1. Activar Developer Mode únicamente tras autorización e inventario del Core.
2. Clonar repositorio de template y guardar su SHA/fingerprint; nunca asumir que `whycollapse/main` es el Git del template.
3. Portar **solo** archivos autorizados; excluir `template.conf`, `collections/`, `site.region` y campos CMS sin orden específica.
4. Revisar diff y QA; autorizar un `git push` manual a la rama/remoto real de Squarespace.
5. Comprobar sitio y registrar SHA template + SHA origen.
6. Rollback: nuevo commit que restablezca archivos previos + push validado; **nunca** desconectar Developer Mode para revertir.

**No ejecutar copias recursivas con borrado, no usar force push ni auto deploy a producción.**

Los bloques de formulario y los artículos se editan desde Squarespace; Git no es un backend de publicación de contenidos.

Estado: no hay ningún repositorio de plantilla Squarespace conectado o verificado mediante esta documentación.

