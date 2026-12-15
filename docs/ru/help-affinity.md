# Создание LUT из&nbsp;корректирующих слоёв Affinity&nbsp;Photo

В&nbsp;**Affinity&nbsp;Photo** есть удобный набор корректирующих слоёв (*Adjustment Layers*), но&nbsp;штатного экспорта собственного стека коррекций в&nbsp;**.CUBE** или&nbsp;**.3DL** в&nbsp;редакторе нет (функция *Infer&nbsp;LUT* рассчитана только на&nbsp;угадывание цвета по&nbsp;двум фотографиям и&nbsp;не&nbsp;позволяет контролировать сетку). С&nbsp;помощью **Hald&nbsp;CLUT** вы можете сохранить любую цветокоррекцию из&nbsp;Affinity&nbsp;Photo в&nbsp;полноценный 3D&nbsp;LUT без&nbsp;потери качества.

## 1. Что переносится идеально (использовать смело)

Любые корректирующие слои (**Adjustment Layers**) и&nbsp;слои заливки, меняющие цвет и&nbsp;яркость попиксельно, записываются в&nbsp;Hald&nbsp;CLUT без&nbsp;искажений:
* **Curves (Кривые) и&nbsp;Levels (Уровни)**&nbsp;— общая яркостная кривая (*Master*) и&nbsp;поканальные настройки (*Red*, *Green*, *Blue*).
* **Selective Color (Выборочная коррекция цвета)**&nbsp;— точная доводка отдельных цветовых диапазонов и&nbsp;нейтральных тонов.
* **Color Balance (Цветовой баланс)**&nbsp;— раздельный баланс теней, средних тонов и&nbsp;светов.
* **HSL (Цветовой тон&nbsp;/ Насыщенность&nbsp;/ Яркость) и&nbsp;Vibrance (Сочность)**&nbsp;— глобальная и&nbsp;посекторная коррекция насыщенности.
* **Channel Mixer (Микширование каналов) и&nbsp;Black&nbsp;&amp;&nbsp;White (Чёрно-белое)**&nbsp;— перекрёстная работа каналов и&nbsp;монохром.
* **Gradient Map (Карта градиента), Photo Filter (Фотофильтр), Recolour и&nbsp;LUT**&nbsp;— включая объединение нескольких готовых LUT в&nbsp;один.
* **Fill Layer (Слои заливки) и&nbsp;режимы наложения**&nbsp;— тонирующие слои в&nbsp;режимах *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* с&nbsp;любой непрозрачностью (*Opacity*).

## 2. Что нужно отключить перед экспортом

Как и&nbsp;в&nbsp;других редакторах, пространственные эффекты и&nbsp;маски, зависящие от&nbsp;координат пикселей, при&nbsp;попадании на&nbsp;таблицу вызывают артефакты:
* **Маски слоёв (Masks)**&nbsp;— встроенные маски на&nbsp;корректирующих слоях и&nbsp;отдельные слои-маски (удалите или&nbsp;снимите галочку видимости в&nbsp;панели *Layers*).
* **Живые фильтры (Live Filter Layers)**&nbsp;— *Clarity*, *Unsharp Mask*, *High Pass*, *Gaussian Blur*, *Add Noise*, *Denoise*, *Vignette* (полностью отключите или&nbsp;удалите).
* **Эффекты слоя (Layer Effects / FX)**&nbsp;— свечения, градиентные наложения (*Gradient Overlay*) и&nbsp;обводки.

## Пошаговый алгоритм создания LUT через Hald&nbsp;CLUT

1. Сгенерируйте в&nbsp;**Aura LUT Converter** эталонный (identity) **Hald&nbsp;CLUT** (оптимально **Level&nbsp;8&nbsp;— 512×512&nbsp;px** или&nbsp;**OBS&nbsp;CLUT**).
2. Откройте скачанный PNG в&nbsp;**Affinity&nbsp;Photo** и&nbsp;проверьте глубину цвета и&nbsp;профиль документа через **Document&nbsp;→ Convert Format&nbsp;/ ICC Profile**:
   * **Color Format:** **RGB/16** (16&nbsp;бит на&nbsp;канал).
   * **Color Profile:** **sRGB IEC61966-2.1**.
3. Скопируйте группу ваших корректирующих слоёв из&nbsp;рабочего документа поверх слоя с&nbsp;Hald&nbsp;CLUT (либо примените настройки в&nbsp;модуле **Develop Persona**, предварительно отключив *Clarity*, *Detail Refinement*, *Noise Reduction*, *Lens Correction* и&nbsp;*Post-Crop Vignette*).
4. Убедитесь, что все маски и&nbsp;живые фильтры отключены, а&nbsp;размер холста остался неизменным (512×512&nbsp;px).
5. Откройте окно экспорта (**File&nbsp;→ Export**) и&nbsp;настройте параметры:
   * **Формат:** **PNG** или&nbsp;**TIFF**.
   * **Pixel Format:** **Use document format** или&nbsp;явно **RGB 16-bit** (16&nbsp;бит).
   * **Size:** оставьте исходный размер (512×512&nbsp;px) без&nbsp;масштабирования.
   * **ICC Profile:** **Use document profile** (*sRGB IEC61966-2.1*).
6. Загрузите сохранённый файл в&nbsp;модуль **«Пакетный конвертер»** в&nbsp;**Aura LUT Converter** и&nbsp;сконвертируйте в&nbsp;**.CUBE** (рекомендуется сетка **33×33×33**) или&nbsp;нужный вам формат.

> [!TIP]
> Если вы создаёте цветокоррекцию в&nbsp;**Affinity&nbsp;Photo** с&nbsp;нуля специально под&nbsp;будущий LUT, удобно положить в&nbsp;документ два нижних слоя: тестовую фотографию и&nbsp;таблицу **Hald&nbsp;CLUT**, а&nbsp;сверху накинуть общую группу корректирующих слоёв. Настраивайте цвет, глядя на&nbsp;фотографию, а&nbsp;перед экспортом просто скройте слой с&nbsp;фотографией, чтобы остался только окрашенный **Hald&nbsp;CLUT**.
