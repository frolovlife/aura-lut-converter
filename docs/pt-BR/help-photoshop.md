# Criar LUT a&nbsp;partir de&nbsp;camadas de&nbsp;ajuste do&nbsp;Adobe Photoshop

Muitos especialistas montam a&nbsp;gradação de&nbsp;cor no&nbsp;Adobe Photoshop para&nbsp;agilizar o&nbsp;trabalho em&nbsp;foto ou&nbsp;vídeo e&nbsp;exportam o&nbsp;resultado em&nbsp;**.CUBE** pelas ferramentas integradas (**File&nbsp;→ Export&nbsp;→ Color Lookup Tables**). Porém, por&nbsp;incrível que pareça, o&nbsp;Photoshop não se&nbsp;dá bem com&nbsp;as&nbsp;suas próprias ferramentas: a&nbsp;exportação integrada costuma ignorar modos de&nbsp;mesclagem complexos, grupos aninhados ou&nbsp;duplicatas de&nbsp;camadas, fazendo com&nbsp;que a&nbsp;LUT seja salva com&nbsp;erros ou&nbsp;fique completamente vazia.

> [!TIP]
> **Por que o&nbsp;método por&nbsp;meio de&nbsp;Hald CLUT é&nbsp;mais confiável do&nbsp;que a&nbsp;exportação integrada do&nbsp;Photoshop:** a&nbsp;exportação integrada tenta «recalcular» matematicamente apenas as&nbsp;camadas de&nbsp;ajuste básicas sobre a&nbsp;camada de&nbsp;fundo *Background*. O&nbsp;método por&nbsp;meio de&nbsp;**Hald CLUT** funciona de&nbsp;outro jeito: o&nbsp;Photoshop calcula rigorosamente toda a&nbsp;pilha de&nbsp;camadas, modos de&nbsp;mesclagem e&nbsp;opacidades em&nbsp;cor de&nbsp;16&nbsp;bits diretamente nos pixels da&nbsp;tabela, então a&nbsp;LUT final reproduz a&nbsp;gradação da&nbsp;imagem um&nbsp;para&nbsp;um.

## 1. O&nbsp;que é&nbsp;transferido perfeitamente (usar sem medo)

Quaisquer camadas de&nbsp;ajuste e&nbsp;camadas de&nbsp;preenchimento que alterem a&nbsp;cor e&nbsp;o&nbsp;brilho pixel a&nbsp;pixel são gravadas no&nbsp;Hald CLUT sem perdas:
* **Curves (Curvas) e&nbsp;Levels (Níveis)**&nbsp;— curva geral de&nbsp;luminosidade e&nbsp;ajustes por&nbsp;canal (Red, Green, Blue).
* **Selective Color (Correção seletiva)**&nbsp;— ajuste fino de&nbsp;intervalos de&nbsp;cor específicos e&nbsp;tons neutros.
* **Color Balance (Equilíbrio de&nbsp;cor)**&nbsp;— equilíbrio separado de&nbsp;sombras, meios-tons e&nbsp;realces.
* **Hue/Saturation (Matiz/Saturação) e&nbsp;Vibrance (Vibração)**&nbsp;— ao&nbsp;contrário do&nbsp;Lightroom, aqui a&nbsp;*Vibrance* é&nbsp;renderizada diretamente nos pixels e&nbsp;transferida sem surpresas.
* **Channel Mixer (Misturador de&nbsp;canais) e&nbsp;Black&nbsp;&amp;&nbsp;White (Preto e&nbsp;branco)**&nbsp;— trabalho cruzado de&nbsp;canais e&nbsp;monocromático.
* **Gradient Map (Mapa de&nbsp;degradê), Photo Filter (Filtro de&nbsp;fotografia), Color Lookup (Pesquisa de&nbsp;cores)**&nbsp;— incluindo a&nbsp;combinação de&nbsp;várias LUTs prontas em&nbsp;uma só.
* **Solid Color (Cor sólida) e&nbsp;camadas com&nbsp;modos de&nbsp;mesclagem**&nbsp;— preenchimentos e&nbsp;camadas tonais nos modos *Soft Light*, *Overlay*, *Multiply*, *Screen*, *Color*, *Luminosity* com&nbsp;qualquer opacidade (*Opacity* e&nbsp;*Fill*).

## 2. O&nbsp;que desativar antes de&nbsp;exportar

