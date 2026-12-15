# Créer sa propre LUT de&nbsp;zéro

Avec&nbsp;**Aura LUT Converter**, vous pouvez transformer l’étalonnage d’un éditeur photo ou&nbsp;d’un logiciel graphique en&nbsp;un fichier 3D&nbsp;LUT universel&nbsp;— même si&nbsp;le&nbsp;logiciel ne&nbsp;propose pas d’exportation LUT native. Il&nbsp;suffit que l’éditeur prenne en&nbsp;charge les images 16&nbsp;bits sans perte dans&nbsp;l’espace colorimétrique sRGB (par&nbsp;exemple Photoshop, Lightroom Classic, Capture One, Affinity Photo, GIMP, etc.).

## Comment ça&nbsp;marche

Le&nbsp;principe du&nbsp;**Hald CLUT** est&nbsp;simple&nbsp;: le&nbsp;programme génère une image carrée de&nbsp;référence contenant des&nbsp;millions de&nbsp;nuances de&nbsp;couleur. Vous appliquez votre étalonnage dessus dans&nbsp;votre éditeur, puis **Aura LUT Converter** lit la&nbsp;transformation subie par&nbsp;chaque couleur et&nbsp;l’enregistre dans&nbsp;une 3D&nbsp;LUT.

## Instructions étape par&nbsp;étape

1. **Générer une mire Hald CLUT de&nbsp;référence.**
   Dans&nbsp;le&nbsp;module **Générateur Identity Hald CLUT**, choisissez le&nbsp;niveau de&nbsp;précision souhaité et&nbsp;cliquez sur&nbsp;**«&nbsp;Générer et&nbsp;enregistrer le&nbsp;PNG&nbsp;»**&nbsp;:
   * **Level&nbsp;8 (64³ / 512×512&nbsp;px)**&nbsp;— standard optimal pour&nbsp;la&nbsp;plupart des&nbsp;projets photo et&nbsp;vidéo.
   * **Level&nbsp;12 (144³ / 1728×1728&nbsp;px)**&nbsp;— précision accrue pour&nbsp;les dégradés complexes et&nbsp;les rushes cinéma (Log).
   * **OBS CLUT (64³ / 512×512&nbsp;px)**&nbsp;— mire de&nbsp;référence en&nbsp;mosaïque si&nbsp;vous créez une LUT pour&nbsp;OBS Studio ou&nbsp;XSplit.
2. **Appliquer votre étalonnage sur&nbsp;la&nbsp;mire de&nbsp;référence.**
   Ouvrez le&nbsp;PNG téléchargé dans&nbsp;votre éditeur et&nbsp;appliquez les réglages de&nbsp;couleur et&nbsp;de&nbsp;contraste souhaités.
   * N’utilisez que des&nbsp;outils globaux (courbes, balance des&nbsp;couleurs, TSL/HSL, saturation, étalonnage).
   * Désactivez impérativement le&nbsp;vignettage, le&nbsp;grain, la&nbsp;netteté, la&nbsp;réduction du&nbsp;bruit et&nbsp;les masques locaux.
   * Guides détaillés par&nbsp;logiciel&nbsp;: [Lightroom Classic](help-lightroom.md), [Photoshop](help-photoshop.md), [Capture&nbsp;One](help-capture-one.md) et&nbsp;[Affinity&nbsp;Photo](help-affinity.md).
3. **Enregistrer le&nbsp;fichier étalonné sans perte.**
   Exportez l’image strictement en&nbsp;**PNG (16&nbsp;bits)** ou&nbsp;**TIFF (16&nbsp;bits, non compressé ou&nbsp;LZW&nbsp;/ ZIP)** dans&nbsp;l’espace **sRGB**, sans modifier la&nbsp;résolution.
4. **Convertir le&nbsp;fichier vers le&nbsp;format LUT souhaité.**
   Glissez le&nbsp;PNG/TIFF enregistré dans&nbsp;le&nbsp;**Convertisseur par&nbsp;lots**, choisissez le&nbsp;format de&nbsp;sortie (par&nbsp;exemple **.CUBE**) et&nbsp;la&nbsp;taille de&nbsp;grille (**33×33×33** pour&nbsp;la&nbsp;majorité des&nbsp;logiciels et&nbsp;caméras), puis cliquez sur&nbsp;**«&nbsp;Convertir et&nbsp;enregistrer&nbsp;»**.

> [!TIP]
> Juste après avoir chargé le&nbsp;Hald CLUT étalonné dans&nbsp;la&nbsp;file d’attente, cliquez dessus dans&nbsp;la&nbsp;liste pour&nbsp;vérifier le&nbsp;résultat dans&nbsp;l’**Aperçu LUT** sur&nbsp;les mires de&nbsp;test ou&nbsp;vos propres photos avant d’enregistrer.
