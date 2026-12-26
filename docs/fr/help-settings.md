# Paramètres du programme

Guide détaillé de toutes les sections du menu **Paramètres**, du choix de l’espace colorimétrique d’aperçu (**sRGB** / **Display P3**) et des options avancées de gestion de la plage tonale lors de la conversion des LUT.

## 1. Enregistrement des paramètres

Cette section détermine quels réglages et données de travail **Aura LUT Converter** mémorise dans le stockage local de votre navigateur entre les sessions :

* **Taille de la grille (dans le générateur)** — mémorise le niveau **Hald CLUT** sélectionné (Level 4–16 ou OBS CLUT) dans le générateur de mires.
* **Format LUT de sortie** — enregistre les formats d’exportation cochés (**.CUBE**, **.3DL**, **.XMP**, etc.).
* **Taille de la grille de sortie** — mémorise la densité choisie pour le cube final (17³–65³ ou « 1:1 »).
* **État de l’affichage** — mémorise si le moniteur visuel est activé ou désactivé ainsi que le mode d’affichage choisi (« Vue partagée », « LUT uniquement » ou « Original »).
* **Photos importées** — conserve vos photos personnelles ajoutées (jusqu’à 15 clichés) dans la base de données du navigateur afin de ne pas avoir à les recharger à chaque ouverture.
* **Mires et photos actives** — enregistre l’état de tous les interrupteurs individuels et généraux dans la galerie de mires et de photos personnelles.
* **Mire ou photo actuelle** — mémorise la mire ou la photo précise qui était ouverte dans le moniteur visuel à la fermeture de l’onglet.

> [!NOTE]
> Tous les paramètres et photos enregistrés sont conservés uniquement en local dans votre navigateur et ne sont jamais envoyés sur le réseau. En navigation privée (mode incognito), le navigateur efface ces données dès la fermeture de la fenêtre.

## 2. Options

Réglages généraux de l’interface, du rendu des couleurs du moniteur visuel et de l’enregistrement des captures comparatives :

* **Afficher le générateur Hald CLUT** — affiche ou masque le module générateur de mires dans le panneau de gauche. Pratique à désactiver si vous travaillez uniquement avec des LUT existantes et souhaitez libérer de la place pour la file de fichiers.
* **Display P3 au lieu de sRGB** — bascule l’espace colorimétrique du moniteur visuel du **sRGB** standard vers le gamut étendu **Display P3** (option active uniquement si votre écran et votre navigateur prennent en charge le gamut étendu P3).
* **Capture en PNG au lieu de JPG** — définit le format principal d’enregistrement des captures (pour le bouton sous le moniteur visuel et <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd>). Par défaut, les captures sont enregistrées en **JPG** léger. Lorsque l’option est activée, le **PNG** sans perte devient le format principal, tandis que <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> enregistre toujours dans le format alternatif.
* **Qualité JPG** — taux de compression lors de l’enregistrement des captures comparatives au format **JPG** (par défaut : 92 — équilibre optimal entre qualité et poids du fichier).

### sRGB ou Display P3 : pourquoi ne pas activer Display P3 sans nécessité

À première vue, le mode **Display P3** semble toujours préférable dès lors que l’écran le prend en charge. En pratique, le **sRGB** standard reste le meilleur choix dans la majorité des cas :

1. **La grande majorité des LUT est conçue pour Rec.709 / sRGB.** Les LUT créatives classiques pour la vidéo, le streaming, les réseaux sociaux et le web ciblent l’espace colorimétrique **sRGB** (et le **Rec.709** très proche). Étirer de force leurs coordonnées dans le triangle plus large **Display P3** rend les rouges, verts et oranges saturés artificiellement criards : le public sur des écrans standards verra un rendu très différent du vôtre.
2. **Les mires intégrées et la plupart des photos ont un profil sRGB.** Si vous affichez une image sRGB standard en mode **Display P3**, la saturation des couleurs paraîtra artificiellement gonflée à l’écran et vous ne pourrez pas juger l’effet réel de la LUT.
3. **Quand Display P3 est réellement utile :** n’activez ce mode que lorsque vous testez volontairement des LUT destinées à un flux de travail à large gamut (par exemple un étalonnage en **Display P3** / **DCI-P3** pour appareils Apple ou projection cinéma) avec des images de test adaptées.

## 3. Paramètres avancés

Les options de ce bloc s’adressent aux utilisateurs avancés travaillant avec des tables logarithmiques (Log), HDR ou non standard. Par défaut, les trois interrupteurs sont désactivés — c’est le mode optimal et le plus prévisible pour la plupart des usages.

