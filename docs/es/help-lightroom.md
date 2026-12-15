# Crear LUT desde presets de&nbsp;Lightroom Classic y&nbsp;Camera Raw

Guía completa de&nbsp;las herramientas de&nbsp;Lightroom Classic al&nbsp;convertir un&nbsp;ajuste preestablecido en&nbsp;3D&nbsp;LUT mediante Hald CLUT. Todos los ajustes se&nbsp;dividen en&nbsp;tres grupos según la&nbsp;precisión con&nbsp;la&nbsp;que las matemáticas de&nbsp;las tablas LUT los reproducen.

> [!IMPORTANT]
> **RAW frente a&nbsp;PNG/TIFF:** Lightroom Classic y&nbsp;Adobe Camera Raw utilizan un&nbsp;motor de&nbsp;color distinto para&nbsp;los **archivos RAW** y&nbsp;las imágenes matriciales (**JPEG, PNG, TIFF**). Al&nbsp;importar la&nbsp;carta de&nbsp;referencia Hald CLUT (PNG), no&nbsp;están disponibles los perfiles de&nbsp;cámara (como *Adobe Color*, *Camera Vivid* o&nbsp;perfiles DCP de&nbsp;terceros), y&nbsp;el&nbsp;balance de&nbsp;blancos se&nbsp;recalcula de&nbsp;Kelvin a&nbsp;una escala relativa `-100…+100`. Debido a&nbsp;estas peculiaridades técnicas de&nbsp;Lightroom, muchos presets RAW no&nbsp;pueden transferirse automáticamente con&nbsp;un&nbsp;100&nbsp;% de&nbsp;exactitud a&nbsp;una LUT y&nbsp;requieren un&nbsp;ligero ajuste manual antes de&nbsp;exportar.

## 1. Se transfieren perfectamente (usar sin problema)

Estas herramientas actúan estrictamente píxel a&nbsp;píxel: cambian el&nbsp;color y&nbsp;el&nbsp;brillo de&nbsp;un punto concreto sin tener en&nbsp;cuenta los píxeles vecinos y&nbsp;se&nbsp;graban en&nbsp;la&nbsp;LUT con&nbsp;máxima precisión:
* **White Balance (Temperatura y&nbsp;Matiz&nbsp;/ Temp&nbsp;&amp;&nbsp;Tint)**&nbsp;— desplazamiento lineal del&nbsp;balance de&nbsp;color (teniendo en&nbsp;cuenta la&nbsp;conversión desde Kelvin, ver más abajo).
* **Exposure (Exposición)**&nbsp;— cambio lineal del&nbsp;brillo general.
* **Saturation (Saturación)**&nbsp;— cambio uniforme de&nbsp;la&nbsp;saturación de&nbsp;todos los colores.
* **Tone Curve (Curva de&nbsp;tonos)**&nbsp;— tanto la&nbsp;curva general paramétrica/de puntos (RGB) como las curvas por&nbsp;canal (Red, Green, Blue). *La&nbsp;mejor herramienta para&nbsp;sustituir los controles de&nbsp;Sombras e&nbsp;Iluminaciones.*
* **HSL&nbsp;/ Color Mixer (Mezclador de&nbsp;colores)**&nbsp;— todas las pestañas: Hue (Tono), Saturation (Saturación), Luminance (Luminancia).
* **Color Grading (Etalonaje&nbsp;/ Dividir tonos)**&nbsp;— ruedas de&nbsp;color para&nbsp;Shadows, Midtones, Highlights, así como los deslizadores Blending y&nbsp;Balance.
* **Calibration (Calibración)**&nbsp;— todos los controles del&nbsp;final (Shadows Tint, Red/Green/Blue Primary Hue y&nbsp;Saturation). Se&nbsp;transfieren perfectamente y&nbsp;son clave para&nbsp;la&nbsp;mayoría de&nbsp;presets creativos (asegúrate de&nbsp;tener seleccionada la&nbsp;versión de&nbsp;proceso actual **Process Version&nbsp;5/6**).
* **Black&nbsp;&amp;&nbsp;White (Mezclador B/N)**&nbsp;— conversión a&nbsp;monocromo y&nbsp;ajuste de&nbsp;luminancia de&nbsp;cada color.

## 2. Se transfieren con&nbsp;alteraciones (mejor sustituir y&nbsp;poner a&nbsp;cero)

