<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** est un convertisseur par lots de LUT 3D/1D, une visionneuse visuelle de collections de LUT et un générateur de mires de référence (identity) Hald CLUT. Le programme est conçu pour les photographes, vidéastes, retoucheurs, monteurs vidéo, étalonneurs, streamers et créateurs de contenu.

L’application fonctionne entièrement en local dans votre navigateur — sans envoi de fichiers sur un serveur, sans inscription et sans bibliothèques externes. Tous les calculs sont effectués directement sur votre appareil grâce à une interpolation 3D tétraédrique de haute précision.


## Fonctionnalités

* **Conversion par lots et génération de mires.** Convertissez des dizaines de LUT entre les formats **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.XMP** (profil), **.ICC**, **.COSTYLEPACK** et **OBS CLUT**, et regroupez les résultats dans une archive ZIP structurée. Générez des modèles 16 bits sans perte **Hald CLUT** (Levels 4–16) et **OBS CLUT** pour créer vos propres tables de zéro.
* **Presets et styles d’éditeurs photo — prêts pour tout logiciel de montage.** Transformez l’étalonnage de Lightroom, Camera Raw, Capture One, Photoshop ou Affinity Photo en LUT 3D universelles pour DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio et les moniteurs caméra — ou inversement, créez des profils couleur **.XMP** et des styles **.COSTYLEPACK** à partir de LUT existantes.
* **Visionneuse visuelle complète de LUT.** Chargez un dossier entier ou une archive contenant des dizaines de tables dans la file d’attente et parcourez-les avec les touches fléchées sur le grand moniteur visuel. Comparez avant / après, évaluez les couleurs sur 9 mires de calibration ou vos propres photos, ajustez l’intensité de la LUT (0–100%) et enregistrez des captures comparatives.
* **Protection intelligente contre les LUT défectueuses.** Le convertisseur analyse automatiquement chaque fichier pour détecter les tables vides (identity), le bruit et le grain, les artefacts d’accentuation, les ruptures de courbes et les effets spatiaux comme le vignettage.
* **Confidentialité totale et rapidité instantanée.** Vos fichiers sources, presets commerciaux et photos de test ne quittent jamais votre ordinateur. Prend en charge les espaces colorimétriques **sRGB** et **Display P3**, ainsi que la sauvegarde optionnelle des paramètres et des photos importées dans votre navigateur.
* **Navigation clavier pratique et 20 langues.** Localisation complète de l’interface et de la documentation avec basculement instantané, plus des raccourcis clavier rapides pour un flux de travail fluide.

Pour les caractéristiques techniques détaillées, la description des formats et les recommandations sur la densité de grille, consultez [Caractéristiques techniques et référence des formats](help-specs.md).

## Historique des versions

Vous pouvez consulter le journal complet des modifications sur la page [Historique des versions](changelog.md).

## À propos de&nbsp;l’auteur

**Aura LUT Converter** a&nbsp;été créé par&nbsp;**Alexey Frolov**, photographe, retoucheur et&nbsp;créateur de&nbsp;contenu russe. Le&nbsp;projet est&nbsp;né du&nbsp;manque d’un outil à&nbsp;la&nbsp;fois léger, rapide et&nbsp;fiable pour&nbsp;convertir et&nbsp;inspecter des&nbsp;LUT&nbsp;— même parmi les logiciels commerciaux.

Le dépôt du&nbsp;projet est&nbsp;disponible sur&nbsp;[GitHub](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> L’interface et&nbsp;la&nbsp;documentation d’origine ont&nbsp;été rédigées en&nbsp;russe. Les traductions dans&nbsp;d’autres langues ont&nbsp;été réalisées à&nbsp;l’aide de&nbsp;l’IA. Si&nbsp;vous repérez une imprécision ou&nbsp;souhaitez signaler un&nbsp;bug, veuillez ouvrir une&nbsp;**Issue** ou&nbsp;une&nbsp;**Pull Request** sur&nbsp;GitHub en&nbsp;anglais ou&nbsp;en&nbsp;russe.

---

![Zero Dependencies](https://img.shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-yellow) ![GPU Accelerated](https://img.shields.io/badge/GPU-Accelerated-990000) ![License: MPL 2.0](https://img.shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)

---

*Ce projet n’est ni affilié, ni associé, ni autorisé, ni approuvé par, ni officiellement lié de quelque manière que soit à Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio, etc. Tous les noms de produits, noms de sociétés et logos sont des marques commerciales™ ou des marques déposées® de leurs propriétaires respectifs.*
