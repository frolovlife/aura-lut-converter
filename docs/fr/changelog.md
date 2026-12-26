# Historique des versions

## v2.0

Refonte architecturale majeure : **Aura LUT Converter** passe d’un simple utilitaire à un véritable outil de studio pour le travail de la couleur, l’analyse de tables et le contrôle visuel.

* **Interface de studio à trois panneaux.** L’espace de travail est réorganisé selon la logique des systèmes d’étalonnage : générateur de mires et convertisseur à gauche, grand moniteur visuel au centre, galerie de mires et de photos à droite.
* **Nouveaux formats, profils colorimétriques et archives.** Ajout de l’import et de l’export en **.CSP** (avec prise en charge des courbes 1D Pre-LUT), des **profils XMP** pour Adobe Lightroom et Camera Raw, des profils **.ICC** / **.ICM** et des packs **.COSTYLEPACK** pour Capture One, ainsi que de l’extraction automatique des **archives ZIP** à l’import.
* **Prise en charge étendue des LUT 1D.** Import des tables 1D professionnelles de studio : **Sony F5LT**, **LUT16**, **Autodesk Lustre** (planaire et entrelacé), **Truelight Cube**, **Digital Vision Nucoda**, ainsi que **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.ALUT**, **.DAT** et **.TXT**.
* **Gestion flexible de la plage dynamique.** Préservation de la plage HDR étendue sans écrêtage (pour **.CUBE** et **.CSP**), compression douce aux limites de plage (*Soft Knee*) et possibilité d’exclure les courbes 1D d’entrée lors de l’import **.CSP**.
* **Moteur GPU matériel pour le moniteur visuel.** Le rendu de l’aperçu repose entièrement sur **WebGL2** avec textures 3D matérielles et calculs en virgule flottante, accélérant considérablement l’affichage en haute résolution et sur les grilles denses.
* **Nouvelles fonctions d’aperçu.** Ajout d’une mire de test néon et hautes saturations, ainsi que de l’enregistrement configurable des captures en **JPG / PNG** avec réglage de la qualité.
* **Précision accrue du diagnostic.** Les algorithmes d’analyse de LUT ont été perfectionnés pour détecter les défauts et anomalies avec une plus grande fiabilité.
* **Menu des paramètres unifié.** Tous les réglages (sauvegarde, espace colorimétrique, captures, traitement mathématique et journaux de débogage) sont regroupés dans le menu principal avec mémorisation flexible des options.
* **File d’attente plus fonctionnelle.** Réorganisation par glisser-déposer, sélection multiple avancée et télémétrie d’état modernisée.
* **Contrôle clavier enrichi.** Raccourcis considérablement étendus pour naviguer dans la file et la galerie, changer de mode d’affichage, enregistrer des captures et faire défiler la documentation.
* **Documentation entièrement refondue.** L’aide intégrée a été profondément enrichie et mise en conformité avec la nouvelle architecture dans les 20 langues.
* **Identité visuelle et logo renouvelés.** Le logo a été repensé selon les principes du minimalisme et du fonctionnalisme, où la forme suit strictement la fonction : un cube épuré aux flèches directionnelles exprime avec justesse la conversion LUT et la transformation des couleurs.

## v1.2

### Nouveautés
* Ajout d’un curseur fluide d’intensité LUT (0%–100%) dans le panneau d’aperçu avec accélération matérielle et réinitialisation à 100% par double-clic sur le libellé ou le pourcentage.
* Ajout d’un bouton **Retirer les défectueux** dans l’en-tête de la file d’attente pour supprimer en un clic les fichiers en erreur, ignorés ou comportant des avertissements de diagnostic.
* Ajout de nouveaux raccourcis clavier pour la sélection dans la file : tout sélectionner, tout désélectionner, inverser la sélection, basculer l’élément actif et basculer avec déplacement haut/bas (tous les raccourcis figurent dans l’aide-mémoire).
* Ajout d’un guide concis **Aperçu de l’interface et des modules** dans la section **Aide** dans les 20 langues.
* Ajout d’une notification automatique lors d’une nouvelle version avec accès rapide à l’historique des versions.

