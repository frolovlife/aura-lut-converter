# Crear LUT desde capas de&nbsp;ajuste de&nbsp;Adobe Photoshop

Muchos especialistas montan su gradación de&nbsp;color en&nbsp;Adobe Photoshop para&nbsp;agilizar el&nbsp;flujo en&nbsp;foto o&nbsp;vídeo y&nbsp;exportan el&nbsp;resultado a&nbsp;**.CUBE** con&nbsp;la&nbsp;herramienta integrada (**File&nbsp;→ Export&nbsp;→ Color Lookup Tables**). Sin&nbsp;embargo, Photoshop no&nbsp;se&nbsp;lleva bien con&nbsp;sus propias herramientas: la&nbsp;exportación integrada suele ignorar modos de&nbsp;fusión complejos, grupos anidados o&nbsp;capas duplicadas, haciendo que la&nbsp;LUT se&nbsp;guarde con&nbsp;errores o&nbsp;totalmente vacía.

> [!TIP]
> **Por&nbsp;qué el&nbsp;método Hald CLUT es&nbsp;más fiable que la&nbsp;exportación integrada de&nbsp;Photoshop:** la&nbsp;exportación nativa intenta «recalcular» matemáticamente solo las capas de&nbsp;ajuste básicas sobre una capa de&nbsp;fondo *Background*. El&nbsp;método mediante **Hald CLUT** funciona de&nbsp;otro modo: Photoshop procesa toda la&nbsp;pila de&nbsp;capas, modos de&nbsp;fusión y&nbsp;opacidades en&nbsp;16&nbsp;bits directamente sobre los píxeles de&nbsp;la&nbsp;carta, de&nbsp;modo que la&nbsp;LUT resultante reproduce el&nbsp;etalonaje uno a&nbsp;uno.

## 1. Se transfieren perfectamente (usar sin problema)

Cualquier capa de&nbsp;ajuste o&nbsp;de&nbsp;relleno que modifique el&nbsp;color y&nbsp;el&nbsp;brillo píxel a&nbsp;píxel se&nbsp;graba sin pérdida en&nbsp;Hald CLUT:
* **Curves (Curvas) y&nbsp;Levels (Niveles)**&nbsp;— curva general y&nbsp;ajustes por&nbsp;canal (Red, Green, Blue).
* **Selective Color (Corrección selectiva)**&nbsp;— ajuste fino de&nbsp;rangos de&nbsp;color concretos y&nbsp;tonos neutros.
* **Color Balance (Equilibrio de&nbsp;color)**&nbsp;— balance independiente de&nbsp;sombras, medios tonos e&nbsp;iluminaciones.
* **Hue/Saturation (Tono/Saturación) y&nbsp;Vibrance (Intensidad)**&nbsp;— a&nbsp;diferencia de&nbsp;Lightroom, aquí *Vibrance* se&nbsp;renderiza directamente en&nbsp;píxeles y&nbsp;se&nbsp;transfiere sin sorpresas.
* **Channel Mixer (Mezclador de&nbsp;canales) y&nbsp;Black&nbsp;&amp;&nbsp;White (Blanco y&nbsp;negro)**&nbsp;— mezcla cruzada de&nbsp;canales y&nbsp;monocromo.
* **Gradient Map (Mapa de&nbsp;degradado), Photo Filter (Filtro de&nbsp;fotografía), Color Lookup**&nbsp;— incluida la&nbsp;combinación de&nbsp;varias LUT existentes en&nbsp;una nueva.
* **Solid Color (Color uniforme) y&nbsp;capas con&nbsp;modos de&nbsp;fusión**&nbsp;— rellenos y&nbsp;capas de&nbsp;virado en&nbsp;modos *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* con&nbsp;cualquier opacidad (*Opacity* y&nbsp;*Fill*).

## 2. Qué desactivar antes de&nbsp;exportar

