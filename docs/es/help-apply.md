# Cómo aplicar LUT en&nbsp;diferentes programas

A&nbsp;continuación encontrarás guías breves para&nbsp;cargar LUT listas para&nbsp;usar en&nbsp;los editores de&nbsp;vídeo, editores de&nbsp;fotografía, programas de&nbsp;streaming y&nbsp;aplicaciones móviles más populares.

<details>
<summary>Adobe Premiere Pro</summary>

1. Abre el&nbsp;espacio de&nbsp;trabajo **Color** o&nbsp;el&nbsp;panel **Lumetri Color** (Color de&nbsp;Lumetri).
2. Para&nbsp;una corrección técnica básica (por&nbsp;ejemplo, conversión de&nbsp;Log a&nbsp;Rec.709), abre la&nbsp;pestaña **Basic Correction (Corrección básica)&nbsp;→ Input LUT (LUT de&nbsp;entrada)&nbsp;→ Browse... (Examinar...)** y&nbsp;selecciona el&nbsp;archivo **.CUBE**.
3. Para&nbsp;un acabado creativo, abre la&nbsp;pestaña **Creative (Creativo)&nbsp;→ Look (Aspecto)&nbsp;→ Browse... (Examinar...)**, elige el&nbsp;archivo **.CUBE** y&nbsp;ajusta la&nbsp;intensidad con&nbsp;el&nbsp;control deslizante **Intensity (Intensidad)**.
</details>

<details>
<summary>DaVinci Resolve</summary>

1. Abre los ajustes del&nbsp;proyecto (**File&nbsp;→ Project Settings** o&nbsp;el&nbsp;icono de&nbsp;engranaje en&nbsp;la&nbsp;esquina inferior derecha) y&nbsp;ve&nbsp;a&nbsp;la&nbsp;sección **Color Management** (Gestión del&nbsp;color).
2. En&nbsp;el&nbsp;bloque **Lookup Tables** (Tablas LUT), haz clic en&nbsp;**Open LUT Folder** (Abrir carpeta de&nbsp;LUT), copia tus archivos **.CUBE** o&nbsp;**.3DL** en&nbsp;la&nbsp;carpeta abierta, haz clic en&nbsp;**Update Lists** (Actualizar listas) y&nbsp;luego en&nbsp;**Save** (Guardar).
3. Ve&nbsp;a&nbsp;la&nbsp;pestaña **Color**, haz clic derecho sobre el&nbsp;nodo deseado, elige **LUT** y&nbsp;selecciona el&nbsp;archivo añadido (o&nbsp;arrastra la&nbsp;LUT directamente desde el&nbsp;panel **LUTs** en&nbsp;la&nbsp;esquina superior izquierda sobre el&nbsp;nodo).
</details>

<details>
<summary>Adobe Photoshop</summary>

1. Abre el&nbsp;panel **Adjustments** (Ajustes) y&nbsp;crea una capa de&nbsp;ajuste **Color Lookup** (Consulta de&nbsp;colores).
2. En&nbsp;el&nbsp;panel **Properties** (Propiedades), haz clic en&nbsp;la&nbsp;lista desplegable **3DLUT File (Archivo 3DLUT)&nbsp;→ Load 3D&nbsp;LUT... (Cargar 3D&nbsp;LUT...)**.
3. Selecciona el&nbsp;archivo **.CUBE** o&nbsp;**.3DL**. La&nbsp;intensidad del&nbsp;efecto se&nbsp;puede regular suavemente con&nbsp;la&nbsp;opacidad de&nbsp;la&nbsp;capa (*Opacity*).
</details>

<details>
<summary>Affinity Photo</summary>

1. En&nbsp;la&nbsp;parte inferior del&nbsp;panel **Layers** (Capas), haz clic en&nbsp;el&nbsp;icono de&nbsp;capas de&nbsp;ajuste (**Adjustments**) y&nbsp;elige **LUT**.
2. En&nbsp;la&nbsp;ventana que se&nbsp;abre, haz clic en&nbsp;**Load LUT...** (Cargar LUT...) y&nbsp;selecciona el&nbsp;archivo **.CUBE** o&nbsp;**.3DL**.
3. Si&nbsp;es&nbsp;necesario, ajusta la&nbsp;opacidad de&nbsp;la&nbsp;capa (*Opacity*) o&nbsp;el&nbsp;modo de&nbsp;fusión.
</details>

<details>
<summary>Final Cut Pro</summary>

1. Abre el&nbsp;explorador de&nbsp;efectos (**Effects**, atajo <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>5</kbd>) y&nbsp;busca el&nbsp;efecto **Custom LUT** (LUT personalizado) en&nbsp;la&nbsp;categoría **Color**.
2. Arrastra **Custom LUT** sobre el&nbsp;clip deseado o&nbsp;sobre una capa de&nbsp;ajuste en&nbsp;la&nbsp;línea de&nbsp;tiempo.
3. En&nbsp;el&nbsp;inspector de&nbsp;la&nbsp;derecha, abre la&nbsp;lista **LUT&nbsp;→ Choose Custom LUT... (Seleccionar LUT personalizado...)**, elige el&nbsp;archivo **.CUBE** y&nbsp;ajusta la&nbsp;intensidad con&nbsp;el&nbsp;control deslizante **Mix** (Mezcla).
</details>

