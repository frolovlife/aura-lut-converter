# Créer une LUT à&nbsp;partir de&nbsp;calques de&nbsp;réglage Adobe Photoshop

De&nbsp;nombreux spécialistes assemblent leur étalonnage photo ou&nbsp;vidéo dans&nbsp;Adobe Photoshop et&nbsp;exportent le&nbsp;résultat en&nbsp;**.CUBE** via l’outil intégré (**File&nbsp;→ Export&nbsp;→ Color Lookup Tables**). Pourtant, Photoshop s’entend mal avec&nbsp;ses propres outils&nbsp;: l’exportation intégrée ignore souvent les modes de&nbsp;fusion complexes, les groupes imbriqués ou&nbsp;les calques dupliqués, ce&nbsp;qui produit une LUT erronée ou&nbsp;totalement vide.

> [!TIP]
> **Pourquoi la&nbsp;méthode Hald CLUT est&nbsp;plus fiable que l’exportation intégrée de&nbsp;Photoshop&nbsp;:** l’exportation intégrée tente de&nbsp;recalculer mathématiquement uniquement les calques de&nbsp;réglage basiques au-dessus d’un calque d’arrière-plan *Background*. La&nbsp;méthode **Hald CLUT** fonctionne autrement&nbsp;: Photoshop calcule l’ensemble de&nbsp;la&nbsp;pile de&nbsp;calques, modes de&nbsp;fusion et&nbsp;opacités en&nbsp;16&nbsp;bits directement sur&nbsp;les pixels de&nbsp;la&nbsp;mire, si&nbsp;bien que la&nbsp;LUT finale reproduit l’étalonnage à&nbsp;l’identique.

## 1. Se transfèrent parfaitement (à&nbsp;utiliser sans hésiter)

Tous les calques de&nbsp;réglage et&nbsp;calques de&nbsp;remplissage qui modifient la&nbsp;couleur et&nbsp;la&nbsp;luminosité pixel par&nbsp;pixel s’enregistrent sans perte dans&nbsp;le&nbsp;Hald CLUT&nbsp;:
* **Curves (Courbes) et&nbsp;Levels (Niveaux)**&nbsp;— courbe globale et&nbsp;réglages par&nbsp;canal (Red, Green, Blue).
* **Selective Color (Correction sélective)**&nbsp;— ajustement fin des&nbsp;différentes plages de&nbsp;couleurs et&nbsp;des&nbsp;tons neutres.
* **Color Balance (Balance des&nbsp;couleurs)**&nbsp;— équilibre séparé des&nbsp;ombres, tons moyens et&nbsp;hautes lumières.
* **Hue/Saturation (Teinte/Saturation) et&nbsp;Vibrance**&nbsp;— contrairement à&nbsp;Lightroom, *Vibrance* est&nbsp;ici rendu directement dans&nbsp;les pixels et&nbsp;se&nbsp;transfère sans surprise.
* **Channel Mixer (Mélangeur de&nbsp;couches) et&nbsp;Black&nbsp;&amp;&nbsp;White (Noir et&nbsp;blanc)**&nbsp;— mélange croisé des&nbsp;canaux et&nbsp;monochrome.
* **Gradient Map (Courbe de&nbsp;transfert de&nbsp;dégradé), Photo Filter (Filtre photo), Color Lookup**&nbsp;— y&nbsp;compris la&nbsp;fusion de&nbsp;plusieurs LUT existantes en&nbsp;une seule.
* **Solid Color (Couleur unie) et&nbsp;calques avec&nbsp;modes de&nbsp;fusion**&nbsp;— remplissages et&nbsp;calques de&nbsp;virage en&nbsp;modes *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* avec&nbsp;n’importe quelle opacité (*Opacity* et&nbsp;*Fill*).

## 2. À désactiver impérativement avant l’exportation

