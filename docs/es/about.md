<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** es un conversor por lotes de LUT 3D/1D, un visor visual de colecciones de LUT y un generador de patrones de referencia (identity) Hald CLUT. El programa está diseñado para fotógrafos, videógrafos, retocadores, editores de vídeo, coloristas, streamers y creadores de contenido.

La aplicación funciona completamente de forma local en tu navegador, sin subir archivos a ningún servidor, sin registro y sin bibliotecas externas. Todos los cálculos se realizan directamente en tu dispositivo mediante interpolación 3D tetraédrica de alta precisión.


## Características

* **Conversión por lotes y generación de referencias.** Convierte decenas de LUT entre los formatos **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.XMP** (perfil), **.ICC**, **.COSTYLEPACK** y **OBS CLUT**, empaquetando los resultados en un archivo ZIP estructurado. Genera plantillas **Hald CLUT** (Levels 4–16) y **OBS CLUT** de 16 bits sin pérdidas para crear tus propias tablas desde cero.
* **Presets y estilos de editores de fotos listos para cualquier editor de vídeo.** Convierte la gradación de color de Lightroom, Camera Raw, Capture One, Photoshop o Affinity Photo en LUT 3D universales para DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio y monitores de cámara, o viceversa: crea perfiles de color **.XMP** y estilos **.COSTYLEPACK** a partir de LUT existentes.
* **Visor visual completo de LUT.** Carga una carpeta entera o un archivo con decenas de tablas en la cola y recórrelas con las teclas de flecha en el gran monitor visual. Compara antes / después, evalúa el color en 9 cartas de calibración o en tus propias fotos, ajusta la intensidad de la LUT (0–100%) y guarda capturas comparativas.
* **Protección inteligente contra LUT defectuosas.** El conversor analiza automáticamente cada archivo en busca de tablas vacías (identity), ruido y grano, artefactos de enfoque, discontinuidades en las curvas y efectos espaciales como el viñeteado.
* **Privacidad total y velocidad instantánea.** Tus archivos originales, presets comerciales y fotos de prueba nunca salen de tu ordenador. Compatible con los espacios de color **sRGB** y **Display P3**, además del guardado opcional de ajustes y fotos cargadas en el navegador.
* **Control cómodo con teclado y 20 idiomas.** Localización completa de la interfaz y la documentación con cambio instantáneo, más atajos de teclado rápidos para trabajar sin clics innecesarios.

Para consultar las especificaciones técnicas detalladas, la descripción de formatos y las recomendaciones sobre la densidad de malla, consulta [Especificaciones técnicas y referencia de formatos](help-specs.md).

## Historial de versiones

Puede consultar el registro completo de cambios en la página [Historial de versiones](changelog.md).

## Acerca del&nbsp;autor

**Aura LUT Converter** fue creado por&nbsp;**Alexey Frolov**, fotógrafo, retocador y&nbsp;creador de&nbsp;contenido ruso. El&nbsp;proyecto nació ante la&nbsp;falta de&nbsp;una herramienta ligera, rápida y&nbsp;fiable para&nbsp;convertir e&nbsp;inspeccionar LUT&nbsp;— incluso entre el&nbsp;software comercial.

El repositorio del&nbsp;proyecto está disponible en&nbsp;[GitHub](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> La&nbsp;interfaz y&nbsp;la&nbsp;documentación originales fueron escritas en&nbsp;ruso. Las traducciones a&nbsp;otros idiomas se&nbsp;han creado con&nbsp;ayuda de&nbsp;IA. Si&nbsp;detectas alguna inexactitud o&nbsp;quieres informar de&nbsp;un error, abre un&nbsp;**Issue** o&nbsp;un&nbsp;**Pull Request** en&nbsp;GitHub en&nbsp;inglés o&nbsp;en&nbsp;ruso.

---

![Zero Dependencies](https://img.shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-yellow) ![GPU Accelerated](https://img.shields.io/badge/GPU-Accelerated-990000) ![License: MPL 2.0](https://img.shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)

---

*Este proyecto no está afiliado, asociado, autorizado, respaldado ni conectado oficialmente de ninguna manera con Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio, etc. Todos los nombres de productos, empresas y logotipos son marcas comerciales™ o marcas registradas® de sus respectivos propietarios.*
