# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg"> English</a> · <a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg"> Русский</a> · <a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg"> Deutsch</a> · <img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg"> <b>Français</b> · <a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg"> Español</a> · <a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg"> Italiano</a> · <a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg"> Português</a> · <a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg"> Português (Brasil)</a><br><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg"> Nederlands</a> · <a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg"> Polski</a> · <a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg"> Čeština</a> · <a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg"> Română</a> · <a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg"> Srpski (gajica)</a> · <a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg"> Türkçe</a> · <a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg"> Tiếng Việt</a> · <a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg"> Bahasa Indonesia</a><br><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg"> 日本語</a> · <a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg"> 한국어</a> · <a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg"> 简体中文</a> · <a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg"> 繁體中文（香港）</a></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"> <img src="https://shields.io/badge/GPU-Accelerated-990000" alt="GPU Accelerated"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"></p>

---

**Convertisseur par lots de LUT 3D/1D, visionneuse visuelle de LUT et générateur de mires de référence (identity) Hald CLUT.**

Une application web autonome et gratuite pour les photographes, vidéastes, retoucheurs, étalonneurs et streamers. Fonctionne entièrement dans votre navigateur — aucun envoi de fichiers sur un serveur, aucune inscription et zéro dépendance externe.

## Fonctionnalités

* **Conversion par lots et génération de mires.** Convertissez des dizaines de LUT entre les formats `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.XMP` (profil), `.ICC`, `.COSTYLEPACK` et `OBS CLUT` grâce à l’interpolation 3D tétraédrique, et regroupez les résultats dans une archive ZIP structurée. Générez des modèles 16 bits sans perte **Hald CLUT** (Levels 4–16) et **OBS CLUT** pour créer vos propres LUT de zéro.
* **Presets et styles d’éditeurs photo — prêts pour tout logiciel de montage.** Transformez l’étalonnage de Lightroom, Camera Raw, Capture One, Photoshop ou Affinity Photo en LUT 3D universelles pour DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio et les moniteurs caméra — ou inversement, créez des profils couleur `.XMP` et des styles `.COSTYLEPACK` à partir de LUT existantes.
* **Visionneuse complète de collections de LUT.** Chargez un dossier entier ou une archive contenant des dizaines de tables dans la file d’attente et parcourez-les avec les touches fléchées sur le grand moniteur visuel. Comparez avant / après, évaluez les couleurs sur 9 mires de calibration ou vos propres photos, ajustez l’intensité de la LUT (`0–100%`) et enregistrez des captures comparatives.
* **Protection intelligente contre les LUT défectueuses.** Le convertisseur analyse automatiquement chaque fichier pour détecter les tables vides (identity), le bruit et le grain, les artefacts d’accentuation, les ruptures de courbes et les effets spatiaux comme le vignettage.
* **Confidentialité totale et rapidité instantanée.** Tous les fichiers sont décodés et traités localement dans la mémoire de votre navigateur. Vos fichiers sources, presets commerciaux et photos de test ne quittent jamais votre ordinateur.
* **Paramètres flexibles et 20 langues d’interface.** Prise en charge des espaces colorimétriques **sRGB** et **Display P3**, sauvegarde optionnelle des paramètres et des photos importées dans votre navigateur, ainsi qu’une aide intégrée avec guides étape par étape.

## Formats pris en charge

* **Tous les formats ouverts et actuels de LUT 3D et 1D.** Le convertisseur lit et convertit les formats texte et binaires courants de tables 3D et 1D (notamment `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.ICC`, `.COSTYLEPACK`, `Hald CLUT`, `OBS CLUT` et divers formats 1D).
* **Fichiers `.XMP`.** Prend en charge l’importation et l’exportation de profils créatifs Adobe Lightroom et Camera Raw contenant une table 3D intégrée. Les presets de développement standards basés sur des curseurs (exposition, courbes, curseurs de couleur) ne sont **pas pris en charge** directement. Pour convertir un tel preset en LUT, appliquez-le à une mire **Hald CLUT** de référence et chargez l’image obtenue dans le convertisseur (des instructions détaillées sont disponibles dans l’application).

