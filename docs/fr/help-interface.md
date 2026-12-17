# Présentation de l’interface et des modules

La fenêtre d’**Aura LUT Converter** est divisée en une barre supérieure contenant le menu principal et trois modules de travail couvrant tout le flux : de la création d’un modèle Hald CLUT à la conversion par lots et au contrôle visuel.

## 1. Menu principal

* **Espace colorimétrique (`sRGB` / `Display P3`)** — bascule le profil colorimétrique de la zone d’aperçu (`Display P3` est actif sur les écrans et navigateurs prenant en charge le large gamut).
* **Raccourcis** — ouvre un aide-mémoire des raccourcis clavier et actions souris pour la file d’attente, l’aperçu et la documentation.
* **Aide** — guides pas à pas, fiches pratiques pour éditeurs photo, référence des formats et FAQ.
* **À propos** — capacités du logiciel, liste complète des fonctionnalités et informations de version.
* **Langue** — changement instantané de l’interface et de toute la documentation parmi 20 langues.

## 2. Générateur Identity Hald CLUT

Le module en haut à gauche génère une mire neutre de référence sans étalonnage (PNG 16 bits sans perte) pour capturer le traitement couleur depuis n’importe quel éditeur :

* **Level 4–16** — génère une Hald CLUT carrée équivalente à une grille 3D de **16³** à **256³** (le meilleur équilibre vitesse/précision est **Level 8**, **64³**).
* **OBS CLUT (64³)** — crée une mire carrée de **512×512 px** à structure en mosaïque prête pour le filtre **Appliquer une LUT** d’OBS Studio.

## 3. Convertisseur LUT par lots

Le module principal de la colonne de gauche pour décoder, vérifier et convertir les fichiers par interpolation tétraédrique :

* **Filtre de taille d’entrée** — écarte les Hald CLUT matricielles de dimensions non souhaitées avant la conversion (`Auto` permet de convertir toutes les tailles prises en charge).
* **Formats de sortie** — sélection multiple de `.CUBE`, `.3DL`, `.VLT` et `OBS CLUT`. Si plusieurs formats sont choisis, l’archive ZIP les classe dans des dossiers distincts.
* **Taille de grille de sortie** — définit la densité du cube 3D final (`Auto` conserve la dimension d’origine ; `.VLT` est fixé à **17³** et `OBS CLUT` à **64³**).
* **File d’attente** — prend en charge le glisser-déposer, la sélection multiple et la suppression de fichiers (tous les raccourcis clavier et souris figurent dans l’aide-mémoire du menu principal).
* **Diagnostic et nettoyage** — signale automatiquement les fichiers non valides et avertit des problèmes potentiels (LUT vide sans modification, écrêtage, sauts brusques de couleur). Le bouton **Retirer les invalides** nettoie les fichiers en erreur en un clic.

## 4. Aperçu LUT

Module interactif dans la colonne de droite pour inspecter instantanément la LUT sélectionnée :

* **Fenêtre de comparaison** — faire glisser le rideau permet de comparer l’image d’origine (à gauche) et le résultat avec LUT (à droite).
* **Intensité de la LUT (0%–100%)** — ajuste progressivement la force de la LUT appliquée. Un double-clic sur le libellé ou le pourcentage réinitialise le curseur à **100%**.
* **Mires de test et photos personnelles** — 8 mires d’étalonnage intégrées (mix cinéma, tons chair, charte 24 patchs, dégradés, écrêtage, système de zones, vecteurscope et gamut) ainsi que le chargement de vos propres images.
* **Contrôles d’affichage** — le bouton œil active ou désactive l’aperçu, et le sélecteur de mode à côté de la liste bascule rapidement entre **Divisé**, **Avec LUT** et **Sans LUT**.
