# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg"> English</a> · <a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg"> Русский</a> · <a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg"> Deutsch</a> · <a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg"> Français</a> · <img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg"> <b>Español</b> · <a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg"> Italiano</a> · <a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg"> Português</a> · <a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg"> Português (Brasil)</a><br><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg"> Nederlands</a> · <a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg"> Polski</a> · <a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg"> Čeština</a> · <a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg"> Română</a> · <a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg"> Srpski (gajica)</a> · <a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg"> Türkçe</a> · <a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg"> Tiếng Việt</a> · <a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg"> Bahasa Indonesia</a><br><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg"> 日本語</a> · <a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg"> 한국어</a> · <a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg"> 简体中文</a> · <a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg"> 繁體中文（香港）</a></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"> <img src="https://shields.io/badge/GPU-Accelerated-990000" alt="GPU Accelerated"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"></p>

---

**Conversor por lotes de LUT 3D/1D, visor visual de LUT y generador de patrones de referencia (identity) Hald CLUT.**

Una aplicación web gratuita e independiente para fotógrafos, videógrafos, retocadores, coloristas y streamers. Funciona completamente en tu navegador: sin subir archivos a ningún servidor, sin registro y sin dependencias externas.

## Características

* **Conversión por lotes y generación de referencias.** Convierte decenas de LUT entre los formatos `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.XMP` (perfil), `.ICC`, `.COSTYLEPACK` y `OBS CLUT` mediante interpolación 3D tetraédrica y empaqueta los resultados en un archivo ZIP estructurado. Genera plantillas **Hald CLUT** (Levels 4–16) y **OBS CLUT** de 16 bits sin pérdidas para crear tus propias tablas desde cero.
* **Presets y estilos de editores de fotos listos para cualquier editor de vídeo.** Convierte la gradación de color de Lightroom, Camera Raw, Capture One, Photoshop o Affinity Photo en LUT 3D universales para DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio y monitores de cámara, o viceversa: crea perfiles de color `.XMP` y estilos `.COSTYLEPACK` a partir de LUT existentes.
* **Visor completo de colecciones de LUT.** Carga una carpeta entera o un archivo con decenas de tablas en la cola y recórrelas con las teclas de flecha en el gran monitor visual. Compara antes / después, evalúa el color en 9 cartas de calibración o en tus propias fotos, ajusta la intensidad de la LUT (`0–100%`) y guarda capturas comparativas.
* **Protección inteligente contra LUT defectuosas.** El conversor analiza automáticamente cada archivo en busca de tablas vacías (identity), ruido y grano, artefactos de enfoque, discontinuidades en las curvas y efectos espaciales como el viñeteado.
* **Privacidad total y velocidad instantánea.** Todos los archivos se decodifican y procesan localmente en la memoria de tu navegador. Tus archivos originales, presets comerciales y fotos de prueba nunca salen de tu ordenador.
* **Ajustes flexibles y 20 idiomas de interfaz.** Compatibilidad con los espacios de color **sRGB** y **Display P3**, guardado opcional de ajustes y fotos cargadas en el navegador, además de ayuda integrada con guías paso a paso.

## Compatibilidad de formatos

* **Todos los formatos abiertos y actuales de LUT 3D y 1D.** El conversor lee y convierte los formatos de texto y binarios más habituales de tablas 3D y 1D (incluidos `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.ICC`, `.COSTYLEPACK`, `Hald CLUT`, `OBS CLUT` y varios formatos 1D).
* **Archivos `.XMP`.** Admite la importación y exportación de perfiles creativos para Adobe Lightroom y Camera Raw que contienen una tabla 3D integrada. Los presets estándar de revelado con ajustes de deslizadores (exposición, curvas de tonos, deslizadores de color) **no son compatibles** directamente. Para convertir un preset de este tipo en una LUT, aplícalo a una imagen **Hald CLUT** de referencia y carga el resultado en el conversor (encontrarás instrucciones detalladas dentro de la aplicación).

