# Foire aux questions (FAQ)

<details>
<summary>Mes photos et&nbsp;mes LUT sont-elles envoyées sur&nbsp;un serveur&nbsp;?</summary>

Non. Tout le&nbsp;traitement, la&nbsp;génération des&nbsp;tables, le&nbsp;rendu de&nbsp;l’aperçu et&nbsp;la&nbsp;création d’archives ZIP s’effectuent exclusivement dans&nbsp;la&nbsp;mémoire vive de&nbsp;votre navigateur. Vos fichiers et&nbsp;préréglages personnels ne&nbsp;quittent jamais votre ordinateur.
</details>

<details>
<summary>Quel niveau Hald CLUT et&nbsp;quelle taille de&nbsp;LUT de&nbsp;sortie choisir&nbsp;?</summary>

Pour&nbsp;la&nbsp;grande majorité des&nbsp;projets photo et&nbsp;vidéo, il&nbsp;est optimal de&nbsp;générer une mire de&nbsp;référence **Level&nbsp;8 (512×512&nbsp;px)** et&nbsp;de&nbsp;choisir une grille **33×33×33** lors de&nbsp;la&nbsp;conversion. Si&nbsp;vous travaillez avec&nbsp;de&nbsp;subtils dégradés de&nbsp;ciel ou&nbsp;des&nbsp;rushes Log en&nbsp;cinéma, utilisez **Level&nbsp;12** ou&nbsp;**Level&nbsp;16** avec&nbsp;une grille de&nbsp;sortie **65×65×65**.
</details>

<details>
<summary>Pourquoi utiliser un&nbsp;PNG 16&nbsp;bits plutôt qu’un PNG 8&nbsp;bits ou&nbsp;un JPEG pour&nbsp;le&nbsp;Hald CLUT&nbsp;?</summary>

Une image 8&nbsp;bits ne&nbsp;stocke que 256&nbsp;niveaux de&nbsp;luminosité par&nbsp;canal&nbsp;— ce&nbsp;qui est insuffisant pour&nbsp;créer une LUT dense (**Level&nbsp;8** et&nbsp;plus), provoquant des&nbsp;effets d’escalier (banding) sur&nbsp;les dégradés doux de&nbsp;ciel et&nbsp;de&nbsp;peau. Il&nbsp;ne&nbsp;faut également jamais enregistrer un&nbsp;Hald CLUT en&nbsp;**JPEG**, car la&nbsp;compression avec&nbsp;perte altère les valeurs exactes des&nbsp;pixels et&nbsp;détruit le&nbsp;cube colorimétrique. Utilisez uniquement un&nbsp;**PNG ou&nbsp;TIFF 16&nbsp;bits sans perte**.
</details>

<details>
<summary>Pourquoi un&nbsp;avertissement de&nbsp;vignettage, bruit ou&nbsp;netteté s’affiche-t-il au&nbsp;chargement d’un Hald CLUT&nbsp;?</summary>

Une 3D&nbsp;LUT ne&nbsp;stocke qu’une transformation globale des&nbsp;couleurs («&nbsp;couleur d’entrée&nbsp;→ couleur de&nbsp;sortie&nbsp;») et&nbsp;ne&nbsp;peut physiquement pas reproduire des&nbsp;effets locaux comme le&nbsp;vignettage, le&nbsp;grain argentique, l’accentuation, Texture, Clarity ou&nbsp;Dehaze. Si&nbsp;ces curseurs n’ont pas été désactivés dans&nbsp;Lightroom, Camera Raw ou&nbsp;Capture One avant d’exporter la&nbsp;mire Hald, ils se&nbsp;transforment en&nbsp;taches de&nbsp;couleur aléatoires et&nbsp;en&nbsp;artefacts. Le&nbsp;convertisseur vous en&nbsp;avertit avant le&nbsp;traitement.
</details>

<details>
<summary>Pourquoi la&nbsp;détection des&nbsp;défauts se&nbsp;trompe-t-elle parfois&nbsp;?</summary>

