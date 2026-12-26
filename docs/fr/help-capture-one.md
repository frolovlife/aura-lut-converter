# Créer une LUT à&nbsp;partir de&nbsp;styles &amp;&nbsp;réglages Capture One

**Capture&nbsp;One** est&nbsp;réputé pour&nbsp;son moteur colorimétrique et&nbsp;la&nbsp;précision de&nbsp;son éditeur de&nbsp;couleurs (*Color Editor*), mais ne&nbsp;propose pas d’exportation native vers **.CUBE**. Grâce au&nbsp;**Hald CLUT**, vous pouvez convertir vos styles et&nbsp;réglages Capture&nbsp;One en&nbsp;une 3D&nbsp;LUT complète.

> [!NOTE]
> **Aura LUT Converter** prend en charge l’importation directe des packs de styles **.COSTYLEPACK** et des profils colorimétriques **.ICC** / **.ICM**. Si vous disposez déjà d’un fichier de style ou de profil prêt à l’emploi, il suffit de le glisser-déposer dans le convertisseur. Le guide ci-dessous est utile lorsque vous souhaitez transformer en LUT un étalonnage manuel ou une combinaison de réglages directement depuis un projet Capture One en cours.

> [!IMPORTANT]
> **Particularités du&nbsp;moteur colorimétrique Capture&nbsp;One&nbsp;:** comme dans&nbsp;Lightroom, les fichiers RAW dans&nbsp;Capture&nbsp;One utilisent un **profil ICC d’appareil photo** et&nbsp;une courbe tonale de&nbsp;base (*Film Standard*, *Film Extra Shadow*, etc.), tandis qu’un PNG importé contenant la&nbsp;mire Hald CLUT est&nbsp;traité comme une image sRGB standard. De&nbsp;plus, Capture&nbsp;One génère l’aperçu à&nbsp;partir de&nbsp;la&nbsp;recette d’épreuvage active (**Proof Profile**)&nbsp;— activez donc impérativement l’épreuvage du&nbsp;profil **sRGB** avant de&nbsp;commencer.

## 1. Se transfèrent parfaitement (à&nbsp;utiliser sans hésiter)

Ces outils agissent strictement pixel par&nbsp;pixel sans analyser les zones voisines et&nbsp;s’enregistrent avec&nbsp;une précision maximale dans&nbsp;le&nbsp;Hald CLUT&nbsp;:
* **White Balance (Balance des&nbsp;blancs)**&nbsp;— curseurs *Kelvin* et&nbsp;*Tint* (agissent sur&nbsp;un&nbsp;PNG comme un&nbsp;décalage linéaire de&nbsp;la&nbsp;balance des&nbsp;couleurs).
* **Exposure, Brightness, Saturation (Exposition, Luminosité, Saturation)**&nbsp;— réglage global de&nbsp;la&nbsp;luminosité et&nbsp;de&nbsp;la&nbsp;saturation.
* **Levels (Niveaux)**&nbsp;— aussi bien le&nbsp;canal global *RGB* que les niveaux par&nbsp;canal (*Red*, *Green*, *Blue*).
* **Curve (Courbes&nbsp;: RGB et&nbsp;Luma)**&nbsp;— aussi bien la&nbsp;*courbe RGB* classique (qui augmente également la&nbsp;saturation) que la&nbsp;**courbe Luma** exclusive (modifie uniquement la&nbsp;luminance sans altérer les teintes).
* **Color Editor (Éditeur de&nbsp;couleurs&nbsp;: Basic, Advanced, Skin Tone)**&nbsp;— l’outil phare de&nbsp;Capture&nbsp;One&nbsp;: les réglages *Hue*, *Saturation*, *Lightness* et&nbsp;l’uniformisation des&nbsp;teints de&nbsp;peau (*Uniformity*) se&nbsp;transfèrent quasi sans perte.
* **Color Balance (Balance des&nbsp;couleurs)**&nbsp;— roues chromatiques et&nbsp;curseurs de&nbsp;luminance pour&nbsp;*Shadow*, *Midtone*, *Highlight* ainsi que *Master*.
* **Black&nbsp;&amp;&nbsp;White (Noir et&nbsp;blanc)**&nbsp;— conversion monochrome et&nbsp;mélangeur de&nbsp;canaux.

## 2. Se transfèrent avec&nbsp;des&nbsp;altérations (mieux vaut remplacer et&nbsp;remettre à&nbsp;zéro)

Ces outils utilisent des&nbsp;algorithmes adaptatifs dépendant du&nbsp;profil d’entrée&nbsp;:
* **Contrast (Contraste)**&nbsp;— applique une courbe en&nbsp;S non linéaire dépendante du&nbsp;profil de&nbsp;base.
  *Par&nbsp;quoi remplacer&nbsp;:* remettre à&nbsp;0&nbsp;et&nbsp;reconstruire le&nbsp;contraste dans&nbsp;**Curve** (*RGB* ou&nbsp;*Luma*).
* **High Dynamic Range (HDR&nbsp;: Highlight, Shadow, White, Black)**&nbsp;— agit localement dans&nbsp;Capture&nbsp;One en&nbsp;tenant compte des&nbsp;pixels voisins. Dans&nbsp;une LUT, il&nbsp;se&nbsp;transforme en&nbsp;courbe grossière qui aplatit l’image.
  *Par&nbsp;quoi remplacer&nbsp;:* remettre les 4&nbsp;curseurs à&nbsp;0&nbsp;et&nbsp;incurver doucement les extrémités dans&nbsp;**Curve** ou&nbsp;**Levels**.
