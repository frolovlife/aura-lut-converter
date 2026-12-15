# Criar LUT a&nbsp;partir de&nbsp;camadas de&nbsp;ajuste do&nbsp;Affinity Photo

No&nbsp;**Affinity Photo** existe um&nbsp;conjunto prático de&nbsp;camadas de&nbsp;ajuste (*Adjustment Layers*), mas não há exportação nativa da&nbsp;sua pilha de&nbsp;correções para&nbsp;**.CUBE** ou&nbsp;**.3DL** (a&nbsp;função *Infer LUT* serve apenas para&nbsp;estimar a&nbsp;cor a&nbsp;partir de&nbsp;duas fotos e&nbsp;não permite controlar a&nbsp;grade). Com&nbsp;o&nbsp;**Hald CLUT** você pode salvar qualquer gradação de&nbsp;cor do&nbsp;Affinity Photo em&nbsp;uma 3D&nbsp;LUT completa sem perda de&nbsp;qualidade.

## 1. O&nbsp;que é&nbsp;transferido perfeitamente (usar sem medo)

Quaisquer camadas de&nbsp;ajuste (**Adjustment Layers**) e&nbsp;camadas de&nbsp;preenchimento que alterem a&nbsp;cor e&nbsp;o&nbsp;brilho pixel a&nbsp;pixel são gravadas no&nbsp;Hald CLUT sem distorções:
* **Curves (Curvas) e&nbsp;Levels (Níveis)**&nbsp;— curva geral de&nbsp;luminosidade (*Master*) e&nbsp;ajustes por&nbsp;canal (*Red*, *Green*, *Blue*).
* **Selective Color (Correção seletiva)**&nbsp;— ajuste fino de&nbsp;intervalos de&nbsp;cor específicos e&nbsp;tons neutros.
* **Color Balance (Equilíbrio de&nbsp;cor)**&nbsp;— equilíbrio separado de&nbsp;sombras, meios-tons e&nbsp;realces.
* **HSL (Matiz&nbsp;/ Saturação&nbsp;/ Luminosidade) e&nbsp;Vibrance (Vibração)**&nbsp;— correção global e&nbsp;setorial da&nbsp;saturação.
* **Channel Mixer (Misturador de&nbsp;canais) e&nbsp;Black&nbsp;&amp;&nbsp;White (Preto e&nbsp;branco)**&nbsp;— trabalho cruzado de&nbsp;canais e&nbsp;monocromático.
* **Gradient Map (Mapa de&nbsp;degradê), Photo Filter (Filtro de&nbsp;fotografia), Recolour e&nbsp;LUT**&nbsp;— incluindo a&nbsp;combinação de&nbsp;várias LUTs prontas em&nbsp;uma só.
* **Fill Layer (Camadas de&nbsp;preenchimento) e&nbsp;modos de&nbsp;mesclagem**&nbsp;— camadas tonais nos modos *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* com&nbsp;qualquer opacidade (*Opacity*).

## 2. O&nbsp;que desativar antes de&nbsp;exportar

Assim como em&nbsp;outros editores, os&nbsp;efeitos espaciais e&nbsp;as&nbsp;máscaras que dependem das&nbsp;coordenadas dos&nbsp;pixels provocam artefatos ao&nbsp;atingirem a&nbsp;tabela:
* **Máscaras de&nbsp;camada (Masks)**&nbsp;— máscaras integradas nas camadas de&nbsp;ajuste e&nbsp;camadas-máscara separadas (exclua ou&nbsp;desmarque a&nbsp;visibilidade no&nbsp;painel *Layers*).
* **Filtros em&nbsp;tempo real (Live Filter Layers)**&nbsp;— *Clarity*, *Unsharp Mask*, *High Pass*, *Gaussian Blur*, *Add Noise*, *Denoise*, *Vignette* (desative completamente ou&nbsp;exclua).
* **Efeitos de&nbsp;camada (Layer Effects / FX)**&nbsp;— brilhos, sobreposições de&nbsp;degradê (*Gradient Overlay*) e&nbsp;contornos.

## Algoritmo passo a&nbsp;passo de&nbsp;criação de&nbsp;LUT por&nbsp;meio de&nbsp;Hald CLUT

1. Gere no&nbsp;**Aura LUT Converter** uma carta de&nbsp;referência (**Identity Hald CLUT**&nbsp;— idealmente **Level&nbsp;8&nbsp;— 512×512&nbsp;px** ou&nbsp;**OBS CLUT**).
2. Abra o&nbsp;PNG baixado no&nbsp;**Affinity Photo** e&nbsp;verifique a&nbsp;profundidade de&nbsp;cor e&nbsp;o&nbsp;perfil do&nbsp;documento por&nbsp;meio de&nbsp;**Document&nbsp;→ Convert Format&nbsp;/ ICC Profile**:
   * **Color Format:** **RGB/16** (16&nbsp;bits por&nbsp;canal).
   * **Color Profile:** **sRGB IEC61966-2.1**.
3. Copie o&nbsp;seu grupo de&nbsp;camadas de&nbsp;ajuste do&nbsp;documento de&nbsp;trabalho para&nbsp;cima da&nbsp;camada com&nbsp;a&nbsp;Hald CLUT (ou&nbsp;aplique os&nbsp;ajustes no&nbsp;módulo **Develop Persona**, desativando antes *Clarity*, *Detail Refinement*, *Noise Reduction*, *Lens Correction* e&nbsp;*Post-Crop Vignette*).
4. Certifique-se de&nbsp;que todas as&nbsp;máscaras e&nbsp;filtros em&nbsp;tempo real estejam desativados e&nbsp;de&nbsp;que o&nbsp;tamanho da&nbsp;tela tenha permanecido inalterado (512×512&nbsp;px).
5. Abra a&nbsp;janela de&nbsp;exportação (**File&nbsp;→ Export**) e&nbsp;configure os&nbsp;parâmetros:
   * **Formato:** **PNG** ou&nbsp;**TIFF**.
   * **Pixel Format:** **Use document format** ou&nbsp;explicitamente **RGB 16-bit** (16&nbsp;bits).
   * **Size:** mantenha o&nbsp;tamanho original (512×512&nbsp;px) sem redimensionamento.
   * **ICC Profile:** **Use document profile** (*sRGB IEC61966-2.1*).
6. Carregue o&nbsp;arquivo salvo no&nbsp;módulo **«Conversor em&nbsp;lote»** do&nbsp;**Aura LUT Converter** e&nbsp;converta-o para&nbsp;**.CUBE** (recomenda-se grade **33×33×33**) ou&nbsp;para&nbsp;o&nbsp;formato de&nbsp;que precisa.

> [!TIP]
> Se&nbsp;você estiver criando uma gradação de&nbsp;cor no&nbsp;**Affinity Photo** do&nbsp;zero especificamente para&nbsp;uma futura LUT, é&nbsp;muito prático colocar no&nbsp;documento duas camadas inferiores: uma foto de&nbsp;teste e&nbsp;a&nbsp;tabela **Hald CLUT**, e&nbsp;por&nbsp;cima adicionar um&nbsp;grupo comum de&nbsp;camadas de&nbsp;ajuste. Ajuste a&nbsp;cor olhando para&nbsp;a&nbsp;foto e, antes de&nbsp;exportar, oculte simplesmente a&nbsp;camada da&nbsp;foto para&nbsp;que fique apenas o&nbsp;**Hald CLUT** tratado.
