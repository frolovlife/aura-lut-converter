<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** est&nbsp;une application dédiée aux tables de&nbsp;correspondance des&nbsp;couleurs (LUT) utilisées pour&nbsp;l’étalonnage des&nbsp;photos, vidéos et&nbsp;séquences cinéma. Elle s’adresse aux photographes, vidéastes, retoucheurs, monteurs, étalonneurs, streamers et&nbsp;créateurs de&nbsp;contenu.

Cette application web autonome permet de&nbsp;générer des&nbsp;Identity Hald CLUT pour&nbsp;créer vos propres LUT et&nbsp;de&nbsp;convertir par&nbsp;lots des&nbsp;LUT d’un format à&nbsp;un autre avec&nbsp;une haute précision grâce à&nbsp;l’interpolation 3D&nbsp;tétraédrique. Une visionneuse interactive Avant&nbsp;/ Après intégrée vous aide à&nbsp;choisir la&nbsp;LUT adaptée à&nbsp;chaque projet.

**Aura LUT Converter** fonctionne entièrement localement dans&nbsp;votre navigateur, sans envoi de&nbsp;fichiers vers un&nbsp;serveur et&nbsp;sans dépendances externes.

## Fonctionnalités principales

* **Préréglages Lightroom &amp;&nbsp;Photoshop&nbsp;— dans&nbsp;n’importe quel logiciel de&nbsp;montage.** Transformez vos préréglages favoris en&nbsp;3D&nbsp;LUT universelles pour&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio et&nbsp;les moniteurs de&nbsp;caméra.
* **Confidentialité totale &amp;&nbsp;rapidité instantanée.** Tous les fichiers sont traités directement dans&nbsp;votre navigateur. Vos sources, préréglages commerciaux et&nbsp;images de&nbsp;test ne&nbsp;quittent jamais votre ordinateur.
* **Inspection Avant&nbsp;/ Après en&nbsp;direct sur&nbsp;vos photos &amp;&nbsp;mires.** Évaluez le&nbsp;rendu d’une LUT en&nbsp;temps réel avec&nbsp;le&nbsp;curseur de&nbsp;comparaison&nbsp;: contrôlez les teints de&nbsp;peau, la&nbsp;fluidité des&nbsp;dégradés et&nbsp;l’écrêtage des&nbsp;ombres et&nbsp;hautes lumières sur&nbsp;des&nbsp;mires de&nbsp;diagnostic ou&nbsp;vos propres photos.
* **Protection intelligente contre les LUT défectueuses.** Le&nbsp;convertisseur vous avertit automatiquement si&nbsp;du&nbsp;vignettage, du&nbsp;grain ou&nbsp;de&nbsp;l’accentuation s’est glissé dans&nbsp;une LUT, ou&nbsp;si&nbsp;la&nbsp;table est&nbsp;vide (identité).
* **Conversion par&nbsp;lots.** Glissez des&nbsp;dizaines de&nbsp;fichiers à&nbsp;la&nbsp;fois, convertissez-les simultanément vers plusieurs formats et&nbsp;téléchargez une archive ZIP parfaitement structurée.
* **Navigation complète au&nbsp;clavier.** Parcourez rapidement les LUT chargées, changez de&nbsp;mire ou&nbsp;de&nbsp;photo, activez ou&nbsp;désactivez l’aperçu et&nbsp;supprimez les fichiers inutiles à&nbsp;l’aide des&nbsp;raccourcis clavier.

## Liste complète des&nbsp;fonctionnalités

* **Génération de&nbsp;mires de&nbsp;référence (Identity Hald CLUT)&nbsp;:**
  * Mires PNG **Hald CLUT** 16&nbsp;bits sans perte pour&nbsp;**Level&nbsp;4–16**.
  * Mire de&nbsp;référence **OBS CLUT** 16&nbsp;bits (mosaïque 8×8) pour&nbsp;OBS Studio et&nbsp;XSplit.
* **Importation &amp;&nbsp;décodage des&nbsp;formats&nbsp;:**
  * Mires matricielles **Hald CLUT** et&nbsp;**OBS CLUT**&nbsp;: **PNG** (8/16&nbsp;bits, RGB/RGBA) et&nbsp;**TIFF** (8/16&nbsp;bits, RGB/RGBA, non compressé ou&nbsp;compressé en&nbsp;**LZW** et&nbsp;**ZIP/Deflate** dans&nbsp;l’ordre d’octets IBM et&nbsp;Macintosh).
  * 3D&nbsp;LUT textuelles&nbsp;: **.CUBE** (toute taille de&nbsp;grille cubique et&nbsp;plage de&nbsp;signal/d’entrée personnalisée), **.3DL** (détection automatique de&nbsp;la&nbsp;profondeur 8/10/12/16&nbsp;bits et&nbsp;prise en&nbsp;charge de&nbsp;la&nbsp;table shaper) et&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * 1D&nbsp;LUT textuelles&nbsp;: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** avec&nbsp;expansion automatique des&nbsp;courbes en&nbsp;cube 3D&nbsp;65³.
* **Contrôle qualité &amp;&nbsp;diagnostic&nbsp;:**
  * Validation des&nbsp;en-têtes, de&nbsp;la&nbsp;profondeur de&nbsp;bits, du&nbsp;modèle colorimétrique (rejet du&nbsp;CMJN et&nbsp;des&nbsp;niveaux de&nbsp;gris), du&nbsp;format carré et&nbsp;des&nbsp;résolutions prises en&nbsp;charge.
  * Analyse automatique du&nbsp;cube 3D&nbsp;pour&nbsp;détecter les tables vierges (identité), le&nbsp;bruit/grain, l’accentuation/microcontraste et&nbsp;les irrégularités spatiales (vignettage, dégradés, masques).
