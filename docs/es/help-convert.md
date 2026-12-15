# Conversión por&nbsp;lotes de&nbsp;LUT listas para&nbsp;usar

**Aura LUT Converter** permite convertir en&nbsp;una sola pasada decenas e&nbsp;incluso cientos de&nbsp;tablas de&nbsp;color de&nbsp;un formato a&nbsp;otro y&nbsp;cambiar la&nbsp;densidad de&nbsp;su cuadrícula con&nbsp;alta precisión.

## Qué archivos se&nbsp;pueden cargar

* **Cartas matriciales:** **Hald CLUT** (Level&nbsp;4–16) y&nbsp;**OBS CLUT** en&nbsp;formatos **PNG** y&nbsp;**TIFF** (8&nbsp;o&nbsp;16&nbsp;bits).
* **3D&nbsp;LUT de&nbsp;texto:** **.CUBE**, **.3DL** y&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix) de&nbsp;cualquier tamaño cúbico.
* **1D&nbsp;LUT de&nbsp;texto:** **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** (se&nbsp;expanden automáticamente a&nbsp;un cubo 3D&nbsp;de&nbsp;65³).

## Cómo realizar una conversión por&nbsp;lotes

1. **Añade archivos a&nbsp;la&nbsp;cola.**
   Arrastra los archivos deseados (o&nbsp;todo el&nbsp;contenido de&nbsp;una carpeta) al&nbsp;área de&nbsp;lista del&nbsp;**Conversor por&nbsp;lotes** o&nbsp;haz clic en&nbsp;**«Añadir archivos»**. Los duplicados se&nbsp;filtran automáticamente.
2. **Filtra las imágenes Hald de&nbsp;entrada si&nbsp;es&nbsp;necesario.**
   Si&nbsp;has cargado una carpeta con&nbsp;archivos mixtos y&nbsp;solo quieres convertir las cartas de&nbsp;un nivel concreto (por&nbsp;ejemplo, solo **Level&nbsp;8**), selecciona el&nbsp;tamaño deseado en&nbsp;**«Filtro Hald de&nbsp;entrada»**. Este filtro no&nbsp;afecta a&nbsp;los archivos **.CUBE**, **.3DL** y&nbsp;**.VLT**.
3. **Elige uno o&nbsp;varios formatos de&nbsp;salida.**
   En&nbsp;el&nbsp;menú **«Formato LUT de&nbsp;salida»**, marca los formatos deseados:
   * **.CUBE**&nbsp;— estándar universal para&nbsp;edición y&nbsp;etalonaje.
   * **.3DL**&nbsp;— para&nbsp;sistemas clásicos de&nbsp;etalonaje y&nbsp;algunas cajas LUT.
   * **.VLT**&nbsp;— para&nbsp;cámaras Panasonic VariCam y&nbsp;Lumix (cuadrícula fija de&nbsp;17³ y&nbsp;nombres de&nbsp;hasta 8&nbsp;caracteres).
   * **OBS CLUT**&nbsp;— archivo listo `*_OBS.png` para&nbsp;el&nbsp;filtro «Aplicar LUT» en&nbsp;OBS Studio.
4. **Define el&nbsp;tamaño de&nbsp;cuadrícula de&nbsp;salida.**
   Para&nbsp;la&nbsp;gran mayoría de&nbsp;tareas, elige **33×33×33**. Si&nbsp;necesitas conservar la&nbsp;densidad original del&nbsp;cubo sin cambios, elige **Igual que el&nbsp;origen (1:1)**.
5. **Inicia la&nbsp;conversión.**
   Haz clic en&nbsp;**«Convertir y&nbsp;guardar»** (o&nbsp;pulsa <kbd>Enter</kbd>). Si&nbsp;se&nbsp;convierte un&nbsp;solo archivo a&nbsp;un único formato, se&nbsp;descargará directamente; si&nbsp;hay varios archivos o&nbsp;formatos, el&nbsp;programa creará un&nbsp;**archivo ZIP** ordenado (organizado en&nbsp;subcarpetas si&nbsp;eliges varios formatos de&nbsp;salida).

> [!NOTE]
> **Control de&nbsp;calidad y&nbsp;omisión de&nbsp;operaciones innecesarias:** al&nbsp;cargar cada archivo, la&nbsp;LUT se&nbsp;analiza automáticamente en&nbsp;busca de&nbsp;defectos (tabla vacía, ruido, enfoque, viñeteado)&nbsp;— si&nbsp;se&nbsp;detectan problemas, aparecerá una advertencia en&nbsp;la&nbsp;lista. Además, el&nbsp;programa omite automáticamente las conversiones redundantes si&nbsp;el&nbsp;archivo de&nbsp;origen ya&nbsp;tiene el&nbsp;formato y&nbsp;el&nbsp;tamaño de&nbsp;cuadrícula seleccionados.
