# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><nobr><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg">&nbsp;English</a></nobr> · <nobr><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg">&nbsp;<b>Русский</b></nobr> · <nobr><a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg">&nbsp;Deutsch</a></nobr> · <nobr><a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg">&nbsp;Français</a></nobr> · <nobr><a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg">&nbsp;Español</a></nobr> · <nobr><a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg">&nbsp;Italiano</a></nobr> · <nobr><a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg">&nbsp;Português</a></nobr> · <nobr><a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg">&nbsp;Português (Brasil)</a></nobr> · <nobr><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg">&nbsp;Nederlands</a></nobr> · <nobr><a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg">&nbsp;Polski</a></nobr> · <nobr><a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg">&nbsp;Čeština</a></nobr> · <nobr><a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg">&nbsp;Română</a></nobr> · <nobr><a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg">&nbsp;Srpski (gajica)</a></nobr> · <nobr><a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg">&nbsp;Türkçe</a></nobr> · <nobr><a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg">&nbsp;Tiếng Việt</a></nobr> · <nobr><a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg">&nbsp;Bahasa Indonesia</a></nobr> · <nobr><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg">&nbsp;日本語</a></nobr> · <nobr><a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg">&nbsp;한국어</a></nobr> · <nobr><a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg">&nbsp;简体中文</a></nobr> · <nobr><a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg">&nbsp;繁體中文（香港）</a></nobr></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"></p>

---

**Aura LUT Converter**&nbsp;— это программа для&nbsp;работы с&nbsp;таблицами преобразования цветов (LUT), которые используются для&nbsp;покраски изображений, видео и&nbsp;киноматериалов. Она предназначена для&nbsp;фотографов, видеографов, ретушёров, монтажёров, колористов, стримеров и&nbsp;контент-мейкеров.

Это автономное веб-приложение может генерировать чистый (identity) Hald CLUT для&nbsp;создания собственных LUT и&nbsp;делать пакетную конвертацию LUT из&nbsp;одного формата в&nbsp;другой с&nbsp;прецизионной точностью благодаря алгоритму тетраэдральной 3D-интерполяции. А&nbsp;встроенный интерактивный просмотрщик «До&nbsp;/ После» помогает выбирать LUT, подходящие под&nbsp;конкретную задачу.

**Aura LUT Converter** работает полностью локально в&nbsp;браузере без&nbsp;отправки файлов на&nbsp;сервер и&nbsp;без&nbsp;использования внешних библиотек.

## Возможности программы

* **Пресеты из&nbsp;Lightroom и&nbsp;Photoshop&nbsp;— в&nbsp;любой видеоредактор.** Превращайте ваши любимые цветовые пресеты в&nbsp;универсальные 3D&nbsp;LUT для&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio и&nbsp;накамерных мониторов.
* **Полная приватность и&nbsp;мгновенная работа.** Все файлы обрабатываются прямо в&nbsp;вашем браузере. Исходники, коммерческие пресеты и&nbsp;тестовые кадры не&nbsp;покидают ваш компьютер.
* **Живой просмотр «До&nbsp;/ После» на&nbsp;ваших фото и&nbsp;контрольных таблицах.** Проверяйте работу LUT в&nbsp;реальном времени с&nbsp;помощью интерактивной шторки: оценивайте скинтоны, плавность градиентов, отсечку в&nbsp;светах и&nbsp;тенях на&nbsp;профессиональных шкалах или&nbsp;на&nbsp;собственных фотографиях.
* **Умная защита от&nbsp;бракованных LUT.** Конвертер сам предупредит, если в&nbsp;LUT случайно попали виньетка, зерно, повышение резкости или&nbsp;таблица оказалась пустой.
* **Пакетная конвертация.** Загружайте десятки файлов разом, конвертируйте их сразу в&nbsp;несколько форматов и&nbsp;сохраняйте готовый структурированный ZIP-архив.
* **Удобное управление с&nbsp;клавиатуры.** Быстро перебирайте загруженные LUT, переключайте тестовые таблицы и&nbsp;фото, включайте или&nbsp;отключайте предпросмотр и&nbsp;удаляйте лишние файлы из&nbsp;списка, используя клавиатуру.

## Полный список функций

* **Генерация эталонов (Identity Hald CLUT):**
  * 16-битные растровые таблицы **Hald CLUT** без&nbsp;потерь (PNG) для&nbsp;уровней **Level&nbsp;4–16**.
  * 16-битный эталон **OBS CLUT** (тайловая раскладка 8×8) для&nbsp;OBS Studio и&nbsp;XSplit.
* **Импорт и&nbsp;декодирование форматов:**
  * Растровые таблицы **Hald CLUT** и&nbsp;**OBS CLUT**: **PNG** (8/16&nbsp;бит, RGB/RGBA) и&nbsp;**TIFF** (8/16&nbsp;бит, RGB/RGBA, без&nbsp;сжатия и&nbsp;со&nbsp;сжатием **LZW** и&nbsp;**ZIP/Deflate** в&nbsp;порядке байт IBM и&nbsp;Macintosh).
  * Текстовые 3D&nbsp;LUT: **.CUBE** (любой кубический размер и&nbsp;нестандартный диапазон яркости/сигнала), **.3DL** (автоопределение разрядности 8/10/12/16&nbsp;бит, поддержка shaper-таблицы) и&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * Текстовые 1D&nbsp;LUT: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** с&nbsp;автоматическим развёртыванием кривых в&nbsp;3D-куб 65³.
