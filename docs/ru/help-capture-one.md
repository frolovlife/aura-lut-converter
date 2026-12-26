# Создание LUT из&nbsp;стилей и&nbsp;цветовых настроек Capture&nbsp;One

**Capture&nbsp;One** славится своим цветовым движком и&nbsp;гибким редактором цвета (*Color Editor*), но&nbsp;штатного экспорта в&nbsp;**.CUBE** в&nbsp;нём нет. С&nbsp;помощью **Hald&nbsp;CLUT** вы можете перенести свои стили и&nbsp;цветокоррекцию из&nbsp;Capture&nbsp;One в&nbsp;полноценный 3D&nbsp;LUT.

> [!NOTE]
> **Aura LUT Converter** поддерживает прямой импорт пакетов стилей **.COSTYLEPACK** и&nbsp;цветовых профилей **.ICC**&nbsp;/ **.ICM**. Если у&nbsp;вас уже есть готовый файл стиля или&nbsp;профиля, достаточно просто перетащить его в&nbsp;конвертер. Инструкция ниже пригодится в&nbsp;тех случаях, когда нужно превратить в&nbsp;LUT ручную цветокоррекцию или&nbsp;комбинацию настроек прямо из&nbsp;рабочего проекта Capture&nbsp;One.

> [!IMPORTANT]
> **Особенности цветового движка Capture&nbsp;One:** как и&nbsp;в&nbsp;Lightroom, RAW-файлы в&nbsp;Capture&nbsp;One используют входной **ICC-профиль камеры** и&nbsp;базовую тоновую кривую (*Film Standard*, *Film Extra Shadow* и&nbsp;др.), тогда как импортированный PNG с&nbsp;таблицей Hald&nbsp;CLUT обрабатывается как готовое sRGB-изображение. Кроме того, Capture&nbsp;One строит превью на&nbsp;основе активного рецепта обработки (**Proof Profile**). Поэтому перед началом работы обязательно включите предпросмотр профиля **sRGB**.

## 1. Переносятся идеально (использовать смело)

Эти инструменты работают строго попиксельно без&nbsp;анализа соседних областей и&nbsp;записываются в&nbsp;Hald&nbsp;CLUT максимально точно:
* **White Balance (Баланс белого)**&nbsp;— ползунки *Kelvin* и&nbsp;*Tint* (на&nbsp;PNG-файле работают как линейный сдвиг цветового баланса).
* **Exposure, Brightness, Saturation (Экспозиция, Яркость, Насыщенность)**&nbsp;— глобальное изменение яркости и&nbsp;насыщенности.
* **Levels (Уровни)**&nbsp;— как общий канал *RGB*, так и&nbsp;поканальные уровни (*Red*, *Green*, *Blue*).
* **Curve (Кривые: RGB и&nbsp;Luma)**&nbsp;— переносится и&nbsp;классическая *RGB-кривая* (которая одновременно усиливает насыщенность), и&nbsp;фирменная **Luma-кривая** (меняет только яркость без&nbsp;искажения оттенков).
* **Color Editor (Редактор цвета: Basic, Advanced, Skin Tone)**&nbsp;— главный инструмент Capture&nbsp;One: сдвиги *Hue*, *Saturation*, *Lightness* и&nbsp;выравнивание оттенков кожи (*Uniformity*) переносятся в&nbsp;LUT практически без&nbsp;потерь.
* **Color Balance (Цветовой баланс)**&nbsp;— цветовые круги и&nbsp;ползунки яркости для&nbsp;*Shadow*, *Midtone*, *Highlight*, а&nbsp;также общий *Master*.
* **Black&nbsp;&amp;&nbsp;White (Чёрно-белое)**&nbsp;— перевод в&nbsp;монохром и&nbsp;микшер цветовых каналов.

## 2. Переносятся с&nbsp;искажениями (лучше заменить и&nbsp;обнулить)

Эти инструменты используют адаптивные алгоритмы и&nbsp;зависимость от&nbsp;входного профиля:
* **Contrast (Контраст)**&nbsp;— использует нелинейную S-кривую, зависящую от&nbsp;базового профиля.
  *Чем заменить:* обнулить и&nbsp;выстроить контраст в&nbsp;**Curve** (*RGB* или&nbsp;*Luma*).
* **High Dynamic Range (HDR: Highlight, Shadow, White, Black)**&nbsp;— в&nbsp;Capture&nbsp;One работает локально с&nbsp;учётом соседних пикселей. В&nbsp;LUT превращается в&nbsp;грубую кривую и&nbsp;делает картинку плоской.
  *Чем заменить:* обнулить все 4&nbsp;ползунка и&nbsp;аккуратно выгнуть края кривой в&nbsp;**Curve** или&nbsp;**Levels**.
