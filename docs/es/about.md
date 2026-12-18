<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** es&nbsp;una aplicación para&nbsp;trabajar con&nbsp;tablas de&nbsp;consulta de&nbsp;color (LUT) utilizadas en&nbsp;el&nbsp;etalonaje de&nbsp;fotografías, vídeos y&nbsp;metraje cinematográfico. Está diseñada para&nbsp;fotógrafos, videógrafos, retocadores, editores, coloristas, streamers y&nbsp;creadores de&nbsp;contenido.

Esta aplicación web independiente puede generar cartas Identity Hald CLUT para&nbsp;crear tus propias LUT y&nbsp;convertir por&nbsp;lotes archivos LUT de&nbsp;un formato a&nbsp;otro con&nbsp;alta precisión mediante interpolación 3D&nbsp;tetraédrica. Un&nbsp;visor interactivo Antes / Después integrado te&nbsp;ayuda a&nbsp;elegir la&nbsp;LUT adecuada para&nbsp;cada proyecto.

**Aura LUT Converter** se&nbsp;ejecuta completamente en&nbsp;local dentro de&nbsp;tu navegador, sin subir archivos a&nbsp;ningún servidor y&nbsp;sin dependencias externas.

## Funciones principales

* **Presets de&nbsp;Lightroom y&nbsp;Photoshop&nbsp;— en&nbsp;cualquier editor de&nbsp;vídeo.** Convierte tus ajustes preestablecidos favoritos en&nbsp;3D&nbsp;LUT universales para&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio y&nbsp;monitores de&nbsp;cámara.
* **Privacidad total y&nbsp;velocidad instantánea.** Todos los archivos se&nbsp;procesan directamente en&nbsp;tu navegador. El&nbsp;material original, los presets comerciales y&nbsp;las imágenes de&nbsp;prueba nunca salen de&nbsp;tu ordenador.
* **Inspección Antes / Después en&nbsp;vivo sobre tus fotos y&nbsp;cartas de&nbsp;prueba.** Evalúa el&nbsp;comportamiento de&nbsp;una LUT en&nbsp;tiempo real con&nbsp;el&nbsp;control deslizante: comprueba los tonos de&nbsp;piel, la&nbsp;suavidad de&nbsp;los degradados y&nbsp;el&nbsp;recorte de&nbsp;sombras y&nbsp;altas luces en&nbsp;cartas de&nbsp;diagnóstico o&nbsp;en tus propias fotografías.
* **Protección inteligente contra LUT defectuosas.** El&nbsp;conversor te&nbsp;avisa automáticamente si&nbsp;se&nbsp;ha colado viñeteado, grano de&nbsp;película o&nbsp;enfoque en&nbsp;una LUT, o&nbsp;si&nbsp;la&nbsp;tabla está vacía (identidad).
* **Conversión por&nbsp;lotes.** Arrastra decenas de&nbsp;archivos a&nbsp;la&nbsp;vez, conviértelos a&nbsp;varios formatos simultáneamente y&nbsp;descarga un&nbsp;archivo ZIP limpio y&nbsp;estructurado.
* **Flujo de&nbsp;trabajo completo con&nbsp;teclado.** Recorre rápidamente las LUT cargadas, cambia entre cartas de&nbsp;prueba y&nbsp;fotos, activa o&nbsp;desactiva la&nbsp;vista previa y&nbsp;elimina archivos innecesarios de&nbsp;la&nbsp;cola mediante atajos de&nbsp;teclado.

## Lista completa de&nbsp;características

* **Generación de&nbsp;cartas de&nbsp;referencia (Identity Hald CLUT):**
  * Cartas PNG **Hald CLUT** de&nbsp;16&nbsp;bits sin pérdida para&nbsp;**Level&nbsp;4–16**.
  * Carta de&nbsp;referencia **OBS CLUT** de&nbsp;16&nbsp;bits (diseño en&nbsp;mosaico de&nbsp;8×8) para&nbsp;OBS Studio y&nbsp;XSplit.
* **Importación y&nbsp;decodificación de&nbsp;formatos:**
  * Cartas matriciales **Hald CLUT** y&nbsp;**OBS CLUT**: **PNG** (8/16&nbsp;bits, RGB/RGBA) y&nbsp;**TIFF** (8/16&nbsp;bits, RGB/RGBA, sin compresión o&nbsp;comprimido con&nbsp;**LZW** y&nbsp;**ZIP/Deflate** en&nbsp;orden de&nbsp;bytes IBM y&nbsp;Macintosh).
  * 3D&nbsp;LUT de&nbsp;texto: **.CUBE** (cualquier tamaño de&nbsp;cuadrícula cúbica y&nbsp;rango de&nbsp;señal/entrada personalizado), **.3DL** (detección automática de&nbsp;profundidad de&nbsp;8/10/12/16&nbsp;bits y&nbsp;soporte de&nbsp;tabla shaper) y&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * 1D&nbsp;LUT de&nbsp;texto: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** con&nbsp;expansión automática de&nbsp;curvas a&nbsp;un cubo 3D&nbsp;de&nbsp;65³.
* **Control de&nbsp;calidad y&nbsp;diagnóstico:**
  * Validación de&nbsp;encabezados, profundidad de&nbsp;bits, modelo de&nbsp;color (rechazo de&nbsp;CMYK y&nbsp;escala de&nbsp;grises), relación de&nbsp;aspecto cuadrada y&nbsp;resoluciones admitidas.
  * Análisis automático del&nbsp;cubo 3D&nbsp;para&nbsp;detectar tablas vacías (identidad), ruido/grano, enfoque/microcontraste y&nbsp;desigualdades espaciales (viñeteado, degradados, máscaras).
