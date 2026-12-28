# Preguntas frecuentes (FAQ)

<details>
<summary>¿Se suben mis fotos y&nbsp;LUT a&nbsp;algún servidor?</summary>

No. Todo el procesamiento, la generación de tablas, el renderizado del monitor visual y la creación de archivos ZIP se realizan exclusivamente en la memoria RAM de tu navegador. Tus archivos y preajustes personales nunca salen de tu ordenador.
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
<summary>¿Por qué algunos archivos se omiten con el estado «Duplicado»?</summary>

Si un archivo de entrada ya tiene exactamente el mismo formato y tamaño de malla seleccionados para la salida (por ejemplo, al convertir **.CUBE 33³** a **.CUBE 33³**), el conversor lo omite con el estado **«Duplicado»** para no sobrescribir un archivo idéntico innecesariamente. Si necesitas volver a guardar la tabla en otro formato o cambiar la densidad del cubo, selecciona el formato o el tamaño de malla correspondientes.
</details>

<details>
<summary>¿Por qué los colores en el monitor visual pueden verse ligeramente distintos a los de mi editor de vídeo o reproductor?</summary>

La visualización depende de la gama de color de tu monitor (**sRGB** o **Display P3** — se cambia en los [ajustes](help-settings.md)) y del espacio de color del material original (**Rec.709** frente a **Log / HLG / PQ**). El monitor visual aplica el LUT directamente en el espacio de la gama elegida, sin desplazamientos gamma ocultos del sistema ni ajustes de color adicionales del editor.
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
<summary>¿Por qué mis 1D&nbsp;LUT se&nbsp;convierten en&nbsp;un cubo 3D?</summary>

Para que puedas utilizar tus curvas 1D en cualquier programa, cámara o reproductor de streaming sin la menor pérdida de suavidad en las transiciones tonales, el conversor expande automáticamente una tabla 1D en un cubo 3D completo. Al elegir un tamaño de malla de salida concreto, la curva 1D se expande directamente a él, mientras que en el modo **«Igual que el origen (1:1)»** se utiliza una malla de alta densidad de **65³**.
</details>
