# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><nobr><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg">&nbsp;English</a></nobr> · <nobr><a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg">&nbsp;Русский</a></nobr> · <nobr><a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg">&nbsp;Deutsch</a></nobr> · <nobr><a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg">&nbsp;Français</a></nobr> · <nobr><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg">&nbsp;<b>Español</b></nobr> · <nobr><a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg">&nbsp;Italiano</a></nobr> · <nobr><a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg">&nbsp;Português</a></nobr> · <nobr><a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg">&nbsp;Português (Brasil)</a></nobr> · <nobr><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg">&nbsp;Nederlands</a></nobr> · <nobr><a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg">&nbsp;Polski</a></nobr> · <nobr><a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg">&nbsp;Čeština</a></nobr> · <nobr><a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg">&nbsp;Română</a></nobr> · <nobr><a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg">&nbsp;Srpski (gajica)</a></nobr> · <nobr><a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg">&nbsp;Türkçe</a></nobr> · <nobr><a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg">&nbsp;Tiếng Việt</a></nobr> · <nobr><a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg">&nbsp;Bahasa Indonesia</a></nobr> · <nobr><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg">&nbsp;日本語</a></nobr> · <nobr><a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg">&nbsp;한국어</a></nobr> · <nobr><a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg">&nbsp;简体中文</a></nobr> · <nobr><a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg">&nbsp;繁體中文（香港）</a></nobr></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"></p>

---

**Aura LUT Converter** es&nbsp;una&nbsp;herramienta especializada para&nbsp;trabajar con&nbsp;tablas de&nbsp;consulta de&nbsp;color (LUT) utilizadas en&nbsp;etalonaje de&nbsp;fotografía, vídeo y&nbsp;cine. Está diseñada para&nbsp;fotógrafos, videógrafos, retocadores, editores de&nbsp;vídeo, coloristas, streamers y&nbsp;creadores de&nbsp;contenido.

Esta aplicación web independiente genera cartas **Hald&nbsp;CLUT** neutras (identity) sin&nbsp;pérdida para&nbsp;crear tus propias LUT y&nbsp;realiza conversiones por&nbsp;lotes entre formatos LUT con&nbsp;precisión quirúrgica mediante interpolación 3D&nbsp;tetraédrica. Un&nbsp;visor interactivo Antes&nbsp;/ Después integrado te&nbsp;ayuda a&nbsp;evaluar y&nbsp;elegir la&nbsp;LUT adecuada para&nbsp;cada toma.

**Aura LUT Converter** se&nbsp;ejecuta completamente de&nbsp;forma local en&nbsp;tu&nbsp;navegador: nunca se&nbsp;sube ningún archivo a&nbsp;ningún servidor y&nbsp;no&nbsp;se&nbsp;utilizan bibliotecas externas.

## Características

* **Presets de&nbsp;Lightroom y&nbsp;Photoshop listos para&nbsp;cualquier editor de&nbsp;vídeo.** Convierte tus ajustes preestablecidos de&nbsp;color favoritos en&nbsp;LUT 3D&nbsp;universales para&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio y&nbsp;monitores de&nbsp;cámara.
* **Privacidad total y&nbsp;velocidad instantánea.** Todo se&nbsp;procesa localmente dentro de&nbsp;tu&nbsp;propio navegador. Tus imágenes originales, presets comerciales y&nbsp;fotogramas de&nbsp;prueba nunca salen de&nbsp;tu&nbsp;ordenador.
* **Inspección Antes&nbsp;/ Después en&nbsp;tiempo real sobre tus fotos y&nbsp;cartas de&nbsp;prueba.** Compara gradaciones en&nbsp;vivo mediante la&nbsp;cortina divisoria interactiva: analiza tonos de&nbsp;piel, suavidad de&nbsp;degradados y&nbsp;recorte en&nbsp;sombras y&nbsp;altas luces sobre cartas de&nbsp;referencia o&nbsp;tus propias fotografías.
* **Protección inteligente contra LUT defectuosas.** El&nbsp;conversor te&nbsp;avisa automáticamente si&nbsp;una&nbsp;LUT incluye accidentalmente viñeteado, grano de&nbsp;película, enfoque o&nbsp;resulta ser una&nbsp;tabla neutra vacía.
* **Conversión por&nbsp;lotes.** Arrastra decenas de&nbsp;archivos a&nbsp;la&nbsp;vez, conviértelos simultáneamente a&nbsp;varios formatos y&nbsp;descarga un&nbsp;archivo ZIP perfectamente organizado.
* **Flujo de&nbsp;trabajo rápido con&nbsp;teclado.** Recorre las&nbsp;LUT en&nbsp;cola, cambia entre cartas de&nbsp;prueba y&nbsp;fotos, activa o&nbsp;desactiva la&nbsp;vista previa y&nbsp;elimina archivos de&nbsp;la&nbsp;lista directamente desde el&nbsp;teclado.