<details>
<summary>OBS Studio</summary>

1. En&nbsp;el&nbsp;bloque **Sources** (Fuentes), haz clic derecho sobre tu cámara, captura de&nbsp;juego o&nbsp;escena y&nbsp;selecciona **Filters** (Filtros).
2. En&nbsp;la&nbsp;sección **Effect Filters** (Filtros de&nbsp;efectos), haz clic en&nbsp;**+** y&nbsp;añade el&nbsp;filtro **Apply LUT** (Aplicar LUT).
3. Haz clic en&nbsp;**Browse** (Examinar) y&nbsp;selecciona un&nbsp;archivo **.CUBE** o&nbsp;**OBS CLUT** (`*_OBS.png`), después ajusta la&nbsp;intensidad con&nbsp;el&nbsp;control deslizante **Amount** (Cantidad).
</details>

<details>
<summary>Concat</summary>

La&nbsp;interfaz de&nbsp;**Concat** funciona igual en&nbsp;todas las plataformas (Windows, macOS, Linux, Android, iOS):
1. Abre tu proyecto, selecciona el&nbsp;clip de&nbsp;vídeo deseado en&nbsp;la&nbsp;línea de&nbsp;tiempo y&nbsp;abre el&nbsp;panel **Adjust** (Ajustar) o&nbsp;**Filters** (Filtros).
2. Ve&nbsp;a&nbsp;la&nbsp;categoría **LUT**, pulsa el&nbsp;botón de&nbsp;importación (**+&nbsp;/ Import**) y&nbsp;elige el&nbsp;archivo **.CUBE**.
3. Ajusta la&nbsp;intensidad de&nbsp;aplicación de&nbsp;la&nbsp;LUT con&nbsp;el&nbsp;control deslizante.

*Nota:* en&nbsp;algunas compilaciones móviles recientes de&nbsp;Concat los desarrolladores ocultaron temporalmente el&nbsp;botón de&nbsp;importación de&nbsp;LUT personalizadas durante una actualización del&nbsp;motor; en&nbsp;cuanto vuelva la&nbsp;función, la&nbsp;importación funcionará exactamente igual.
</details>

<details>
<summary>Movavi</summary>

1. Ve&nbsp;a&nbsp;la&nbsp;pestaña **Filtros** (icono de&nbsp;varita mágica en&nbsp;el&nbsp;panel izquierdo) y&nbsp;abre la&nbsp;categoría **LUT**.
2. Haz clic en&nbsp;**Añadir LUT** (o&nbsp;en&nbsp;el&nbsp;icono **+**) y&nbsp;selecciona el&nbsp;archivo **.CUBE** o&nbsp;**.3DL** en&nbsp;tu ordenador.
3. Arrastra la&nbsp;LUT añadida sobre el&nbsp;fragmento de&nbsp;vídeo deseado en&nbsp;la&nbsp;línea de&nbsp;tiempo y&nbsp;ajusta la&nbsp;intensidad haciendo clic en&nbsp;el&nbsp;icono de&nbsp;estrella del&nbsp;clip.
</details>

<details>
<summary>CapCut (Desktop)</summary>

1. Abre la&nbsp;pestaña **Adjustment** (Ajuste) en&nbsp;el&nbsp;menú superior izquierdo y&nbsp;ve&nbsp;a&nbsp;la&nbsp;sección **LUT**.
2. Haz clic en&nbsp;**Import** (Importar) y&nbsp;carga el&nbsp;archivo **.CUBE** o&nbsp;**.3DL**.
3. Arrastra la&nbsp;LUT cargada a&nbsp;una pista sobre el&nbsp;vídeo y&nbsp;regula su&nbsp;intensidad con&nbsp;el&nbsp;control deslizante **Strength** (Intensidad).
</details>

<details>
<summary>VN Video Editor</summary>

1. Selecciona el&nbsp;vídeo en&nbsp;la&nbsp;línea de&nbsp;tiempo, pulsa **Filter** (Filtro) en&nbsp;el&nbsp;menú inferior y&nbsp;luego el&nbsp;botón **+** (Añadir) a&nbsp;la&nbsp;izquierda de&nbsp;la&nbsp;lista de&nbsp;filtros.
2. Pulsa **Import from File App** (Importar desde la&nbsp;app Archivos) o&nbsp;envía el&nbsp;archivo **.CUBE** a&nbsp;VN mediante el&nbsp;menú del&nbsp;sistema «Compartir».
3. Crea o&nbsp;selecciona una carpeta para&nbsp;presets, aplica la&nbsp;LUT importada al&nbsp;clip y&nbsp;ajusta su&nbsp;intensidad.
</details>
