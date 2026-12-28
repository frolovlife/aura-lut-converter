# Historial de versiones

## v2.1

### Novedades
* **Canalización de procesamiento en flujo con bajo consumo de memoria.** Las LUT 1D ya no se expanden en pesados arreglos 3D al importar: en memoria solo se conserva la curva 1D original, que se renderiza directamente en la GPU del monitor y se convierte en cuadrícula 3D archivo por archivo al exportar. Las tablas 3D pesadas (superiores a 65³, incluidos Hald CLUT Level 12/16 y .CUBE 256³) liberan la RAM tras la verificación inicial y se cargan bajo demanda (con caché para los 2 últimos archivos y un micro-retardo al desplazarse rápido con el teclado). El modo en flujo ralentiza ligeramente la conversión y la apertura de tablas grandes en el monitor, pero ahorra enorme cantidad de RAM, permitiendo mantener cientos de archivos pesados en cola sin afectar a DaVinci Resolve, Photoshop u otros programas exigentes.
* **Indicador de carga de LUT pesadas en el monitor.** Al abrir tablas de gran tamaño, el área de vista previa (incluidos el divisor y el tirador) se atenúa suavemente con un indicador central de espera, y tanto el botón como los atajos de captura de pantalla se bloquean temporalmente hasta que el fotograma esté listo.

* **Advertencia al importar archivos ZIP grandes.** Al intentar cargar un archivo de más de 200&nbsp;MB, el programa avisa de antemano sobre el riesgo de agotar la memoria asignada al navegador durante la descompresión y solicita confirmación antes de abrirlo.
### Cambios
* **Renderizado completo en GPU en el monitor.** La aceleración por hardware WebGL2 abarca ahora no solo el motor principal de vista previa, sino también todo el generador procedimental de cartas de prueba.
* **Soporte adaptativo para imágenes 4K y pantallas HiDPI.** El límite de resolución de las fotos del usuario en el monitor se amplía a 3840 px (4K), y la resolución de las cartas de prueba se adapta automáticamente a la densidad de píxeles de la pantalla.

### Correcciones
* **Importación de .CMS (FilmLight Nucoda).** Se corrigió un error en la detección de cabecera que rechazaba archivos .cms válidos como no compatibles.
* **Falsas advertencias en LUT 1D.** Se calibró el detector de discontinuidades para curvas 1D logarítmicas y fílmicas con pendiente inicial pronunciada.
* **Pulido de la interfaz.** Las filas de archivos en la cola ahora se extienden de forma simétrica cuando no hay barra de desplazamiento y se ajustan limpiamente cuando aparece.

## v2.0

Gran actualización arquitectónica: **Aura LUT Converter** evoluciona de una utilidad sencilla a una herramienta de estudio completa para el trabajo del color, el análisis de tablas y el control visual.

* **Interfaz de estudio de tres paneles.** El espacio de trabajo se reorganiza según la lógica de los sistemas de etalonaje: generador de tablas de referencia y conversor a la izquierda, gran monitor visual en el centro y galería de cartas de prueba y fotografías a la derecha.
* **Nuevos formatos, perfiles de color y archivos comprimidos.** Se añade importación y exportación en **.CSP** (con soporte de curvas 1D Pre-LUT), **perfiles XMP** para Adobe Lightroom y Camera Raw, perfiles **.ICC** / **.ICM** y paquetes **.COSTYLEPACK** para Capture One, además de extracción automática de **archivos ZIP** al importar.
* **Soporte ampliado de LUT 1D.** Importación de tablas 1D profesionales de estudio: **Sony F5LT**, **LUT16**, **Autodesk Lustre** (planar e entrelazado), **Truelight Cube**, **Digital Vision Nucoda**, además de **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.ALUT**, **.DAT** y **.TXT**.
* **Control flexible del rango dinámico.** Conservación del rango HDR extendido sin recorte (para **.CUBE** y **.CSP**), compresión suave en los límites del rango (*Soft Knee*) y opción de excluir las curvas 1D de entrada al importar **.CSP**.
* **Motor GPU por hardware para el monitor visual.** El renderizado de la vista previa pasa íntegramente a **WebGL2** con texturas 3D por hardware y cálculos en coma flotante, multiplicando la velocidad con altas resoluciones y mallas densas.
* **Nuevas opciones de visualización.** Se añade una carta de prueba de neón y alta saturación, y guardado configurable de capturas en **JPG / PNG** con ajuste de calidad.
* **Mayor precisión en el diagnóstico.** Se han perfeccionado los algoritmos de análisis de LUT para detectar defectos y anomalías con mayor exactitud.
* **Menú de ajustes unificado.** Todos los parámetros de funcionamiento, gama de color, capturas, procesamiento matemático y registros de depuración se reúnen en el menú principal con guardado flexible de opciones.
* **Cola de archivos más funcional.** Reordenación mediante arrastrar y soltar, selección múltiple flexible y telemetría de estado renovada.
* **Control avanzado con el teclado.** Atajos ampliados para navegar por la cola y la galería, alternar modos del monitor, guardar capturas y desplazar la documentación.
* **Documentación renovada.** La ayuda integrada se ha reescrito, ampliado y adaptado por completo a la nueva arquitectura en los 20 idiomas.
* **Identidad visual y logotipo actualizados.** El logotipo se ha rediseñado bajo los principios del minimalismo y el funcionalismo puro, donde la forma sigue estrictamente a la función: un cubo limpio con flechas direccionales transmite con precisión la esencia de la conversión de LUT y la transformación del color.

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