Estas herramientas usan algoritmos adaptativos o&nbsp;no&nbsp;lineales. Al&nbsp;escribirse en&nbsp;una cuadrícula LUT pierden flexibilidad y&nbsp;alteran las imágenes reales:
* **Contrast (Contraste)**&nbsp;— usa una curva adaptativa que sobrepasa el&nbsp;rango tonal visible.
  *Por&nbsp;qué sustituirlo:* curvar suavemente la&nbsp;parte inferior y&nbsp;superior en&nbsp;**Tone Curve**.
* **Vibrance (Intensidad)**&nbsp;— protege los tonos de&nbsp;piel, pero en&nbsp;una LUT esa protección se&nbsp;simplifica y&nbsp;los rostros pueden volverse demasiado anaranjados.
  *Por&nbsp;qué sustituirlo:* poner a&nbsp;0&nbsp;y&nbsp;aumentar la&nbsp;saturación de&nbsp;colores individuales en&nbsp;**HSL**.
* **Highlights y&nbsp;Shadows (Iluminaciones y&nbsp;Sombras)**&nbsp;— en&nbsp;Lightroom funcionan localmente (analizan las zonas vecinas para&nbsp;conservar detalle). En&nbsp;una LUT actúan como una curva brusca que aplana la&nbsp;imagen.
  *Por&nbsp;qué sustituirlo:* moldear suavemente los extremos en&nbsp;**Tone Curve**.
* **Whites y&nbsp;Blacks (Blancos y&nbsp;Negros)**&nbsp;— trabajan con&nbsp;recorte de&nbsp;luminancia, lo&nbsp;que al&nbsp;convertir a&nbsp;LUT suele exagerar o&nbsp;hundir el&nbsp;contraste en&nbsp;los extremos.
  *Por&nbsp;qué sustituirlo:* mover los puntos extremos en&nbsp;**Tone Curve**.
* **Profile (Perfil de&nbsp;cámara arriba del&nbsp;todo)**&nbsp;— los perfiles personalizados o&nbsp;de&nbsp;cámara (*Camera Standard*, *Vivid*, etc.) contienen LUT y&nbsp;curvas ocultas que no&nbsp;se&nbsp;aplican a&nbsp;la&nbsp;carta PNG Hald CLUT. Si&nbsp;el&nbsp;preset usa un&nbsp;perfil base neutro (**Adobe Standard**&nbsp;/ **Color**), todo irá bien; si&nbsp;usa un&nbsp;perfil de&nbsp;cámara, el&nbsp;contraste y&nbsp;los tonos pueden cambiar en&nbsp;el&nbsp;PNG.
* **Temp y&nbsp;Tint en&nbsp;Kelvin (Balance de&nbsp;blancos RAW)**&nbsp;— si&nbsp;el&nbsp;preset guardaba el&nbsp;balance de&nbsp;blancos en&nbsp;Kelvin absolutos (por&nbsp;ejemplo, *As&nbsp;Shot* o&nbsp;5500&nbsp;K), al&nbsp;aplicarlo al&nbsp;PNG el&nbsp;control **Temp** (`-100…+100`) puede desplazarse de&nbsp;forma distinta que en&nbsp;RAW. Comprueba siempre visualmente que la&nbsp;calidez de&nbsp;la&nbsp;carta Hald coincida con&nbsp;la&nbsp;foto de&nbsp;referencia.

## 3. No&nbsp;se transfieren o&nbsp;rompen la&nbsp;LUT (desactivar obligatoriamente)

Estas herramientas analizan píxeles vecinos, la&nbsp;geometría del&nbsp;encuadre o&nbsp;superponen texturas. Sobre el&nbsp;degradado suave de&nbsp;la&nbsp;carta Hald generan artefactos digitales y&nbsp;colores parásitos:
* **Texture (Textura)**&nbsp;— microcontraste local (poner a&nbsp;**0**).
* **Clarity (Claridad)**&nbsp;— contraste local de&nbsp;medios tonos (poner a&nbsp;**0**).
* **Dehaze (Borrar neblina)**&nbsp;— análisis espacial de&nbsp;profundidad y&nbsp;contraste (poner a&nbsp;**0**).
* **Sharpening (Enfoque) y&nbsp;Noise Reduction (Reducción de&nbsp;ruido)**&nbsp;— en&nbsp;la&nbsp;pestaña Detail (poner todo a&nbsp;**0**).
* **Vignetting (Viñeteado)**&nbsp;— en&nbsp;Lens Corrections y&nbsp;Effects (poner a&nbsp;**0**).
* **Grain (Grano)**&nbsp;— añade ruido aleatorio sobre la&nbsp;carta Hald que se&nbsp;convierte en&nbsp;píxeles defectuosos en&nbsp;la&nbsp;LUT (poner a&nbsp;**0**).
* **Lens Corrections** (Correcciones de&nbsp;lente: distorsión y&nbsp;aberraciones cromáticas)&nbsp;— desmarcar todas las casillas.
* **Máscaras (Masks)**&nbsp;— degradados, pinceles, filtros radiales y&nbsp;especialmente **máscaras IA** (selección de&nbsp;cielo, sujeto, personas)&nbsp;— eliminar por&nbsp;completo antes de&nbsp;copiar los ajustes al&nbsp;Hald.