* **Conversion par&nbsp;lots &amp;&nbsp;archivage&nbsp;:**
  * Chargement multiple par&nbsp;glisser-déposer ou&nbsp;sélecteur de&nbsp;fichiers avec&nbsp;filtrage automatique des&nbsp;doublons.
  * Filtrage par&nbsp;niveau Hald d’entrée et&nbsp;ignorance automatique des&nbsp;opérations inutiles (conversion d’un fichier vers exactement le&nbsp;même format et&nbsp;la&nbsp;même grille).
  * Interpolation 3D&nbsp;tétraédrique des&nbsp;nœuds (lorsque les grilles d’entrée et&nbsp;de&nbsp;sortie diffèrent) pour&nbsp;une fidélité maximale des&nbsp;couleurs.
  * Empaquetage des&nbsp;fichiers convertis dans&nbsp;une archive ZIP unique organisée automatiquement en&nbsp;sous-dossiers lorsque plusieurs formats de&nbsp;sortie sont sélectionnés.
* **Exportation&nbsp;:**
  * **.CUBE**&nbsp;— standard industriel avec&nbsp;précision en&nbsp;virgule flottante 32&nbsp;bits.
  * **.3DL**&nbsp;— format 12&nbsp;bits (0–4095) avec&nbsp;table shaper 10&nbsp;bits (0–1023).
  * **.VLT**&nbsp;— format 12&nbsp;bits pour&nbsp;caméras Panasonic VariCam et&nbsp;Lumix (grille fixe 17³ et&nbsp;normalisation automatique des&nbsp;noms de&nbsp;fichiers 8.3).
  * **OBS CLUT**&nbsp;— PNG matriciel 16&nbsp;bits sans perte (512×512&nbsp;px, grille 64³ en&nbsp;mosaïque 8×8).
* **Aperçu interactif &amp;&nbsp;commandes&nbsp;:**
  * Sélection de&nbsp;l’espace colorimétrique d’aperçu (**sRGB**&nbsp;/ **Display P3**) avec&nbsp;détection automatique des&nbsp;capacités de&nbsp;l’écran.
  * Curseur de&nbsp;comparaison Avant&nbsp;/ Après en&nbsp;temps réel et&nbsp;bascules instantanées (Vue divisée, LUT seule, Original seul).
  * 8&nbsp;mires de&nbsp;diagnostic procédurales avec&nbsp;descriptions intégrées et&nbsp;prise en&nbsp;charge de&nbsp;10&nbsp;photos personnalisées maximum avec&nbsp;détection des&nbsp;doublons.
  * Localisation complète de&nbsp;l’interface et&nbsp;de&nbsp;la&nbsp;documentation intégrée avec&nbsp;changement instantané.
  * Navigation au&nbsp;clavier&nbsp;: parcours des&nbsp;LUT en&nbsp;file d’attente, suppression d’éléments, lancement de&nbsp;la&nbsp;conversion, changement de&nbsp;mires et&nbsp;de&nbsp;photos, et&nbsp;contrôle des&nbsp;modes d’affichage.

## Tailles de&nbsp;grille prises en&nbsp;charge

* **Mires &amp;&nbsp;tables d’entrée&nbsp;:** **Hald CLUT Level&nbsp;4–16** (16³–256³), **3D&nbsp;LUT** textuelles de&nbsp;toute taille cubique et&nbsp;**1D&nbsp;LUT** (256–4&nbsp;096+ points étendus automatiquement en&nbsp;65³).
* **Tables de&nbsp;sortie&nbsp;:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** et&nbsp;**Comme la&nbsp;source (1:1)**. Consultez le&nbsp;[Référence des&nbsp;formats &amp;&nbsp;tailles de&nbsp;grille LUT](help-formats.md) pour&nbsp;les spécifications détaillées et&nbsp;le&nbsp;choix de&nbsp;la&nbsp;grille.

## Historique des versions

Vous pouvez consulter le journal complet des modifications sur la page [Historique des versions](changelog.md).

## À propos de&nbsp;l’auteur

**Aura LUT Converter** a&nbsp;été créé par&nbsp;**Alexey Frolov**, photographe, retoucheur et&nbsp;créateur de&nbsp;contenu russe. Le&nbsp;projet est&nbsp;né du&nbsp;manque d’un outil à&nbsp;la&nbsp;fois léger, rapide et&nbsp;fiable pour&nbsp;convertir et&nbsp;inspecter des&nbsp;LUT&nbsp;— même parmi les logiciels commerciaux.

Le dépôt du&nbsp;projet est&nbsp;disponible sur&nbsp;[GitHub](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> L’interface et&nbsp;la&nbsp;documentation d’origine ont&nbsp;été rédigées en&nbsp;russe. Les traductions dans&nbsp;d’autres langues ont&nbsp;été réalisées à&nbsp;l’aide de&nbsp;l’IA. Si&nbsp;vous repérez une imprécision ou&nbsp;souhaitez signaler un&nbsp;bug, veuillez ouvrir une&nbsp;**Issue** ou&nbsp;une&nbsp;**Pull Request** sur&nbsp;GitHub en&nbsp;anglais ou&nbsp;en&nbsp;russe.

---

![Zero Dependencies](https://shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://shields.io/badge/JavaScript-Vanilla-yellow) ![License: MPL 2.0](https://shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)
