<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter**&nbsp;— пакетный конвертер 3D/1D&nbsp;LUT, визуальный просмотрщик коллекций LUT и&nbsp;генератор эталонов (identity) Hald&nbsp;CLUT. Программа создана для&nbsp;фотографов, видеографов, ретушёров, монтажёров, колористов, стримеров и&nbsp;контент-мейкеров.

Приложение работает полностью локально в&nbsp;вашем браузере&nbsp;— без&nbsp;загрузки файлов на&nbsp;сервер, без&nbsp;регистрации и&nbsp;без&nbsp;внешних библиотек. Все вычисления выполняются прямо на&nbsp;вашем устройстве с&nbsp;использованием прецизионной тетраэдральной 3D-интерполяции.

## Возможности программы

* **Пакетная конвертация и&nbsp;генерация эталонов.** Переводите десятки LUT между форматами **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.XMP** (профиль), **.ICC**, **.COSTYLEPACK** и&nbsp;**OBS CLUT** с&nbsp;упаковкой результата в&nbsp;структурированный ZIP-архив. Генерируйте 16-битные эталоны **Hald CLUT** (Levels&nbsp;4–16) и&nbsp;**OBS CLUT** без&nbsp;потерь для&nbsp;создания собственных таблиц с&nbsp;нуля.
* **Пресеты и&nbsp;стили из&nbsp;фоторедакторов&nbsp;— в&nbsp;любой видеоредактор.** Превращайте цветокоррекцию из&nbsp;Lightroom, Camera Raw, Capture One, Photoshop или&nbsp;Affinity Photo в&nbsp;универсальные 3D&nbsp;LUT для&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio и&nbsp;накамерных мониторов&nbsp;— или&nbsp;наоборот, собирайте из&nbsp;готовых LUT цветовые профили **.XMP** и&nbsp;стили **.COSTYLEPACK**.
* **Полноценный визуальный просмотрщик LUT.** Загрузите в&nbsp;очередь целую папку или&nbsp;архив с&nbsp;десятками таблиц и&nbsp;перебирайте их&nbsp;стрелками клавиатуры на&nbsp;большом визуальном мониторе. Сравнивайте «до&nbsp;/ после», оценивайте работу цвета на&nbsp;9&nbsp;калибровочных шкалах или&nbsp;собственных фотографиях, регулируйте интенсивность LUT (0–100%) и&nbsp;сохраняйте снимки сравнения.
* **Умная защита от&nbsp;бракованных LUT.** Конвертер автоматически проверяет каждый файл на&nbsp;пустоту (identity), шум и&nbsp;зерно, артефакты повышения резкости, разрывы кривых и&nbsp;пространственные эффекты вроде виньетирования.
* **Полная приватность и&nbsp;мгновенная работа.** Исходники, коммерческие пресеты и&nbsp;тестовые фото не&nbsp;покидают ваш компьютер. Поддерживаются цветовые пространства **sRGB** и&nbsp;**Display P3**, а&nbsp;также опциональное сохранение настроек и&nbsp;загруженных фото в&nbsp;браузере.
* **Удобное управление с&nbsp;клавиатуры и&nbsp;20&nbsp;языков.** Полная локализация интерфейса и&nbsp;документации с&nbsp;переключением на&nbsp;лету и&nbsp;быстрые горячие клавиши для&nbsp;работы без&nbsp;лишних кликов.

Подробные технические характеристики, описание форматов и&nbsp;рекомендации по&nbsp;выбору плотности сетки см.&nbsp;в&nbsp;разделе [Технические характеристики и&nbsp;справочник форматов](help-specs.md).

## История версий

Полную историю изменений вы можете прочитать на&nbsp;странице [История версий](changelog.md).

## Об&nbsp;авторе

**Aura LUT Converter** разработал **Алексей Фролов**&nbsp;— российский фотограф, ретушёр и&nbsp;контент-мейкер. Причиной создания программы стало отсутствие даже среди коммерческого софта одновременно лёгкого, быстрого и&nbsp;надёжного инструмента для&nbsp;конвертации и&nbsp;проверки LUT.

Репозиторий проекта доступен на&nbsp;[GitHub](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> Оригинальный интерфейс и&nbsp;документация написаны на&nbsp;русском языке. Перевод на&nbsp;остальные языки выполнен с&nbsp;помощью ИИ. Если вы заметили неточность или&nbsp;хотите сообщить об&nbsp;ошибке, пожалуйста, откройте **Issue** или&nbsp;**Pull&nbsp;Request** на&nbsp;GitHub на&nbsp;русском или&nbsp;английском языке.

---

![Zero Dependencies](https://img.shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-yellow) ![GPU Accelerated](https://img.shields.io/badge/GPU-Accelerated-990000) ![License: MPL 2.0](https://img.shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)

---

*Этот проект не&nbsp;аффилирован, не&nbsp;ассоциирован, не&nbsp;уполномочен, не&nbsp;одобрен и&nbsp;каким-либо образом официально не&nbsp;связан с&nbsp;Adobe, Lightroom, Camera&nbsp;Raw, Photoshop, DaVinci&nbsp;Resolve, Capture&nbsp;One, Panasonic, OBS&nbsp;Studio и&nbsp;др. Все&nbsp;названия компаний и&nbsp;продуктов являются товарными знаками™ или&nbsp;зарегистрированными® товарными знаками их&nbsp;соответствующих владельцев.*
