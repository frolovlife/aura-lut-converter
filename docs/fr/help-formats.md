# Référence des&nbsp;formats &amp;&nbsp;tailles de&nbsp;grille LUT

Chaque logiciel, caméra ou&nbsp;moteur de&nbsp;streaming utilise des&nbsp;formats de&nbsp;tables de&nbsp;couleurs et&nbsp;des&nbsp;densités de&nbsp;grille spécifiques. Voici un&nbsp;aide-mémoire pour&nbsp;choisir le&nbsp;format et&nbsp;la&nbsp;taille adaptés à&nbsp;votre flux de&nbsp;travail.

## Formats de&nbsp;fichiers

| Format | Type | Applications compatibles | Particularités |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Textuel (1D&nbsp;/&nbsp;3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, Concat, Movavi et&nbsp;bien d’autres. | Standard industriel universel en&nbsp;virgule flottante. Prend en&nbsp;charge toutes les tailles de&nbsp;grille. |
| **.3DL** | Textuel (3D) | Anciennes versions d’Autodesk Flame / Lustre, Nuke et&nbsp;Photoshop, boîtiers LUT matériels | Utilise des&nbsp;valeurs entières (généralement en&nbsp;10 ou&nbsp;12&nbsp;bits). |
| **.VLT** | Textuel (1D&nbsp;/&nbsp;3D) | Caméras Panasonic VariCam et&nbsp;gamme Lumix (S1H, S5, S5II, GH5, GH6, etc.) | Grille fixe **17×17×17** et&nbsp;noms de&nbsp;fichiers limités à&nbsp;**8&nbsp;caractères** (adaptés automatiquement). |
| **Hald CLUT** | Matriciel (PNG&nbsp;/&nbsp;TIFF) | RawTherapee, Darktable, ImageMagick, transfert de&nbsp;préréglages depuis les éditeurs photo | Cube colorimétrique déplié en&nbsp;image carrée (Level&nbsp;4–16). |
| **OBS CLUT** | Matriciel (PNG) | OBS Studio, XSplit Broadcaster | Table en&nbsp;mosaïque **64³** de&nbsp;**512×512&nbsp;px** (8×8&nbsp;tuiles). Chargée instantanément en&nbsp;mémoire vidéo. |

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
