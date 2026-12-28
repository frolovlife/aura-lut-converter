# Caractéristiques techniques et référence des formats

Présentation détaillée des fonctionnalités d’**Aura LUT Converter**, des formats de fichiers pris en charge et des recommandations pour choisir la densité de grille 3D.

## Caractéristiques techniques

* **Génération de mires de référence (Identity CLUT) :**
  * Tables matricielles 16 bits **Hald CLUT** sans perte (**PNG**) pour les niveaux **Level 4–16** (grilles de 16³ à 256³).
  * Mire de référence 16 bits **OBS CLUT** (512×512 px, grille 64³ en disposition 8×8 tuiles) pour OBS Studio et XSplit.
* **Importation et décodage des formats :**
  * **Tables matricielles Hald CLUT et OBS CLUT :** **PNG** (8/16 bits, RGB/RGBA) et **TIFF** (8/16 bits, RGB/RGBA, sans compression ou avec compression **LZW** et **ZIP/Deflate** dans l’ordre d’octets IBM et Macintosh).
  * **LUT 3D texte et XML :** **.CUBE** (toute taille cubique et plage DOMAIN_MIN / DOMAIN_MAX, y compris étendue), **.3DL** (détection automatique de la profondeur 8/10/12/16 bits, prise en charge de la table shaper d’entrée), **.CSP** (CineSpace avec prise en charge des courbes 1D pre-LUT), **.VLT** (Panasonic VariCam / Lumix), **.LOOK** (Iridas / SpeedGrade XML avec table 3D) et **.XMP** (uniquement les LUT 3D intégrées aux profils Adobe Lightroom et Camera Raw).
  * **Profils colorimétriques et packs de styles :** **.ICC** / **.ICM** (profils de périphérique avec balises A2B0/B2A0 / mft1/mft2/mAB/mBA) et **.COSTYLEPACK** (packs de styles Capture One contenant des fichiers **.ICC** et **.COSTYLE**) avec extraction automatique de toutes les tables de l’archive.
  * **LUT 1D texte :** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** avec déploiement direct des courbes 1D vers la grille 3D cible lors de l’exportation (ou vers **65³** en mode **« Identique à la source (1:1) »**).
  * **Archives et dossiers :** lecture récursive automatique des dossiers par glisser-déposer et extraction des archives **ZIP** avec filtrage des doublons.
  * **Pipeline en flux à faible empreinte mémoire :** les tables 1D sont conservées dans la file sous forme de courbes brutes et déployées en grille 3D fichier par fichier à l’exportation, tandis que les lourdes tables 3D (au-delà de 65³) libèrent la RAM dès la vérification à l’importation et sont rechargées à la demande.
* **Contrôle qualité et diagnostic :**
  * Vérification des en-têtes, de la profondeur de couleur, du mode colorimétrique (rejet CMYK et niveaux de gris), de la forme carrée et des résolutions valides des tables matricielles.
  * Analyse automatique du cube 3D pour détecter les tables vides (identity), le bruit et le grain, les artefacts d’accentuation (microcontraste), les ruptures de courbes et les irrégularités spatiales (vignettage, dégradés, masques).
* **Conversion par lots et empaquetage :**
  * Chargement simultané de plusieurs fichiers par glisser-déposer ou sélecteur avec gestion souple de la file (sélection, inversion, tri, suppression) et ignorance automatique des opérations inutiles (conversion vers exactement le même format et la même taille).
  * Interpolation 3D tétraédrique des points de contrôle (lorsque les grilles d’entrée et de sortie diffèrent) pour une précision maximale.
  * Empaquetage des fichiers générés dans une archive **ZIP** unique avec organisation automatique en sous-dossiers lorsque plusieurs formats de sortie sont sélectionnés.
