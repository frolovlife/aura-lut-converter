# Créer une LUT à&nbsp;partir de&nbsp;préréglages Lightroom Classic &amp;&nbsp;Camera Raw

Aide-mémoire complet des&nbsp;outils Lightroom Classic lors de&nbsp;la&nbsp;conversion d’un préréglage en&nbsp;3D&nbsp;LUT via Hald CLUT. Tous les réglages sont classés en&nbsp;trois groupes selon la&nbsp;fidélité avec&nbsp;laquelle les mathématiques des&nbsp;tables LUT les reproduisent.

> [!IMPORTANT]
> **RAW contre PNG/TIFF&nbsp;:** Lightroom Classic et&nbsp;Adobe Camera Raw utilisent un moteur colorimétrique différent pour&nbsp;les **fichiers RAW** et&nbsp;les images matricielles (**JPEG, PNG, TIFF**). Lors de&nbsp;l’importation de&nbsp;la&nbsp;mire Hald CLUT (PNG), les profils d’appareil photo (tels que *Adobe Color*, *Camera Vivid* ou&nbsp;les profils DCP tiers) ne&nbsp;sont pas disponibles, et&nbsp;la&nbsp;balance des&nbsp;blancs est&nbsp;recalculée des&nbsp;Kelvins vers une échelle relative `-100…+100`. En&nbsp;raison de&nbsp;ces particularités techniques de&nbsp;Lightroom, de&nbsp;nombreux préréglages RAW ne&nbsp;peuvent pas être transférés automatiquement à&nbsp;100&nbsp;% dans&nbsp;une LUT et&nbsp;nécessitent un&nbsp;léger ajustement manuel avant l’exportation.

## 1. Se transfèrent parfaitement (à&nbsp;utiliser sans hésiter)

Ces outils agissent strictement pixel par&nbsp;pixel&nbsp;— ils modifient la&nbsp;couleur et&nbsp;la&nbsp;luminosité d’un point donné sans tenir compte des&nbsp;pixels voisins et&nbsp;s’enregistrent dans&nbsp;la&nbsp;LUT avec&nbsp;une précision maximale&nbsp;:
* **White Balance (Température et&nbsp;Teinte&nbsp;/ Temp&nbsp;&amp;&nbsp;Tint)**&nbsp;— décalage linéaire de&nbsp;la&nbsp;balance des&nbsp;couleurs (en&nbsp;tenant compte de&nbsp;la&nbsp;conversion des&nbsp;Kelvins, voir ci-dessous).
* **Exposure (Exposition)**&nbsp;— modification linéaire de&nbsp;la&nbsp;luminosité globale.
* **Saturation**&nbsp;— modification uniforme de&nbsp;la&nbsp;saturation de&nbsp;toutes les couleurs.
* **Tone Curve (Courbe des&nbsp;tonalités)**&nbsp;— aussi bien la&nbsp;courbe globale paramétrique/à points (RGB) que les courbes par&nbsp;canal (Red, Green, Blue). *Le&nbsp;meilleur outil pour&nbsp;remplacer les curseurs Ombres et&nbsp;Hautes lumières.*
* **HSL&nbsp;/ Color Mixer (Mélangeur de&nbsp;couleurs)**&nbsp;— tous les onglets&nbsp;: Hue (Teinte), Saturation, Luminance.
* **Color Grading (Étalonnage des&nbsp;couleurs&nbsp;/ Split Toning)**&nbsp;— roues chromatiques pour&nbsp;Shadows, Midtones, Highlights, ainsi que les curseurs Blending et&nbsp;Balance.
* **Calibration (Étalonnage)**&nbsp;— tous les curseurs tout en&nbsp;bas (Shadows Tint, Red/Green/Blue Primary Hue et&nbsp;Saturation). Se transfèrent parfaitement et&nbsp;sont essentiels pour&nbsp;la&nbsp;majorité des&nbsp;préréglages créatifs (vérifiez que la&nbsp;version de&nbsp;traitement actuelle **Process Version&nbsp;5/6** est&nbsp;sélectionnée).
* **Black&nbsp;&amp;&nbsp;White (Mélangeur N&B)**&nbsp;— conversion en&nbsp;monochrome et&nbsp;réglage de&nbsp;la&nbsp;luminance de&nbsp;chaque couleur.