Como en&nbsp;cualquier 3D&nbsp;LUT, los efectos espaciales que dependen de&nbsp;coordenadas o&nbsp;píxeles vecinos se&nbsp;convierten en&nbsp;artefactos sobre la&nbsp;carta:
* **Máscaras de&nbsp;capa (Layer Masks)**&nbsp;— máscaras degradadas, radiales o&nbsp;pintadas con&nbsp;pincel en&nbsp;las capas de&nbsp;ajuste (elimínalas o&nbsp;desactívalas temporalmente con <kbd>Shift</kbd>&nbsp;+ clic en&nbsp;la&nbsp;miniatura de&nbsp;la&nbsp;máscara).
* **Filtros inteligentes, desenfoque, enfoque y&nbsp;ruido**&nbsp;— *Gaussian Blur*, *High Pass*, *Unsharp Mask*, *Add Noise*, *Camera Raw Filter* con&nbsp;textura, grano o&nbsp;viñeteado.
* **Viñeteado y&nbsp;destellos de&nbsp;luz**&nbsp;— degradados radiales en&nbsp;los bordes del&nbsp;encuadre y&nbsp;halos luminosos.

## Algoritmo paso a&nbsp;paso mediante Hald CLUT

1. Genera en&nbsp;**Aura LUT Converter** una carta de&nbsp;referencia (**Identity Hald CLUT**; para&nbsp;la&nbsp;mayoría de&nbsp;tareas lo&nbsp;óptimo es&nbsp;**Level&nbsp;8&nbsp;— 512×512&nbsp;px**).
2. Abre el&nbsp;PNG generado en&nbsp;**Adobe Photoshop** y&nbsp;comprueba que el&nbsp;documento trabaje en&nbsp;modo **16&nbsp;bits** y&nbsp;perfil sRGB:
   * **Image&nbsp;→ Mode&nbsp;→ 16&nbsp;Bits/Channel** (debe estar marcada la&nbsp;opción **16&nbsp;Bits/Channel**).
   * Perfil de&nbsp;color del&nbsp;documento:&nbsp;**sRGB IEC61966-2.1**.
3. Arrastra tu carpeta o&nbsp;grupo con&nbsp;capas de&nbsp;ajuste desde el&nbsp;proyecto de&nbsp;trabajo por&nbsp;encima de&nbsp;la&nbsp;capa Hald CLUT (o&nbsp;aplica **Camera Raw Filter** sobre una copia de&nbsp;la&nbsp;capa Hald tras desactivar *Texture*, *Clarity*, *Dehaze*, *Sharpening*, *Noise Reduction*, *Vignetting* y&nbsp;*Grain*).
4. Asegúrate de&nbsp;que no&nbsp;haya máscaras ni&nbsp;efectos espaciales en&nbsp;las capas y&nbsp;que la&nbsp;imagen no&nbsp;tenga marco ni&nbsp;haya sido reescalada (el&nbsp;lienzo debe seguir siendo exactamente de&nbsp;512×512&nbsp;px).
5. Guarda el&nbsp;resultado sin pérdida mediante **File&nbsp;→ Save a&nbsp;Copy** (o&nbsp;**File&nbsp;→ Export&nbsp;→ Export As**):
   * Formato: **PNG (16&nbsp;bits)** o&nbsp;**TIFF (16&nbsp;bits, sin compresión o&nbsp;LZW&nbsp;/ ZIP)**.
   * Si&nbsp;usas *Export As*: desmarca **Convert to&nbsp;sRGB** si&nbsp;el&nbsp;perfil ya&nbsp;es&nbsp;sRGB y&nbsp;deja la&nbsp;escala estrictamente al&nbsp;**100&nbsp;%**.
6. Carga el&nbsp;archivo guardado en&nbsp;**Aura LUT Converter** y&nbsp;conviértelo a&nbsp;**.CUBE** (se&nbsp;recomienda cuadrícula **33×33×33**) o&nbsp;a&nbsp;cualquier otro formato deseado.

> [!WARNING]
> **No&nbsp;utilices Save for Web (Legacy):** la&nbsp;exportación heredada *Save for Web* reduce forzosamente la&nbsp;profundidad de&nbsp;color a&nbsp;**8&nbsp;bits**, lo&nbsp;que puede provocar escalones en&nbsp;degradados suaves de&nbsp;la&nbsp;LUT final. Guarda siempre Hald CLUT mediante **File&nbsp;→ Save a&nbsp;Copy** en&nbsp;PNG o&nbsp;TIFF de&nbsp;**16&nbsp;bits**.