### Conserver la plage étendue

La plupart des LUT 3D standards fonctionnent dans une plage normalisée de 0.0 (noir pur) à 1.0 (blanc maximal). Toutefois, certaines tables aux formats **.CUBE** et **.CSP** utilisent une plage d’entrée et de sortie étendue (DOMAIN_MIN / DOMAIN_MAX) dépassant 0.0–1.0 (par exemple de -0.1 à 1.5 pour préserver la réserve dans les ombres et hautes lumières en Log ou HDR).

* **Désactivé (par défaut) :** la LUT de sortie est ramenée à la plage standard 0.0–1.0, garantissant une compatibilité totale avec tous les logiciels de montage, caméras, moniteurs terrain et formats ne prenant pas en charge les bornes personnalisées (tels que **.3DL**, **.VLT**, **.XMP**, **.ICC**, **Hald CLUT** et **OBS CLUT**).
* **Activé :** lors de l’exportation vers les formats en virgule flottante (**.CUBE** et **.CSP**), le convertisseur conserve les bornes étendues d’origine DOMAIN_MIN / DOMAIN_MAX et les valeurs hors 0.0–1.0 sans écrêter les hautes lumières ni les ombres.

> [!WARNING]
> N’activez la conservation de la plage étendue que si vous êtes certain que votre logiciel de montage ou votre chaîne de production lit correctement DOMAIN_MIN / DOMAIN_MAX ainsi que les valeurs négatives et super-blanches. Certains logiciels et lecteurs ignorent l’en-tête de domaine non standard ou provoquent une dérive de contraste et de couleur.

### Coude progressif aux limites de plage

Si une LUT source contient des valeurs dépassant la plage standard 0.0–1.0, mais que vous la convertissez vers la plage standard (lorsque **Conserver la plage étendue** est désactivé ou que le format cible n’accepte que 0.0–1.0), comment traiter les crêtes hors plage ?

* **Désactivé (écrêtage franc / Hard Clip, par défaut) :** toutes les valeurs inférieures à 0.0 et supérieures à 1.0 sont strictement coupées aux limites de la plage. À l’intérieur de la plage utile 0.0–1.0, la courbe reste intacte à 100 %.
* **Activé (coude progressif / Soft Knee) :** une compression douce (roll-off) est appliquée près des limites inférieure et supérieure afin d’intégrer progressivement les crêtes dans 0.0–1.0 sans coupure brutale ni cassure dans les ombres profondes et les hautes lumières.

> [!TIP]
> Si vous convertissez une LUT artistique Log-to-Rec.709 comportant des reflets très lumineux vers un **.CUBE** ou **.VLT** standard pour caméra et remarquez une coupure brutale dans les hautes lumières, essayez d’activer **Coude progressif aux limites de plage**. Laissez cet interrupteur désactivé pour les LUT techniques et de calibration afin de préserver la linéarité aux extrémités.

### Exclure le 1D Pre-LUT des fichiers .CSP

Le format CineSpace (**.CSP**) permet de stocker dans un même fichier non seulement le cube 3D, mais aussi des courbes unidimensionnelles préalables (1D Pre-LUT) appliquées au signal *avant* son entrée dans la table 3D (souvent utilisées pour convertir du Log vers du linéaire ou du gamma).

* **Désactivé (par défaut) :** lors de l’importation d’un **.CSP**, le convertisseur applique les courbes 1D préalables et les intègre proprement avec le cube 3D principal afin que la LUT finale reproduise exactement le rendu de CineSpace.
* **Activé :** les courbes 1D préalables sont ignorées à l’importation d’un **.CSP**, et seul le cube 3D brut est extrait. Utile lorsque le 1D Pre-LUT du **.CSP** effectue une conversion d’espace colorimétrique (par exemple Log-to-Lin) que vous gérez déjà via un nœud dédié ou la gestion des couleurs de votre éditeur.

## 4. Débogage

Section utilitaire dans la colonne de droite du menu Paramètres pour diagnostiquer les analyseurs de fichiers et la génération des exports :

* **Journaliser les analyseurs d’importation** — consigne dans un journal interne les détails techniques sur la reconnaissance des en-têtes, la taille de grille, la profondeur de bits et le contrôle qualité des fichiers chargés.
* **Journaliser l’exportation et la génération** — enregistre les étapes d’interpolation, la transformation de plage, l’empaquetage des fichiers et la création de l’archive finale.
* **Enregistrer le journal (.log)** — télécharge le journal texte de débogage sur votre disque. Pratique pour diagnostiquer un fichier atypique ou signaler un bogue (Issue) sur GitHub.
