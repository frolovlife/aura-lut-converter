# Criar sua própria LUT do&nbsp;zero

Com&nbsp;o&nbsp;**Aura LUT Converter** você pode transformar a&nbsp;gradação de&nbsp;cor de&nbsp;um&nbsp;editor de&nbsp;fotos ou&nbsp;programa gráfico em&nbsp;um&nbsp;arquivo 3D&nbsp;LUT universal&nbsp;— mesmo que o&nbsp;próprio programa não saiba exportar LUT. Basta que o&nbsp;editor suporte imagens de&nbsp;16&nbsp;bits sem perdas no&nbsp;espaço de&nbsp;cor sRGB (por&nbsp;exemplo, Photoshop, Lightroom Classic, Capture One, Affinity Photo, GIMP, etc.).

## Como funciona

O&nbsp;princípio do&nbsp;**Hald CLUT** é&nbsp;simples: o&nbsp;programa gera uma imagem quadrada de&nbsp;referência contendo milhões de&nbsp;tonalidades de&nbsp;cor. Você aplica sua gradação de&nbsp;cor sobre ela no&nbsp;editor e&nbsp;o&nbsp;**Aura LUT Converter** lê como cada cor mudou, salvando essa transformação em&nbsp;uma 3D&nbsp;LUT.

## Instruções passo a&nbsp;passo

1. **Gere uma carta Hald CLUT de&nbsp;referência.**
   No&nbsp;módulo **Gerador Identity Hald CLUT**, selecione o&nbsp;nível de&nbsp;precisão desejado e&nbsp;clique em&nbsp;**«Gerar e&nbsp;salvar PNG»**:
   * **Level&nbsp;8 (64³ / 512×512&nbsp;px)**&nbsp;— padrão ideal para&nbsp;a&nbsp;maioria das&nbsp;tarefas de&nbsp;foto e&nbsp;vídeo.
   * **Level&nbsp;12 (144³ / 1728×1728&nbsp;px)**&nbsp;— precisão aumentada para&nbsp;degradês complexos e&nbsp;material cinematográfico (Log).
   * **OBS CLUT (64³ / 512×512&nbsp;px)**&nbsp;— carta de&nbsp;referência em&nbsp;mosaico se&nbsp;você estiver criando uma LUT para&nbsp;OBS Studio ou&nbsp;XSplit.
2. **Aplique sua gradação de&nbsp;cor à&nbsp;carta de&nbsp;referência.**
   Abra o&nbsp;PNG baixado no&nbsp;seu editor e&nbsp;aplique os&nbsp;ajustes de&nbsp;cor e&nbsp;contraste desejados.
   * Use apenas ferramentas globais (curvas, equilíbrio de&nbsp;cor, HSL, saturação, calibração).
   * Desative obrigatoriamente vinheta, granulação, nitidez, redução de&nbsp;ruído e&nbsp;máscaras locais.
   * Guias detalhados por&nbsp;programa: [Lightroom Classic](help-lightroom.md), [Photoshop](help-photoshop.md), [Capture&nbsp;One](help-capture-one.md) e&nbsp;[Affinity&nbsp;Photo](help-affinity.md).
3. **Salve o&nbsp;arquivo tratado sem perdas.**
   Exporte a&nbsp;imagem rigorosamente em&nbsp;**PNG (16&nbsp;bits)** ou&nbsp;**TIFF (16&nbsp;bits, sem compressão ou&nbsp;LZW&nbsp;/ ZIP)** no&nbsp;espaço de&nbsp;cor **sRGB**, sem alterar a&nbsp;resolução.
4. **Converta o&nbsp;arquivo para&nbsp;o&nbsp;formato LUT desejado.**
   Arraste o&nbsp;PNG/TIFF salvo para&nbsp;o&nbsp;**Conversor em&nbsp;lote**, escolha o&nbsp;formato de&nbsp;saída (por&nbsp;exemplo, **.CUBE**) e&nbsp;o&nbsp;tamanho de&nbsp;grade (**33×33×33** para&nbsp;a&nbsp;maioria dos&nbsp;programas e&nbsp;câmeras), depois clique em&nbsp;**«Converter e&nbsp;salvar»**.

> [!TIP]
> Logo após carregar a&nbsp;carta Hald CLUT tratada na&nbsp;fila do&nbsp;conversor, clique sobre ela na&nbsp;lista para&nbsp;conferir o&nbsp;resultado na&nbsp;**Pré-visualização LUT** em&nbsp;cartas de&nbsp;teste ou&nbsp;nas suas próprias fotos antes de&nbsp;salvar.
