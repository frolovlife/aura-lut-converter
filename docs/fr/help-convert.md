# Conversion de LUT

**Aura LUT Converter** permet de convertir en une seule passe des dizaines, voire des centaines de tables de couleurs d’un format à un autre et de modifier la densité de leur grille avec une grande précision.

## Fichiers pris en charge

* **Tables matricielles :** **Hald CLUT** (Level 4–16) et **OBS CLUT** aux formats **PNG** et **TIFF** (8 ou 16 bits).
* **LUT 3D texte et XML :** **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.LOOK** et LUT 3D intégrées aux profils **.XMP** (Adobe Lightroom / Camera Raw).
* **Profils colorimétriques et packs de styles :** **.ICC** / **.ICM** et packs de styles Capture One **.COSTYLEPACK**.
* **LUT 1D texte :** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** (déployées directement vers la taille de grille 3D de sortie choisie lors de l’exportation, ou vers **65³** en mode **« Identique à la source (1:1) »**).
* **Dossiers et archives :** dossiers entiers par glisser-déposer et archives **ZIP** avec extraction automatique de toutes les tables prises en charge.

## Comment effectuer la conversion

1. **Ajoutez des fichiers à la file d’attente.**
   Faites glisser les fichiers souhaités, un dossier entier ou une archive **ZIP** dans la zone d’importation du module **Convertisseur**, ou cliquez dessus pour sélectionner les fichiers manuellement. Les doublons sont écartés automatiquement.
2. **Choisissez un ou plusieurs formats de sortie.**
   Dans le menu **Format LUT de sortie**, cochez les formats souhaités :
   * **.CUBE** — standard universel pour le montage et l’étalonnage.
   * **.3DL** — pour les systèmes d’étalonnage classiques et boîtiers LUT professionnels.
   * **.CSP** — format CineSpace avec précision en virgule flottante 32 bits.
   * **.VLT** — pour les caméras Panasonic VariCam et Lumix (grille fixe 17³ et noms jusqu’à 8 caractères).
   * **.XMP** — profil créatif pour Adobe Lightroom et Camera Raw.
   * **.ICC** — profil colorimétrique de périphérique.
   * **.COSTYLEPACK** — pack de style prêt à l’emploi pour Capture One.
   * **OBS CLUT** — fichier *_OBS.png prêt à l’emploi pour le filtre « Appliquer une LUT » dans OBS Studio.
3. **Définissez la taille de la grille de sortie.**
   Pour la grande majorité des usages, choisissez **33×33×33**. Si vous souhaitez conserver la densité d’origine du cube sans modification, sélectionnez **Identique à la source (1:1)**.
4. **Lancez la conversion.**
   Cliquez sur **« Convertir »** (ou appuyez sur <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>Enter</kbd>). Si un seul fichier est converti vers un seul format, le programme vous proposera de l’enregistrer directement ; s’il y a plusieurs fichiers ou formats, il générera une **archive ZIP** structurée (organisée en sous-dossiers lorsque plusieurs formats de sortie sont sélectionnés).

> [!NOTE]
> **Contrôle qualité et ignorance des opérations inutiles :** au chargement, chaque LUT est automatiquement analysée pour détecter d’éventuels défauts (table vide, bruit, accentuation, ruptures de courbes, vignettage) — en cas de problème, un avertissement apparaît dans la liste. De plus, le programme ignore automatiquement les conversions « à vide » si le fichier source possède déjà le format et la taille de grille choisis.
