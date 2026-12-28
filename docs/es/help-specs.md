# Especificaciones técnicas y referencia de formatos

Descripción detallada de las capacidades de **Aura LUT Converter**, los formatos de archivo compatibles y recomendaciones para elegir la densidad de malla 3D.

## Especificaciones técnicas

* **Generación de patrones de referencia (Identity CLUT):**
  * Tablas raster **Hald CLUT** de 16 bits sin pérdidas (**PNG**) para los niveles **Level 4–16** (mallas de 16³ a 256³).
  * Patrón **OBS CLUT** de 16 bits (512×512 px, malla de 64³ en disposición de mosaico 8×8) para OBS Studio y XSplit.
* **Importación y decodificación de formatos:**
  * **Tablas raster Hald CLUT y OBS CLUT:** **PNG** (8/16 bits, RGB/RGBA) y **TIFF** (8/16 bits, RGB/RGBA, sin compresión o con compresión **LZW** y **ZIP/Deflate** en orden de bytes IBM y Macintosh).
  * **LUT 3D de texto y XML:** **.CUBE** (cualquier tamaño cúbico y rango DOMAIN_MIN / DOMAIN_MAX, incluido rango extendido), **.3DL** (detección automática de profundidad de 8/10/12/16 bits y compatibilidad con tabla shaper de entrada), **.CSP** (CineSpace con soporte para curvas 1D pre-LUT), **.VLT** (Panasonic VariCam / Lumix), **.LOOK** (Iridas / SpeedGrade XML con tabla 3D) y **.XMP** (solo LUT 3D integradas en perfiles de Adobe Lightroom y Camera Raw).
  * **Perfiles de color y paquetes de estilos:** **.ICC** / **.ICM** (perfiles de color de dispositivo con etiquetas A2B0/B2A0 / mft1/mft2/mAB/mBA) y **.COSTYLEPACK** (paquetes de estilos de Capture One con archivos **.ICC** y **.COSTYLE** integrados) con extracción automática de todas las tablas del paquete.
  * **LUT 1D de texto:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** con expansión directa de curvas 1D a la malla 3D de destino al exportar (o a **65³** en el modo **«Igual que el origen (1:1)»**).
  * **Archivos comprimidos y carpetas:** lectura recursiva automática de carpetas al arrastrar y soltar y descompresión de archivos **ZIP** con filtrado de duplicados.
  * **Canalización en flujo con consumo mínimo de memoria:** las tablas 1D se almacenan en la cola como curvas originales y se expanden a la malla 3D archivo por archivo al exportar, mientras que las tablas 3D pesadas (superiores a 65³) liberan la RAM justo tras la comprobación de importación y se cargan bajo demanda.
* **Control de calidad y diagnóstico:**
  * Verificación de cabeceras, profundidad de color, modelo de color (descarte de CMYK y escala de grises), proporción cuadrada y resoluciones válidas de tablas raster.
  * Análisis automático del cubo 3D para detectar tablas vacías (identity), ruido y grano, artefactos de enfoque (microcontraste), discontinuidades en las curvas e irregularidades espaciales (viñeteado, degradados, máscaras).
* **Conversión por lotes y empaquetado:**
  * Carga simultánea de múltiples archivos mediante arrastrar y soltar o selector de archivos, gestión flexible de la cola (selección, inversión, ordenación, eliminación) y omisión automática de operaciones innecesarias (conversión al mismo formato y tamaño exactos).
  * Interpolación 3D tetraédrica de puntos de control (cuando las mallas de entrada y salida difieren) para obtener la máxima precisión de conversión.
  * Empaquetado de los archivos generados en un único archivo **ZIP** con organización automática en subcarpetas al seleccionar varios formatos de salida.