## Lista completa de&nbsp;funciones

* **Generación de&nbsp;referencias neutras (Identity):**
  * Plantillas PNG **Hald CLUT** de&nbsp;16&nbsp;bits sin&nbsp;pérdida para&nbsp;niveles **Level&nbsp;4–16**.
  * Plantilla **OBS CLUT** de&nbsp;16&nbsp;bits sin&nbsp;pérdida (disposición en&nbsp;mosaico de&nbsp;8×8) para&nbsp;OBS Studio y&nbsp;XSplit.
* **Importación y&nbsp;decodificación de&nbsp;formatos:**
  * Imágenes rasterizadas **Hald CLUT** y&nbsp;**OBS CLUT**: **PNG** (8/16&nbsp;bits, RGB/RGBA) y&nbsp;**TIFF** (8/16&nbsp;bits, RGB/RGBA, sin&nbsp;compresión así como comprimido con&nbsp;**LZW** y&nbsp;**ZIP/Deflate** en&nbsp;orden de&nbsp;bytes IBM y&nbsp;Macintosh).
  * LUT 3D&nbsp;de&nbsp;texto: **.CUBE** (cualquier tamaño de&nbsp;cuadrícula cúbica y&nbsp;rango de&nbsp;señal de&nbsp;entrada personalizado), **.3DL** (detección automática de&nbsp;profundidad de&nbsp;8/10/12/16&nbsp;bits y&nbsp;compatibilidad con&nbsp;tabla shaper) y&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * LUT 1D&nbsp;de&nbsp;texto: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT** y&nbsp;**.LUT** con&nbsp;expansión automática de&nbsp;curvas a&nbsp;un&nbsp;cubo 3D&nbsp;de&nbsp;65³.
* **Control de&nbsp;calidad y&nbsp;diagnóstico:**
  * Validación de&nbsp;encabezados, profundidad de&nbsp;bits, modelo de&nbsp;color (rechazo de&nbsp;CMYK y&nbsp;escala de&nbsp;grises), relación de&nbsp;aspecto cuadrada y&nbsp;resoluciones de&nbsp;imagen compatibles.
  * Diagnóstico automático del&nbsp;cubo 3D&nbsp;para&nbsp;detectar tablas vacías (identity), ruido y&nbsp;grano, halos de&nbsp;enfoque&nbsp;/ microcontraste e&nbsp;irregularidades espaciales (viñeteado, degradados, máscaras).
* **Conversión por&nbsp;lotes y&nbsp;empaquetado:**
  * Carga de&nbsp;múltiples archivos mediante arrastrar y&nbsp;soltar (Drag&nbsp;&amp;&nbsp;Drop) o&nbsp;selector de&nbsp;archivos con&nbsp;filtrado automático de&nbsp;duplicados.
  * Filtrado de&nbsp;imágenes Hald de&nbsp;entrada por&nbsp;nivel y&nbsp;omisión automática de&nbsp;conversiones redundantes (convertir un&nbsp;archivo exactamente al&nbsp;mismo formato y&nbsp;tamaño de&nbsp;cuadrícula).
  * Interpolación 3D&nbsp;tetraédrica de&nbsp;puntos de&nbsp;control (cuando los&nbsp;tamaños de&nbsp;cuadrícula de&nbsp;entrada y&nbsp;salida difieren) para&nbsp;máxima precisión cromática.
  * Empaquetado automático de&nbsp;los&nbsp;resultados del&nbsp;lote en&nbsp;un&nbsp;único archivo ZIP, ordenado en&nbsp;subcarpetas por&nbsp;formato cuando se&nbsp;seleccionan varios formatos de&nbsp;salida.
* **Exportación:**
  * **.CUBE**&nbsp;— formato estándar de&nbsp;la&nbsp;industria en&nbsp;coma flotante de&nbsp;32&nbsp;bits.
  * **.3DL**&nbsp;— formato entero de&nbsp;12&nbsp;bits (0–4095) con&nbsp;tabla shaper de&nbsp;10&nbsp;bits (0–1023).
  * **.VLT**&nbsp;— formato de&nbsp;12&nbsp;bits para&nbsp;cámaras Panasonic VariCam y&nbsp;Lumix (cuadrícula fija de&nbsp;17³ y&nbsp;formato automático de&nbsp;nombres de&nbsp;archivo 8.3).
  * **OBS CLUT**&nbsp;— PNG de&nbsp;16&nbsp;bits sin&nbsp;pérdida (512×512&nbsp;px, cuadrícula de&nbsp;64³ en&nbsp;mosaico de&nbsp;8×8) para&nbsp;OBS Studio y&nbsp;XSplit.