Como em&nbsp;qualquer 3D&nbsp;LUT, os&nbsp;efeitos espaciais que dependem de&nbsp;coordenadas ou&nbsp;pixels vizinhos viram artefatos ao&nbsp;atingirem a&nbsp;tabela:
* **Máscaras de&nbsp;camada (Layer Masks)**&nbsp;— máscaras de&nbsp;degradê, radiais ou&nbsp;pintadas com&nbsp;pincel nas camadas de&nbsp;ajuste (exclua ou&nbsp;desative temporariamente usando <kbd>Shift</kbd>&nbsp;+ clique na&nbsp;miniatura da&nbsp;máscara).
* **Filtros inteligentes, desfoque, nitidez e&nbsp;ruído**&nbsp;— *Gaussian Blur*, *High Pass*, *Unsharp Mask*, *Add Noise*, *Camera Raw Filter* com&nbsp;textura, granulação ou&nbsp;vinheta.
* **Vinheta e&nbsp;reflexos de&nbsp;luz**&nbsp;— degradês radiais nas bordas do&nbsp;enquadramento e&nbsp;halos luminosos.

## Algoritmo passo a&nbsp;passo de&nbsp;criação de&nbsp;LUT por&nbsp;meio de&nbsp;Hald CLUT

1. Gere no&nbsp;**Aura LUT Converter** uma carta de&nbsp;referência (**Identity Hald CLUT**&nbsp;— para&nbsp;a&nbsp;maioria das&nbsp;tarefas é&nbsp;ideal **Level&nbsp;8&nbsp;— 512×512&nbsp;px**).
2. Abra o&nbsp;PNG gerado no&nbsp;**Adobe Photoshop** e&nbsp;certifique-se de&nbsp;que o&nbsp;documento trabalha no&nbsp;modo **16&nbsp;bits** e&nbsp;perfil sRGB:
   * **Image&nbsp;→ Mode&nbsp;→ 16&nbsp;Bits/Channel** (deve estar marcada a&nbsp;opção **16&nbsp;Bits/Channel**).
   * Perfil de&nbsp;cor do&nbsp;documento&nbsp;— **sRGB IEC61966-2.1**.
3. Arraste a&nbsp;sua pasta ou&nbsp;grupo com&nbsp;camadas de&nbsp;ajuste do&nbsp;projeto de&nbsp;trabalho para&nbsp;cima da&nbsp;camada Hald CLUT (ou&nbsp;aplique **Camera Raw Filter** em&nbsp;uma cópia da&nbsp;camada Hald, desativando antes *Texture*, *Clarity*, *Dehaze*, *Sharpening*, *Noise Reduction*, *Vignetting* e&nbsp;*Grain*).
4. Certifique-se de&nbsp;que não haja máscaras nem efeitos espaciais nas camadas e&nbsp;de&nbsp;que a&nbsp;imagem não tenha moldura nem tenha sido redimensionada (o&nbsp;tamanho da&nbsp;tela permaneceu exatamente 512×512&nbsp;px).
5. Salve o&nbsp;resultado sem perdas por&nbsp;meio de&nbsp;**File&nbsp;→ Save a&nbsp;Copy** (ou&nbsp;**File&nbsp;→ Export&nbsp;→ Export As**):
   * Formato: **PNG (16&nbsp;bits)** ou&nbsp;**TIFF (16&nbsp;bits, sem compressão ou&nbsp;LZW&nbsp;/ ZIP)**.
   * Se&nbsp;usar *Export As*: desmarque **Convert to&nbsp;sRGB**, caso o&nbsp;perfil já&nbsp;seja sRGB, e&nbsp;deixe a&nbsp;escala rigorosamente em&nbsp;**100%**.
6. Carregue o&nbsp;arquivo salvo no&nbsp;**Aura LUT Converter** e&nbsp;converta-o para&nbsp;**.CUBE** (recomenda-se grade **33×33×33**) ou&nbsp;qualquer outro formato desejado.

> [!WARNING]
> **Não use Save for Web (Legacy):** a&nbsp;exportação antiga *Save for Web* reduz forçadamente a&nbsp;profundidade de&nbsp;cor para&nbsp;**8&nbsp;bits**, o&nbsp;que pode fazer surgir degraus nos degradês suaves da&nbsp;LUT final. Salve sempre Hald CLUT por&nbsp;meio de&nbsp;**File&nbsp;→ Save a&nbsp;Copy** em&nbsp;PNG ou&nbsp;TIFF com&nbsp;profundidade de&nbsp;**16&nbsp;bits**.
