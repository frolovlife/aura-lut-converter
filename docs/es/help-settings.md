# Ajustes del programa

Guía detallada de todas las secciones del menú **Ajustes**, las reglas para elegir el espacio de color de visualización (**sRGB** / **Display P3**) y los parámetros avanzados de gestión del rango tonal durante la conversión de LUT.

## 1. Guardar parámetros

Esta sección controla qué ajustes y datos de trabajo recuerda **Aura LUT Converter** en el almacenamiento local de tu navegador entre sesiones:

* **Tamaño de malla (en el generador)** — recuerda el nivel de **Hald CLUT** seleccionado (Level 4–16 u OBS CLUT) en el generador de patrones.
* **Formato LUT de salida** — guarda los formatos de exportación marcados (**.CUBE**, **.3DL**, **.XMP**, etc.).
* **Tamaño de malla de salida** — recuerda la densidad elegida para el cubo final (17³–65³ o «1:1»).
* **Estado de vista** — recuerda si el monitor visual está activado o desactivado, así como el modo de visualización seleccionado («Vista dividida», «Solo LUT» u «Original»).
* **Fotos cargadas** — guarda en la base de datos del navegador las fotografías propias que hayas añadido (hasta 15 tomas) para no tener que volver a cargarlas cada vez que abras el programa.
* **Cartas y fotos activas** — guarda el estado de todos los interruptores individuales y generales en la galería de cartas de calibración y fotos personalizadas.
* **Carta o foto de prueba actual** — recuerda la carta o fotografía concreta que estaba abierta en el monitor visual al cerrar la pestaña.

> [!NOTE]
> Todos los ajustes y fotos guardados se almacenan exclusivamente de forma local en tu navegador y nunca se envían a la red. En modo incógnito (ventana privada), el navegador borra estos datos en cuanto se cierra la ventana.

## 2. Opciones

Ajustes generales de presentación de la interfaz, reproducción del color del monitor visual y guardado de capturas comparativas:

* **Mostrar generador Hald CLUT** — muestra u oculta el módulo generador de patrones en el panel izquierdo. Resulta práctico desactivarlo si solo trabajas con LUT existentes y quieres liberar más espacio para la cola de archivos.
* **Display P3 en lugar de sRGB** — cambia la gama de color del monitor visual del **sRGB** estándar al espacio ampliado **Display P3** (esta opción solo está activa si tu pantalla y navegador admiten la gama amplia P3).
* **Captura en PNG en lugar de JPG** — define el formato principal para guardar capturas (para el botón bajo el monitor visual y <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd>). Por defecto, las capturas se guardan en **JPG** ligero. Al activar esta opción, **PNG** sin pérdidas pasa a ser el formato principal, mientras que <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> guarda siempre en el formato alternativo.
* **Calidad JPG** — nivel de compresión al guardar capturas comparativas en formato **JPG** (por defecto: 92 — equilibrio óptimo entre calidad y tamaño de archivo).

### sRGB o Display P3: por qué no conviene activar Display P3 sin necesidad

A primera vista parece que el modo **Display P3** siempre es mejor si el monitor lo admite. En la práctica no es así: en la mayoría de flujos de trabajo lo correcto es mantener **sRGB** estándar:

1. **La inmensa mayoría de los LUT se crean para Rec.709 / sRGB.** Los LUT creativos clásicos para vídeo, streaming, redes sociales y publicación web están diseñados para la gama **sRGB** (y la muy cercana **Rec.709**). Si estiras a la fuerza sus coordenadas hacia el triángulo más amplio **Display P3**, los rojos, verdes y naranjas saturados se volverán artificialmente sobresaturados y neón: quienes vean el contenido en pantallas normales verán una imagen muy distinta a la tuya.
2. **Las cartas de calibración integradas y la mayoría de fotos tienen perfil sRGB.** Si visualizas una imagen sRGB normal en modo **Display P3**, los colores se verán artificialmente inflados en saturación y no podrás apreciar el efecto real del LUT que estás revisando.
3. **Cuándo sí hace falta Display P3:** activa este modo únicamente cuando estés comprobando de forma intencionada LUT para un flujo de gama amplia (por ejemplo, etalonaje en **Display P3** / **DCI-P3** para dispositivos Apple o proyección de cine) y utilices imágenes de prueba de gama amplia acordes.

## 3. Ajustes avanzados

