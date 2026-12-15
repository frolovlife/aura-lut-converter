# Referencia de&nbsp;formatos y&nbsp;tamaños de&nbsp;cuadrícula LUT

Distintos programas, cámaras y&nbsp;motores de&nbsp;streaming utilizan diferentes formatos de&nbsp;tablas de&nbsp;color y&nbsp;densidades de&nbsp;cuadrícula. A&nbsp;continuación tienes una guía rápida para&nbsp;elegir el&nbsp;formato y&nbsp;el&nbsp;tamaño adecuados para&nbsp;tu proyecto.

## Formatos de&nbsp;archivo

| Format | Tipo | Dónde se&nbsp;utiliza | Características |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Texto (1D&nbsp;/&nbsp;3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, Concat, Movavi y&nbsp;muchos más. | Estándar industrial universal de&nbsp;coma flotante. Admite cualquier tamaño de&nbsp;cuadrícula. |
| **.3DL** | Texto (3D) | Versiones antiguas de&nbsp;Autodesk Flame / Lustre, Nuke y&nbsp;Photoshop, cajas LUT profesionales | Utiliza valores enteros (normalmente de&nbsp;10 o&nbsp;12&nbsp;bits). |
| **.VLT** | Texto (1D&nbsp;/&nbsp;3D) | Cámaras Panasonic VariCam y&nbsp;serie Lumix (S1H, S5, S5II, GH5, GH6, etc.) | Cuadrícula fija de&nbsp;**17×17×17** y&nbsp;nombres de&nbsp;archivo de&nbsp;hasta **8&nbsp;caracteres** (el&nbsp;conversor ajusta el&nbsp;nombre automáticamente). |
| **Hald CLUT** | Matricial (PNG&nbsp;/&nbsp;TIFF) | RawTherapee, Darktable, ImageMagick, transferencia de&nbsp;presets desde editores de&nbsp;fotos | Cubo de&nbsp;color desplegado en&nbsp;una imagen cuadrada (Level&nbsp;4–16). |
| **OBS CLUT** | Matricial (PNG) | OBS Studio, XSplit Broadcaster | Tabla en&nbsp;mosaico de&nbsp;**64³** y&nbsp;**512×512&nbsp;px** (8×8&nbsp;teselas). Se&nbsp;carga al&nbsp;instante en&nbsp;la&nbsp;memoria de&nbsp;vídeo. |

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
