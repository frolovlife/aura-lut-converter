# Preguntas frecuentes (FAQ)

<details>
<summary>¿Se suben mis fotos y&nbsp;LUT a&nbsp;algún servidor?</summary>

No. Todo el&nbsp;procesamiento, la&nbsp;generación de&nbsp;tablas, el&nbsp;renderizado de&nbsp;la&nbsp;vista previa y&nbsp;la&nbsp;creación de&nbsp;archivos ZIP ocurren exclusivamente en&nbsp;la&nbsp;memoria operativa de&nbsp;tu navegador. Tus archivos y&nbsp;presets propios nunca salen de&nbsp;tu ordenador.
</details>

<details>
<summary>¿Qué nivel de&nbsp;Hald CLUT y&nbsp;tamaño de&nbsp;LUT de&nbsp;salida debo elegir?</summary>

Para&nbsp;la&nbsp;gran mayoría de&nbsp;tareas de&nbsp;edición de&nbsp;foto y&nbsp;vídeo lo óptimo es&nbsp;generar una referencia **Level&nbsp;8 (512×512&nbsp;px)** y&nbsp;elegir una cuadrícula **33×33×33** al&nbsp;convertir. Si&nbsp;trabajas con&nbsp;degradados suaves de&nbsp;cielo o&nbsp;material logarítmico (Log) en&nbsp;proyectos de&nbsp;cine, utiliza **Level&nbsp;12** o&nbsp;**Level&nbsp;16** y&nbsp;una cuadrícula de&nbsp;salida **65×65×65**.
</details>

<details>
<summary>¿Por qué usar PNG de&nbsp;16&nbsp;bits en&nbsp;lugar de&nbsp;PNG de&nbsp;8&nbsp;bits o&nbsp;JPEG para&nbsp;Hald CLUT?</summary>

Una imagen de&nbsp;8&nbsp;bits almacena solo 256&nbsp;niveles de&nbsp;brillo por&nbsp;canal; al&nbsp;crear una LUT densa (**Level&nbsp;8** y&nbsp;superior) esto no&nbsp;basta, por&nbsp;lo&nbsp;que aparecen escalones (banding) en&nbsp;degradados suaves de&nbsp;cielo y&nbsp;piel. Tampoco debes guardar nunca una carta Hald CLUT en&nbsp;formato **JPEG**, ya&nbsp;que la&nbsp;compresión con&nbsp;pérdida altera los valores exactos de&nbsp;los píxeles y&nbsp;destruye el&nbsp;cubo de&nbsp;color. Usa únicamente **PNG o&nbsp;TIFF de&nbsp;16&nbsp;bits sin pérdida**.
</details>

<details>
<summary>¿Por qué apareció una advertencia de&nbsp;viñeteado, ruido o&nbsp;enfoque al&nbsp;cargar un&nbsp;Hald CLUT?</summary>

Una 3D&nbsp;LUT almacena únicamente una transformación global del&nbsp;color («qué color entra&nbsp;→ qué color sale») y&nbsp;físicamente no&nbsp;puede reproducir efectos locales como viñeteado, grano de&nbsp;película, enfoque, Texture, Clarity o&nbsp;Dehaze. Si&nbsp;esos controles no&nbsp;se&nbsp;desactivaron en&nbsp;Lightroom, Camera Raw o&nbsp;Capture One antes de&nbsp;exportar la&nbsp;carta Hald, se&nbsp;convertirán en&nbsp;manchas de&nbsp;color aleatorias y&nbsp;artefactos. El&nbsp;conversor te&nbsp;advierte de&nbsp;ello antes de&nbsp;empezar.
</details>

<details>
<summary>¿Por qué la&nbsp;comprobación de&nbsp;defectos se&nbsp;equivoca a&nbsp;veces?</summary>