* **Conversión por&nbsp;lotes y&nbsp;empaquetado:**
  * Carga múltiple mediante arrastrar y&nbsp;soltar o&nbsp;selector de&nbsp;archivos con&nbsp;filtrado automático de&nbsp;duplicados.
  * Filtrado por&nbsp;nivel Hald de&nbsp;entrada y&nbsp;omisión automática de&nbsp;conversiones redundantes (convertir un&nbsp;archivo exactamente al&nbsp;mismo formato y&nbsp;tamaño de&nbsp;cuadrícula).
  * Interpolación 3D&nbsp;tetraédrica de&nbsp;nodos (cuando los tamaños de&nbsp;cuadrícula de&nbsp;entrada y&nbsp;salida difieren) para&nbsp;una precisión de&nbsp;color máxima.
  * Empaquetado de&nbsp;archivos convertidos en&nbsp;un único archivo ZIP organizado automáticamente en&nbsp;subcarpetas al&nbsp;seleccionar varios formatos de&nbsp;salida.
* **Exportación:**
  * **.CUBE**&nbsp;— estándar de&nbsp;la&nbsp;industria con&nbsp;precisión de&nbsp;coma flotante de&nbsp;32&nbsp;bits.
  * **.3DL**&nbsp;— formato de&nbsp;12&nbsp;bits (0–4095) con&nbsp;tabla shaper de&nbsp;10&nbsp;bits (0–1023).
  * **.VLT**&nbsp;— formato de&nbsp;12&nbsp;bits para&nbsp;cámaras Panasonic VariCam y&nbsp;Lumix (cuadrícula fija de&nbsp;17³ y&nbsp;normalización automática de&nbsp;nombres de&nbsp;archivo 8.3).
  * **OBS CLUT**&nbsp;— PNG matricial de&nbsp;16&nbsp;bits sin pérdida (512×512&nbsp;px, cuadrícula de&nbsp;64³ en&nbsp;mosaico de&nbsp;8×8).
* **Vista previa interactiva y&nbsp;controles:**
  * Selección de&nbsp;gama de&nbsp;color de&nbsp;vista previa (**sRGB**&nbsp;/ **Display P3**) con&nbsp;detección automática de&nbsp;capacidades del&nbsp;monitor.
  * Control deslizante Antes / Después en&nbsp;tiempo real y&nbsp;cambio instantáneo de&nbsp;modo (Vista dividida, Solo LUT, Solo original).
  * 8&nbsp;cartas de&nbsp;prueba de&nbsp;diagnóstico procedurales con&nbsp;descripciones integradas y&nbsp;soporte para&nbsp;hasta 10&nbsp;fotos personalizadas con&nbsp;detección de&nbsp;duplicados.
  * Localización completa de&nbsp;la&nbsp;interfaz y&nbsp;de&nbsp;la&nbsp;documentación integrada con&nbsp;cambio instantáneo.
  * Navegación por&nbsp;teclado: recorrer las LUT en&nbsp;cola, eliminar elementos de&nbsp;la&nbsp;cola, iniciar la&nbsp;conversión, cambiar cartas de&nbsp;prueba y&nbsp;fotos, y&nbsp;controlar los modos de&nbsp;vista previa.

## Tamaños de&nbsp;cuadrícula admitidos

* **Cartas y&nbsp;tablas de&nbsp;entrada:** **Hald CLUT Level&nbsp;4–16** (16³–256³), **3D&nbsp;LUT** de&nbsp;texto de&nbsp;cualquier tamaño cúbico y&nbsp;**1D&nbsp;LUT** (256–4.096+ puntos expandidos automáticamente a&nbsp;65³).
* **Tablas de&nbsp;salida:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** y&nbsp;**Igual que el&nbsp;origen (1:1)**. Consulta la&nbsp;[Referencia de&nbsp;formatos y&nbsp;tamaños de&nbsp;cuadrícula LUT](help-formats.md) para&nbsp;ver las especificaciones detalladas y&nbsp;consejos de&nbsp;selección.

## Historial de versiones

Puede consultar el registro completo de cambios en la página [Historial de versiones](changelog.md).

## Acerca del&nbsp;autor

**Aura LUT Converter** fue creado por&nbsp;**Alexey Frolov**, fotógrafo, retocador y&nbsp;creador de&nbsp;contenido ruso. El&nbsp;proyecto nació ante la&nbsp;falta de&nbsp;una herramienta ligera, rápida y&nbsp;fiable para&nbsp;convertir e&nbsp;inspeccionar LUT&nbsp;— incluso entre el&nbsp;software comercial.

El repositorio del&nbsp;proyecto está disponible en&nbsp;[GitHub](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> La&nbsp;interfaz y&nbsp;la&nbsp;documentación originales fueron escritas en&nbsp;ruso. Las traducciones a&nbsp;otros idiomas se&nbsp;han creado con&nbsp;ayuda de&nbsp;IA. Si&nbsp;detectas alguna inexactitud o&nbsp;quieres informar de&nbsp;un error, abre un&nbsp;**Issue** o&nbsp;un&nbsp;**Pull Request** en&nbsp;GitHub en&nbsp;inglés o&nbsp;en&nbsp;ruso.

---

![Zero Dependencies](https://shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://shields.io/badge/JavaScript-Vanilla-yellow) ![License: MPL 2.0](https://shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)