### Modifications
* Le numéro de version actuel s’affiche désormais à côté du titre principal dans l’en-tête.
* Le numéro de version utilisé pour générer les fichiers est intégré dans les commentaires d’en-tête des fichiers .CUBE et .3DL exportés. Cela permet de diagnostiquer plus rapidement d’éventuelles erreurs de conversion.
* Refonte de l’aide-mémoire **Raccourcis** sur deux colonnes avec icônes d’actions souris et symboles de touches macOS.
* L’activation/désactivation de l’aperçu a été déplacée sur <kbd>0</kbd> et <kbd>\</kbd> a été ajoutée comme raccourci alternatif pour le mode vue partagée.
* Amélioration de la mise en page et de l’arrière-plan de la boîte de dialogue de confirmation de suppression.
* Refactorisation de la gestion de la file, de la fenêtre de confirmation et du rendu de l’aperçu en modules autonomes avec mise à jour instantanée de la sélection.

### Corrections
* Les raccourcis de mode d’affichage de l’aperçu (<kbd>/</kbd>, <kbd>\</kbd>, <kbd>+</kbd>, <kbd>-</kbd>) fonctionnent désormais de manière fiable sur le clavier principal quelle que soit la disposition.
* Correction de l’ancrage de la sélection de plage lors de l’utilisation de <kbd>Shift</kbd> + Clic dans la file d’attente.
* Uniformisation de la taille des icônes d’information et d’aide dans l’interface et la documentation.

## v1.1

### Nouveautés
* Possibilité de sélectionner des fichiers invalides ou non-LUT dans la file (au clic ou au clavier) pour les retirer rapidement avec <kbd>Delete</kbd> / <kbd>Backspace</kbd>.
* Sélection multiple de fichiers dans la file via <kbd>Ins</kbd>, la souris et les touches modificatrices avec compteur de sélection et boîte de dialogue de confirmation (tous les raccourcis figurent dans l’aide-mémoire).
* Affichage d’un badge d’erreur centré sur la zone d’aperçu lorsqu’un fichier invalide est sélectionné.
* Ajout de boutons de changement rapide de mode d’affichage (Vue partagée, Avec LUT, Sans LUT) à côté du sélecteur de mires.

### Modifications
* Remplacement de MPLUSRounded1c par la police variable Noto Sans JP et uniformisation des noms de polices CJK dans les styles de documentation.
* Raccourcissement des messages d’erreur de validation et de format dans les 20 langues.
* Réaffectation de <kbd>PgUp</kbd>, <kbd>PgDn</kbd>, <kbd>Home</kbd> et <kbd>End</kbd> à la navigation dans la file et déplacement des modes d’aperçu sur <kbd>/</kbd>, <kbd>+</kbd> et <kbd>-</kbd>.
* Redessin des illustrations mascottes de la zone d’aperçu.
* Réorganisation des badges d’en-tête dans les fichiers README.

### Corrections
* Correction du retour à la ligne des messages d’erreur longs qui chevauchaient les icônes dans la file d’attente.
* Alignement du retrait gauche des listes ordonnées, non ordonnées et listes de tâches dans les blocs dépliables de la documentation.
* Défilement fluide de la file d’attente sans rogner la bordure de l’élément actif lors de la navigation au clavier.

## v1.0

Première version publique d’**Aura LUT Converter** — une application web autonome sans dépendances externes pour générer, convertir, inspecter et prévisualiser des LUT 3D et 1D localement dans le navigateur.

### Points forts
* **Générateur de références :** modèles PNG 16 bits sans perte Hald CLUT (niveaux 4–16) et OBS CLUT (grille 8×8).
* **Import et export multiformat :** prise en charge complète de .CUBE, .3DL (avec table shaper 10 bits), .VLT (Panasonic VariCam / Lumix avec noms de fichiers automatiques 8.3), LUT 1D (.1DLUT, .1DL, .ILUT, .LUT) et images PNG / TIFF 8/16 bits Hald et OBS CLUT.
* **Interpolation 3D haute précision :** interpolation tétraédrique sur des grilles personnalisées (17³, 25³, 32³, 33³, 64³, 65³ ou 1:1).
* **Diagnostic intelligent des LUT :** détection automatique des tables neutres (identity), du grain/bruit, des halos d’accentuation et des irrégularités spatiales (vignettage/dégradés).
* **Aperçu Avant / Après en temps réel :** rideau interactif, prise en charge sRGB / Display P3, 8 mires de test procédurales et chargement de photos personnelles.
* **20 langues et documentation hors ligne :** localisation complète de l’interface, de la documentation intégrée et des fichiers README.