## Lancer l’application

Il est vivement recommandé d’utiliser l’application en ligne via **GitHub Pages** à l’adresse **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (pensez à l’ajouter à vos favoris) afin de toujours disposer de la dernière version avec toutes les mises à jour et nouveautés.

Pour une exécution locale (la vérification des mises à jour ne fonctionnera pas), aucune compilation ni installation de dépendances n’est nécessaire — lancez simplement n’importe quel serveur HTTP statique depuis le dossier racine de l’application :

#### Option 1 : Python 3
Dans votre terminal depuis le dossier racine de l’application :

```bash
python -m http.server 8080
```

#### Option 2 : Node.js
Dans votre terminal depuis le dossier racine de l’application (aucune installation requise — `npx` lancera automatiquement un serveur local) :

```bash
npx serve -l 8080 .
```

Une fois lancé, ouvrez `http://localhost:8080` dans un navigateur moderne (`Chrome`, `Edge`, `Firefox`, `Safari`). Les navigateurs basés sur Chromium sont recommandés pour le glisser-déposer de dossiers et des performances Canvas optimales.

> [!WARNING]
> L’ouverture directe de `index.html` depuis le disque (`file:///`) ne fonctionnera pas en raison des restrictions de sécurité des navigateurs concernant les modules ES (`type="module"`).

## Raccourcis clavier

Survolez **« Raccourcis clavier »** dans l’en-tête de l’application pour afficher l’aide-mémoire complet adapté à votre système (Windows/Linux ou macOS). Raccourcis essentiels :

| Touche | Action |
| :--- | :--- |
| `↑` / `↓` | LUT précédente / suivante dans la file d’attente |
| `Delete` / `Backspace` | Supprimer les fichiers sélectionnés de la file |
| `Ctrl/Cmd + A` | Sélectionner tous les fichiers de la file |
| `Ctrl/Cmd + Enter` | Lancer la conversion |
| `←` / `→` | Mire de test ou photo précédente / suivante |
| `1` / `2` / `3` | Modes du moniteur : Vue partagée / LUT uniquement / Original |
| `0` | Activer / désactiver le moniteur visuel |
| `Ctrl/Cmd + S` | Enregistrer une capture |
| `Ctrl/Cmd + Shift + S` | Enregistrer une capture dans un autre format |
| `H` ou `?` | Ouvrir l’aide intégrée |
| `Esc` | Fermer la fenêtre ou le menu ouvert |

## Structure du projet

```text
┌── index.html                  # Structure de l’interface
├── assets/                     # Styles, logos et polices locales
├── js/
│   ├── app.js                  # Initialisation et coordination des modules
│   ├── core/                   # Composants principaux
│   ├── codecs/                 # Analyseurs et générateurs de formats
│   └── ui/                     # Composants UI et fenêtres modales
├── locales/                    # Dictionnaires de traduction (20 langues)
└── docs/                       # Aide intégrée et historique des versions
```

---

> [!NOTE]
> L’interface et la documentation d’origine ont été rédigées en russe. Les traductions dans d’autres langues ont été réalisées à l’aide de l’IA. Si vous remarquez une imprécision ou souhaitez signaler un bug, veuillez ouvrir une **Issue** ou une **Pull Request** sur GitHub en anglais ou en russe.

Si ce projet vous est utile, lui attribuer une étoile sur GitHub aide d’autres personnes à le découvrir ⭐

Distribué sous licence libre **Mozilla Public License 2.0 (MPL-2.0)**. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

<p align="center">
  Étalonnez votre vie !<br>
  <strong><a href="https://frolovlife.github.io/aura-lut-converter/">Ouvrir Aura LUT Converter →</a></strong>
</p>

---

*Ce projet n’est ni affilié, ni associé, ni autorisé, ni approuvé par, ni officiellement lié de quelque manière que ce soit à Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio, etc. Tous les noms de produits, noms de sociétés et logos sont des marques commerciales™ ou des marques déposées® de leurs propriétaires respectifs.*