Comme pour&nbsp;toute 3D&nbsp;LUT, les effets spatiaux dépendant des&nbsp;coordonnées ou&nbsp;des&nbsp;pixels voisins génèrent des&nbsp;artefacts sur&nbsp;la&nbsp;mire&nbsp;:
* **Masques de&nbsp;fusion (Layer Masks)**&nbsp;— masques en&nbsp;dégradé, radiaux ou&nbsp;peints au&nbsp;pinceau sur&nbsp;les calques de&nbsp;réglage (supprimez-les ou&nbsp;désactivez-les temporairement via <kbd>Shift</kbd>&nbsp;+ clic sur&nbsp;la&nbsp;vignette du&nbsp;masque).
* **Filtres dynamiques, flou, netteté et&nbsp;bruit**&nbsp;— *Gaussian Blur*, *High Pass*, *Unsharp Mask*, *Add Noise*, *Camera Raw Filter* avec&nbsp;texture, grain ou&nbsp;vignettage.
* **Vignettage et&nbsp;reflets lumineux**&nbsp;— dégradés radiaux sur&nbsp;les bords de&nbsp;l’image et&nbsp;halos lumineux.

## Procédure étape par&nbsp;étape via Hald CLUT

1. Générez dans&nbsp;**Aura LUT Converter** une mire de&nbsp;référence (**Identity Hald CLUT**&nbsp;— pour&nbsp;la&nbsp;majorité des&nbsp;projets, **Level&nbsp;8&nbsp;— 512×512&nbsp;px** est&nbsp;optimal).
2. Ouvrez le&nbsp;PNG généré dans&nbsp;**Adobe Photoshop** et&nbsp;vérifiez que le&nbsp;document est&nbsp;en&nbsp;mode **16&nbsp;bits** et&nbsp;au&nbsp;profil sRGB&nbsp;:
   * **Image&nbsp;→ Mode&nbsp;→ 16&nbsp;Bits/Channel** (la&nbsp;coche doit être activée sur&nbsp;**16&nbsp;Bits/Channel**).
   * Profil colorimétrique du&nbsp;document&nbsp;— **sRGB IEC61966-2.1**.
3. Glissez votre dossier ou&nbsp;groupe de&nbsp;calques de&nbsp;réglage depuis votre projet au-dessus du&nbsp;calque Hald CLUT (ou&nbsp;appliquez **Camera Raw Filter** sur&nbsp;une copie du&nbsp;calque Hald après avoir désactivé *Texture*, *Clarity*, *Dehaze*, *Sharpening*, *Noise Reduction*, *Vignetting* et&nbsp;*Grain*).
4. Assurez-vous qu’il n’y&nbsp;a&nbsp;aucun masque ni&nbsp;effet spatial et&nbsp;que l’image n’a&nbsp;été ni&nbsp;recadrée ni&nbsp;redimensionnée (la&nbsp;zone de&nbsp;travail reste exactement à&nbsp;512×512&nbsp;px).
5. Enregistrez le&nbsp;résultat sans perte via **File&nbsp;→ Save a&nbsp;Copy** (ou&nbsp;**File&nbsp;→ Export&nbsp;→ Export As**)&nbsp;:
   * Format&nbsp;: **PNG (16&nbsp;bits)** ou&nbsp;**TIFF (16&nbsp;bits, non compressé ou&nbsp;LZW&nbsp;/ ZIP)**.
   * Si&nbsp;vous utilisez *Export As*&nbsp;: décochez **Convert to&nbsp;sRGB** si&nbsp;le&nbsp;profil est&nbsp;déjà sRGB et&nbsp;laissez l’échelle strictement à&nbsp;**100&nbsp;%**.
6. Chargez le&nbsp;fichier enregistré dans&nbsp;**Aura LUT Converter** et&nbsp;convertissez-le en&nbsp;**.CUBE** (grille **33×33×33** recommandée) ou&nbsp;dans&nbsp;tout autre format souhaité.

> [!WARNING]
> **N’utilisez pas Save for Web (Legacy)&nbsp;:** l’exportation obsolète *Save for Web* réduit de&nbsp;force la&nbsp;profondeur de&nbsp;couleur à&nbsp;**8&nbsp;bits**, ce&nbsp;qui peut créer des&nbsp;effets d’escalier sur&nbsp;les dégradés doux de&nbsp;la&nbsp;LUT finale. Enregistrez toujours votre Hald CLUT via **File&nbsp;→ Save a&nbsp;Copy** en&nbsp;PNG ou&nbsp;TIFF **16&nbsp;bits**.
