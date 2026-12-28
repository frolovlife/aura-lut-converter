# Contrôle visuel et sélection des LUT

Le module intégré **Moniteur visuel** permet d’évaluer en temps réel l’effet de n’importe quelle LUT ajoutée avant même sa conversion, aussi bien sur des mires de calibration professionnelles que sur vos propres photographies.

## Mires de calibration et photos personnelles

* **9 mires de calibration intégrées.** Sélectionnez dans la galerie du panneau de droite des mires spécialisées pour diagnostiquer rapidement l’exposition, le contraste, la balance des blancs, les tons chair, la douceur des dégradés et les espaces colorimétriques. Survolez l’icône <span data-icon="tipInfo"></span> à côté d’une miniature pour voir les points à observer.
* **Ajout de vos propres photos.** Cliquez sur le bouton **« + Photo »** dans la sous-section **« Mes photos »** du panneau de droite ou faites glisser jusqu’à **15 images** directement dans la galerie. Vos photos ne sont jamais envoyées sur Internet et sont traitées sur le **GPU (WebGL2)** en temps réel. Vous pouvez les conserver entre les sessions dans les [paramètres](help-settings.md). Les images dépassant **4K (3840 px)** sont automatiquement réduites à cette limite au chargement.
* **Choix de l’espace colorimétrique d’aperçu.** Dans les paramètres, vous pouvez basculer entre **sRGB** et **Display P3** (si votre écran et votre navigateur prennent en charge le large gamut). Pour en savoir plus sur l’utilisation de ces deux espaces, consultez la page consacrée aux [paramètres du programme](help-settings.md).

## Modes de comparaison

* **Activation de l’affichage et choix du mode.** Par défaut, le moniteur visuel est désactivé — activez-le à l’aide de l’interrupteur en bas à gauche de la fenêtre d’affichage et choisissez l’un des trois modes : **« Rideau »** (vue partagée avec rideau déplaçable), **« LUT »** (LUT sur toute la zone d’affichage) ou **« Original »** (image source sur toute la zone d’affichage).
* **Intensité de la LUT (0–100%).** Le curseur situé sous la fenêtre d’affichage ajuste progressivement la force d’application de la LUT. Un double-clic sur le libellé ou sur la valeur en pourcentage réinitialise l’intensité à 100%.
* **Capture comparative rapide.** Cliquez sur le bouton **« Enregistrer la capture »** sous la fenêtre d’affichage pour sauvegarder l’image comparative actuelle en **JPG** ou **PNG**.
* **Raccourcis clavier.** Des raccourcis clavier sont prévus pour parcourir rapidement les LUT, changer de mire ou de photo, basculer entre les modes d’affichage et enregistrer des captures. Vous pouvez consulter l’aide-mémoire complet dans la rubrique **Raccourcis clavier** du menu principal.

> [!TIP]
> **Économie de ressources sur les PC peu puissants :** si vous travaillez sur un ordinateur modeste ou si vous parcourez et triez simplement une grande file de fichiers sans avoir besoin de visualiser chacun d’eux, désactivez l’affichage et ne l’activez que lorsque vous souhaitez observer l’effet d’une LUT précise. Cela évite la charge liée au rafraîchissement fréquent des photos 4K et au chargement depuis le disque de tables volumineuses (**Hald CLUT Level 12/16**, **.CUBE 256³**), dont l’ouverture assombrit l’aperçu pendant 1 à 2 secondes avec un indicateur d’attente au centre.