## Ejecutar la aplicación

Se recomienda encarecidamente ejecutar la aplicación en línea a través de **GitHub Pages** en **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (añádela a tus marcadores) para utilizar siempre la última versión con todas las actualizaciones y novedades.

Para ejecutarla localmente (la comprobación de actualizaciones no funcionará), no se requiere compilación ni instalación de dependencias: basta con iniciar cualquier servidor HTTP estático desde la carpeta raíz de la aplicación:

#### Opción 1: Python 3
En tu terminal desde la carpeta raíz de la aplicación:

```bash
python -m http.server 8080
```

#### Opción 2: Node.js
En tu terminal desde la carpeta raíz de la aplicación (no requiere instalación: `npx` iniciará un servidor local automáticamente):

```bash
npx serve -l 8080 .
```

Una vez iniciado, abre `http://localhost:8080` en un navegador moderno (`Chrome`, `Edge`, `Firefox`, `Safari`). Se recomiendan los navegadores basados en Chromium para arrastrar carpetas y obtener el máximo rendimiento de Canvas.

> [!WARNING]
> Abrir `index.html` directamente desde el disco (`file:///`) no funcionará debido a las restricciones de seguridad de los navegadores para los módulos ES (`type="module"`).

## Atajos de teclado

Pasa el cursor sobre **«Atajos de teclado»** en la cabecera de la aplicación para ver la guía completa para tu sistema operativo (Windows/Linux o macOS). Atajos principales:

| Tecla | Acción |
| :--- | :--- |
| `↑` / `↓` | LUT anterior / siguiente en la cola |
| `Delete` / `Backspace` | Eliminar archivos seleccionados de la cola |
| `Ctrl/Cmd + A` | Seleccionar todos los archivos de la cola |
| `Ctrl/Cmd + Enter` | Iniciar conversión |
| `←` / `→` | Carta de prueba o foto anterior / siguiente |
| `1` / `2` / `3` | Modos del monitor: Vista dividida / Solo LUT / Original |
| `0` | Activar / desactivar monitor visual |
| `Ctrl/Cmd + S` | Guardar captura |
| `Ctrl/Cmd + Shift + S` | Guardar captura en otro formato |
| `H` o `?` | Abrir ayuda integrada |
| `Esc` | Cerrar ventana o menú abierto |

## Estructura del proyecto

```text
┌── index.html                  # Estructura de la interfaz
├── assets/                     # Estilos, logotipos y fuentes locales
├── js/
│   ├── app.js                  # Inicialización y coordinación de módulos
│   ├── core/                   # Componentes principales
│   ├── codecs/                 # Analizadores y generadores de formatos
│   └── ui/                     # Componentes de interfaz y ventanas modales
├── locales/                    # Diccionarios de traducción (20 idiomas)
└── docs/                       # Ayuda integrada e historial de versiones
```

---

> [!NOTE]
> La interfaz y la documentación originales se escribieron en ruso. Las traducciones a otros idiomas se crearon con ayuda de IA. Si detectas alguna imprecisión o quieres informar de un error, abre un **Issue** o un **Pull Request** en GitHub en inglés o ruso.

Si este proyecto te resulta útil, darle una estrella en GitHub ayuda a que otros lo descubran ⭐

Distribuido bajo la licencia libre **Mozilla Public License 2.0 (MPL-2.0)**. Consulta el archivo [LICENSE](LICENSE) para más detalles.

---

<p align="center">
  ¡Gradúa tu vida!<br>
  <strong><a href="https://frolovlife.github.io/aura-lut-converter/">Abrir Aura LUT Converter →</a></strong>
</p>

---

*Este proyecto no está afiliado, asociado, autorizado, respaldado ni conectado oficialmente de ninguna manera con Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio, etc. Todos los nombres de productos, empresas y logotipos son marcas comerciales™ o marcas registradas® de sus respectivos propietarios.*
