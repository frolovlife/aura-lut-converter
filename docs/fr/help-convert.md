# Conversion par&nbsp;lots de&nbsp;LUT prêtes à&nbsp;l’emploi

**Aura LUT Converter** permet de&nbsp;convertir en&nbsp;une seule passe des&nbsp;dizaines voire des&nbsp;centaines de&nbsp;tables de&nbsp;couleurs d’un format vers un&nbsp;autre et&nbsp;de&nbsp;modifier la&nbsp;densité de&nbsp;leur grille avec&nbsp;une haute précision.

## Fichiers pris en&nbsp;charge

* **Mires matricielles&nbsp;:** **Hald CLUT** (Level&nbsp;4–16) et&nbsp;**OBS CLUT** aux formats **PNG** et&nbsp;**TIFF** (8&nbsp;ou&nbsp;16&nbsp;bits).
* **3D&nbsp;LUT textuelles&nbsp;:** **.CUBE**, **.3DL** et&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix) de&nbsp;toute taille cubique.
* **1D&nbsp;LUT textuelles&nbsp;:** **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** (étendues automatiquement en&nbsp;cube 3D&nbsp;65³ complet).

## Comment effectuer une conversion par&nbsp;lots

1. **Ajouter des&nbsp;fichiers à&nbsp;la&nbsp;file d’attente.**
   Glissez-déposez les fichiers souhaités (ou&nbsp;tout le&nbsp;contenu d’un dossier) dans&nbsp;la&nbsp;liste du&nbsp;**Convertisseur par&nbsp;lots** ou&nbsp;cliquez sur&nbsp;**«&nbsp;Ajouter des&nbsp;fichiers&nbsp;»**. Les doublons sont filtrés automatiquement.
2. **Filtrer les images Hald d’entrée (facultatif).**
   Si&nbsp;vous avez chargé un&nbsp;dossier contenant des&nbsp;fichiers mixtes et&nbsp;souhaitez convertir uniquement les mires d’un niveau précis (par&nbsp;exemple **Level&nbsp;8**), sélectionnez la&nbsp;taille voulue dans&nbsp;**«&nbsp;Filtre Hald d’entrée&nbsp;»**. Les fichiers **.CUBE**, **.3DL** et&nbsp;**.VLT** ne&nbsp;sont pas affectés.
3. **Choisir un&nbsp;ou&nbsp;plusieurs formats de&nbsp;sortie.**
   Dans&nbsp;le&nbsp;menu **«&nbsp;Format LUT de&nbsp;sortie&nbsp;»**, cochez les formats souhaités&nbsp;:
   * **.CUBE**&nbsp;— standard universel pour&nbsp;le&nbsp;montage et&nbsp;l’étalonnage.
   * **.3DL**&nbsp;— pour&nbsp;les systèmes d’étalonnage classiques et&nbsp;certains boîtiers LUT.
   * **.VLT**&nbsp;— pour&nbsp;les caméras Panasonic VariCam et&nbsp;Lumix (grille fixe 17³ et&nbsp;noms de&nbsp;fichiers jusqu’à 8&nbsp;caractères).
   * **OBS CLUT**&nbsp;— fichier prêt à&nbsp;l’emploi `*_OBS.png` pour&nbsp;le&nbsp;filtre «&nbsp;Appliquer une LUT&nbsp;» d’OBS Studio.
4. **Définir la&nbsp;taille de&nbsp;grille de&nbsp;sortie.**
   Pour&nbsp;la&nbsp;plupart des&nbsp;usages, choisissez **33×33×33**. Pour&nbsp;conserver la&nbsp;densité d’origine du&nbsp;cube sans rééchantillonnage, choisissez **Comme la&nbsp;source (1:1)**.
5. **Lancer la&nbsp;conversion.**
   Cliquez sur&nbsp;**«&nbsp;Convertir et&nbsp;enregistrer&nbsp;»** (ou&nbsp;appuyez sur&nbsp;<kbd>Entrée</kbd>). Si&nbsp;un seul fichier est&nbsp;converti vers un&nbsp;seul format, il&nbsp;est téléchargé directement&nbsp;; s’il y&nbsp;a&nbsp;plusieurs fichiers ou&nbsp;formats, l’application génère une **archive ZIP** structurée (avec sous-dossiers en&nbsp;cas de&nbsp;formats multiples).

> [!NOTE]
> **Contrôle qualité &amp;&nbsp;ignorance des&nbsp;opérations redondantes&nbsp;:** lors du&nbsp;chargement, chaque LUT est&nbsp;automatiquement analysée pour&nbsp;détecter d’éventuels défauts (table vierge, bruit, accentuation, vignettage)&nbsp;— un&nbsp;avertissement s’affiche dans&nbsp;la&nbsp;liste en&nbsp;cas de&nbsp;problème. De&nbsp;plus, l’application ignore automatiquement les conversions inutiles si&nbsp;le&nbsp;fichier source possède déjà le&nbsp;format et&nbsp;la&nbsp;grille sélectionnés.