Lorsqu’on réenregistre des&nbsp;fichiers **.CUBE** ou&nbsp;**.3DL** existants en&nbsp;modifiant fortement la&nbsp;densité de&nbsp;grille (par&nbsp;exemple de&nbsp;**17³** vers **65³**) ou&nbsp;avec&nbsp;des&nbsp;courbes créatives très contrastées, l’interpolation mathématique peut ressembler à&nbsp;du&nbsp;microcontraste ou&nbsp;du&nbsp;grain pour&nbsp;l’algorithme. Néanmoins, il&nbsp;fonctionne très bien dans&nbsp;l’immense majorité des&nbsp;cas et&nbsp;continue d’être perfectionné.
</details>

<details>
<summary>Pourquoi mon fichier .VLT a-t-il été renommé sur&nbsp;8&nbsp;caractères avec&nbsp;une grille 17³&nbsp;?</summary>

La&nbsp;taille compacte du&nbsp;cube **17³** et&nbsp;les noms courts au&nbsp;format **8.3** (jusqu’à 8&nbsp;caractères ASCII sans espaces) sont des&nbsp;exigences matérielles des&nbsp;anciens boîtiers **Panasonic VariCam et&nbsp;Lumix**, qui restent largement utilisés sur&nbsp;les tournages. Pour&nbsp;que le&nbsp;firmware de&nbsp;ces caméras reconnaisse à&nbsp;coup sûr le&nbsp;fichier sur&nbsp;la&nbsp;carte mémoire, le&nbsp;convertisseur adapte automatiquement le&nbsp;nom et&nbsp;la&nbsp;densité de&nbsp;grille à&nbsp;cette norme.
</details>

<details>
<summary>Pourquoi certains fichiers sont-ils ignorés avec&nbsp;le&nbsp;statut «&nbsp;Déjà en&nbsp;.CUBE 33³&nbsp;»&nbsp;?</summary>

Si&nbsp;le&nbsp;fichier d’entrée possède déjà exactement le&nbsp;même format et&nbsp;la&nbsp;même taille de&nbsp;grille que ceux sélectionnés en&nbsp;sortie (par&nbsp;exemple conversion d’un **.CUBE 33³** vers **.CUBE 33³**), le&nbsp;convertisseur l’ignore afin d’éviter de&nbsp;réécrire inutilement un&nbsp;fichier identique. Choisissez un&nbsp;autre format cible ou&nbsp;une autre densité de&nbsp;grille pour&nbsp;convertir la&nbsp;table.
</details>

<details>
<summary>Pourquoi les couleurs de&nbsp;l’aperçu peuvent-elles légèrement différer de&nbsp;mon logiciel vidéo ou&nbsp;lecteur&nbsp;?</summary>

L’affichage dépend de&nbsp;l’espace colorimétrique de&nbsp;votre écran (**sRGB** ou&nbsp;**Display P3**&nbsp;— sélectionnable dans&nbsp;l’en-tête du&nbsp;convertisseur) ainsi que de&nbsp;l’espace couleur de&nbsp;vos rushes (**Rec.709** contre **Log / HLG / PQ**). Le&nbsp;convertisseur applique la&nbsp;LUT directement dans&nbsp;l’espace choisi, sans décalages gamma système cachés ni&nbsp;réglages colorimétriques supplémentaires du&nbsp;logiciel.
</details>

<details>
<summary>Pourquoi OBS Studio a-t-il besoin du&nbsp;format OBS CLUT s’il prend déjà en&nbsp;charge .CUBE&nbsp;?</summary>

