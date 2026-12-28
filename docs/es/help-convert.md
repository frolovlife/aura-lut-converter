# Conversión de LUT

**Aura LUT Converter** permite convertir en una sola pasada decenas e incluso cientos de tablas de color de un formato a otro y cambiar la densidad de su malla con alta precisión.

## Archivos compatibles

* **Tablas raster:** **Hald CLUT** (Level 4–16) y **OBS CLUT** en formatos **PNG** y **TIFF** (8 o 16 bits).
* **LUT 3D de texto y XML:** **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.LOOK** y LUT 3D integradas en perfiles **.XMP** (Adobe Lightroom / Camera Raw).
* **Perfiles de color y paquetes de estilos:** **.ICC** / **.ICM** y paquetes de estilos de Capture One **.COSTYLEPACK**.
* **LUT 1D de texto:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** (se expanden directamente al tamaño de malla 3D de salida elegido al exportar, o a **65³** en el modo **«Igual que el origen (1:1)»**).
* **Carpetas y archivos comprimidos:** carpetas completas al arrastrar y soltar y archivos **ZIP** con extracción automática de todas las tablas compatibles.

## Cómo realizar la conversión

1. **Añade archivos a la cola.**
   Arrastra los archivos deseados, una carpeta entera o un archivo **ZIP** al área de importación del módulo **Conversor** o haz clic en ella para seleccionarlos manualmente. Los archivos duplicados se descartan automáticamente.
2. **Elige uno o varios formatos de salida.**
   En el menú **Formato LUT de salida**, marca los formatos que necesites:
   * **.CUBE** — estándar universal para edición y etalonaje.
   * **.3DL** — para sistemas clásicos de etalonaje y cajas LUT profesionales.
   * **.CSP** — formato CineSpace con precisión de coma flotante de 32 bits.
   * **.VLT** — para cámaras Panasonic VariCam y Lumix (malla fija de 17³ y nombres de hasta 8 caracteres).
   * **.XMP** — perfil creativo para Adobe Lightroom y Camera Raw.
   * **.ICC** — perfil de color de dispositivo.
   * **.COSTYLEPACK** — paquete de estilos listo para Capture One.
   * **OBS CLUT** — archivo *_OBS.png listo para el filtro «Aplicar LUT» en OBS Studio.
3. **Define el tamaño de malla de salida.**
   Para la gran mayoría de tareas, elige **33×33×33**. Si necesitas conservar la densidad original del cubo sin cambios, selecciona **Igual que el origen (1:1)**.
4. **Inicia la conversión.**
   Haz clic en **«Convertir»** (o pulsa <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>Enter</kbd>). Si se convierte un solo archivo a un solo formato, el programa te ofrecerá guardarlo directamente; si hay varios archivos o formatos, generará un **archivo ZIP** estructurado (organizado en subcarpetas al elegir varios formatos de salida).

> [!NOTE]
> **Control de calidad y omisión de operaciones innecesarias:** al cargar cada LUT, se analiza automáticamente en busca de defectos (tabla vacía, ruido, enfoque, discontinuidades en las curvas, viñeta) — si se detectan problemas, aparecerá una advertencia en la lista. Además, el programa omite automáticamente las conversiones innecesarias si el archivo de origen ya tiene el formato y tamaño de malla seleccionados.
