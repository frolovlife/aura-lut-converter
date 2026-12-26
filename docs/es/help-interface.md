# Inicio rápido y vista general de la interfaz

## Inicio rápido

Si solo necesitas convertir uno o varios LUT sin configuraciones adicionales:

1. **Añade archivos** — arrastra los LUT deseados (o una carpeta entera / archivo ZIP) directamente al área de importación del panel izquierdo, o haz clic en ella para seleccionarlos manualmente.
2. **Elige el formato de salida** — marca en la lista el formato que necesites (por ejemplo, **.CUBE**, **.3DL**, **.XMP**, **.COSTYLEPACK** u **OBS CLUT**).
3. **Haz clic en «Convertir»** — el programa comprobará si hay errores en los LUT, realizará el cálculo según la malla elegida y te ofrecerá guardar el archivo final o un archivo ZIP estructurado.

Si quieres crear tu propio LUT desde cero, ajustar con precisión los parámetros de conversión o seleccionar visualmente los mejores LUT en cartas de calibración y tus propias fotos, a continuación encontrarás un resumen de todos los módulos del programa.

---

## Vista general de los módulos del programa

La ventana de **Aura LUT Converter** está dividida en una barra superior con el menú principal y tres paneles con cuatro módulos de trabajo que cubren todo el ciclo de trabajo con el color.

### 1. Menú principal

* **Atajos de teclado** — guía rápida completa con las combinaciones de teclas para tu sistema operativo.
* **Ajustes** — selección del espacio de color de visualización (**sRGB** / **Display P3**), visibilidad de módulos, comportamiento de la cola y notificaciones, formato y calidad de capturas de pantalla, guardado de ajustes y fotos cargadas entre sesiones, y parámetros de diagnóstico de LUT.
* **Ayuda** — guías paso a paso, chuletas para editores de fotos, especificaciones técnicas y preguntas frecuentes con sus respuestas.
* **Acerca de** — breve descripción de funciones, historial de versiones e información sobre el autor.
* **Idioma** — cambio instantáneo del idioma de la interfaz y la documentación (20 idiomas).

### 2. Generador de Identity Hald CLUT

Este módulo situado en la parte superior del panel izquierdo (se puede desactivar en los [ajustes](help-settings.md)) crea una tabla neutra de referencia sin gradación de color (**PNG** de 16 bits sin pérdidas) para capturar el ajuste de color desde cualquier editor:

* **Level 4–16** — genera un **Hald CLUT** cuadrado equivalente a una malla 3D de **16³** a **256³**.
* **OBS CLUT (64³)** — crea un **Hald CLUT** en mosaico (8×8 mosaicos, 512×512 px) para OBS Studio y XSplit.

### 3. Conversor

Módulo principal en el panel izquierdo para decodificar, verificar y remuestrear archivos mediante interpolación 3D tetraédrica:

* **Área de importación y cola de archivos** — admite archivos individuales, carpetas enteras y archivos ZIP mediante arrastrar y soltar o desde el explorador, descartando duplicados automáticamente. Incluye herramientas de selección masiva, inversión, ordenación y limpieza, analiza cada LUT y avisa sobre archivos vacíos (identity), ruido, enfoque, discontinuidades en las curvas o viñeteado.
* **Formato LUT de salida** — formato de exportación. Puedes elegir varios formatos a la vez: el programa organizará los resultados en subcarpetas dentro de un único archivo ZIP.
* **Tamaño de malla de salida** — define la densidad del cubo 3D final («1:1» conserva la densidad original, para **.VLT** se fija en **17³** y para **OBS CLUT** en **64³**).

### 4. Monitor visual

Módulo interactivo en el panel central para la comprobación visual instantánea del LUT seleccionado en la cola:

* **Ventana de visualización** — desactivada por defecto; al activarla, funciona en tres modos: **«Cortina»** (vista dividida con cortina), **«LUT»** y **«Original»**.
* **Controles de vista** — activación y desactivación de la vista y selector de modos de visualización.
* **Intensidad de LUT (0–100%)** — regula suavemente la fuerza de aplicación del LUT. Hacer doble clic en la etiqueta o en el valor porcentual restablece el deslizador al 100%.
* **Navegación de galería y captura** — botones «Anterior» y «Siguiente» para pasar las cartas de calibración y fotos de la galería, además de un botón para guardar rápidamente una captura comparativa.

### 5. Galería de cartas de calibración y fotos

Módulo en el panel derecho para elegir la imagen sobre la que se evalúa el funcionamiento del LUT:

* **Cartas de calibración** — 9 cartas integradas para evaluar tonos de piel, suavidad de degradados y recorte en altas luces y sombras, con notas explicativas detalladas para cada carta.
* **Fotos personalizadas** — posibilidad de cargar hasta 15 fotografías propias para probar los LUT en tomas reales y, si lo deseas, conservarlas entre sesiones.

Cada miniatura de la galería tiene su propio interruptor que controla su participación en la navegación secuencial. Cuando está activado, la carta o fotografía participa al desplazarse con las flechas <kbd>←</kbd> / <kbd>→</kbd> del teclado y los botones «Anterior» / «Siguiente» situados debajo de la ventana de visualización.

Si desactivas las miniaturas que no necesitas, no se eliminan de la galería, sino que se omiten al pasar de una a otra: así puedes reunir un conjunto breve de trabajo con dos o tres tomas o cartas adecuadas y alternar rápidamente solo entre ellas.

Además, en los encabezados de las subsecciones «Cartas» y «Mis fotos» hay interruptores generales que permiten desactivar con un clic todas las cartas o todas las fotos cargadas (siempre que quede al menos un elemento activo en la subsección vecina) y volver a activar de una vez todas las cartas o fotos que estaban activadas antes de apagarlas.
<br>

> [!NOTE]
> Pasa el cursor sobre los iconos <span data-icon="tipInfo"></span> y <span data-icon="tipHelp"></span> junto a los elementos de la interfaz para ver descripciones detalladas sobre su funcionamiento.