* **Exportation :**
  * **.CUBE** — standard industriel avec précision en virgule flottante 32 bits (32-bit float).
  * **.3DL** — format entier 12 bits (0–4095) avec table shaper 10 bits (0–1023).
  * **.CSP** — format CineSpace avec précision en virgule flottante 32 bits (toutes les courbes sont intégrées directement dans le cube 3D).
  * **.VLT** — format 12 bits pour caméras Panasonic VariCam et Lumix (grille fixe 17³ et normalisation automatique des noms de fichiers au standard 8.3).
  * **.XMP** — profil créatif Adobe Lightroom et Camera Raw avec table 3D intégrée.
  * **.ICC** — profil colorimétrique de périphérique avec table de conversion A2B0 (mft2).
  * **.COSTYLEPACK** — pack de style prêt à l’emploi pour Capture One contenant les fichiers **.ICC** et **.COSTYLE**.
  * **OBS CLUT** — image matricielle **PNG** 16 bits sans perte (512×512 px, grille 64³ en 8×8 tuiles).
* **Moniteur visuel et contrôle :**
  * Choix de l’espace colorimétrique d’aperçu (**sRGB** / **Display P3**) avec détection automatique de la compatibilité de l’écran.
  * Comparaison avant / après en temps réel avec rideau coulissant, changement rapide de mode (« Rideau », « LUT », « Original ») et réglage de l’intensité de la LUT (0–100%).
  * 9 mires de calibration procédurales avec descriptions intégrées et chargement jusqu’à 15 photos personnelles avec sauvegarde optionnelle entre les sessions.
  * Enregistrement rapide des captures comparatives en **JPG** ou **PNG** (qualité et format principal configurables dans les paramètres, et sauvegarde directe dans les deux formats via <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd> et <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>).
  * Localisation complète de l’interface et de la documentation intégrée en 20 langues avec basculement instantané et raccourcis clavier.

## Référence des formats de fichiers

