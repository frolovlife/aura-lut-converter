# Présentation de l’interface et des modules

La fenêtre d’**Aura LUT Converter** est divisée en une barre supérieure contenant le menu principal et trois modules de travail couvrant tout le flux : de la création d’un modèle Hald CLUT à la conversion par lots et au contrôle visuel.

## 1. Menu principal

* **Espace colorimétrique (`sRGB` / `Display P3`)** — sélecteur de profil colorimétrique de la zone d’aperçu.
* **Raccourcis** — aide-mémoire des raccourcis clavier.
* **Aide** — guides pas à pas, fiches pratiques pour éditeurs photo, référence des formats et FAQ.
* **À propos** — capacités du logiciel, liste complète des fonctionnalités et informations de version.
* **Langue** — sélecteur de langue de l’interface et de la documentation.

## 2. Générateur Identity Hald CLUT

Le module en haut à gauche génère une mire neutre de référence sans étalonnage (PNG 16 bits sans perte) pour capturer le traitement couleur depuis n’importe quel éditeur :

* **Level 4–16** — génère une Hald CLUT carrée équivalente à une grille 3D de **16³** à **256³**.
* **OBS CLUT (64³)** — crée une Hald CLUT à structure en mosaïque pour OBS Studio et XSplit.

## 3. Convertisseur LUT par lots

Le module principal de la colonne de gauche pour décoder, vérifier et convertir les fichiers par interpolation tétraédrique :

* **Filtre des Hald d’entrée** — écarte les Hald CLUT matricielles de dimensions non souhaitées avant la conversion (`Auto` permet de convertir toutes les tailles prises en charge).
* **Format LUT de sortie** — format LUT à l’exportation. Plusieurs options peuvent être sélectionnées simultanément.
* **Taille de grille de sortie** — définit la densité du cube 3D final (`Auto` conserve la dimension d’origine, `.VLT` est fixé à **17³**, `OBS CLUT` à **64³**).
* **File des fichiers importés** — prend en charge le glisser-déposer, la sélection multiple et la suppression de fichiers de la file. Signale les fichiers rejetés et avertit des problèmes potentiels.

## 4. Aperçu LUT

Module interactif dans la colonne de droite pour inspecter instantanément la LUT sélectionnée :

* **Fenêtre d’aperçu** — dispose de trois modes : avec rideau (par défaut), avec LUT et sans LUT.
* **Intensité de la LUT (0%–100%)** — ajuste progressivement la force de la LUT appliquée. Un double-clic sur le libellé ou le pourcentage réinitialise le curseur à 100%.
* **Contrôles d’affichage** — bouton d’activation/désactivation de l’aperçu et sélecteur de modes.
* **Mires de test et photos** — mires d’étalonnage intégrées et vos photos importées.

<br>

> [!NOTE]
> Survolez les icônes <span data-icon="info"></span> et <span data-icon="help"></span> à côté des éléments de l’interface pour afficher des info-bulles détaillées sur leur fonctionnement.
