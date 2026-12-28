# Visuelle Prüfung & LUT-Auswahl

Mit dem integrierten Modul **Visueller Monitor** können Sie jede hinzugefügte LUT bereits vor der Konvertierung in Echtzeit beurteilen — sowohl auf professionellen Kalibrierungstafeln als auch auf Ihren eigenen Fotos.

## Kalibrierungstafeln & eigene Fotos

* **9 integrierte Kalibrierungstafeln.** Wählen Sie in der Galerie im rechten Bereich spezialisierte Tafeln zur schnellen Diagnose von Belichtung, Kontrast, Weißabgleich, Hauttönen, Verlaufsglätte und Farbräumen. Bewegen Sie den Mauszeiger über das Symbol <span data-icon="tipInfo"></span> neben einer Miniaturansicht, um Hinweise anzuzeigen, worauf Sie achten sollten.
* **Eigene Fotos hinzufügen.** Klicken Sie im Unterbereich **„Meine Fotos“** des rechten Bereichs auf die Schaltfläche **„+ Foto“** oder ziehen Sie bis zu **15 Bilder** direkt in die Galerie. Ihre Fotos werden nicht ins Internet hochgeladen und in Echtzeit auf der **GPU (WebGL2)** verarbeitet. Auf Wunsch lassen sie sich in den [Einstellungen](help-settings.md) sitzungsübergreifend speichern. Bilder über **4K (3840 px)** werden beim Laden automatisch auf dieses Limit herunterskaliert.
* **Auswahl des Vorschau-Farbraums.** In den Einstellungen können Sie zwischen **sRGB** und **Display P3** wechseln (sofern Ihr Monitor und Browser einen erweiterten Farbraum unterstützen). Weitere Informationen zur Arbeit mit beiden Farbräumen finden Sie auf der Seite [Programmeinstellungen](help-settings.md).

## Vergleichsmodi

* **Ansicht einschalten & Modus wählen.** Standardmäßig ist der visuelle Monitor ausgeschaltet — schalten Sie ihn über den Schalter unten links im Ansichtsfenster ein und wählen Sie einen von drei Modi: **„Vorhang“** (geteilte Ansicht mit verschiebbarem Vorhang), **„LUT“** (LUT im gesamten Ansichtsfenster) oder **„Original“** (Ausgangsbild im gesamten Ansichtsfenster).
* **LUT-Intensität (0–100%).** Der Schieberegler unter dem Ansichtsfenster regelt stufenlos die Wirkungsstärke der LUT. Ein Doppelklick auf die Beschriftung oder den Prozentwert setzt die Stärke auf 100% zurück.
* **Schneller Vergleichs-Schnappschuss.** Klicken Sie unter dem Ansichtsfenster auf **„Schnappschuss speichern“**, um das aktuelle Vergleichsbild als **JPG** oder **PNG** zu sichern.
* **Tastenkombinationen.** Für das schnelle Durchblättern von LUTs, Wechseln von Tafeln und Fotos, Ändern der Ansichtsmodi und Speichern von Schnappschüssen stehen Tastenkürzel bereit. Eine vollständige Übersicht finden Sie im Hauptmenü unter **Tastenkombinationen**.

> [!TIP]
> **Ressourcen auf schwächeren PCs sparen:** Wenn Sie an einem langsameren Computer arbeiten oder lediglich eine große Datei-Warteschlange durchsehen und sortieren, ohne jede einzelne Datei betrachten zu müssen, schalten Sie die Ansicht aus und aktivieren Sie sie nur dann, wenn Sie die Wirkung einer bestimmten LUT prüfen möchten. Dadurch entfällt die Last durch das ständige Neuzeichnen von 4K-Fotos und das Nachladen großer Tabellen (**Hald CLUT Level 12/16**, **.CUBE 256³**) von der Festplatte, bei deren Öffnen die Vorschau für 1–2 Sekunden mit einem zentralen Wartesymbol abgedunkelt wird.