# Vista general de la interfaz y los módulos

La ventana de **Aura LUT Converter** se divide en una barra superior con el menú principal y tres módulos de trabajo que cubren todo el flujo: desde generar una plantilla Hald CLUT hasta la conversión por lotes y la inspección visual.

## 1. Menú principal

* **Gama de color (`sRGB` / `Display P3`)** — selector del perfil de color del área de vista previa.
* **Atajos** — guía rápida de atajos de teclado.
* **Ayuda** — guías paso a paso, fichas para editores de fotos, referencia de formatos y preguntas frecuentes.
* **Acerca de** — capacidades del programa, lista completa de funciones e información de versión.
* **Idioma** — selector de idioma de la interfaz y la documentación.

## 2. Generador Identity Hald CLUT

El módulo en la parte superior izquierda crea una carta neutra de referencia sin corrección de color (PNG de 16 bits sin pérdida) para capturar ajustes desde cualquier editor:

* **Level 4–16** — genera un Hald CLUT cuadrado equivalente a una malla 3D de **16³** a **256³**.
* **OBS CLUT (64³)** — crea un Hald CLUT con estructura en mosaico para OBS Studio y XSplit.

## 3. Conversor de LUT por lotes

El módulo principal de la columna izquierda para decodificar, validar y convertir archivos mediante interpolación tetraédrica:

* **Filtro de Hald de entrada** — descarta Hald CLUT rasterizados de dimensiones no deseadas antes de convertir (`Auto` permite convertir todos los tamaños compatibles).
* **Formato LUT de salida** — formato de LUT al exportar. Se pueden elegir varias opciones a la vez.
* **Tamaño de malla de salida** — define la densidad del cubo 3D final (`Auto` conserva la dimensión original, `.VLT` se fija en **17³**, `OBS CLUT` en **64³**).
* **Cola de archivos importados** — admite arrastrar y soltar, selección múltiple y eliminación de archivos de la cola. Resalta los archivos descartados y advierte sobre posibles problemas.

## 4. Vista previa de LUT

Módulo interactivo en la columna derecha para revisar al instante la LUT seleccionada en la cola:

* **Ventana de vista previa** — tiene tres modos: con cortina (por defecto), con LUT y sin LUT.
* **Intensidad de LUT (0%–100%)** — ajusta suavemente la fuerza de la LUT aplicada. Hacer doble clic en la etiqueta o el porcentaje restablece el control al 100%.
* **Controles de vista** — botón para activar y desactivar la vista previa y selector de modos.
* **Cartas de prueba y fotos** — cartas de calibración integradas y tus fotos cargadas.

<br>

> [!NOTE]
> Pase el cursor sobre los iconos <span data-icon="info"></span> y <span data-icon="help"></span> junto a los controles de la interfaz para ver sugerencias detalladas sobre su funcionamiento.
