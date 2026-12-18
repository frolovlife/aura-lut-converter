# Historique des versions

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