## Algoritmo rápido de&nbsp;exportación Hald desde Lightroom Classic

1. Importa en&nbsp;**Lightroom Classic** la&nbsp;carta de&nbsp;referencia **Hald CLUT** (o&nbsp;**OBS CLUT**) del&nbsp;tamaño necesario generada en&nbsp;**Aura LUT Converter**.
2. En&nbsp;el&nbsp;módulo **Develop**, asegúrate de&nbsp;que en&nbsp;**Basic&nbsp;→ Profile** esté seleccionado el&nbsp;perfil base **Adobe Standard** (o&nbsp;**Color**).
3. Aplica el&nbsp;preset deseado y&nbsp;luego pon a&nbsp;cero las correcciones espaciales y&nbsp;adaptativas: **Contrast**, **Vibrance**, **Highlights**, **Shadows**, **Whites**, **Blacks**, **Texture**, **Clarity**, **Dehaze**, **Vignetting**, **Grain**, y&nbsp;elimina todas las máscaras locales y&nbsp;de&nbsp;IA.
4. Para&nbsp;el&nbsp;ajuste fino de&nbsp;color y&nbsp;contraste utiliza únicamente **White Balance**, **Exposure**, **Saturation**, **Tone Curve**, **HSL&nbsp;/ Color Mixer**, **Color Grading**, **Calibration** y&nbsp;**Black&nbsp;&amp;&nbsp;White**.
5. Abre la&nbsp;ventana de&nbsp;exportación (**File&nbsp;→ Export**) y&nbsp;verifica 4&nbsp;parámetros obligatorios:
   * **File Settings&nbsp;→ Image Format:** estrictamente **PNG** o&nbsp;**TIFF** (sin compresión o&nbsp;comprimido con **LZW&nbsp;/ ZIP**).
   * **File Settings&nbsp;→ Color Space &amp;&nbsp;Bit Depth:** estrictamente **sRGB** y&nbsp;**16&nbsp;bits/component**.
   * **Image Sizing&nbsp;→ Resize to&nbsp;Fit:** **desactivar** (la&nbsp;casilla debe estar desmarcada para&nbsp;conservar la&nbsp;resolución exacta de&nbsp;la&nbsp;carta, por&nbsp;ejemplo 512×512&nbsp;px).
   * **Output Sharpening&nbsp;→ Sharpen For:** **desactivar** (casilla de&nbsp;enfoque de&nbsp;salida desmarcada).
6. Convierte el&nbsp;archivo resultante a&nbsp;**.CUBE** (u&nbsp;otro formato deseado) en&nbsp;**Aura LUT Converter**.

> [!TIP]
> **Truco práctico para&nbsp;un ajuste de&nbsp;color exacto:** el&nbsp;ojo humano no&nbsp;percibe el&nbsp;color en&nbsp;los cuadraditos de&nbsp;colores de&nbsp;un Hald CLUT como lo&nbsp;lee la&nbsp;matemática. Por&nbsp;eso resulta mucho más cómodo ajustar el&nbsp;preset sobre una foto de&nbsp;control importada en&nbsp;Lightroom como **imagen matricial (PNG o&nbsp;TIFF de&nbsp;16&nbsp;bits en&nbsp;sRGB)** y&nbsp;no como RAW. Esa imagen pasa exactamente por&nbsp;el&nbsp;mismo motor de&nbsp;color que la&nbsp;carta Hald CLUT: activa la&nbsp;vista de&nbsp;referencia (**Reference View**, tecla <kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>R</kbd>), iguala las curvas y&nbsp;tonos en&nbsp;el&nbsp;PNG/TIFF de&nbsp;control hasta que coincidan por&nbsp;completo con&nbsp;el&nbsp;preset RAW original y&nbsp;luego copia los ajustes listos (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> en&nbsp;Windows o&nbsp;<kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> en&nbsp;macOS) a&nbsp;la&nbsp;carta Hald CLUT de&nbsp;referencia.