| Format | Type | Où il est utilisé | Particularités |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Texte (1D / 3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, etc. | Standard industriel universel en virgule flottante. Prend en charge toutes les tailles de grille. |
| **.3DL** | Texte (3D) | Autodesk Flame / Lustre, Nuke, Photoshop, boîtiers LUT matériels | Utilise des valeurs entières (généralement 10 ou 12 bits) avec table shaper. |
| **.CSP** | Texte (1D / 3D) | Rising Sun CineSpace, Assimilate Scratch, DaVinci Resolve, Nuke | Format en virgule flottante prenant en charge les courbes 1D préalables (pre-LUT). |
| **.VLT** | Texte (1D / 3D) | Caméras Panasonic VariCam et gamme Lumix (S1H, S5, S5II, GH5, GH6, etc.) | Grille fixe **17×17×17** et noms de fichiers jusqu’à **8 caractères** (adaptés automatiquement par le convertisseur). |
| **.XMP** | XML / Profil (3D) | Adobe Lightroom Classic, Lightroom, Adobe Camera Raw (Photoshop) | Profil créatif avec LUT 3D intégrée. Les presets à curseurs de développement ne sont pas pris en charge directement. |
| **.ICC / .ICM** | Profil binaire (3D) | Gestion des couleurs système, Photoshop, Capture One, Affinity Photo | Profil colorimétrique de périphérique avec table de correspondance multidimensionnelle (A2B0 / B2A0). |
| **.COSTYLEPACK** | Pack de style (3D) | Capture One | Pack de styles Capture One avec fichiers **.ICC** et **.COSTYLE** intégrés. Toutes les tables sont extraites automatiquement à l’import. |
| **Hald CLUT** | Matriciel (**PNG** / **TIFF**) | RawTherapee, Darktable, ImageMagick, transfert de presets depuis les éditeurs photo | Cube colorimétrique déplié en image carrée (**Level 4–16**). |
| **OBS CLUT** | Matriciel (**PNG**) | OBS Studio, XSplit Broadcaster | Table en tuiles **64³** de **512×512 px** (8×8 tuiles). Chargement instantané en mémoire vidéo. |

## Comment choisir la&nbsp;taille de&nbsp;grille de&nbsp;sortie (densité du&nbsp;cube)

La&nbsp;taille de&nbsp;grille détermine le&nbsp;nombre de&nbsp;points d’échantillonnage le&nbsp;long de&nbsp;chacun des&nbsp;trois axes (Red, Green, Blue). Plus il&nbsp;y&nbsp;a&nbsp;de&nbsp;points, plus les transitions sont précises et&nbsp;fluides&nbsp;— au&nbsp;prix d’un fichier plus lourd et&nbsp;d’une charge de&nbsp;calcul accrue.

| Grille | Points de&nbsp;contrôle | Usage &amp;&nbsp;compatibilité |
| :--- | :--- | :--- |
| **17×17×17** | 4&nbsp;913 | Option légère et&nbsp;rapide pour&nbsp;caméras et&nbsp;moniteurs de&nbsp;tournage (seule taille admise pour&nbsp;**.VLT**). Sa&nbsp;faible densité offre une précision colorimétrique limitée. |
| **25×25×25** | 15&nbsp;625 | Compromis compact entre vitesse de&nbsp;traitement et&nbsp;douceur des&nbsp;dégradés lorsque la&nbsp;précision maximale n’est pas critique. |
| **32×32×32** | 32&nbsp;768 | Taille de&nbsp;grille paire native pour&nbsp;les logiciels Adobe (qui acceptent toutefois les autres tailles sans problème). Calcul matériel très rapide. |
| **33×33×33** | 35&nbsp;937 | **Standard de&nbsp;l’industrie** pour&nbsp;DaVinci Resolve, Final Cut Pro, les caméras modernes et&nbsp;les moniteurs. Offre une excellente fidélité sans dérive visible tout en&nbsp;restant rapide en&nbsp;logiciel comme en&nbsp;matériel. |
| **64×64×64** | 262&nbsp;144 | Haute précision sur&nbsp;grille paire pour&nbsp;le&nbsp;traitement matériel en&nbsp;temps réel (typique des&nbsp;**Hald CLUT Level&nbsp;8** et&nbsp;**OBS CLUT**). |
| **65×65×65** | 274&nbsp;625 | Précision maximale pour&nbsp;le&nbsp;cinéma (DaVinci Resolve, Autodesk Flame, Baselight) et&nbsp;l’archivage de&nbsp;master LUT. Peu adapté au&nbsp;temps réel en&nbsp;raison de&nbsp;sa&nbsp;haute densité et&nbsp;de&nbsp;ses côtés impairs. |
| **Comme la&nbsp;source (1:1)** | Identique à&nbsp;la&nbsp;source | Conserve la&nbsp;densité d’origine sans rééchantillonnage (pratique pour&nbsp;convertir entre **.CUBE** et&nbsp;**.3DL**). |

> [!NOTE]
> **Grille paire ou&nbsp;impaire&nbsp;?** Dans&nbsp;les logiciels et&nbsp;appareils matériels, les 3D&nbsp;LUT à&nbsp;côtés pairs (**32³**, **64³**) sont traitées un&nbsp;peu plus rapidement au&nbsp;niveau matériel car leur taille est une puissance de&nbsp;deux. En&nbsp;revanche, les tables à&nbsp;côtés impairs (**17³**, **33³**, **65³**) restituent les couleurs plus fidèlement car elles disposent d’un point de&nbsp;contrôle exact pour&nbsp;le&nbsp;gris neutre (50&nbsp;%).
>
> Les grilles impaires sont donc préférables pour&nbsp;la&nbsp;photo, la&nbsp;vidéo et&nbsp;le&nbsp;cinéma, tandis que&nbsp;les grilles paires conviennent mieux au&nbsp;streaming en&nbsp;direct.

---

> [!TIP]
> **Quel niveau Hald CLUT choisir pour&nbsp;l’exportation depuis un&nbsp;éditeur&nbsp;?** Pour&nbsp;une grille de&nbsp;sortie **33³**, le&nbsp;niveau **Level&nbsp;8 (64³&nbsp;/ 512×512&nbsp;px)** suffit largement. Si&nbsp;vous préparez une master LUT en&nbsp;**65³**, utilisez **Level&nbsp;12 (144³&nbsp;/ 1728×1728&nbsp;px)** ou&nbsp;**Level&nbsp;16 (256³&nbsp;/ 4096×4096&nbsp;px)**.