## 2. Se transfèrent avec&nbsp;des&nbsp;altérations (mieux vaut remplacer et&nbsp;remettre à&nbsp;zéro)

Ces outils reposent sur&nbsp;des&nbsp;algorithmes adaptatifs ou&nbsp;non linéaires. Lorsqu’ils sont inscrits dans&nbsp;une grille LUT, ils perdent leur souplesse et&nbsp;faussent les images réelles&nbsp;:
* **Contrast (Contraste)**&nbsp;— applique une courbe adaptative qui dépasse la&nbsp;plage tonale visible.
  *Par&nbsp;quoi remplacer&nbsp;:* incurver délicatement le bas et le haut de la **Tone Curve**.
* **Vibrance**&nbsp;— protège les teints de&nbsp;peau, mais dans une LUT cette protection est simplifiée, ce qui peut rendre les visages trop orangés.
  *Par quoi remplacer :* remettre à 0 et augmenter la saturation de chaque couleur dans **HSL**.
* **Highlights et Shadows (Hautes lumières et Ombres)** — dans Lightroom, ils agissent localement (en analysant les zones voisines pour préserver les détails). Dans une LUT, ils se comportent comme une courbe grossière qui aplatit l’image.
  *Par quoi remplacer :* modeler doucement le bas et le haut dans la **Tone Curve**.
* **Whites et Blacks (Blancs et Noirs)** — gèrent l’écrêtage de luminance, ce qui exagère ou écrase souvent le contraste aux extrémités lors de la conversion en LUT.
  *Par quoi remplacer :* déplacer les points extrêmes dans la **Tone Curve**.
* **Profile (Profil d’appareil photo tout en haut)** — les profils personnalisés ou d’appareil (*Camera Standard*, *Vivid*, etc.) contiennent des LUT et courbes intégrées qui ne s’appliquent pas à la mire PNG Hald CLUT. Si le préréglage utilise un profil de base neutre (**Adobe Standard** / **Color**), tout est bon ; s’il utilise un profil d’appareil, le contraste et les teintes peuvent changer sur le PNG.
* **Temp et Tint en Kelvins (Balance des blancs RAW)** — si le préréglage enregistrait la balance des blancs en Kelvins absolus (par exemple *As Shot* ou 5500 K), son application sur un PNG peut déplacer le curseur **Temp** (`-100…+100`) différemment que sur un RAW. Vérifiez toujours visuellement que la chaleur de la mire Hald correspond à la photo de référence.

## 3. Ne&nbsp;se transfèrent pas ou&nbsp;cassent la&nbsp;LUT (à&nbsp;désactiver impérativement)

