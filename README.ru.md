# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg"> English</a> · <img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg"> <b>Русский</b> · <a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg"> Deutsch</a> · <a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg"> Français</a> · <a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg"> Español</a> · <a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg"> Italiano</a> · <a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg"> Português</a> · <a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg"> Português (Brasil)</a><br><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg"> Nederlands</a> · <a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg"> Polski</a> · <a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg"> Čeština</a> · <a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg"> Română</a> · <a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg"> Srpski (gajica)</a> · <a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg"> Türkçe</a> · <a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg"> Tiếng Việt</a> · <a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg"> Bahasa Indonesia</a><br><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg"> 日本語</a> · <a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg"> 한국어</a> · <a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg"> 简体中文</a> · <a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg"> 繁體中文（香港）</a></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"> <img src="https://shields.io/badge/GPU-Accelerated-990000" alt="GPU Accelerated"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"></p>

---

**Пакетный конвертер 3D/1D&nbsp;LUT, визуальный просмотрщик LUT и&nbsp;генератор эталонов (identity) Hald&nbsp;CLUT.**

Бесплатное автономное веб-приложение для&nbsp;фотографов, видеографов, ретушёров, колористов и&nbsp;стримеров. Работает полностью в&nbsp;браузере&nbsp;— без&nbsp;загрузки файлов на&nbsp;сервер, без&nbsp;регистрации и&nbsp;без&nbsp;внешних зависимостей.

## Возможности программы

* **Пакетная конвертация и&nbsp;генерация эталонов.** Переводите десятки LUT между форматами `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.XMP` (профиль), `.ICC`, `.COSTYLEPACK` и&nbsp;`OBS CLUT` с&nbsp;тетраэдральной 3D-интерполяцией и&nbsp;упаковкой результата в&nbsp;структурированный ZIP-архив. Генерируйте 16-битные эталоны **Hald CLUT** (Levels&nbsp;4–16) и&nbsp;**OBS CLUT** без&nbsp;потерь для&nbsp;создания собственных таблиц с&nbsp;нуля.
* **Пресеты и&nbsp;стили из&nbsp;фоторедакторов&nbsp;— в&nbsp;любой видеоредактор.** Превращайте цветокоррекцию из&nbsp;Lightroom, Camera Raw, Capture One, Photoshop или&nbsp;Affinity Photo в&nbsp;универсальные 3D&nbsp;LUT для&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio и&nbsp;накамерных мониторов&nbsp;— или&nbsp;наоборот, собирайте из&nbsp;готовых LUT цветовые профили `.XMP` и&nbsp;стили `.COSTYLEPACK`.
* **Полноценный просмотр коллекций LUT.** Загрузите в&nbsp;очередь целую папку или&nbsp;архив с&nbsp;десятками таблиц и&nbsp;перебирайте их&nbsp;стрелками клавиатуры на&nbsp;большом визуальном мониторе. Сравнивайте «до&nbsp;/ после», оценивайте работу цвета на&nbsp;9&nbsp;калибровочных шкалах или&nbsp;собственных фотографиях, регулируйте интенсивность LUT (`0–100%`) и&nbsp;сохраняйте снимки сравнения.
* **Умная защита от&nbsp;бракованных LUT.** Конвертер автоматически проверяет каждый файл на&nbsp;пустоту (identity), шум и&nbsp;зерно, артефакты повышения резкости, разрывы кривых и&nbsp;пространственные эффекты вроде виньетирования.
* **Полная приватность и&nbsp;мгновенная работа.** Все файлы декодируются и&nbsp;обрабатываются локально в&nbsp;памяти вашего браузера. Исходники, коммерческие пресеты и&nbsp;тестовые фото не&nbsp;покидают ваш компьютер.
* **Гибкие настройки и&nbsp;20&nbsp;языков интерфейса.** Поддержка цветовых пространств **sRGB** и&nbsp;**Display P3**, опциональное сохранение настроек и&nbsp;загруженных фото в&nbsp;браузере, а&nbsp;также встроенная справка с&nbsp;пошаговыми руководствами.

## Поддержка форматов

* **Все открытые актуальные форматы 3D&nbsp;LUT и&nbsp;1D&nbsp;LUT.** Конвертер читает и&nbsp;преобразует распространённые текстовые и&nbsp;бинарные форматы 3D и&nbsp;1D таблиц (включая `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.ICC`, `.COSTYLEPACK`, `Hald CLUT`, `OBS CLUT` и&nbsp;различные 1D-форматы).
* **Файлы `.XMP`.** Поддерживается импорт и&nbsp;экспорт творческих профилей Adobe Lightroom и&nbsp;Camera Raw, содержащих встроенную 3D-таблицу. Обычные пресеты с&nbsp;параметрами проявки (экспозиция, кривые, ползунки цвета) напрямую **не&nbsp;поддерживаются**. Чтобы перенести такой пресет в&nbsp;LUT, примените его к&nbsp;эталонному **Hald CLUT** и&nbsp;загрузите полученное изображение в&nbsp;конвертер (более подробная инструкция есть в&nbsp;самой программе).

