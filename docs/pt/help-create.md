# Criar a&nbsp;sua própria LUT de&nbsp;raiz

Com&nbsp;o&nbsp;**Aura LUT Converter** pode converter a&nbsp;gradação de&nbsp;cor de&nbsp;um&nbsp;editor de&nbsp;fotografia ou&nbsp;programa gráfico num&nbsp;ficheiro 3D&nbsp;LUT universal&nbsp;— mesmo que o&nbsp;próprio programa não permita exportar LUT. Basta que o&nbsp;editor suporte imagens de&nbsp;16&nbsp;bits sem perdas no&nbsp;espaço de&nbsp;cor sRGB (por&nbsp;exemplo, Photoshop, Lightroom Classic, Capture One, Affinity Photo, GIMP, etc.).

## Como funciona

O&nbsp;princípio do&nbsp;**Hald CLUT** é&nbsp;simples: o&nbsp;programa gera uma imagem quadrada de&nbsp;referência que contém milhões de&nbsp;tonalidades de&nbsp;cor. Aplica a&nbsp;sua gradação de&nbsp;cor sobre ela no&nbsp;editor e&nbsp;o&nbsp;**Aura LUT Converter** lê como cada cor mudou, guardando essa transformação numa 3D&nbsp;LUT.

## Instruções passo a&nbsp;passo

1. **Gere uma carta Hald CLUT de&nbsp;referência.**
   No&nbsp;módulo **Gerador Identity Hald CLUT**, selecione o&nbsp;nível de&nbsp;precisão pretendido e&nbsp;clique em&nbsp;**«Gerar e&nbsp;guardar PNG»**:
   * **Level&nbsp;8 (64³ / 512×512&nbsp;px)**&nbsp;— padrão ideal para&nbsp;a&nbsp;maioria das&nbsp;tarefas de&nbsp;fotografia e&nbsp;vídeo.
   * **Level&nbsp;12 (144³ / 1728×1728&nbsp;px)**&nbsp;— precisão aumentada para&nbsp;degradês suaves e&nbsp;material cinematográfico (Log).
   * **OBS CLUT (64³ / 512×512&nbsp;px)**&nbsp;— carta de&nbsp;referência em&nbsp;mosaico se&nbsp;estiver a&nbsp;criar uma LUT para&nbsp;OBS Studio ou&nbsp;XSplit.
2. **Aplique a&nbsp;sua gradação de&nbsp;cor à&nbsp;carta de&nbsp;referência.**
   Abra o&nbsp;PNG transferido no&nbsp;seu editor e&nbsp;aplique os&nbsp;ajustes de&nbsp;cor e&nbsp;contraste pretendidos.
   * Utilize apenas ferramentas globais (curvas, equilíbrio de&nbsp;cor, HSL, saturação, calibração).
   * Desative obrigatoriamente a&nbsp;vinhetagem, o&nbsp;grão, a&nbsp;nitidez, a&nbsp;redução de&nbsp;ruído e&nbsp;as&nbsp;máscaras locais.
   * Guias detalhados por&nbsp;programa: [Lightroom Classic](help-lightroom.md), [Photoshop](help-photoshop.md), [Capture&nbsp;One](help-capture-one.md) e&nbsp;[Affinity&nbsp;Photo](help-affinity.md).
3. **Guarde o&nbsp;ficheiro tratado sem perdas.**
   Exporte a&nbsp;imagem rigorosamente em&nbsp;**PNG (16&nbsp;bits)** ou&nbsp;**TIFF (16&nbsp;bits, sem compressão ou&nbsp;LZW&nbsp;/ ZIP)** no&nbsp;espaço de&nbsp;cor **sRGB**, sem alterar a&nbsp;resolução.
4. **Converta o&nbsp;ficheiro para&nbsp;o&nbsp;formato LUT pretendido.**
   Arraste o&nbsp;PNG/TIFF guardado para&nbsp;o&nbsp;**Conversor em&nbsp;lote**, escolha o&nbsp;formato de&nbsp;saída (por&nbsp;exemplo, **.CUBE**) e&nbsp;o&nbsp;tamanho de&nbsp;grelha (**33×33×33** para&nbsp;a&nbsp;maioria dos&nbsp;programas e&nbsp;câmaras), depois clique em&nbsp;**«Converter e&nbsp;guardar»**.

> [!TIP]
> Logo após carregar a&nbsp;carta Hald CLUT tratada na&nbsp;fila do&nbsp;conversor, clique sobre ela na&nbsp;lista para&nbsp;verificar o&nbsp;resultado na&nbsp;**Pré-visualização LUT** em&nbsp;cartas de&nbsp;teste ou&nbsp;nas suas próprias fotos antes de&nbsp;guardar.
