# Crear LUT desde capas de&nbsp;ajuste de&nbsp;Affinity Photo

**Affinity Photo** ofrece un&nbsp;completo conjunto de&nbsp;capas de&nbsp;ajuste (*Adjustment Layers*), pero no&nbsp;dispone de&nbsp;exportación nativa de&nbsp;tu pila de&nbsp;correcciones a&nbsp;**.CUBE** o&nbsp;**.3DL** (la&nbsp;función *Infer LUT* solo estima el&nbsp;color a&nbsp;partir de&nbsp;dos fotografías y&nbsp;no&nbsp;permite controlar la&nbsp;cuadrícula). Con&nbsp;**Hald CLUT** puedes guardar cualquier gradación de&nbsp;color de&nbsp;Affinity Photo en&nbsp;una 3D&nbsp;LUT completa sin pérdida de&nbsp;calidad.

## 1. Qué se&nbsp;transfiere perfectamente (usar sin problema)

Cualquier capa de&nbsp;ajuste (**Adjustment Layers**) o&nbsp;de&nbsp;relleno que modifique el&nbsp;color y&nbsp;el&nbsp;brillo píxel a&nbsp;píxel se&nbsp;graba en&nbsp;Hald CLUT sin distorsiones:
* **Curves (Curvas) y&nbsp;Levels (Niveles)**&nbsp;— curva general de&nbsp;luminosidad (*Master*) y&nbsp;ajustes por&nbsp;canal (*Red*, *Green*, *Blue*).
* **Selective Color (Corrección selectiva)**&nbsp;— ajuste preciso de&nbsp;rangos de&nbsp;color concretos y&nbsp;tonos neutros.
* **Color Balance (Equilibrio de&nbsp;color)**&nbsp;— equilibrio independiente de&nbsp;sombras, medios tonos e&nbsp;iluminaciones.
* **HSL (Tono&nbsp;/ Saturación&nbsp;/ Luminosidad) y&nbsp;Vibrance (Intensidad)**&nbsp;— corrección global y&nbsp;sectorial de&nbsp;la&nbsp;saturación.
* **Channel Mixer (Mezclador de&nbsp;canales) y&nbsp;Black&nbsp;&amp;&nbsp;White (Blanco y&nbsp;negro)**&nbsp;— mezcla cruzada de&nbsp;canales y&nbsp;monocromo.
* **Gradient Map (Mapa de&nbsp;degradado), Photo Filter (Filtro de&nbsp;fotografía), Recolour y&nbsp;LUT**&nbsp;— incluida la&nbsp;combinación de&nbsp;varias LUT en&nbsp;una sola.
* **Fill Layer (Capas de&nbsp;relleno) y&nbsp;modos de&nbsp;fusión**&nbsp;— capas de&nbsp;virado en&nbsp;modos *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* con&nbsp;cualquier opacidad (*Opacity*).

## 2. Qué desactivar antes de&nbsp;exportar

Como en&nbsp;otros editores, los efectos espaciales y&nbsp;las máscaras que dependen de&nbsp;coordenadas de&nbsp;píxeles provocan artefactos en&nbsp;la&nbsp;carta:
* **Máscaras de&nbsp;capa (Masks)**&nbsp;— máscaras integradas en&nbsp;capas de&nbsp;ajuste y&nbsp;capas de&nbsp;máscara independientes (elimínalas o&nbsp;desmarca su&nbsp;visibilidad en&nbsp;el&nbsp;panel *Layers*).
* **Filtros en&nbsp;vivo (Live Filter Layers)**&nbsp;— *Clarity*, *Unsharp Mask*, *High Pass*, *Gaussian Blur*, *Add Noise*, *Denoise*, *Vignette* (desactívalos por&nbsp;completo o&nbsp;elimínalos).
* **Efectos de&nbsp;capa (Layer Effects / FX)**&nbsp;— resplandores, superposiciones de&nbsp;degradado (*Gradient Overlay*) y&nbsp;contornos.

## Algoritmo paso a&nbsp;paso mediante Hald CLUT

1. Genera en&nbsp;**Aura LUT Converter** una carta de&nbsp;referencia (**Identity Hald CLUT**; lo&nbsp;óptimo es&nbsp;**Level&nbsp;8&nbsp;— 512×512&nbsp;px** o&nbsp;**OBS CLUT**).
2. Abre el&nbsp;PNG descargado en&nbsp;**Affinity Photo** y&nbsp;comprueba la&nbsp;profundidad de&nbsp;color y&nbsp;el&nbsp;perfil del&nbsp;documento en&nbsp;**Document&nbsp;→ Convert Format&nbsp;/ ICC Profile**:
   * **Color Format:** **RGB/16** (16&nbsp;bits por&nbsp;canal).
   * **Color Profile:** **sRGB IEC61966-2.1**.
3. Copia tu grupo de&nbsp;capas de&nbsp;ajuste desde el&nbsp;documento de&nbsp;trabajo por&nbsp;encima de&nbsp;la&nbsp;capa Hald CLUT (o&nbsp;aplica ajustes en&nbsp;el&nbsp;módulo **Develop Persona** tras desactivar *Clarity*, *Detail Refinement*, *Noise Reduction*, *Lens Correction* y&nbsp;*Post-Crop Vignette*).
4. Asegúrate de&nbsp;que todas las máscaras y&nbsp;filtros en&nbsp;vivo estén desactivados y&nbsp;de&nbsp;que el&nbsp;tamaño del&nbsp;lienzo siga siendo de&nbsp;512×512&nbsp;px.
5. Abre la&nbsp;ventana de&nbsp;exportación (**File&nbsp;→ Export**) y&nbsp;configura los parámetros:
   * **Formato:** **PNG** o&nbsp;**TIFF**.
   * **Pixel Format:** **Use document format** o&nbsp;explícitamente **RGB 16-bit** (16&nbsp;bits).
   * **Size:** mantén el&nbsp;tamaño original (512×512&nbsp;px) sin escalar.
   * **ICC Profile:** **Use document profile** (*sRGB IEC61966-2.1*).
6. Carga el&nbsp;archivo guardado en&nbsp;el&nbsp;módulo **«Conversor por&nbsp;lotes»** de&nbsp;**Aura LUT Converter** y&nbsp;conviértelo a&nbsp;**.CUBE** (se&nbsp;recomienda cuadrícula **33×33×33**) o&nbsp;al&nbsp;formato que necesites.

> [!TIP]
> Si&nbsp;vas a&nbsp;crear una gradación de&nbsp;color en&nbsp;**Affinity Photo** desde cero específicamente para&nbsp;una futura LUT, resulta muy cómodo colocar dos capas inferiores en&nbsp;el&nbsp;documento: una fotografía de&nbsp;prueba y&nbsp;la&nbsp;carta **Hald CLUT**, y&nbsp;encima añadir un&nbsp;grupo común de&nbsp;capas de&nbsp;ajuste. Ajusta el&nbsp;color mirando la&nbsp;fotografía y, antes de&nbsp;exportar, oculta simplemente la&nbsp;capa de&nbsp;la&nbsp;foto para&nbsp;que quede solo el&nbsp;**Hald CLUT** etalonado.