Ces outils analysent les pixels voisins, la&nbsp;géométrie de&nbsp;l’image ou&nbsp;superposent des&nbsp;textures. Sur&nbsp;le&nbsp;dégradé régulier d’une mire Hald, ils génèrent des&nbsp;artefacts numériques et&nbsp;des&nbsp;couleurs parasites&nbsp;:
* **Texture**&nbsp;— microcontraste local (mettre à&nbsp;**0**).
* **Clarity (Clarté)**&nbsp;— contraste local des&nbsp;tons moyens (mettre à&nbsp;**0**).
* **Dehaze (Correction du&nbsp;voile)**&nbsp;— analyse spatiale de&nbsp;la&nbsp;profondeur et&nbsp;du&nbsp;contraste (mettre à&nbsp;**0**).
* **Sharpening (Netteté) et&nbsp;Noise Reduction (Réduction du&nbsp;bruit)**&nbsp;— dans&nbsp;l’onglet Detail, tout remettre à&nbsp;**0**.
* **Vignetting (Vignettage)**&nbsp;— dans&nbsp;Lens Corrections et&nbsp;Effects, mettre à&nbsp;**0**.
* **Grain**&nbsp;— ajoute du&nbsp;bruit aléatoire sur&nbsp;la&nbsp;mire Hald, créant des&nbsp;pixels défectueux dans&nbsp;la&nbsp;LUT (mettre à&nbsp;**0**).
* **Lens Corrections** (Corrections de&nbsp;l’objectif&nbsp;: distorsion et&nbsp;aberrations chromatiques)&nbsp;— décocher toutes les cases.
* **Masques (Masks)**&nbsp;— dégradés, pinceaux, filtres radiaux et&nbsp;surtout **masques IA** (sélection du&nbsp;ciel, du&nbsp;sujet, des&nbsp;personnes)&nbsp;— supprimer intégralement avant de&nbsp;copier les réglages sur&nbsp;le&nbsp;Hald.

## Procédure rapide d’exportation Hald depuis Lightroom Classic

1. Importez dans&nbsp;**Lightroom Classic** la&nbsp;mire de&nbsp;référence **Hald CLUT** (ou&nbsp;**OBS CLUT**) générée dans&nbsp;**Aura LUT Converter**.
2. Dans&nbsp;le&nbsp;module **Develop**, vérifiez sous **Basic&nbsp;→ Profile** que le&nbsp;profil de&nbsp;base **Adobe Standard** (ou&nbsp;**Color**) est&nbsp;sélectionné.
3. Appliquez le&nbsp;préréglage souhaité, puis remettez à&nbsp;zéro toutes les corrections spatiales et&nbsp;adaptatives&nbsp;: **Contrast**, **Vibrance**, **Highlights**, **Shadows**, **Whites**, **Blacks**, **Texture**, **Clarity**, **Dehaze**, **Vignetting**, **Grain**, et&nbsp;supprimez tous les masques locaux et&nbsp;IA.
4. Pour&nbsp;affiner les couleurs et&nbsp;le&nbsp;contraste, utilisez uniquement **White Balance**, **Exposure**, **Saturation**, **Tone Curve**, **HSL / Color Mixer**, **Color Grading**, **Calibration** et **Black & White**.
5. Ouvrez la fenêtre d’exportation (**File → Export**) et vérifiez 4 paramètres obligatoires :
   * **File Settings → Image Format :** strictement **PNG** ou **TIFF** (non compressé ou avec **LZW / ZIP**).
   * **File Settings → Color Space & Bit Depth :** strictement **sRGB** et **16 bits/component**.
   * **Image Sizing → Resize to Fit :** **décocher** (la case doit être décochée pour conserver la résolution exacte de la mire, par exemple 512×512 px).
   * **Output Sharpening → Sharpen For :** **décocher** (netteté de sortie désactivée).
6. Convertissez le fichier obtenu en **.CUBE** (ou autre format souhaité) dans **Aura LUT Converter**.

> [!TIP]
> **Astuce pratique pour un ajustement colorimétrique précis :** l’œil humain ne perçoit pas les couleurs sur les carrés colorés d’un Hald CLUT comme le fait le calcul mathématique. Il est donc bien plus pratique d’ajuster le préréglage sur une photo témoin importée dans Lightroom en tant qu’**image matricielle (PNG ou TIFF 16 bits en sRGB)** et non en RAW. Cette image passe par exactement le même moteur colorimétrique que la mire Hald CLUT : activez l’affichage de référence (**Reference View**, touche <kbd>Shift</kbd> + <kbd>R</kbd>), alignez les courbes et teintes du PNG/TIFF témoin sur le préréglage RAW d’origine, puis copiez simplement les réglages obtenus (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>C</kbd> → <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>V</kbd> sous Windows ou <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>C</kbd> → <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>V</kbd> sous macOS) vers le Hald CLUT de référence.