* **Exportación:**
  * **.CUBE** — estándar industrial con precisión de coma flotante de 32 bits (32-bit float).
  * **.3DL** — formato entero de 12 bits (0–4095) con tabla shaper de 10 bits (0–1023).
  * **.CSP** — formato CineSpace con precisión de coma flotante de 32 bits (todas las curvas se integran directamente en el cubo 3D).
  * **.VLT** — formato de 12 bits para cámaras Panasonic VariCam y Lumix (malla fija de 17³ y adaptación automática de nombres de archivo al estándar 8.3).
  * **.XMP** — perfil creativo de Adobe Lightroom y Camera Raw con tabla 3D integrada.
  * **.ICC** — perfil de color de dispositivo con tabla de conversión A2B0 (mft2).
  * **.COSTYLEPACK** — paquete de estilos listo para Capture One con archivos **.ICC** y **.COSTYLE**.
  * **OBS CLUT** — imagen raster **PNG** de 16 bits sin pérdidas (512×512 px, malla de 64³ en mosaico 8×8).
* **Monitor visual y control:**
  * Selección del espacio de color de vista previa (**sRGB** / **Display P3**) con detección automática de compatibilidad del monitor.
  * Comparación antes / después en tiempo real con cortina deslizante, cambio rápido de modo («Cortina», «LUT», «Original») y ajuste de intensidad de la LUT (0–100%).
  * 9 cartas de calibración procedurales con descripciones integradas y carga de hasta 15 fotos propias con guardado opcional entre sesiones.
  * Guardado rápido de capturas comparativas en **JPG** o **PNG** (calidad y formato principal configurables en Ajustes, y guardado directo en ambos formatos mediante <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd> y <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>).
  * Localización completa de la interfaz y la documentación integrada en 20 idiomas con cambio instantáneo y atajos de teclado.

## Referencia de formatos de archivo

