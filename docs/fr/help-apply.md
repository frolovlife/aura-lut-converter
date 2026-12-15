# Comment appliquer des&nbsp;LUT dans&nbsp;différents logiciels

Vous trouverez ci-dessous de&nbsp;courts guides pour&nbsp;charger vos LUT prêtes à&nbsp;l’emploi dans&nbsp;les logiciels de&nbsp;montage vidéo, éditeurs photo, outils de&nbsp;streaming et&nbsp;applications mobiles les plus courants.

<details>
<summary>Adobe Premiere Pro</summary>

1. Ouvrez l’espace de&nbsp;travail **Color** (Couleur) ou&nbsp;le&nbsp;panneau **Lumetri Color** (Couleur Lumetri).
2. Pour&nbsp;une correction technique de&nbsp;base (par&nbsp;exemple conversion Log vers Rec.709), ouvrez **Basic Correction&nbsp;→ Input LUT&nbsp;→ Browse...** et&nbsp;sélectionnez le&nbsp;fichier **.CUBE**.
3. Pour&nbsp;un rendu créatif, ouvrez **Creative&nbsp;→ Look&nbsp;→ Browse...**, choisissez le&nbsp;fichier **.CUBE** et&nbsp;ajustez l’intensité avec&nbsp;le&nbsp;curseur **Intensity**.
</details>

<details>
<summary>DaVinci Resolve</summary>

1. Ouvrez les paramètres du&nbsp;projet (**File&nbsp;→ Project Settings** ou&nbsp;l’icône d’engrenage en&nbsp;bas à&nbsp;droite) et&nbsp;allez dans&nbsp;**Color Management**.
2. Dans&nbsp;la&nbsp;section **Lookup Tables**, cliquez sur&nbsp;**Open LUT Folder**, copiez vos fichiers **.CUBE** ou&nbsp;**.3DL** dans&nbsp;le&nbsp;dossier ouvert, cliquez sur&nbsp;**Update Lists**, puis sur&nbsp;**Save**.
3. Passez dans&nbsp;l’onglet **Color**, faites un&nbsp;clic droit sur&nbsp;le&nbsp;nœud souhaité, choisissez **LUT** et&nbsp;sélectionnez le&nbsp;fichier ajouté (ou&nbsp;glissez la&nbsp;LUT depuis le&nbsp;panneau **LUTs** en&nbsp;haut à&nbsp;gauche directement sur&nbsp;le&nbsp;nœud).
</details>

<details>
<summary>Adobe Photoshop</summary>

1. Ouvrez le&nbsp;panneau **Adjustments** (Réglages) et&nbsp;créez un&nbsp;calque de&nbsp;réglage **Color Lookup** (Correspondance de&nbsp;couleur).
2. Dans&nbsp;le&nbsp;panneau **Properties** (Propriétés), ouvrez la&nbsp;liste **3DLUT File&nbsp;→ Load 3D&nbsp;LUT...**.
3. Sélectionnez le&nbsp;fichier **.CUBE** ou&nbsp;**.3DL**. L’intensité de&nbsp;l’effet se&nbsp;règle en&nbsp;douceur via l’opacité du&nbsp;calque (*Opacity*).
</details>

<details>
<summary>Affinity Photo</summary>

1. En&nbsp;bas du&nbsp;panneau **Layers** (Calques), cliquez sur&nbsp;l’icône **Adjustments** (Réglages) et&nbsp;choisissez **LUT**.
2. Dans&nbsp;la&nbsp;fenêtre qui s’ouvre, cliquez sur&nbsp;**Load LUT...** et&nbsp;sélectionnez le&nbsp;fichier **.CUBE** ou&nbsp;**.3DL**.
3. Ajustez l’opacité (*Opacity*) ou&nbsp;le&nbsp;mode de&nbsp;fusion si&nbsp;nécessaire.
</details>

<details>
<summary>Final Cut Pro</summary>

1. Ouvrez le&nbsp;navigateur d’effets (**Effects**, raccourci <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>5</kbd>) et&nbsp;recherchez l’effet **Custom LUT** dans&nbsp;la&nbsp;catégorie **Color**.
2. Glissez **Custom LUT** sur&nbsp;le&nbsp;plan souhaité ou&nbsp;sur&nbsp;un&nbsp;calque d’effets dans&nbsp;la&nbsp;timeline.
3. Dans&nbsp;l’inspecteur à&nbsp;droite, ouvrez le&nbsp;menu **LUT&nbsp;→ Choose Custom LUT...**, sélectionnez le&nbsp;fichier **.CUBE** et&nbsp;ajustez l’intensité avec&nbsp;le&nbsp;curseur **Mix**.
</details>