Los parámetros de este bloque están pensados para usuarios avanzados que trabajan con tablas logarítmicas (Log), HDR o de rango no estándar. Por defecto, los tres interruptores están desactivados: es el modo óptimo y más predecible para la mayoría de tareas.

### Conservar rango extendido

La mayoría de los LUT 3D estándar trabajan en un rango normalizado de señal de 0.0 (negro puro) a 1.0 (blanco pico). Sin embargo, algunas tablas en formatos **.CUBE** y **.CSP** utilizan un rango de entrada y salida extendido (DOMAIN_MIN / DOMAIN_MAX) que supera 0.0–1.0 (por ejemplo, de -0.1 a 1.5 para conservar margen en sombras y altas luces con material Log o HDR).

* **Desactivado (por defecto):** el LUT de salida se ajusta al rango estándar 0.0–1.0, garantizando plena compatibilidad con todos los editores de vídeo, cámaras, monitores de cámara y formatos que no admiten límites de señal personalizados (como **.3DL**, **.VLT**, **.XMP**, **.ICC**, **Hald CLUT** y **OBS CLUT**).
* **Activado:** al exportar a formatos de coma flotante (**.CUBE** y **.CSP**), el conversor conserva los límites extendidos originales DOMAIN_MIN / DOMAIN_MAX y los valores fuera de 0.0–1.0 sin recortar el margen en altas luces ni sombras.

> [!WARNING]
> Activa la conservación del rango extendido solo si estás seguro de que tu programa de edición o flujo de trabajo lee correctamente DOMAIN_MIN / DOMAIN_MAX y los valores negativos o superblancos. Algunos programas y reproductores ignoran el encabezado de dominio no estándar o provocan desviaciones de contraste y color.

### Codo suave en los límites del rango

Si un LUT de origen contiene valores que superan el rango estándar 0.0–1.0, pero lo conviertes al rango estándar (cuando **Conservar rango extendido** está desactivado o el formato de destino solo admite 0.0–1.0), ¿qué ocurre con los picos que sobresalen de 0.0–1.0?

* **Desactivado (recorte duro / Hard Clip, por defecto):** todos los valores por debajo de 0.0 y por encima de 1.0 se recortan estrictamente en los límites del rango. Dentro del rango útil 0.0–1.0, la matemática de la curva permanece intacta al 100 %.
* **Activado (codo suave / Soft Knee):** cerca de los límites inferior y superior se aplica un suavizado de compresión (roll-off) que acomoda progresivamente los picos dentro de 0.0–1.0 sin cortes bruscos ni escalones duros en sombras profundas y altas luces.

> [!TIP]
> Si conviertes un LUT artístico Log-to-Rec.709 con brillos muy intensos a un **.CUBE** o **.VLT** estándar para cámara y notas un corte brusco en las altas luces, prueba activar **Codo suave en los límites del rango**. Mantén este interruptor desactivado para LUT técnicos y de medición para no alterar la linealidad en los extremos.

### Excluir 1D Pre-LUT de .CSP

El formato CineSpace (**.CSP**) permite guardar en un mismo archivo no solo el cubo 3D, sino también curvas unidimensionales previas (1D Pre-LUT) que se aplican a la señal *antes* de entrar en la tabla 3D (usadas a menudo para pasar de Log a lineal o gamma).

* **Desactivado (por defecto):** al importar **.CSP**, el conversor tiene en cuenta las curvas 1D previas y las integra junto con el cubo 3D principal para que el LUT resultante ofrezca exactamente la misma imagen que en CineSpace.
* **Activado:** las curvas 1D previas se ignoran al importar **.CSP** y solo se extrae el cubo 3D puro. Resulta útil cuando el 1D Pre-LUT de entrada en **.CSP** realiza una transformación de espacio de color (por ejemplo, Log-to-Lin) que ya aplicas mediante otro nodo o la gestión de color de tu editor.

## 4. Depuración

Sección de servicio en la columna derecha del menú Ajustes para diagnosticar el funcionamiento de los analizadores y la generación de archivos:

* **Registrar analizadores de importación** — guarda en un registro interno información técnica detallada sobre el reconocimiento de encabezados, tamaño de malla, profundidad de bits y control de calidad de los archivos cargados.
* **Registrar exportación y compilación** — registra las etapas de interpolación, transformación de rango, empaquetado de archivos y creación del archivo comprimido final.
* **Guardar registro (.log)** — descarga en disco el registro de depuración acumulativo en texto plano. Es útil al investigar el comportamiento anómalo de un archivo poco común o al abrir un informe de error (Issue) en GitHub.