| Formato | Tipo | Dónde se utiliza | Características |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Texto (1D / 3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, etc. | Estándar industrial universal de coma flotante. Admite cualquier tamaño de malla. |
| **.3DL** | Texto (3D) | Autodesk Flame / Lustre, Nuke, Photoshop, cajas LUT profesionales | Utiliza valores enteros (normalmente de 10 o 12 bits) con tabla shaper. |
| **.CSP** | Texto (1D / 3D) | Rising Sun CineSpace, Assimilate Scratch, DaVinci Resolve, Nuke | Formato de coma flotante compatible con curvas 1D previas (pre-LUT). |
| **.VLT** | Texto (1D / 3D) | Cámaras Panasonic VariCam y serie Lumix (S1H, S5, S5II, GH5, GH6, etc.) | Malla fija de **17×17×17** y nombres de archivo de hasta **8 caracteres** (el conversor ajusta el nombre automáticamente). |
| **.XMP** | XML / Perfil (3D) | Adobe Lightroom Classic, Lightroom, Adobe Camera Raw (Photoshop) | Perfil creativo con LUT 3D integrada. Los presets con deslizadores de revelado no se admiten directamente. |
| **.ICC / .ICM** | Perfil binario (3D) | Gestión de color del sistema, Photoshop, Capture One, Affinity Photo | Perfil de color de dispositivo con tabla de conversión multidimensional (A2B0 / B2A0). |
| **.COSTYLEPACK** | Paquete de estilo (3D) | Capture One | Paquete de estilos de Capture One con archivos **.ICC** y **.COSTYLE** integrados. Al importar se extraen todas las tablas del paquete. |
| **Hald CLUT** | Raster (**PNG** / **TIFF**) | RawTherapee, Darktable, ImageMagick, transferencia de presets desde editores de fotos | Cubo de color desplegado en una imagen cuadrada (**Level 4–16**). |
| **OBS CLUT** | Raster (**PNG**) | OBS Studio, XSplit Broadcaster | Tabla en mosaico de **64³** y **512×512 px** (8×8 mosaicos). Se carga al instante en la memoria de vídeo. |

## Cómo elegir el&nbsp;tamaño de&nbsp;cuadrícula de&nbsp;salida (densidad del&nbsp;cubo)

El&nbsp;tamaño de&nbsp;cuadrícula determina cuántos puntos de&nbsp;control se&nbsp;almacenan a&nbsp;lo&nbsp;largo de&nbsp;cada uno de&nbsp;los tres ejes (Red, Green, Blue). Cuantos más puntos haya, más precisas y&nbsp;suaves serán las transiciones, aunque aumentarán el&nbsp;tamaño del&nbsp;archivo y&nbsp;la&nbsp;carga del&nbsp;sistema durante el&nbsp;procesamiento.

| Cuadrícula | Puntos de&nbsp;control | Uso y&nbsp;compatibilidad |
| :--- | :--- | :--- |
| **17×17×17** | 4&nbsp;913 | Opción ligera y&nbsp;rápida para&nbsp;cámaras y&nbsp;monitores de&nbsp;cámara (único tamaño válido para&nbsp;**.VLT**). Debido al&nbsp;bajo número de&nbsp;puntos, ofrece menor precisión cromática. |
| **25×25×25** | 15&nbsp;625 | Equilibrio compacto entre velocidad de&nbsp;procesamiento y&nbsp;suavidad tonal cuando no&nbsp;se&nbsp;requiere máxima precisión. |
| **32×32×32** | 32&nbsp;768 | Tamaño nativo de&nbsp;cuadrícula par para&nbsp;programas de&nbsp;Adobe (aunque admiten otros tamaños sin problemas). Se&nbsp;calcula por&nbsp;hardware con&nbsp;gran rapidez. |
| **33×33×33** | 35&nbsp;937 | **Estándar de&nbsp;la&nbsp;industria** para&nbsp;DaVinci Resolve, Final Cut Pro, cámaras modernas y&nbsp;monitores. Ofrece precisión suficiente para&nbsp;evitar errores visibles y&nbsp;se&nbsp;procesa rápido tanto por&nbsp;software como por&nbsp;hardware. |
| **64×64×64** | 262&nbsp;144 | Alta precisión con&nbsp;cuadrícula par para&nbsp;procesamiento por&nbsp;hardware en&nbsp;tiempo real (típico de&nbsp;**Hald CLUT Level&nbsp;8** y&nbsp;**OBS CLUT**). |
| **65×65×65** | 274&nbsp;625 | Precisión máxima para&nbsp;producción cinematográfica (DaVinci Resolve, Autodesk Flame, Baselight) y&nbsp;archivo de&nbsp;LUT maestras. Poco adecuada para&nbsp;tiempo real, ya&nbsp;que su&nbsp;alta resolución y&nbsp;lados impares requieren más tiempo de&nbsp;cálculo. |
| **Igual que el&nbsp;origen (1:1)** | Igual que el&nbsp;original | Conserva la&nbsp;densidad original del&nbsp;cubo sin recalcular la&nbsp;cuadrícula (útil al&nbsp;convertir entre **.CUBE** y&nbsp;**.3DL**). |

> [!NOTE]
> **¿Cuadrícula par o&nbsp;impar?** En&nbsp;programas y&nbsp;dispositivos, las tablas 3D&nbsp;LUT de&nbsp;lados pares (**32³**, **64³**) se&nbsp;procesan por&nbsp;hardware algo más rápido que sus equivalentes impares, ya&nbsp;que su&nbsp;tamaño es&nbsp;potencia de&nbsp;dos. Sin&nbsp;embargo, las tablas de&nbsp;lados impares (**17³**, **33³**, **65³**) transforman los colores con&nbsp;mayor exactitud porque cuentan con&nbsp;un punto de&nbsp;control exacto para&nbsp;el&nbsp;gris neutro (50&nbsp;%).
>
> Por&nbsp;ello, para&nbsp;fotografía, vídeo y&nbsp;cine resultan mejores las tablas impares, mientras que para&nbsp;retransmisiones en&nbsp;directo convienen más las pares.

---

> [!TIP]
> **¿Qué nivel de&nbsp;Hald CLUT elegir para&nbsp;exportar desde el&nbsp;editor?** Para&nbsp;una cuadrícula de&nbsp;salida **33³** basta de&nbsp;sobra con&nbsp;**Level&nbsp;8 (64³&nbsp;/ 512×512&nbsp;px)**. Si&nbsp;vas a&nbsp;preparar una LUT maestra de&nbsp;**65³**, utiliza **Level&nbsp;12 (144³&nbsp;/ 1728×1728&nbsp;px)** o&nbsp;**Level&nbsp;16 (256³&nbsp;/ 4096×4096&nbsp;px)**.
