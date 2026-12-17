# Vista general de la interfaz y los módulos

La ventana de **Aura LUT Converter** se divide en una barra superior con el menú principal y tres módulos de trabajo que cubren todo el flujo: desde generar una plantilla Identity Hald CLUT hasta la conversión por lotes y la inspección visual.

## 1. Menú principal

* **Gama de color (`sRGB` / `Display P3`)** — cambia el perfil de color del área de vista previa (`Display P3` está activo en monitores y navegadores compatibles con gama amplia).
* **Atajos** — abre una guía rápida de atajos de teclado y acciones de ratón para la cola, la vista previa y la documentación.
* **Ayuda** — guías paso a paso, fichas para editores de fotos, referencia de formatos y preguntas frecuentes.
* **Acerca de** — capacidades del programa, lista completa de funciones e información de versión.
* **Idioma** — cambio instantáneo de la interfaz y toda la documentación entre 20 idiomas.

## 2. Generador Identity Hald CLUT

El módulo en la parte superior izquierda crea una carta neutra de referencia sin corrección de color (PNG de 16 bits sin pérdida) para capturar ajustes desde cualquier editor:

* **Level 4–16** — genera un Hald CLUT cuadrado equivalente a una malla 3D de **16³** a **256³** (el equilibrio óptimo entre velocidad y precisión es **Level 8**, **64³**).
* **OBS CLUT (64³)** — crea una tabla cuadrada de **512×512 px** con estructura en mosaico lista para el filtro **Aplicar LUT** en OBS Studio.

## 3. Conversor de LUT por lotes

El módulo principal de la columna izquierda para decodificar, validar y convertir archivos mediante interpolación tetraédrica:

* **Filtro de tamaño de entrada** — descarta Hald CLUT rasterizados de dimensiones no deseadas antes de convertir (`Auto` permite convertir todos los tamaños compatibles).
* **Formatos de salida** — selección múltiple de `.CUBE`, `.3DL`, `.VLT` y `OBS CLUT`. Si se eligen varios formatos a la vez, el archivo ZIP resultante los organiza en carpetas separadas.
* **Tamaño de malla de salida** — define la densidad del cubo 3D final (`Auto` conserva la dimensión original; `.VLT` se fija en **17³** y `OBS CLUT` en **64³**).
* **Cola de archivos** — admite arrastrar y soltar, selección múltiple y eliminación de archivos (todos los atajos de teclado y ratón están en la guía rápida del menú principal).
* **Diagnóstico y limpieza** — resalta automáticamente los archivos no válidos y advierte sobre posibles problemas (LUT vacía sin cambios, recorte de rango, saltos bruscos de color). El botón **Quitar no válidos** limpia los archivos con errores en un clic.

## 4. Vista previa de LUT

Módulo interactivo en la columna derecha para revisar al instante la LUT seleccionada en la cola:

* **Ventana de comparación** — arrastrar la cortina compara la imagen original (izquierda) con el resultado con LUT (derecha).
* **Intensidad de LUT (0%–100%)** — ajusta suavemente la fuerza de la LUT aplicada. Hacer doble clic en la etiqueta o el porcentaje restablece el control al **100%**.
* **Cartas de prueba y fotos propias** — 8 cartas de calibración integradas (mezcla de cine, tonos de piel, carta de 24 parches, degradados, recorte, sistema de zonas, vectorscopio y gama de color) además de cargar tus propias imágenes.
* **Controles de vista** — el botón del ojo activa o desactiva la vista previa, y el selector de modo junto a la lista cambia rápidamente entre **Dividida**, **Con LUT** y **Sin LUT**.
