# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><nobr><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg">&nbsp;English</a></nobr> · <nobr><a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg">&nbsp;Русский</a></nobr> · <nobr><a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg">&nbsp;Deutsch</a></nobr> · <nobr><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg">&nbsp;<b>Français</b></nobr> · <nobr><a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg">&nbsp;Español</a></nobr> · <nobr><a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg">&nbsp;Italiano</a></nobr> · <nobr><a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg">&nbsp;Português</a></nobr> · <nobr><a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg">&nbsp;Português (Brasil)</a></nobr> · <nobr><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg">&nbsp;Nederlands</a></nobr> · <nobr><a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg">&nbsp;Polski</a></nobr> · <nobr><a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg">&nbsp;Čeština</a></nobr> · <nobr><a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg">&nbsp;Română</a></nobr> · <nobr><a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg">&nbsp;Srpski (gajica)</a></nobr> · <nobr><a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg">&nbsp;Türkçe</a></nobr> · <nobr><a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg">&nbsp;Tiếng Việt</a></nobr> · <nobr><a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg">&nbsp;Bahasa Indonesia</a></nobr> · <nobr><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg">&nbsp;日本語</a></nobr> · <nobr><a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg">&nbsp;한국어</a></nobr> · <nobr><a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg">&nbsp;简体中文</a></nobr> · <nobr><a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg">&nbsp;繁體中文（香港）</a></nobr></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"></p>

---

**Aura LUT Converter** est un&nbsp;outil dédié au&nbsp;traitement des&nbsp;tables de&nbsp;correspondance colorimétrique (LUT) utilisées pour&nbsp;l'étalonnage photo, vidéo et&nbsp;cinéma. Il&nbsp;est conçu pour&nbsp;les&nbsp;photographes, vidéastes, retoucheurs, monteurs vidéo, étalonneurs, streamers et&nbsp;créateurs de&nbsp;contenu.

Cette application web autonome génère des&nbsp;mires **Hald&nbsp;CLUT** neutres (identity) sans&nbsp;perte pour&nbsp;créer vos propres LUT et&nbsp;effectue des&nbsp;conversions par&nbsp;lots entre formats LUT avec une&nbsp;précision chirurgicale grâce à&nbsp;l'interpolation 3D&nbsp;tétraédrique. Une&nbsp;visionneuse interactive Avant&nbsp;/ Après intégrée vous aide à&nbsp;évaluer et&nbsp;choisir la&nbsp;LUT idéale pour&nbsp;chaque plan.

**Aura LUT Converter** fonctionne entièrement en&nbsp;local dans votre navigateur&nbsp;— aucun fichier n'est jamais envoyé sur&nbsp;un&nbsp;serveur et&nbsp;aucune bibliothèque externe n'est utilisée.

## Fonctionnalités

* **Presets Lightroom et&nbsp;Photoshop&nbsp;— prêts pour&nbsp;tout logiciel de&nbsp;montage.** Transformez vos presets couleur favoris en&nbsp;LUT 3D&nbsp;universelles pour&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio et&nbsp;les&nbsp;moniteurs de&nbsp;caméra.
* **Confidentialité totale et&nbsp;vitesse instantanée.** Tout est traité localement directement dans votre navigateur. Vos images sources, presets commerciaux et&nbsp;mires de&nbsp;test ne&nbsp;quittent jamais votre ordinateur.
* **Inspection Avant&nbsp;/ Après en&nbsp;temps réel sur&nbsp;vos photos et&nbsp;mires de&nbsp;test.** Comparez les&nbsp;rendus en&nbsp;direct grâce au&nbsp;rideau de&nbsp;séparation interactif&nbsp;: contrôlez les&nbsp;teintes chair, la&nbsp;progressivité des&nbsp;dégradés et&nbsp;l'écrêtage des&nbsp;ombres et&nbsp;hautes lumières sur&nbsp;des&nbsp;mires de&nbsp;référence ou&nbsp;vos propres photos.
* **Protection intelligente contre les&nbsp;LUT défectueuses.** Le&nbsp;convertisseur vous avertit automatiquement si&nbsp;une&nbsp;LUT intègre par&nbsp;erreur du&nbsp;vignettage, du&nbsp;grain argentique, de&nbsp;la&nbsp;netteté ou&nbsp;s'avère être une&nbsp;table neutre vide.
* **Conversion par&nbsp;lots.** Déposez des&nbsp;dizaines de&nbsp;fichiers à&nbsp;la&nbsp;fois, convertissez-les simultanément vers plusieurs formats et&nbsp;téléchargez une&nbsp;archive ZIP parfaitement organisée.
* **Flux de&nbsp;travail rapide au&nbsp;clavier.** Parcourez les&nbsp;LUT en&nbsp;file d'attente, changez de&nbsp;mire de&nbsp;test ou&nbsp;de&nbsp;photo, activez/désactivez l'aperçu et&nbsp;supprimez des&nbsp;fichiers de&nbsp;la&nbsp;liste directement depuis votre clavier.

