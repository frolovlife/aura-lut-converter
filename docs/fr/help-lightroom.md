# Créer une LUT à&nbsp;partir de&nbsp;préréglages Lightroom Classic &amp;&nbsp;Camera Raw

Aide-mémoire complet des&nbsp;outils Lightroom Classic lors de&nbsp;la&nbsp;conversion d’un préréglage en&nbsp;3D&nbsp;LUT via Hald CLUT. Tous les réglages sont classés en&nbsp;trois groupes selon la&nbsp;fidélité avec&nbsp;laquelle les mathématiques des&nbsp;tables LUT les reproduisent.

> [!IMPORTANT]
> **RAW contre PNG/TIFF&nbsp;:** Lightroom Classic et&nbsp;Adobe Camera Raw utilisent un moteur colorimétrique différent pour&nbsp;les **fichiers RAW** et&nbsp;les images matricielles (**JPEG, PNG, TIFF**). Lors de&nbsp;l’importation de&nbsp;la&nbsp;mire Hald CLUT (PNG), les profils d’appareil photo (tels que *Adobe Color*, *Camera Vivid* ou&nbsp;les profils DCP tiers) ne&nbsp;sont pas disponibles, et&nbsp;la&nbsp;balance des&nbsp;blancs est&nbsp;recalculée des&nbsp;Kelvins vers une échelle relative -100…+100. En&nbsp;raison de&nbsp;ces particularités techniques de&nbsp;Lightroom, de&nbsp;nombreux préréglages RAW ne&nbsp;peuvent pas être transférés automatiquement à&nbsp;100&nbsp;% dans&nbsp;une LUT et&nbsp;nécessitent un&nbsp;léger ajustement manuel avant l’exportation.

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
  *Par&nbsp;quoi remplacer&nbsp;:* incurver délicatement le&nbsp;bas et&nbsp;le&nbsp;haut de&nbsp;la&nbsp;**Tone Curve**.
* **Vibrance**&nbsp;— protège les teints de&nbsp;peau, mais dans&nbsp;une LUT cette protection est&nbsp;simplifiée, ce&nbsp;qui peut rendre les visages trop orangés.
  *Par&nbsp;quoi remplacer&nbsp;:* remettre à&nbsp;0&nbsp;et&nbsp;augmenter la&nbsp;saturation de&nbsp;chaque couleur dans&nbsp;**HSL**.
* **Highlights et&nbsp;Shadows (Hautes lumières et&nbsp;Ombres)**&nbsp;— dans&nbsp;Lightroom, ils agissent localement (en&nbsp;analysant les zones voisines pour&nbsp;préserver les détails). Dans&nbsp;une LUT, ils se&nbsp;comportent comme une courbe grossière qui aplatit l’image.
  *Par&nbsp;quoi remplacer&nbsp;:* modeler doucement le&nbsp;bas et&nbsp;le&nbsp;haut dans&nbsp;la&nbsp;**Tone Curve**.
* **Whites et&nbsp;Blacks (Blancs et&nbsp;Noirs)**&nbsp;— gèrent l’écrêtage de&nbsp;luminance, ce&nbsp;qui exagère ou&nbsp;écrase souvent le&nbsp;contraste aux extrémités lors de&nbsp;la&nbsp;conversion en&nbsp;LUT.
  *Par&nbsp;quoi remplacer&nbsp;:* déplacer les points extrêmes dans&nbsp;la&nbsp;**Tone Curve**.
* **Profile (Profil d’appareil photo tout en&nbsp;haut)**&nbsp;— les profils personnalisés ou&nbsp;d’appareil (*Camera Standard*, *Vivid*, etc.) contiennent des&nbsp;LUT et&nbsp;courbes intégrées qui ne&nbsp;s’appliquent pas à&nbsp;la&nbsp;mire PNG Hald CLUT. Si&nbsp;le&nbsp;préréglage utilise un&nbsp;profil de&nbsp;base neutre (**Adobe Standard**&nbsp;/ **Color**), tout est&nbsp;bon&nbsp;; s’il utilise un&nbsp;profil d’appareil, le&nbsp;contraste et&nbsp;les teintes peuvent changer sur&nbsp;le&nbsp;PNG.
* **Temp et&nbsp;Tint en&nbsp;Kelvins (Balance des&nbsp;blancs RAW)**&nbsp;— si&nbsp;le&nbsp;préréglage enregistrait la&nbsp;balance des&nbsp;blancs en&nbsp;Kelvins absolus (par&nbsp;exemple *As&nbsp;Shot* ou&nbsp;5500&nbsp;K), son application sur&nbsp;un&nbsp;PNG peut déplacer le&nbsp;curseur **Temp** (-100…+100) différemment que sur&nbsp;un&nbsp;RAW. Vérifiez toujours visuellement que la&nbsp;chaleur de&nbsp;la&nbsp;mire Hald correspond à&nbsp;la&nbsp;photo de&nbsp;référence.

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
4. Pour&nbsp;affiner les couleurs et&nbsp;le&nbsp;contraste, utilisez uniquement **White Balance**, **Exposure**, **Saturation**, **Tone Curve**, **HSL&nbsp;/ Color Mixer**, **Color Grading**, **Calibration** et&nbsp;**Black&nbsp;&&nbsp;White**.
5. Ouvrez la&nbsp;fenêtre d’exportation (**File&nbsp;→ Export**) et&nbsp;vérifiez 4&nbsp;paramètres obligatoires&nbsp;:
   * **File Settings&nbsp;→ Image Format&nbsp;:** strictement **PNG** ou&nbsp;**TIFF** (non compressé ou&nbsp;avec **LZW&nbsp;/ ZIP**).
   * **File Settings&nbsp;→ Color Space &&nbsp;Bit Depth&nbsp;:** strictement **sRGB** et&nbsp;**16&nbsp;bits/component**.
   * **Image Sizing&nbsp;→ Resize to&nbsp;Fit&nbsp;:** **décocher** (la&nbsp;case doit être décochée pour&nbsp;conserver la&nbsp;résolution exacte de&nbsp;la&nbsp;mire, par&nbsp;exemple 512×512&nbsp;px).
   * **Output Sharpening&nbsp;→ Sharpen For&nbsp;:** **décocher** (netteté de&nbsp;sortie désactivée).
6. Convertissez le&nbsp;fichier obtenu en&nbsp;**.CUBE** (ou&nbsp;autre format souhaité) dans&nbsp;**Aura LUT Converter**.

> [!TIP]
> **Astuce pratique pour&nbsp;un ajustement colorimétrique précis&nbsp;:** l’œil humain ne&nbsp;perçoit pas les couleurs sur&nbsp;les carrés colorés d’un Hald CLUT comme le&nbsp;fait le&nbsp;calcul mathématique. Il&nbsp;est donc bien plus pratique d’ajuster le&nbsp;préréglage sur&nbsp;une photo témoin importée dans&nbsp;Lightroom en&nbsp;tant qu’**image matricielle (PNG ou&nbsp;TIFF 16&nbsp;bits en&nbsp;sRGB)** et&nbsp;non en&nbsp;RAW. Cette image passe par&nbsp;exactement le&nbsp;même moteur colorimétrique que la&nbsp;mire Hald CLUT&nbsp;: activez l’affichage de&nbsp;référence (**Reference View**, touche <kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>R</kbd>), alignez les courbes et&nbsp;teintes du&nbsp;PNG/TIFF témoin sur&nbsp;le&nbsp;préréglage RAW d’origine, puis copiez simplement les réglages obtenus (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> sous Windows ou&nbsp;<kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> sous macOS) vers le&nbsp;Hald CLUT de&nbsp;référence.