* **Контроль качества и&nbsp;диагностика:**
  * Проверка заголовков, глубины цвета, цветовой модели (отсечение CMYK и&nbsp;Grayscale), квадратности и&nbsp;допустимого разрешения растровых таблиц.
  * Автоматический анализ 3D-куба на&nbsp;пустоту (identity), наличие шума и&nbsp;зерна, повышение резкости (шарпинг&nbsp;/ микроконтраст) и&nbsp;пространственную неравномерность (виньетирование, градиенты, маски).
* **Пакетная конвертация и&nbsp;упаковка:**
  * Одновременная загрузка множества файлов перетаскиванием (Drag&nbsp;&amp;&nbsp;Drop) или&nbsp;через диалог выбора с&nbsp;автоматическим отсечением дубликатов.
  * Фильтрация входных Hald-изображений по&nbsp;уровню и&nbsp;автоматический пропуск холостых операций (конвертация файла в&nbsp;тот&nbsp;же формат и&nbsp;размер).
  * Тетраэдральная 3D-интерполяция опорных точек (если входная и&nbsp;выходная сетки не&nbsp;совпадают) для&nbsp;высочайшей точности преобразования.
  * Упаковка созданных файлов в&nbsp;единый ZIP-архив с&nbsp;автоматической раскладкой по&nbsp;подпапкам при&nbsp;выборе нескольких выходных форматов.
* **Экспорт:**
  * **.CUBE**&nbsp;— индустриальный стандарт с&nbsp;32-битной точностью с&nbsp;плавающей запятой (32-bit float).
  * **.3DL**&nbsp;— 12-битный формат (0–4095) с&nbsp;10-битной shaper-таблицей (0–1023).
  * **.VLT**&nbsp;— 12-битный формат для&nbsp;камер Panasonic VariCam и&nbsp;Lumix (фиксированная сетка 17³ и&nbsp;автоматическое приведение имён файлов к&nbsp;стандарту 8.3).
  * **OBS CLUT**&nbsp;— 16-битный растровый PNG без&nbsp;потерь (512×512&nbsp;px, сетка 64³ в&nbsp;раскладке 8×8&nbsp;тайлов).
* **Интерактивный предпросмотр и&nbsp;управление:**
  * Выбор цветового охвата просмотра (**sRGB**&nbsp;/ **Display P3**) с&nbsp;автоматическим определением поддержки монитора.
  * Сравнение «До&nbsp;/ После» в&nbsp;реальном времени с&nbsp;плавающей шторкой и&nbsp;быстрым переключением режимов («Разделённый вид», «Только LUT», «Только оригинал»).
  * 8&nbsp;процедурных контрольных шкал со&nbsp;встроенными пояснениями и&nbsp;загрузка до&nbsp;10&nbsp;пользовательских фотографий с&nbsp;отсечением дубликатов.
  * Полная локализация интерфейса и&nbsp;встроенной документации с&nbsp;переключением на&nbsp;лету.
  * Управление с&nbsp;клавиатуры: перебор LUT в&nbsp;очереди, удаление LUT из&nbsp;очереди, запуск конвертации, переключение тестовых шкал и&nbsp;фото, управление режимами просмотра.

## Поддерживаемые размеры сеток

* **Входные таблицы:** **Hald CLUT Level&nbsp;4–16** (16³–256³), текстовые **3D&nbsp;LUT** любого кубического размера и&nbsp;**1D&nbsp;LUT** (256–4096+ точек с&nbsp;развёрткой в&nbsp;65³).
* **Выходные таблицы:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** и&nbsp;**1:1&nbsp;(Как&nbsp;у&nbsp;источника)**.

## Запуск

Настоятельно рекомендуется запускать приложение онлайн через **GitHub Pages** по&nbsp;ссылке **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (не&nbsp;забудьте добавить её в&nbsp;избранное своего браузера), чтобы всегда использовать самую актуальную версию.

При&nbsp;необходимости вы можете скачать репозиторий и&nbsp;запускать приложение локально через любой HTTP-сервер (например, встроенный сервер Python или&nbsp;Node.js):

#### Вариант 1: Python 3
В&nbsp;командной строке из&nbsp;корневой папки программы:

```bash
python -m http.server 8080
```

#### Вариант 2: Node.js
В&nbsp;командной строке из&nbsp;корневой папки программы (установка пакетов не&nbsp;требуется&nbsp;— `npx` запустит локальный сервер автоматически):

```bash
npx serve -l 8080 .
```

После запуска откройте `http://localhost:8080` в&nbsp;современном браузере (`Chrome`, `Edge`, `Firefox`, `Safari`).

> [!WARNING]
> При&nbsp;прямом открытии `index.html` с&nbsp;диска (`file://`) приложение работать не&nbsp;будет из-за ограничений безопасности браузеров для&nbsp;ES-модулей (`type="module"`).

---

> [!NOTE]
> Оригинальный интерфейс и&nbsp;документация написаны на&nbsp;русском языке. Перевод на&nbsp;остальные языки выполнен с&nbsp;помощью ИИ. Если вы заметили неточность или&nbsp;хотите сообщить об&nbsp;ошибке, пожалуйста, откройте **Issue** или&nbsp;**Pull&nbsp;Request** на&nbsp;GitHub на&nbsp;русском или&nbsp;английском языке.

---

Проект распространяется под&nbsp;свободной лицензией **Mozilla Public License 2.0 (MPL-2.0)**. Подробнее см. в&nbsp;файле [LICENSE](LICENSE).
