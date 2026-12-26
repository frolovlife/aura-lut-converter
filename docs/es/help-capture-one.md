# Crear LUT desde estilos y&nbsp;ajustes de&nbsp;Capture One

**Capture&nbsp;One** es&nbsp;famoso por&nbsp;su motor de&nbsp;color y&nbsp;su flexible editor de&nbsp;color (*Color Editor*), pero no&nbsp;ofrece exportación nativa a&nbsp;**.CUBE**. Con&nbsp;**Hald CLUT** puedes transferir tus estilos y&nbsp;ajustes de&nbsp;Capture&nbsp;One a&nbsp;una 3D&nbsp;LUT completa.

> [!NOTE]
> **Aura LUT Converter** admite la importación directa de paquetes de estilos **.COSTYLEPACK** y perfiles de color **.ICC** / **.ICM**. Si ya tienes un archivo de estilo o perfil listo, basta con arrastrarlo al conversor. La siguiente guía resulta útil cuando necesitas convertir en un LUT una gradación manual o una combinación de ajustes directamente desde un proyecto activo de Capture One.

> [!IMPORTANT]
> **Particularidades del&nbsp;motor de&nbsp;color de&nbsp;Capture&nbsp;One:** al&nbsp;igual que en&nbsp;Lightroom, los archivos RAW en&nbsp;Capture&nbsp;One utilizan un&nbsp;**perfil ICC de&nbsp;cámara** y&nbsp;una curva tonal base (*Film Standard*, *Film Extra Shadow*, etc.), mientras que un&nbsp;PNG importado con&nbsp;la&nbsp;carta Hald CLUT se&nbsp;procesa como una imagen sRGB terminada. Además, Capture&nbsp;One genera la&nbsp;vista previa según la&nbsp;receta de&nbsp;procesamiento activa (**Proof Profile**), por&nbsp;lo&nbsp;que antes de&nbsp;empezar debes activar obligatoriamente la&nbsp;vista previa del&nbsp;perfil **sRGB**.

## 1. Se transfieren perfectamente (usar sin problema)

Estas herramientas trabajan estrictamente píxel a&nbsp;píxel sin analizar zonas vecinas y&nbsp;se&nbsp;graban en&nbsp;Hald CLUT con&nbsp;máxima precisión:
* **White Balance (Equilibrio de&nbsp;blancos)**&nbsp;— deslizadores *Kelvin* y&nbsp;*Tint* (en&nbsp;un&nbsp;archivo PNG funcionan como un&nbsp;desplazamiento lineal del&nbsp;balance de&nbsp;color).
* **Exposure, Brightness, Saturation (Exposición, Brillo, Saturación)**&nbsp;— ajuste global de&nbsp;brillo y&nbsp;saturación.
* **Levels (Niveles)**&nbsp;— tanto el&nbsp;canal general *RGB* como los niveles por&nbsp;canal (*Red*, *Green*, *Blue*).
* **Curve (Curvas: RGB y&nbsp;Luma)**&nbsp;— se&nbsp;transfiere tanto la&nbsp;*curva RGB* clásica (que también aumenta la&nbsp;saturación) como la&nbsp;exclusiva **curva Luma** (cambia solo la&nbsp;luminosidad sin alterar los tonos).
* **Color Editor (Editor de&nbsp;color: Basic, Advanced, Skin Tone)**&nbsp;— la&nbsp;herramienta principal de&nbsp;Capture&nbsp;One: los desplazamientos de&nbsp;*Hue*, *Saturation*, *Lightness* y&nbsp;la&nbsp;uniformidad de&nbsp;tonos de&nbsp;piel (*Uniformity*) se&nbsp;transfieren prácticamente sin pérdida.
* **Color Balance (Equilibrio de&nbsp;color)**&nbsp;— ruedas de&nbsp;color y&nbsp;deslizadores de&nbsp;brillo para&nbsp;*Shadow*, *Midtone*, *Highlight* y&nbsp;*Master*.
* **Black&nbsp;&amp;&nbsp;White (Blanco y&nbsp;negro)**&nbsp;— conversión a&nbsp;monocromo y&nbsp;mezclador de&nbsp;canales.

## 2. Se transfieren con&nbsp;alteraciones (mejor sustituir y&nbsp;poner a&nbsp;cero)

Estas herramientas usan algoritmos adaptativos y&nbsp;dependen del&nbsp;perfil de&nbsp;entrada:
* **Contrast (Contraste)**&nbsp;— utiliza una curva en&nbsp;S no&nbsp;lineal que depende del&nbsp;perfil base.
  *Por&nbsp;qué sustituirlo:* poner a&nbsp;0&nbsp;y&nbsp;construir el&nbsp;contraste en&nbsp;**Curve** (*RGB* o&nbsp;*Luma*).
* **High Dynamic Range (HDR: Highlight, Shadow, White, Black)**&nbsp;— en&nbsp;Capture&nbsp;One actúa localmente teniendo en&nbsp;cuenta los píxeles vecinos. En&nbsp;una LUT se&nbsp;convierte en&nbsp;una curva brusca y&nbsp;aplana la&nbsp;imagen.
  *Por&nbsp;qué sustituirlo:* poner a&nbsp;cero los 4&nbsp;controles y&nbsp;curvar suavemente los extremos en&nbsp;**Curve** o&nbsp;**Levels**.
* **Base Characteristics (Características base: ICC Profile y&nbsp;Curve)**&nbsp;— en&nbsp;una toma RAW la&nbsp;curva *Film Standard* ya&nbsp;añade un&nbsp;contraste base notable, mientras que en&nbsp;la&nbsp;carta PNG se&nbsp;utiliza un&nbsp;perfil sRGB lineal. Si&nbsp;tu estilo está pensado para&nbsp;*Film Standard*, tras aplicarlo a&nbsp;Hald CLUT añade una ligera curva en&nbsp;S en&nbsp;**Curve**.