## Запуск

Настоятельно рекомендуется запускать приложение онлайн из&nbsp;**GitHub Pages** по&nbsp;ссылке **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (не&nbsp;забудьте добавить её в&nbsp;избранное своего браузера), чтобы всегда использовать последнюю версию со&nbsp;всеми обновлениями и&nbsp;нововведениями.

Для локального запуска (проверка обновлений работать не&nbsp;будет) не&nbsp;требуется сборка или&nbsp;установка зависимостей&nbsp;— достаточно запустить любой статический HTTP-сервер из&nbsp;корневой папки программы:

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

После запуска откройте `http://localhost:8080` в&nbsp;современном браузере (`Chrome`, `Edge`, `Firefox`, `Safari`). Для&nbsp;перетаскивания папок и&nbsp;максимальной скорости Canvas лучше всего подходят браузеры на&nbsp;базе Chromium.

> [!WARNING]
> При прямом открытии `index.html` с&nbsp;диска (`file:///`) приложение не&nbsp;запустится из-за ограничений безопасности браузеров для&nbsp;ES-модулей (`type="module"`).

## Горячие клавиши

Наведите курсор на&nbsp;пункт **«Горячие клавиши»** в&nbsp;шапке приложения, чтобы увидеть полную шпаргалку под&nbsp;вашу ОС (Windows/Linux или&nbsp;macOS). Основные клавиши:

| Клавиша | Действие |
| :--- | :--- |
| `↑` / `↓` | Предыдущий / следующий LUT в&nbsp;очереди |
| `Delete` / `Backspace` | Удалить выделенные файлы из&nbsp;очереди |
| `Ctrl/Cmd + A` | Выделить все файлы в&nbsp;очереди |
| `Ctrl/Cmd + Enter` | Запустить конвертацию |
| `←` / `→` | Предыдущая / следующая тестовая таблица или&nbsp;фото |
| `1` / `2` / `3` | Режимы монитора: Разделённый вид&nbsp;/ Только LUT&nbsp;/ Оригинал |
| `0` | Включить / выключить визуальный монитор |
| `Ctrl/Cmd + S` | Сохранить снимок |
| `Ctrl/Cmd + Shift + S` | Сохранить снимок в&nbsp;другом формате |
| `H` или `?` | Открыть встроенную справку |
| `Esc` | Закрыть открытое окно или&nbsp;меню |

## Структура проекта

```text
┌── index.html                  # Каркас интерфейса
├── assets/                     # Стили, логотипы и локальные шрифты
├── js/
│   ├── app.js                  # Инициализация и координация модулей
│   ├── core/                   # Компоненты ядра
│   ├── codecs/                 # Парсеры и генераторы форматов
│   └── ui/                     # Компоненты интерфейса и модальные окна
├── locales/                    # Словари переводов (20 языков)
└── docs/                       # Встроенная справка и история версий
```

---

> [!NOTE]
> Оригинальный интерфейс и&nbsp;документация написаны на&nbsp;русском языке. Перевод на&nbsp;остальные языки выполнен с&nbsp;помощью ИИ. Если вы заметили неточность или&nbsp;хотите сообщить об&nbsp;ошибке, пожалуйста, откройте **Issue** или&nbsp;**Pull Request** на&nbsp;GitHub на&nbsp;русском или&nbsp;английском языке.

Если проект оказался полезным, звёздочка на&nbsp;GitHub поможет другим найти его ⭐

Проект распространяется под&nbsp;свободной лицензией **Mozilla Public License 2.0 (MPL-2.0)**. Подробнее см. в&nbsp;файле [LICENSE](LICENSE).

---

<p align="center">
  Раскрась свою жизнь!<br>
  <strong><a href="https://frolovlife.github.io/aura-lut-converter/">Открыть Aura LUT Converter →</a></strong>
</p>

---

*Этот проект не&nbsp;аффилирован, не&nbsp;ассоциирован, не&nbsp;уполномочен, не&nbsp;одобрен и&nbsp;каким-либо образом официально не&nbsp;связан с&nbsp;Adobe, Lightroom, Camera&nbsp;Raw, Photoshop, DaVinci&nbsp;Resolve, Capture&nbsp;One, Panasonic, OBS&nbsp;Studio и&nbsp;др. Все&nbsp;названия компаний и&nbsp;продуктов являются товарными знаками™ или&nbsp;зарегистрированными® товарными знаками их&nbsp;соответствующих владельцев.*