## Liste complète des&nbsp;fonctionnalités

* **Génération de&nbsp;mires de&nbsp;référence (Identity)&nbsp;:**
  * Modèles PNG **Hald CLUT** 16&nbsp;bits sans&nbsp;perte pour&nbsp;les&nbsp;niveaux **Level&nbsp;4–16**.
  * Modèle **OBS CLUT** 16&nbsp;bits sans&nbsp;perte (disposition en&nbsp;mosaïque 8×8) pour&nbsp;OBS Studio et&nbsp;XSplit.
* **Importation et&nbsp;décodage de&nbsp;formats&nbsp;:**
  * Images matricielles **Hald CLUT** et&nbsp;**OBS CLUT**&nbsp;: **PNG** (8/16&nbsp;bits, RGB/RGBA) et&nbsp;**TIFF** (8/16&nbsp;bits, RGB/RGBA, non compressé ainsi que&nbsp;compressé en&nbsp;**LZW** et&nbsp;**ZIP/Deflate** dans l'ordre d'octets IBM et&nbsp;Macintosh).
  * LUT 3D&nbsp;texte&nbsp;: **.CUBE** (toute taille de&nbsp;grille cubique et&nbsp;plage de&nbsp;signal d'entrée personnalisée), **.3DL** (détection automatique de&nbsp;profondeur 8/10/12/16&nbsp;bits et&nbsp;prise en&nbsp;charge de&nbsp;la&nbsp;table shaper) et&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * LUT 1D&nbsp;texte&nbsp;: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT** et&nbsp;**.LUT** avec expansion automatique des&nbsp;courbes vers un&nbsp;cube 3D&nbsp;65³.
* **Contrôle qualité et&nbsp;diagnostic&nbsp;:**
  * Validation des&nbsp;en-têtes, de&nbsp;la&nbsp;profondeur de&nbsp;bits, du&nbsp;modèle colorimétrique (rejet du&nbsp;CMJN et&nbsp;des&nbsp;niveaux de&nbsp;gris), du&nbsp;format carré et&nbsp;des&nbsp;résolutions d'image prises en&nbsp;charge.
  * Diagnostic automatique du&nbsp;cube 3D&nbsp;pour&nbsp;détecter les&nbsp;tables vides (identity), le&nbsp;bruit et&nbsp;le&nbsp;grain, les&nbsp;halos d'accentuation&nbsp;/ micro-contraste et&nbsp;les&nbsp;irrégularités spatiales (vignettage, dégradés, masques).
* **Conversion par&nbsp;lots et&nbsp;archivage&nbsp;:**
  * Chargement multi-fichiers par&nbsp;glisser-déposer (Drag&nbsp;&amp;&nbsp;Drop) ou&nbsp;sélecteur de&nbsp;fichiers avec filtrage automatique des&nbsp;doublons.
  * Filtrage des&nbsp;images Hald d'entrée par&nbsp;niveau et&nbsp;ignorance automatique des&nbsp;conversions redondantes (conversion d'un&nbsp;fichier vers exactement le&nbsp;même format et&nbsp;la&nbsp;même taille de&nbsp;grille).
  * Interpolation 3D&nbsp;tétraédrique des&nbsp;points de&nbsp;contrôle (lorsque les&nbsp;tailles de&nbsp;grille d'entrée et&nbsp;de&nbsp;sortie diffèrent) pour&nbsp;une&nbsp;précision colorimétrique maximale.
  * Empaquetage automatique des&nbsp;fichiers générés dans une&nbsp;archive ZIP unique, triée en&nbsp;sous-dossiers par&nbsp;format lorsque plusieurs formats de&nbsp;sortie sont sélectionnés.
* **Exportation&nbsp;:**
  * **.CUBE**&nbsp;— format standard de&nbsp;l'industrie en&nbsp;virgule flottante 32&nbsp;bits.
  * **.3DL**&nbsp;— format entier 12&nbsp;bits (0–4095) avec table shaper 10&nbsp;bits (0–1023).
  * **.VLT**&nbsp;— format 12&nbsp;bits pour&nbsp;caméras Panasonic VariCam et&nbsp;Lumix (grille fixe 17³ et&nbsp;formatage automatique des&nbsp;noms de&nbsp;fichiers en&nbsp;8.3).
  * **OBS CLUT**&nbsp;— PNG 16&nbsp;bits sans&nbsp;perte (512×512&nbsp;px, grille 64³ en&nbsp;mosaïque 8×8) pour&nbsp;OBS Studio et&nbsp;XSplit.
* **Aperçu interactif et&nbsp;commandes&nbsp;:**
  * Espace colorimétrique d'aperçu sélectionnable (**sRGB**&nbsp;/ **Display P3**) avec détection automatique des&nbsp;capacités de&nbsp;l'écran.
  * Comparaison Avant&nbsp;/ Après en&nbsp;temps réel avec rideau coulissant et&nbsp;modes d'affichage rapide (Vue partagée, LUT uniquement, Original uniquement).
  * 8&nbsp;mires de&nbsp;test procédurales avec descriptions intégrées et&nbsp;prise en&nbsp;charge de&nbsp;10&nbsp;photos utilisateur maximum avec détection des&nbsp;doublons.
  * Localisation complète de&nbsp;l'interface et&nbsp;de&nbsp;la&nbsp;documentation avec basculement instantané en&nbsp;direct.
  * Raccourcis clavier pour&nbsp;naviguer dans la&nbsp;file d'attente des&nbsp;LUT, supprimer des&nbsp;éléments, lancer la&nbsp;conversion, changer de&nbsp;mire/photo et&nbsp;modifier les&nbsp;modes d'aperçu.

## Tailles de&nbsp;grille prises en&nbsp;charge

* **Mires et&nbsp;tables d'entrée&nbsp;:** **Hald CLUT Level&nbsp;4–16** (16³–256³), **LUT 3D** texte de&nbsp;toute taille cubique et&nbsp;**LUT 1D** (256–4&nbsp;096+ points automatiquement étendus en&nbsp;65³).
* **Tables de&nbsp;sortie&nbsp;:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** et&nbsp;**Identique à&nbsp;la&nbsp;source (1:1)**.

## Lancement de&nbsp;l'application

Il&nbsp;est vivement recommandé d'exécuter l'application en&nbsp;ligne via **GitHub Pages** à&nbsp;l'adresse **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (ajoutez-la aux&nbsp;favoris de&nbsp;votre navigateur) afin de&nbsp;toujours utiliser la&nbsp;dernière version.

Si&nbsp;nécessaire, vous pouvez télécharger le&nbsp;dépôt et&nbsp;exécuter l'application localement via n'importe quel serveur HTTP (comme le&nbsp;serveur intégré de&nbsp;Python ou&nbsp;Node.js)&nbsp;:

#### Option 1&nbsp;: Python 3
Dans votre terminal depuis le&nbsp;dossier racine du&nbsp;projet&nbsp;:

```bash
python -m http.server 8080
```

#### Option 2&nbsp;: Node.js
Dans votre terminal depuis le&nbsp;dossier racine du&nbsp;projet (aucune installation requise&nbsp;— `npx` lancera automatiquement un&nbsp;serveur local)&nbsp;:

```bash
npx serve -l 8080 .
```

Une&nbsp;fois lancé, ouvrez `http://localhost:8080` dans un&nbsp;navigateur moderne (`Chrome`, `Edge`, `Firefox`, `Safari`).

> [!WARNING]
> L'ouverture directe de&nbsp;`index.html` depuis le&nbsp;disque (`file://`) ne&nbsp;fonctionnera pas en&nbsp;raison des&nbsp;restrictions de&nbsp;sécurité des&nbsp;navigateurs concernant les&nbsp;modules ES (`type="module"`).

---

> [!NOTE]
> L'interface et&nbsp;la&nbsp;documentation originales ont été rédigées en&nbsp;russe. Les&nbsp;traductions vers les&nbsp;autres langues ont été réalisées à&nbsp;l'aide de&nbsp;l'IA. Si&nbsp;vous repérez une&nbsp;inexactitude ou&nbsp;souhaitez signaler un&nbsp;bug, veuillez ouvrir une&nbsp;**Issue** ou&nbsp;une&nbsp;**Pull Request** sur&nbsp;GitHub en&nbsp;anglais ou&nbsp;en&nbsp;russe.

---

Distribué sous licence **Mozilla Public License 2.0 (MPL-2.0)**. Voir [LICENSE](LICENSE) pour&nbsp;plus de&nbsp;détails.