* **Vista previa interactiva y&nbsp;controles:**
  * Gama de&nbsp;colores de&nbsp;vista previa seleccionable (**sRGB**&nbsp;/ **Display P3**) con&nbsp;detección automática de&nbsp;la&nbsp;capacidad del&nbsp;monitor.
  * Comparación Antes&nbsp;/ Después en&nbsp;tiempo real con&nbsp;cortina divisoria arrastrable y&nbsp;modos de&nbsp;vista rápida (Vista dividida, Solo LUT, Solo original).
  * 8&nbsp;cartas de&nbsp;prueba procedurales con&nbsp;descripciones integradas y&nbsp;compatibilidad con&nbsp;hasta 10&nbsp;fotos del&nbsp;usuario con&nbsp;detección de&nbsp;duplicados.
  * Localización completa de&nbsp;la&nbsp;interfaz y&nbsp;la&nbsp;documentación con&nbsp;cambio instantáneo en&nbsp;vivo.
  * Atajos de&nbsp;teclado para&nbsp;navegar por&nbsp;la&nbsp;cola de&nbsp;LUT, eliminar elementos, iniciar la&nbsp;conversión, cambiar cartas de&nbsp;prueba/fotos y&nbsp;alternar modos de&nbsp;vista previa.

## Tamaños de&nbsp;cuadrícula compatibles

* **Cartas y&nbsp;tablas de&nbsp;entrada:** **Hald CLUT Level&nbsp;4–16** (16³–256³), **LUT 3D** de&nbsp;texto de&nbsp;cualquier tamaño cúbico y&nbsp;**LUT 1D** (256–4.096+ puntos expandidos automáticamente a&nbsp;65³).
* **Tablas de&nbsp;salida:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** y&nbsp;**Igual que el&nbsp;origen (1:1)**.

## Ejecución de&nbsp;la&nbsp;aplicación

Se&nbsp;recomienda encarecidamente ejecutar la&nbsp;aplicación en&nbsp;línea a&nbsp;través de&nbsp;**GitHub Pages** en&nbsp;**[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (guárdala en&nbsp;los&nbsp;marcadores de&nbsp;tu&nbsp;navegador) para&nbsp;utilizar siempre la&nbsp;última versión.

Si&nbsp;es&nbsp;necesario, puedes descargar el&nbsp;repositorio y&nbsp;ejecutar la&nbsp;aplicación localmente mediante cualquier servidor HTTP (como el&nbsp;servidor integrado de&nbsp;Python o&nbsp;Node.js):

#### Opción 1: Python 3
En&nbsp;tu terminal desde la&nbsp;carpeta raíz del&nbsp;proyecto:

```bash
python -m http.server 8080
```

#### Opción 2: Node.js
En&nbsp;tu terminal desde la&nbsp;carpeta raíz del&nbsp;proyecto (no&nbsp;requiere instalación: `npx` iniciará un&nbsp;servidor local automáticamente):

```bash
npx serve -l 8080 .
```

Una&nbsp;vez iniciado, abre `http://localhost:8080` en&nbsp;cualquier navegador moderno (`Chrome`, `Edge`, `Firefox`, `Safari`).

> [!WARNING]
> Abrir `index.html` directamente desde el&nbsp;disco (`file://`) no&nbsp;funcionará debido a&nbsp;las&nbsp;restricciones de&nbsp;seguridad de&nbsp;los&nbsp;navegadores para&nbsp;módulos ES (`type="module"`).

---

> [!NOTE]
> La&nbsp;interfaz y&nbsp;la&nbsp;documentación originales fueron escritas en&nbsp;ruso. Las&nbsp;traducciones a&nbsp;otros idiomas se&nbsp;realizaron con&nbsp;la&nbsp;ayuda de&nbsp;IA. Si&nbsp;detectas alguna imprecisión o&nbsp;deseas informar de&nbsp;un&nbsp;error, abre un&nbsp;**Issue** o&nbsp;un&nbsp;**Pull Request** en&nbsp;GitHub en&nbsp;inglés o&nbsp;en&nbsp;ruso.

---

Distribuido bajo la&nbsp;**Mozilla Public License 2.0 (MPL-2.0)**. Consulta [LICENSE](LICENSE) para&nbsp;obtener más detalles.