## 3. No&nbsp;se transfieren o&nbsp;rompen la&nbsp;LUT (desactivar obligatoriamente)

Los filtros espaciales y&nbsp;efectos de&nbsp;textura generan artefactos de&nbsp;color y&nbsp;ruido al&nbsp;aplicarse sobre la&nbsp;carta Hald CLUT:
* **Clarity y&nbsp;Structure (Claridad y&nbsp;Estructura)**&nbsp;— poner a&nbsp;**0** con&nbsp;cualquier método (*Natural*, *Punch*, *Neutral*, *Classic*).
* **Dehaze (Borrar neblina)**&nbsp;— poner a&nbsp;**0**.
* **Sharpening y&nbsp;Noise Reduction (Enfoque y&nbsp;Reducción de&nbsp;ruido)**&nbsp;— en&nbsp;la&nbsp;pestaña *Details* poner todo a&nbsp;**0**.
* **Film Grain (Grano de&nbsp;película)**&nbsp;— desactivar (*Impact* a&nbsp;**0**).
* **Vignetting y&nbsp;Lens Correction (Viñeteado y&nbsp;Corrección de&nbsp;lente)**&nbsp;— desactivar viñeteado, distorsión y&nbsp;aberraciones cromáticas.
* **Layers (Capas con&nbsp;máscaras)**&nbsp;— eliminar todas las capas de&nbsp;ajuste con&nbsp;máscaras, degradados y&nbsp;máscaras de&nbsp;luminancia.
* **Máscaras de&nbsp;selección en&nbsp;Color Editor**&nbsp;— antes de&nbsp;exportar asegúrate de&nbsp;que esté desmarcada la&nbsp;opción **View Selected Color Range** (de&nbsp;lo&nbsp;contrario, la&nbsp;carta se&nbsp;exportará en&nbsp;blanco y&nbsp;negro con&nbsp;el&nbsp;color aislado).

## Algoritmo paso a&nbsp;paso de&nbsp;exportación Hald desde Capture One

1. Genera en&nbsp;**Aura LUT Converter** una carta de&nbsp;referencia (**Identity Hald CLUT**; lo&nbsp;óptimo es&nbsp;**Level&nbsp;8&nbsp;— 512×512&nbsp;px** o&nbsp;**OBS CLUT** si&nbsp;creas una LUT para&nbsp;directos).
2. Importa el&nbsp;archivo en&nbsp;un catálogo o&nbsp;sesión de&nbsp;**Capture&nbsp;One** y&nbsp;activa la&nbsp;vista previa del&nbsp;perfil sRGB: **View&nbsp;→ Proof Profile&nbsp;→ sRGB IEC61966-2.1**.
3. Aplica el&nbsp;estilo o&nbsp;los ajustes deseados y&nbsp;luego pon a&nbsp;cero las herramientas prohibidas: **Contrast**, **HDR** (*Highlight*, *Shadow*, *White*, *Black*), **Clarity**, **Structure**, **Dehaze**, **Sharpening**, **Noise Reduction**, **Film Grain**, **Vignetting** y&nbsp;elimina todas las capas con&nbsp;máscaras.
4. Para&nbsp;el&nbsp;ajuste fino de&nbsp;color y&nbsp;contraste utiliza únicamente **White Balance**, **Exposure**, **Brightness**, **Saturation**, **Levels**, **Curve**, **Color Editor** y&nbsp;**Color Balance**.
5. Configura una receta de&nbsp;exportación (**Export / Process Recipe**) con&nbsp;parámetros estrictos:
   * **Format:** **PNG** o&nbsp;**TIFF** (sin compresión o&nbsp;**ZIP / LZW**).
   * **Bit Depth:** **16&nbsp;bits** (*16&nbsp;bit*).
   * **ICC Profile:** **sRGB IEC61966-2.1**.
   * **Scale:** **Fixed&nbsp;— 100&nbsp;%** (el&nbsp;tamaño del&nbsp;archivo de&nbsp;salida debe seguir siendo exactamente 512×512&nbsp;px).
   * **Adjustments / Sharpening:** **No Output Sharpening** (enfoque de&nbsp;salida completamente desactivado).
6. Añade el&nbsp;archivo exportado en&nbsp;el&nbsp;módulo **Conversor** de&nbsp;**Aura LUT Converter** y&nbsp;conviértelo a&nbsp;**.CUBE** (se&nbsp;recomienda cuadrícula **33×33×33**) o&nbsp;a&nbsp;otro formato deseado.

> [!TIP]
> **Ajuste cómodo del&nbsp;estilo antes de&nbsp;exportar:** al&nbsp;igual que ocurre con&nbsp;Lightroom, ajustar un&nbsp;estilo sobre los cuadraditos de&nbsp;colores de&nbsp;un Hald CLUT resulta incómodo. Importa en&nbsp;Capture&nbsp;One una fotografía de&nbsp;control en&nbsp;**PNG o&nbsp;TIFF de&nbsp;16&nbsp;bits en&nbsp;sRGB**, activa el&nbsp;modo comparación (**Before / After**, tecla <kbd>Y</kbd>), iguala en&nbsp;esa toma las curvas y&nbsp;el&nbsp;*Color Editor* hasta que coincidan con&nbsp;el&nbsp;estilo RAW original y&nbsp;transfiere los ajustes a&nbsp;la&nbsp;carta Hald CLUT de&nbsp;referencia mediante **Copy Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>) y&nbsp;**Apply Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>).
