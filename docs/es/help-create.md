# Crear tu propia LUT desde cero

Con&nbsp;**Aura LUT Converter** puedes convertir la&nbsp;gradación de&nbsp;color de&nbsp;un editor de&nbsp;fotos o&nbsp;programa gráfico en&nbsp;un archivo 3D&nbsp;LUT universal, incluso si&nbsp;el&nbsp;propio programa no&nbsp;permite exportar LUT. Basta con&nbsp;que el&nbsp;editor admita imágenes de&nbsp;16&nbsp;bits sin pérdida en&nbsp;el&nbsp;espacio de&nbsp;color sRGB (por&nbsp;ejemplo, Photoshop, Lightroom Classic, Capture One, Affinity Photo, GIMP, etc.).

## Cómo funciona

El&nbsp;principio de&nbsp;**Hald CLUT** es&nbsp;sencillo: el&nbsp;programa genera una imagen cuadrada de&nbsp;referencia que contiene millones de&nbsp;tonos de&nbsp;color. Aplicas tu etalonaje sobre ella en&nbsp;el&nbsp;editor y&nbsp;**Aura LUT Converter** lee cómo ha&nbsp;cambiado cada color para&nbsp;guardarlo en&nbsp;una 3D&nbsp;LUT.

## Instrucciones paso a&nbsp;paso

1. **Genera una carta Hald CLUT de&nbsp;referencia.**
   En&nbsp;el&nbsp;módulo **Generador Identity Hald CLUT**, selecciona el&nbsp;nivel de&nbsp;precisión deseado y&nbsp;haz clic en&nbsp;**«Generar y&nbsp;guardar PNG»**:
   * **Level&nbsp;8 (64³ / 512×512&nbsp;px)**&nbsp;— estándar óptimo para&nbsp;la&nbsp;mayoría de&nbsp;tareas de&nbsp;foto y&nbsp;vídeo.
   * **Level&nbsp;12 (144³ / 1728×1728&nbsp;px)**&nbsp;— precisión aumentada para&nbsp;degradados suaves y&nbsp;metraje cinematográfico (Log).
   * **OBS CLUT (64³ / 512×512&nbsp;px)**&nbsp;— carta de&nbsp;referencia en&nbsp;mosaico si&nbsp;vas a&nbsp;crear una LUT para&nbsp;OBS Studio o&nbsp;XSplit.
2. **Aplica tu gradación de&nbsp;color a&nbsp;la&nbsp;carta de&nbsp;referencia.**
   Abre el&nbsp;PNG descargado en&nbsp;tu editor y&nbsp;aplica los ajustes de&nbsp;color y&nbsp;contraste deseados.
   * Utiliza únicamente herramientas globales (curvas, equilibrio de&nbsp;color, HSL, saturación, calibración).
   * Desactiva obligatoriamente el&nbsp;viñeteado, el&nbsp;grano, el&nbsp;enfoque, la&nbsp;reducción de&nbsp;ruido y&nbsp;las máscaras locales.
   * Guías detalladas por&nbsp;programa: [Lightroom Classic](help-lightroom.md), [Photoshop](help-photoshop.md), [Capture&nbsp;One](help-capture-one.md) y&nbsp;[Affinity&nbsp;Photo](help-affinity.md).
3. **Guarda el&nbsp;archivo etalonado sin pérdida.**
   Exporta la&nbsp;imagen estrictamente en&nbsp;**PNG (16&nbsp;bits)** o&nbsp;**TIFF (16&nbsp;bits, sin compresión o&nbsp;LZW&nbsp;/ ZIP)** en&nbsp;el&nbsp;espacio de&nbsp;color **sRGB**, sin modificar la&nbsp;resolución.
4. **Convierte el&nbsp;archivo al&nbsp;formato LUT deseado.**
   Arrastra el&nbsp;PNG/TIFF guardado al&nbsp;**Conversor por&nbsp;lotes**, elige el&nbsp;formato de&nbsp;salida (por&nbsp;ejemplo, **.CUBE**) y&nbsp;el&nbsp;tamaño de&nbsp;cuadrícula (**33×33×33** para&nbsp;la&nbsp;mayoría de&nbsp;programas y&nbsp;cámaras), y&nbsp;haz clic en&nbsp;**«Convertir y&nbsp;guardar»**.

> [!TIP]
> Justo después de&nbsp;cargar la&nbsp;carta Hald CLUT etalonada en&nbsp;la&nbsp;cola del&nbsp;conversor, haz clic sobre ella en&nbsp;la&nbsp;lista para&nbsp;comprobar el&nbsp;resultado en&nbsp;la&nbsp;**Vista previa LUT** sobre cartas de&nbsp;prueba o&nbsp;tus propias fotos antes de&nbsp;guardar.
