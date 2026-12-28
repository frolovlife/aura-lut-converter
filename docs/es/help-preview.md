# Comprobación visual y selección de LUT

El módulo integrado **Monitor visual** permite evaluar en tiempo real el funcionamiento de cualquier LUT añadido antes de convertirlo, tanto en cartas de calibración profesionales como en tus propias fotografías.

## Cartas de calibración y fotos propias

* **9 cartas de calibración integradas.** Elige en la galería del panel derecho cartas especializadas para diagnosticar rápidamente exposición, contraste, balance de blancos, tonos de piel, suavidad de degradados y gamas de color. Pasa el cursor sobre el icono <span data-icon="tipInfo"></span> junto a una miniatura para ver en qué fijarte.
* **Añadir tus propias fotos.** Haz clic en el botón **«+ Foto»** en la subsección **«Mis fotos»** del panel derecho o arrastra hasta **15 imágenes** directamente a la galería. Tus fotos nunca se suben a Internet y se procesan en la **GPU (WebGL2)** en tiempo real. Si lo deseas, puedes guardarlas entre sesiones en los [ajustes](help-settings.md). Las imágenes superiores a **4K (3840 px)** se escalan automáticamente a este límite al cargarse.
* **Selección de la gama de color de vista previa.** En los ajustes puedes alternar entre **sRGB** y **Display P3** (si tu monitor y navegador admiten gama cromática amplia). Puedes leer más sobre las particularidades de ambas gamas en la página de [ajustes del programa](help-settings.md).

## Modos de comparación

* **Activación de la vista y elección de modo.** Por defecto, el monitor visual está desactivado — actívalo con el interruptor situado abajo a la izquierda del área de visualización y elige uno de los tres modos: **«Cortina»** (vista dividida con cortina deslizante), **«LUT»** (LUT en toda el área de visualización) u **«Original»** (imagen original en toda el área de visualización).
* **Intensidad de LUT (0–100%).** El deslizador bajo la ventana de visualización regula suavemente la fuerza del LUT. Hacer doble clic en la etiqueta o en el valor porcentual restablece la intensidad al 100%.
* **Captura comparativa rápida.** Haz clic en el botón **«Guardar captura»** bajo la ventana de visualización para guardar el fotograma comparativo actual en **JPG** o **PNG**.
* **Atajos de teclado.** Hay combinaciones de teclas para recorrer rápidamente los LUT, cambiar de carta y fotografía, alternar modos de visualización y guardar capturas. Puedes consultar la guía completa en el apartado **Atajos de teclado** del menú principal.

> [!TIP]
> **Ahorro de recursos en equipos poco potentes:** si trabajas en un ordenador lento o simplemente revisas y ordenas una cola grande de archivos sin necesidad de ver cada uno, desactiva la visualización y actívala solo cuando quieras comprobar el efecto de un LUT concreto. Esto elimina la carga provocada por el redibujado constante de fotos 4K y la lectura desde disco de tablas pesadas (**Hald CLUT Level 12/16**, **.CUBE 256³**), al abrir las cuales la vista previa se atenúa durante 1–2 segundos con un indicador central de espera.