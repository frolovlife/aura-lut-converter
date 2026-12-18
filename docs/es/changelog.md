# Historial de versiones

## v1.2

### Novedades
* Se añadió un control deslizante fluido de intensidad LUT (0%–100%) en el panel de vista previa con aceleración por hardware y restablecimiento al 100% con doble clic en la etiqueta o el porcentaje.
* Se añadió el botón **Quitar defectuosos** en la cabecera de la cola para limpiar con un clic los archivos con errores, omitidos y advertencias de diagnóstico.
* Se añadieron nuevos atajos de teclado para la selección en la cola de archivos: seleccionar todo, deseleccionar todo, invertir selección, alternar el elemento activo y alternar desplazándose arriba/abajo (todos los atajos figuran en la guía rápida).
* Se añadió la guía breve **Vista general de la interfaz y los módulos** en la sección **Ayuda** en los 20 idiomas.
* Se añadió una notificación automática al lanzarse una nueva versión con acceso rápido al historial de versiones.

### Cambios
* El número de versión actual ahora se muestra junto al título principal en la cabecera.
* El número de versión utilizado para crear los archivos se incrusta en los comentarios de cabecera de los archivos .CUBE y .3DL exportados. Esto ayuda a diagnosticar más rápido posibles errores de conversión si se detectan.
* Se rediseñó la guía rápida **Atajos** en un diseño modular de dos columnas con iconos de acciones del ratón y símbolos de teclas de macOS.
* Se trasladó el encendido/apagado de la vista previa a <kbd>0</kbd> y se añadió <kbd>\</kbd> como alias de atajo para el modo de vista dividida.
* Se mejoró el diseño y el fondo del cuadro de diálogo de confirmación de eliminación.
* Se refactorizó la gestión de la cola de archivos, el diálogo de confirmación y el renderizado de la vista previa en módulos limpios e independientes con actualización instantánea de la selección.

### Correcciones
* Los atajos de modo de vista previa (<kbd>/</kbd>, <kbd>\</kbd>, <kbd>+</kbd>, <kbd>-</kbd>) ahora funcionan de forma fiable en el teclado principal con cualquier distribución.
* Se corrigió el anclaje de la selección de rango al usar <kbd>Shift</kbd> + Clic en la cola de archivos.
* Se unificaron los tamaños de los iconos de información y ayuda en toda la interfaz y la documentación.

## v1.1

### Novedades
* Permite seleccionar archivos no válidos o que no sean LUT en la cola (mediante clic o navegación por teclado) para eliminarlos rápidamente con <kbd>Delete</kbd> / <kbd>Backspace</kbd>.
* Permite seleccionar varios archivos en la cola mediante <kbd>Ins</kbd>, ratón y teclas modificadoras con un contador de selección y un diálogo de confirmación personalizado (todos los atajos figuran en la guía rápida).
* Muestra una insignia de error centrada sobre el área de vista previa cuando se selecciona un archivo no válido.
* Se añadieron botones de cambio rápido de modo de vista (Vista dividida, Con LUT, Sin LUT) junto al selector de cartas de prueba.

### Cambios
* Se sustituyó MPLUSRounded1c por la fuente variable Noto Sans JP y se unificó la nomenclatura de fuentes CJK en los estilos de la documentación.
* Se acortaron los mensajes de validación de archivos y errores de formato en los 20 idiomas.
* Se reasignaron <kbd>PgUp</kbd>, <kbd>PgDn</kbd>, <kbd>Home</kbd> y <kbd>End</kbd> a la navegación de la cola y se movieron los modos de vista previa a <kbd>/</kbd>, <kbd>+</kbd> y <kbd>-</kbd>.
* Se redibujaron las ilustraciones mascota del área de vista previa.
* Se reordenaron las insignias de cabecera en los archivos README.

### Correcciones
* Se evitó que los mensajes de error largos se dividieran en dos líneas y se superpusieran con los iconos en la cola de archivos.
* Se alineó la sangría izquierda de listas ordenadas, desordenadas y listas de tareas dentro de los desplegables de la documentación.
* Se suavizó el desplazamiento de la cola de archivos sin recortar el borde del elemento activo durante la navegación por teclado.

## v1.0

Primer lanzamiento público de **Aura LUT Converter** — una aplicación web independiente y sin dependencias externas para generar, convertir, inspeccionar y previsualizar LUT 3D y 1D localmente en el navegador.

### Aspectos destacados
* **Generador de referencias:** plantillas PNG de 16 bits sin pérdida Hald CLUT (niveles 4–16) y OBS CLUT (distribución en mosaico 8×8).
* **Importación y exportación multiformato:** compatibilidad total con .CUBE, .3DL (con tabla shaper de 10 bits), .VLT (Panasonic VariCam / Lumix con nombres de archivo automáticos 8.3), LUT 1D (.1DLUT, .1DL, .ILUT, .LUT) e imágenes PNG / TIFF de 8/16 bits Hald y OBS CLUT.
* **Interpolación 3D de alta precisión:** interpolación tetraédrica en tamaños de malla personalizados (17³, 25³, 32³, 33³, 64³, 65³ o 1:1).
* **Diagnóstico inteligente de LUT:** detección automática de tablas neutras (identity), grano o ruido, halos de enfoque e irregularidades espaciales (viñeteado y degradados).
* **Vista previa Antes / Después en tiempo real:** cortina interactiva, compatibilidad con sRGB y Display P3, 8 cartas de prueba procedimentales y carga de fotos del usuario.
* **20 idiomas y documentación sin conexión:** localización completa de la interfaz, la documentación integrada y los archivos README.
