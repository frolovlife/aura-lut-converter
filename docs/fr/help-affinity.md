# Créer une LUT à&nbsp;partir de&nbsp;calques de&nbsp;réglage Affinity Photo

**Affinity Photo** dispose d’un ensemble complet de&nbsp;calques de&nbsp;réglage (*Adjustment Layers*), mais ne&nbsp;propose pas d’exportation native de&nbsp;votre pile de&nbsp;corrections vers **.CUBE** ou&nbsp;**.3DL** (la&nbsp;fonction *Infer LUT* se&nbsp;contente d’estimer les couleurs à&nbsp;partir de&nbsp;deux photos sans contrôle sur&nbsp;la&nbsp;grille). Grâce au&nbsp;**Hald CLUT**, vous pouvez enregistrer n’importe quel étalonnage réalisé dans&nbsp;Affinity Photo sous forme de&nbsp;3D&nbsp;LUT complète sans perte de&nbsp;qualité.

## 1. Se transfèrent parfaitement (à&nbsp;utiliser sans hésiter)

Tous les calques de&nbsp;réglage (**Adjustment Layers**) et&nbsp;calques de&nbsp;remplissage qui modifient la&nbsp;couleur et&nbsp;la&nbsp;luminosité pixel par&nbsp;pixel sont enregistrés dans&nbsp;le&nbsp;Hald CLUT sans déformation&nbsp;:
* **Curves (Courbes) et&nbsp;Levels (Niveaux)**&nbsp;— courbe globale (*Master*) et&nbsp;réglages par&nbsp;canal (*Red*, *Green*, *Blue*).
* **Selective Color (Correction sélective)**&nbsp;— ajustement précis des&nbsp;différentes plages de&nbsp;couleurs et&nbsp;des&nbsp;tons neutres.
* **Color Balance (Balance des&nbsp;couleurs)**&nbsp;— équilibre séparé des&nbsp;ombres, tons moyens et&nbsp;hautes lumières.
* **HSL (Teinte&nbsp;/ Saturation&nbsp;/ Luminosité) et&nbsp;Vibrance**&nbsp;— correction globale et&nbsp;sectorielle de&nbsp;la&nbsp;saturation.
* **Channel Mixer (Mélangeur de&nbsp;canaux) et&nbsp;Black&nbsp;&amp;&nbsp;White (Noir et&nbsp;blanc)**&nbsp;— mélange croisé des&nbsp;canaux et&nbsp;monochrome.
* **Gradient Map (Courbe de&nbsp;transfert de&nbsp;dégradé), Photo Filter (Filtre photo), Recolour et&nbsp;LUT**&nbsp;— y&nbsp;compris la&nbsp;combinaison de&nbsp;plusieurs LUT en&nbsp;une seule.
* **Fill Layer (Calques de&nbsp;remplissage) et&nbsp;modes de&nbsp;fusion**&nbsp;— calques de&nbsp;virage en&nbsp;modes *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* avec&nbsp;n’importe quelle opacité (*Opacity*).

## 2. À désactiver impérativement avant l’exportation

Comme dans&nbsp;les autres éditeurs, les effets spatiaux et&nbsp;les masques dépendant des&nbsp;coordonnées des&nbsp;pixels provoquent des&nbsp;artefacts sur&nbsp;la&nbsp;mire&nbsp;:
* **Masques de&nbsp;calques (Masks)**&nbsp;— masques intégrés aux calques de&nbsp;réglage et&nbsp;calques-masques séparés (supprimez-les ou&nbsp;décochez leur visibilité dans&nbsp;le&nbsp;panneau *Layers*).
* **Filtres dynamiques (Live Filter Layers)**&nbsp;— *Clarity*, *Unsharp Mask*, *High Pass*, *Gaussian Blur*, *Add Noise*, *Denoise*, *Vignette* (désactivez-les complètement ou&nbsp;supprimez-les).
* **Effets de&nbsp;calque (Layer Effects / FX)**&nbsp;— lueurs, incrustations en&nbsp;dégradé (*Gradient Overlay*) et&nbsp;contours.

## Procédure étape par&nbsp;étape via Hald CLUT

1. Générez dans&nbsp;**Aura LUT Converter** une mire de&nbsp;référence (**Identity Hald CLUT**&nbsp;— de&nbsp;préférence **Level&nbsp;8&nbsp;— 512×512&nbsp;px** ou&nbsp;**OBS CLUT**).
2. Ouvrez le&nbsp;PNG téléchargé dans&nbsp;**Affinity Photo** et&nbsp;vérifiez la&nbsp;profondeur de&nbsp;couleur et&nbsp;le&nbsp;profil du&nbsp;document via **Document&nbsp;→ Convert Format&nbsp;/ ICC Profile**&nbsp;:
   * **Color Format&nbsp;:** **RGB/16** (16&nbsp;bits par&nbsp;canal).
   * **Color Profile&nbsp;:** **sRGB IEC61966-2.1**.
3. Copiez votre groupe de&nbsp;calques de&nbsp;réglage depuis votre document de&nbsp;travail au-dessus du&nbsp;calque Hald CLUT (ou&nbsp;appliquez vos réglages dans&nbsp;**Develop Persona** après avoir désactivé *Clarity*, *Detail Refinement*, *Noise Reduction*, *Lens Correction* et&nbsp;*Post-Crop Vignette*).
4. Assurez-vous que tous les masques et&nbsp;filtres dynamiques sont désactivés et&nbsp;que la&nbsp;taille de&nbsp;la&nbsp;zone de&nbsp;travail reste inchangée (512×512&nbsp;px).
5. Ouvrez la&nbsp;fenêtre d’exportation (**File&nbsp;→ Export**) et&nbsp;réglez les paramètres suivants&nbsp;:
   * **Format&nbsp;:** **PNG** ou&nbsp;**TIFF**.
   * **Pixel Format&nbsp;:** **Use document format** ou&nbsp;explicitement **RGB 16-bit** (16&nbsp;bits).
   * **Size&nbsp;:** conservez la&nbsp;taille d’origine (512×512&nbsp;px) sans mise à&nbsp;l’échelle.
   * **ICC Profile&nbsp;:** **Use document profile** (*sRGB IEC61966-2.1*).
6. Chargez le&nbsp;fichier enregistré dans&nbsp;le&nbsp;**Convertisseur par&nbsp;lots** d’**Aura LUT Converter** et&nbsp;convertissez-le en&nbsp;**.CUBE** (grille **33×33×33** recommandée) ou&nbsp;dans&nbsp;le&nbsp;format souhaité.

> [!TIP]
> Si&nbsp;vous créez un&nbsp;étalonnage dans&nbsp;**Affinity Photo** de&nbsp;zéro spécialement pour&nbsp;une future LUT, placez deux calques tout en&nbsp;bas&nbsp;: une photo de&nbsp;test et&nbsp;la&nbsp;mire **Hald CLUT**, puis placez votre groupe de&nbsp;calques de&nbsp;réglage au-dessus. Ajustez les couleurs en&nbsp;regardant la&nbsp;photo, puis masquez simplement le&nbsp;calque de&nbsp;la&nbsp;photo avant l’exportation afin qu’il ne&nbsp;reste que le&nbsp;**Hald CLUT** étalonné.