* **Base Characteristics (Базовые характеристики: ICC Profile и&nbsp;Curve)**&nbsp;— на&nbsp;RAW-кадре кривая *Film Standard* уже добавляет ощутимый базовый контраст, тогда как на&nbsp;PNG-таблице используется линейный профиль sRGB. Если ваш стиль рассчитан на&nbsp;*Film Standard*, после применения стиля к&nbsp;Hald&nbsp;CLUT добавьте лёгкую S-кривую в&nbsp;**Curve**.

## 3. Не&nbsp;переносятся или&nbsp;ломают LUT (обязательно отключить)

Пространственные фильтры и&nbsp;эффекты текстуры при&nbsp;попадании на&nbsp;таблицу Hald&nbsp;CLUT порождают цветовые артефакты и&nbsp;шум:
* **Clarity и&nbsp;Structure (Чёткость и&nbsp;Структура)**&nbsp;— при&nbsp;любом методе (*Natural*, *Punch*, *Neutral*, *Classic*) выключить в&nbsp;**0**.
* **Dehaze (Удаление дымки)**&nbsp;— выключить в&nbsp;**0**.
* **Sharpening и&nbsp;Noise Reduction (Резкость и&nbsp;Шумоподавление)**&nbsp;— во&nbsp;вкладке *Details* убрать в&nbsp;**0**.
* **Film Grain (Зерно плёнки)**&nbsp;— выключить (*Impact* в&nbsp;**0**).
* **Vignetting и&nbsp;Lens Correction (Виньетирование и&nbsp;Коррекция оптики)**&nbsp;— отключить виньетку, дисторсию и&nbsp;хроматические аберрации.
* **Layers (Слои с&nbsp;масками)**&nbsp;— удалить все корректирующие слои с&nbsp;масками, градиентами и&nbsp;лума-масками.
* **Маски выделения в&nbsp;Color Editor**&nbsp;— перед экспортом убедитесь, что выключена галочка **View Selected Color Range** (иначе таблица экспортируется чёрно-белой с&nbsp;выделенным цветом!).

## Пошаговый алгоритм экспорта Hald из&nbsp;Capture&nbsp;One

1. Сгенерируйте в&nbsp;**Aura LUT Converter** эталонный (identity) **Hald&nbsp;CLUT** (оптимально **Level&nbsp;8&nbsp;— 512×512&nbsp;px** или&nbsp;**OBS&nbsp;CLUT**, если делаете LUT для&nbsp;стримов).
2. Импортируйте файл в&nbsp;каталог или&nbsp;сессию **Capture&nbsp;One** и&nbsp;включите предпросмотр профиля sRGB: **View&nbsp;→ Proof Profile&nbsp;→ sRGB IEC61966-2.1**.
3. Примените нужный стиль или&nbsp;настройки, после чего обнулите запрещённые инструменты: **Contrast**, **HDR** (*Highlight*, *Shadow*, *White*, *Black*), **Clarity**, **Structure**, **Dehaze**, **Sharpening**, **Noise Reduction**, **Film Grain**, **Vignetting** и&nbsp;удалите все слои с&nbsp;масками.
4. Для&nbsp;точной доводки цвета и&nbsp;контраста используйте только **White Balance**, **Exposure**, **Brightness**, **Saturation**, **Levels**, **Curve**, **Color Editor** и&nbsp;**Color Balance**.
5. Настройте рецепт экспорта (**Export / Process Recipe**) со&nbsp;строгими параметрами:
   * **Format:** **PNG** или&nbsp;**TIFF** (без&nbsp;сжатия или&nbsp;**ZIP / LZW**).
   * **Bit Depth:** **16&nbsp;бит** (*16&nbsp;bit*).
   * **ICC Profile:** **sRGB IEC61966-2.1**.
   * **Scale:** **Fixed&nbsp;— 100%** (размер выходного файла должен остаться строго 512×512&nbsp;px).
   * **Adjustments / Sharpening:** **No Output Sharpening** (выходная резкость полностью отключена).
6. Добавьте экспортированный файл в&nbsp;модуль **Конвертер** в&nbsp;**Aura LUT Converter** и&nbsp;сконвертируйте в&nbsp;**.CUBE** (рекомендуется сетка **33×33×33**) или&nbsp;другой нужный формат.

> [!TIP]
> **Удобная подгонка стиля перед экспортом:** как и&nbsp;в&nbsp;случае с&nbsp;Lightroom, настраивать стиль на&nbsp;цветных квадратиках Hald&nbsp;CLUT неудобно. Импортируйте в&nbsp;Capture&nbsp;One контрольную фотографию в&nbsp;формате **16-битного PNG или&nbsp;TIFF в&nbsp;sRGB**, включите режим сравнения (**Before / After**, клавиша <kbd>Y</kbd>), доведите на&nbsp;этом снимке кривые и&nbsp;*Color Editor* до&nbsp;совпадения с&nbsp;оригинальным RAW-стилем, а&nbsp;затем перенесите настройки на&nbsp;эталонный Hald&nbsp;CLUT через **Copy Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>) и&nbsp;**Apply Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>).