Le&nbsp;format **OBS CLUT** est&nbsp;une texture native pour&nbsp;OBS Studio de&nbsp;**512×512&nbsp;px** (grille 64³) chargée directement en&nbsp;mémoire vidéo sans analyse de&nbsp;coordonnées textuelles ni&nbsp;recalcul de&nbsp;grille. En&nbsp;pratique, cela offre trois avantages&nbsp;:
1. **Démarrage et&nbsp;changement de&nbsp;scènes instantanés** sans micro-saccades, même lorsque plusieurs LUT lourdes sont actives sur&nbsp;des&nbsp;sources.
2. **Densité de&nbsp;table supérieure (64³)** par&nbsp;rapport aux fichiers **.CUBE** standards (33³), évitant l’apparition de&nbsp;bandes sur&nbsp;les dégradés doux d’arrière-plan ou&nbsp;d’éclairage.
3. **Charge GPU réduite en&nbsp;temps réel&nbsp;:** la&nbsp;texture 2D&nbsp;PNG/RGBA native est&nbsp;lue directement par&nbsp;le&nbsp;shader d’OBS avec&nbsp;filtrage bilinéaire matériel, ce&nbsp;qui se&nbsp;ressent particulièrement sur&nbsp;les PC modestes et&nbsp;les ordinateurs portables à&nbsp;puce graphique intégrée.
</details>

<details>
<summary>Peut-on transférer un&nbsp;préréglage Lightroom ou&nbsp;Photoshop au&nbsp;format OBS Studio&nbsp;?</summary>

Oui, et&nbsp;sans double conversion&nbsp;: sélectionnez directement la&nbsp;mire **OBS CLUT (512×512&nbsp;px)** dans&nbsp;le&nbsp;générateur, appliquez votre préréglage dans&nbsp;Lightroom ou&nbsp;Photoshop et&nbsp;exportez en&nbsp;PNG 16&nbsp;bits&nbsp;— le&nbsp;fichier obtenu est&nbsp;prêt pour&nbsp;le&nbsp;filtre «&nbsp;Appliquer une LUT&nbsp;» dans&nbsp;OBS Studio. Pour&nbsp;en&nbsp;savoir plus sur&nbsp;le&nbsp;transfert de&nbsp;préréglages, consultez les guides sur&nbsp;[Lightroom](help-lightroom.md) et&nbsp;[Photoshop](help-photoshop.md).
</details>

<details>
<summary>Pourquoi mes 1D&nbsp;LUT sont-elles converties en&nbsp;cube 3D&nbsp;65³&nbsp;?</summary>

Les formats **.3DL**, **.VLT**, **Hald CLUT** et&nbsp;**OBS CLUT** sont par&nbsp;nature tridimensionnels (3D). Afin que vous puissiez utiliser vos courbes 1D&nbsp;dans&nbsp;n’importe quel logiciel, caméra ou&nbsp;outil de&nbsp;streaming sans la&nbsp;moindre perte de&nbsp;fluidité tonale, le&nbsp;convertisseur déploie automatiquement la&nbsp;table 1D&nbsp;en&nbsp;un cube 3D&nbsp;haute densité de&nbsp;**65×65×65**.
</details>

<details>
<summary>Pourquoi certaines de&nbsp;mes 1D&nbsp;LUT ne&nbsp;sont-elles pas reconnues correctement&nbsp;?</summary>

Différents logiciels et&nbsp;calibrateurs peuvent utiliser la&nbsp;même extension de&nbsp;fichier (par&nbsp;exemple **.lut**, **.1dl** ou&nbsp;**.1dlut**) pour&nbsp;des&nbsp;formats structurellement différents&nbsp;— des&nbsp;tables textuelles Iridas aux fichiers binaires propriétaires, en&nbsp;passant par&nbsp;des&nbsp;courbes aux en-têtes non standards ou&nbsp;des&nbsp;tables avec&nbsp;shaper intégré. En&nbsp;l’absence de&nbsp;norme unique pour&nbsp;ces extensions, un&nbsp;analyseur universel ne&nbsp;peut pas toujours identifier de&nbsp;manière univoque un&nbsp;dialecte rare. Dans&nbsp;ce&nbsp;cas, exportez d’abord la&nbsp;table depuis le&nbsp;logiciel d’origine au&nbsp;format standard **.CUBE**.
</details>