<details>
<summary>OBS Studio</summary>

1. Dans&nbsp;le&nbsp;bloc **Sources**, faites un&nbsp;clic droit sur&nbsp;votre caméra, capture de&nbsp;jeu ou&nbsp;scène, puis choisissez **Filters** (Filtres).
2. Sous **Effect Filters** (Filtres d’effet), cliquez sur&nbsp;**+** et&nbsp;ajoutez le&nbsp;filtre **Apply LUT** (Appliquer une LUT).
3. Cliquez sur&nbsp;**Browse** (Parcourir) et&nbsp;sélectionnez un&nbsp;fichier **.CUBE** ou&nbsp;**OBS CLUT** (`*_OBS.png`), puis réglez l’intensité avec&nbsp;le&nbsp;curseur **Amount** (Quantité).
</details>

<details>
<summary>Concat</summary>

L’interface de&nbsp;**Concat** est&nbsp;identique sur&nbsp;toutes les plateformes (Windows, macOS, Linux, Android, iOS)&nbsp;:
1. Ouvrez votre projet, sélectionnez le&nbsp;clip vidéo souhaité dans&nbsp;la&nbsp;timeline et&nbsp;ouvrez le&nbsp;panneau **Adjust** (Ajuster) ou&nbsp;**Filters** (Filtres).
2. Allez dans&nbsp;la&nbsp;catégorie **LUT**, appuyez sur&nbsp;le&nbsp;bouton d’importation (**+&nbsp;/ Import**) et&nbsp;choisissez le&nbsp;fichier **.CUBE**.
3. Réglez l’intensité de&nbsp;la&nbsp;LUT à&nbsp;l’aide du&nbsp;curseur.

*Remarque&nbsp;:* dans&nbsp;certaines versions mobiles récentes de&nbsp;Concat, les développeurs ont temporairement masqué le&nbsp;bouton d’importation de&nbsp;LUT personnalisées lors d’une mise à&nbsp;jour du&nbsp;moteur&nbsp;— dès que la&nbsp;fonction reviendra, l’importation suivra exactement la&nbsp;même procédure.
</details>

<details>
<summary>Movavi</summary>

1. Ouvrez l’onglet **Filtres** (icône de&nbsp;baguette magique dans&nbsp;le&nbsp;panneau de&nbsp;gauche) et&nbsp;sélectionnez la&nbsp;catégorie **LUT**.
2. Cliquez sur&nbsp;**Ajouter une LUT** (ou&nbsp;sur&nbsp;l’icône **+**) et&nbsp;choisissez le&nbsp;fichier **.CUBE** ou&nbsp;**.3DL** sur&nbsp;votre ordinateur.
3. Glissez la&nbsp;LUT ajoutée sur&nbsp;le&nbsp;clip vidéo dans&nbsp;la&nbsp;timeline et&nbsp;ajustez son intensité en&nbsp;cliquant sur&nbsp;l’étoile du&nbsp;clip.
</details>

<details>
<summary>CapCut (Desktop)</summary>

1. Ouvrez l’onglet **Adjustment** (Ajustement) en&nbsp;haut à&nbsp;gauche et&nbsp;allez dans&nbsp;la&nbsp;section **LUT**.
2. Cliquez sur&nbsp;**Import** (Importer) et&nbsp;chargez le&nbsp;fichier **.CUBE** ou&nbsp;**.3DL**.
3. Glissez la&nbsp;LUT chargée sur&nbsp;une piste au-dessus de&nbsp;la&nbsp;vidéo et&nbsp;réglez sa&nbsp;puissance avec&nbsp;le&nbsp;curseur **Strength**.
</details>

<details>
<summary>VN Video Editor</summary>

1. Sélectionnez la&nbsp;vidéo dans&nbsp;la&nbsp;timeline, appuyez sur&nbsp;**Filter** (Filtre) en&nbsp;bas, puis sur&nbsp;**+** (Ajouter) à&nbsp;gauche de&nbsp;la&nbsp;liste des&nbsp;filtres.
2. Appuyez sur&nbsp;**Import from File App** ou&nbsp;envoyez le&nbsp;fichier **.CUBE** vers VN via le&nbsp;menu système «&nbsp;Partager&nbsp;».
3. Créez ou&nbsp;sélectionnez un&nbsp;dossier de&nbsp;préréglages, appliquez la&nbsp;LUT importée au&nbsp;clip et&nbsp;ajustez son intensité.
</details>