Al&nbsp;volver a&nbsp;guardar archivos **.CUBE** o&nbsp;**.3DL** ya&nbsp;existentes con&nbsp;un cambio fuerte de&nbsp;densidad de&nbsp;cuadrícula (por&nbsp;ejemplo, de&nbsp;**17³** a&nbsp;**65³**) o&nbsp;con curvas artísticas de&nbsp;contraste extremo, la&nbsp;interpolación matemática puede parecerle microcontraste o&nbsp;grano al&nbsp;algoritmo. Aun así, en&nbsp;la&nbsp;inmensa mayoría de&nbsp;los casos funciona perfectamente y&nbsp;el&nbsp;algoritmo se&nbsp;perfecciona continuamente.
</details>

<details>
<summary>¿Por qué mi archivo .VLT se&nbsp;renombró a&nbsp;un nombre corto de&nbsp;8&nbsp;caracteres con&nbsp;cuadrícula 17³?</summary>

El&nbsp;tamaño compacto de&nbsp;cubo **17³** y&nbsp;los nombres cortos del&nbsp;estándar **8.3** (hasta 8&nbsp;caracteres latinos sin espacios) son requisitos técnicos de&nbsp;las cámaras más antiguas de&nbsp;las series **Panasonic VariCam y&nbsp;Lumix**, que siguen utilizándose ampliamente en&nbsp;rodajes. Para&nbsp;que el&nbsp;firmware de&nbsp;estas cámaras reconozca con&nbsp;garantías el&nbsp;archivo desde la&nbsp;tarjeta de&nbsp;memoria, el&nbsp;conversor adapta automáticamente el&nbsp;nombre y&nbsp;la&nbsp;densidad de&nbsp;cuadrícula a&nbsp;este estándar.
</details>

<details>
<summary>¿Por qué algunos archivos se&nbsp;omiten con&nbsp;el&nbsp;estado «Ya es .CUBE 33³»?</summary>

Si&nbsp;el&nbsp;archivo de&nbsp;entrada ya&nbsp;tiene exactamente el&nbsp;mismo formato y&nbsp;tamaño de&nbsp;cuadrícula seleccionados en&nbsp;la&nbsp;salida (por&nbsp;ejemplo, si&nbsp;conviertes **.CUBE 33³** a&nbsp;**.CUBE 33³**), el&nbsp;conversor lo&nbsp;omite para&nbsp;no sobrescribir en&nbsp;vano un&nbsp;archivo idéntico. Si&nbsp;necesitas guardar la&nbsp;tabla en&nbsp;otro formato o&nbsp;cambiar la&nbsp;densidad del&nbsp;cubo, selecciona el&nbsp;formato o&nbsp;tamaño de&nbsp;cuadrícula correspondiente.
</details>

<details>
<summary>¿Por qué los colores en&nbsp;la&nbsp;vista previa pueden diferir ligeramente de&nbsp;mi editor de&nbsp;vídeo o&nbsp;reproductor?</summary>

La&nbsp;visualización depende de&nbsp;la&nbsp;gama de&nbsp;color de&nbsp;tu monitor (**sRGB** o&nbsp;**Display P3**, seleccionable en&nbsp;la&nbsp;cabecera del&nbsp;conversor) y&nbsp;del&nbsp;espacio de&nbsp;color del&nbsp;metraje original (**Rec.709** frente a&nbsp;**Log / HLG / PQ**). El&nbsp;conversor aplica la&nbsp;LUT directamente en&nbsp;el&nbsp;espacio de&nbsp;la&nbsp;gama elegida, sin desplazamientos gamma ocultos del&nbsp;sistema ni&nbsp;ajustes de&nbsp;color adicionales del&nbsp;editor.
</details>

<details>
<summary>¿Por qué necesita OBS Studio el&nbsp;formato OBS CLUT si&nbsp;ya admite .CUBE?</summary>