* **Base Characteristics (Caractéristiques de&nbsp;base&nbsp;: ICC Profile et&nbsp;Curve)**&nbsp;— sur&nbsp;un&nbsp;fichier RAW, la&nbsp;courbe *Film Standard* ajoute déjà un&nbsp;contraste de&nbsp;base marqué, alors que la&nbsp;mire PNG utilise un&nbsp;profil sRGB linéaire. Si&nbsp;votre style est&nbsp;conçu pour&nbsp;*Film Standard*, ajoutez une légère courbe en&nbsp;S dans&nbsp;**Curve** après l’avoir appliqué au&nbsp;Hald CLUT.

## 3. Ne&nbsp;se transfèrent pas ou&nbsp;cassent la&nbsp;LUT (à&nbsp;désactiver impérativement)

Les filtres spatiaux et&nbsp;effets de&nbsp;texture génèrent des&nbsp;artefacts colorés et&nbsp;du&nbsp;bruit sur&nbsp;une mire Hald CLUT&nbsp;:
* **Clarity et&nbsp;Structure (Clarté et&nbsp;Structure)**&nbsp;— mettre à&nbsp;**0** quelle que soit la&nbsp;méthode (*Natural*, *Punch*, *Neutral*, *Classic*).
* **Dehaze (Correction du&nbsp;voile)**&nbsp;— mettre à&nbsp;**0**.
* **Sharpening et&nbsp;Noise Reduction (Netteté et&nbsp;Réduction du&nbsp;bruit)**&nbsp;— dans&nbsp;l’onglet *Details*, remettre à&nbsp;**0**.
* **Film Grain (Grain argentique)**&nbsp;— désactiver (*Impact* à&nbsp;**0**).
* **Vignetting et&nbsp;Lens Correction (Vignettage et&nbsp;Correction de&nbsp;l’objectif)**&nbsp;— désactiver le&nbsp;vignettage, la&nbsp;distorsion et&nbsp;les aberrations chromatiques.
* **Layers (Calques avec&nbsp;masques)**&nbsp;— supprimer tous les calques de&nbsp;réglage avec&nbsp;masques, dégradés et&nbsp;masques de&nbsp;luminance.
* **Masques de&nbsp;sélection dans&nbsp;Color Editor**&nbsp;— avant d’exporter, vérifiez que **View Selected Color Range** est&nbsp;décoché (sinon la&nbsp;mire sera exportée en&nbsp;noir et&nbsp;blanc avec&nbsp;la&nbsp;couleur isolée&nbsp;!).

## Procédure étape par&nbsp;étape d’exportation Hald depuis Capture One

1. Générez dans&nbsp;**Aura LUT Converter** une mire de&nbsp;référence (**Identity Hald CLUT**&nbsp;— de&nbsp;préférence **Level&nbsp;8&nbsp;— 512×512&nbsp;px** ou&nbsp;**OBS CLUT** si&nbsp;vous créez une LUT pour&nbsp;le&nbsp;streaming).
2. Importez le&nbsp;fichier dans&nbsp;un catalogue ou&nbsp;une session **Capture&nbsp;One** et&nbsp;activez l’épreuvage sRGB&nbsp;: **View&nbsp;→ Proof Profile&nbsp;→ sRGB IEC61966-2.1**.
3. Appliquez le&nbsp;style ou&nbsp;les réglages souhaités, puis remettez à&nbsp;zéro les outils interdits&nbsp;: **Contrast**, **HDR** (*Highlight*, *Shadow*, *White*, *Black*), **Clarity**, **Structure**, **Dehaze**, **Sharpening**, **Noise Reduction**, **Film Grain**, **Vignetting** et&nbsp;supprimez tous les calques avec&nbsp;masques.
4. Pour&nbsp;affiner la&nbsp;couleur et&nbsp;le&nbsp;contraste, utilisez uniquement **White Balance**, **Exposure**, **Brightness**, **Saturation**, **Levels**, **Curve**, **Color Editor** et&nbsp;**Color Balance**.
5. Configurez une recette d’exportation (**Export / Process Recipe**) avec&nbsp;les paramètres stricts suivants&nbsp;:
   * **Format&nbsp;:** **PNG** ou&nbsp;**TIFF** (non compressé ou&nbsp;**ZIP / LZW**).
   * **Bit Depth&nbsp;:** **16&nbsp;bits** (*16&nbsp;bit*).
   * **ICC Profile&nbsp;:** **sRGB IEC61966-2.1**.
   * **Scale&nbsp;:** **Fixed&nbsp;— 100&nbsp;%** (le&nbsp;fichier de&nbsp;sortie doit rester exactement à&nbsp;512×512&nbsp;px).
   * **Adjustments / Sharpening&nbsp;:** **No Output Sharpening** (netteté de&nbsp;sortie totalement désactivée).
6. Ajoutez le&nbsp;fichier exporté dans&nbsp;le&nbsp;**Convertisseur** d’**Aura LUT Converter** et&nbsp;convertissez-le en&nbsp;**.CUBE** (grille **33×33×33** recommandée) ou&nbsp;dans&nbsp;tout autre format souhaité.

> [!TIP]
> **Ajustement pratique du&nbsp;style avant l’exportation&nbsp;:** comme dans&nbsp;Lightroom, il&nbsp;est difficile d’évaluer un&nbsp;rendu sur&nbsp;les carrés colorés d’un Hald CLUT. Importez dans&nbsp;Capture&nbsp;One une photo témoin en&nbsp;**PNG ou&nbsp;TIFF 16&nbsp;bits en&nbsp;sRGB**, activez le&nbsp;mode comparaison (**Before / After**, touche <kbd>Y</kbd>), alignez les courbes et&nbsp;le&nbsp;*Color Editor* sur&nbsp;le&nbsp;style RAW d’origine, puis transférez les réglages vers le&nbsp;Hald CLUT de&nbsp;référence via **Copy Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>) et&nbsp;**Apply Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>).
