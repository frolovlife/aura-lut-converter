# Démarrage rapide et aperçu de l’interface

## Démarrage rapide

Si vous souhaitez simplement convertir une ou plusieurs LUT sans réglages supplémentaires :

1. **Ajoutez des fichiers** — faites glisser les LUT souhaitées (ou un dossier entier / une archive ZIP) directement dans la zone d’importation du panneau de gauche, ou cliquez dessus pour sélectionner les fichiers manuellement.
2. **Choisissez le format de sortie** — cochez le format souhaité dans la liste (par exemple, **.CUBE**, **.3DL**, **.XMP**, **.COSTYLEPACK** ou **OBS CLUT**).
3. **Cliquez sur « Convertir »** — le programme vérifiera les LUT, effectuera le calcul selon la grille choisie et vous proposera d’enregistrer le fichier final ou une archive ZIP structurée.

Si vous souhaitez créer votre propre LUT de zéro, affiner les paramètres de conversion ou sélectionner visuellement les meilleures LUT sur des mires de calibration et vos propres photos, consultez ci-dessous l’aperçu de tous les modules du programme.

---

## Aperçu des modules du programme

La fenêtre d’**Aura LUT Converter** est divisée en une barre supérieure contenant le menu principal et trois panneaux regroupant quatre modules de travail qui couvrent l’ensemble du flux colorimétrique.

### 1. Menu principal

* **Raccourcis clavier** — aide-mémoire complet des raccourcis clavier pour votre système d’exploitation.
* **Paramètres** — choix de l’espace colorimétrique d’aperçu (**sRGB** / **Display P3**), affichage des modules, comportement de la file d’attente et des notifications, format et qualité des captures d’écran, sauvegarde des paramètres et des photos importées entre les sessions, ainsi que réglages de diagnostic des LUT.
* **Aide** — guides étape par étape, aide-mémoires pour éditeurs photo, caractéristiques techniques et foire aux questions.
* **À propos** — bref aperçu des fonctionnalités, historique des versions et informations sur l’auteur.
* **Langue** — basculement instantané de la langue de l’interface et de la documentation (20 langues).

### 2. Générateur Identity Hald CLUT

Ce module situé en haut du panneau de gauche (désactivable dans les [paramètres](help-settings.md)) crée une mire neutre de référence sans étalonnage (**PNG** 16 bits sans perte) pour capturer le traitement couleur depuis n’importe quel éditeur :

* **Level 4–16** — génère un **Hald CLUT** carré équivalent à une grille 3D de **16³** à **256³**.
* **OBS CLUT (64³)** — crée un **Hald CLUT** en mosaïque (8×8 tuiles, 512×512 px) pour OBS Studio et XSplit.

### 3. Convertisseur

Module principal du panneau de gauche dédié au décodage, à la vérification et au rééchantillonnage des fichiers par interpolation 3D tétraédrique :

* **Zone d’importation et file de fichiers** — accepte des fichiers individuels, des dossiers entiers et des archives ZIP par glisser-déposer ou via l’explorateur, en éliminant automatiquement les doublons. Intègre des outils de sélection groupée, d’inversion, de tri et de nettoyage, vérifie chaque LUT et signale les fichiers vides (identity), le bruit, l’accentuation, les ruptures de courbes ou le vignettage.
* **Format LUT de sortie** — format d’exportation. Vous pouvez sélectionner plusieurs formats à la fois : le programme classera alors les résultats dans des sous-dossiers au sein d’une même archive ZIP.
* **Taille de la grille de sortie** — définit la densité du cube 3D final (« 1:1 » conserve la densité d’origine, **.VLT** est fixé à **17³** et **OBS CLUT** à **64³**).

### 4. Moniteur visuel

Module interactif du panneau central permettant le contrôle visuel instantané de la LUT sélectionnée dans la file :

* **Fenêtre d’affichage** — désactivée par défaut ; une fois activée, elle fonctionne selon trois modes : **« Rideau »** (vue partagée avec rideau), **« LUT »** et **« Original »**.
* **Contrôles d’affichage** — activation et désactivation de l’affichage et sélecteur de modes.
* **Intensité de la LUT (0–100%)** — ajuste progressivement la force d’application de la LUT. Un double-clic sur le libellé ou la valeur en pourcentage réinitialise le curseur à 100%.
* **Navigation dans la galerie et capture** — boutons « Précédent » et « Suivant » pour faire défiler les mires de calibration et photos de la galerie, ainsi qu’un bouton d’enregistrement rapide de capture comparative.

### 5. Galerie de mires et de photos

Module du panneau de droite permettant de choisir l’image sur laquelle tester l’effet de la LUT :

* **Mires de calibration** — 9 mires intégrées pour évaluer les tons chair, la douceur des dégradés et l’écrêtage des hautes et basses lumières, accompagnées de notes explicatives détaillées.
* **Photos personnalisées** — possibilité d’importer jusqu’à 15 de vos propres clichés pour tester les LUT sur des images réelles et, si besoin, de les conserver d’une session à l’autre.

Chaque miniature de la galerie dispose de son propre interrupteur contrôlant sa participation au défilement séquentiel. Lorsqu’il est activé, la mire ou la photo est incluse lors de la navigation avec les flèches <kbd>←</kbd> / <kbd>→</kbd> du clavier et les boutons « Précédent » / « Suivant » sous la fenêtre d’affichage.

Désactiver les miniatures inutiles ne les supprime pas de la galerie, mais les ignore lors du défilement — vous pouvez ainsi constituer un petit jeu de travail de deux ou trois photos ou mires adaptées et basculer rapidement uniquement entre elles.

De plus, les en-têtes des sous-sections « Mires » et « Mes photos » disposent d’interrupteurs généraux permettant de désactiver d’un seul clic toutes les mires ou toutes les photos importées (à condition qu’il reste au moins un élément actif dans la sous-section voisine) et de réactiver simultanément toutes les mires ou photos qui étaient actives avant la désactivation globale.
<br>

> [!NOTE]
> Survolez les icônes <span data-icon="tipInfo"></span> et <span data-icon="tipHelp"></span> à côté des éléments de l’interface pour afficher des info-bulles détaillées sur leur fonctionnement.