El&nbsp;formato **OBS CLUT** es&nbsp;una textura nativa para&nbsp;OBS Studio de&nbsp;**512×512&nbsp;px** (cuadrícula 64³) que se&nbsp;carga directamente en&nbsp;la&nbsp;memoria de&nbsp;vídeo sin analizar coordenadas de&nbsp;texto ni&nbsp;recalcular la&nbsp;cuadrícula. En&nbsp;la&nbsp;práctica ofrece tres ventajas:
1. **Inicio y&nbsp;cambio de&nbsp;escenas instantáneos** sin microtirones, incluso si&nbsp;hay varias LUT pesadas activas en&nbsp;las fuentes.
2. **Mayor densidad de&nbsp;tabla (64³)** frente a&nbsp;los **.CUBE** estándar (33³), evitando escalones en&nbsp;degradados suaves de&nbsp;fondo o&nbsp;iluminación del&nbsp;streamer.
3. **Menor carga de&nbsp;GPU en&nbsp;tiempo real:** el&nbsp;shader de&nbsp;OBS lee directamente la&nbsp;textura 2D&nbsp;nativa en&nbsp;PNG/RGBA con&nbsp;filtrado bilineal por&nbsp;hardware, algo muy notable en&nbsp;PC modestos y&nbsp;portátiles con&nbsp;gráfica integrada.
</details>

<details>
<summary>¿Se puede pasar un&nbsp;preset de&nbsp;Lightroom o&nbsp;Photoshop al&nbsp;formato de&nbsp;OBS Studio?</summary>

Sí, y&nbsp;sin doble reconversión: en&nbsp;el&nbsp;generador selecciona directamente la&nbsp;referencia **OBS CLUT (512×512&nbsp;px)**, aplícale tu preset en&nbsp;Lightroom o&nbsp;Photoshop y&nbsp;expórtala como PNG de&nbsp;16&nbsp;bits; el&nbsp;archivo resultante estará listo para&nbsp;usarse en&nbsp;el&nbsp;filtro «Aplicar LUT» de&nbsp;OBS Studio. Encontrarás más detalles sobre cómo transferir presets en&nbsp;los artículos sobre [Lightroom](help-lightroom.md) y&nbsp;[Photoshop](help-photoshop.md).
</details>

<details>
<summary>¿Por qué mis 1D&nbsp;LUT se&nbsp;convierten en&nbsp;un cubo 3D&nbsp;de&nbsp;65³?</summary>

Los formatos **.3DL**, **.VLT**, **Hald CLUT** y&nbsp;**OBS CLUT** son tridimensionales (3D) por&nbsp;naturaleza. Para&nbsp;que puedas utilizar tus curvas 1D&nbsp;en cualquier programa, cámara o&nbsp;reproductor de&nbsp;streaming sin la&nbsp;menor pérdida de&nbsp;suavidad tonal, el&nbsp;conversor despliega automáticamente la&nbsp;tabla 1D&nbsp;en un&nbsp;cubo 3D&nbsp;de&nbsp;alta densidad de&nbsp;**65×65×65**.
</details>

<details>
<summary>¿Por qué algunas de&nbsp;mis 1D&nbsp;LUT no&nbsp;se&nbsp;detectan correctamente?</summary>

Distintos programas y&nbsp;calibradores pueden usar la&nbsp;misma extensión de&nbsp;archivo (por&nbsp;ejemplo, **.lut**, **.1dl** o&nbsp;**.1dlut**) para&nbsp;formatos estructuralmente distintos: desde tablas de&nbsp;texto Iridas hasta archivos binarios propietarios, curvas con&nbsp;encabezados no&nbsp;estándar o&nbsp;tablas con&nbsp;shaper integrado. Al&nbsp;no existir un&nbsp;estándar único para&nbsp;esas extensiones, un&nbsp;analizador universal no&nbsp;siempre puede identificar sin ambigüedad un&nbsp;dialecto poco común. En&nbsp;esos casos se&nbsp;recomienda exportar previamente la&nbsp;tabla desde el&nbsp;programa original al&nbsp;formato estándar **.CUBE**.
</details>
