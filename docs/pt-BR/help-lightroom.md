# Criar LUT a&nbsp;partir de&nbsp;predefinições do&nbsp;Lightroom Classic e&nbsp;Camera Raw

Guia completo sobre as&nbsp;ferramentas do&nbsp;Lightroom Classic ao&nbsp;converter uma predefinição em&nbsp;3D&nbsp;LUT por&nbsp;meio de&nbsp;Hald CLUT. Todas as&nbsp;configurações estão divididas em&nbsp;três grupos conforme a&nbsp;precisão com&nbsp;que a&nbsp;matemática das&nbsp;tabelas LUT as&nbsp;compreende.

> [!IMPORTANT]
> **RAW versus PNG/TIFF:** o&nbsp;Lightroom Classic e&nbsp;o&nbsp;Adobe Camera Raw usam uma matemática diferente do&nbsp;motor de&nbsp;cor para&nbsp;**arquivos RAW** e&nbsp;imagens matriciais (**JPEG, PNG, TIFF**). Ao&nbsp;importar a&nbsp;tabela de&nbsp;referência Hald CLUT (PNG), não estão disponíveis os perfis de&nbsp;câmera (por&nbsp;exemplo, *Adobe Color*, *Camera Vivid* ou&nbsp;perfis DCP de&nbsp;terceiros) e&nbsp;o&nbsp;equilíbrio de&nbsp;branco é&nbsp;recalculado de&nbsp;Kelvin para&nbsp;uma escala relativa `-100…+100`. Devido a&nbsp;essas características técnicas do&nbsp;próprio Lightroom, muitas predefinições RAW não podem ser transferidas para&nbsp;uma LUT com&nbsp;100%&nbsp;de&nbsp;exatidão automaticamente e&nbsp;exigem um&nbsp;pequeno ajuste manual antes da&nbsp;exportação.

## 1. Transferem-se perfeitamente (usar sem medo)

Estas ferramentas atuam estritamente pixel a&nbsp;pixel&nbsp;— alteram a&nbsp;cor e&nbsp;o&nbsp;brilho de&nbsp;um&nbsp;ponto específico sem depender dos pixels vizinhos. São gravadas na&nbsp;LUT com&nbsp;máxima precisão:
* **White Balance (Temperatura e&nbsp;Tonalidade&nbsp;/ Temp&nbsp;&amp;&nbsp;Tint)**&nbsp;— deslocamento linear do&nbsp;equilíbrio de&nbsp;cor (levando em&nbsp;conta a&nbsp;particularidade da&nbsp;conversão de&nbsp;Kelvin, veja abaixo).
* **Exposure (Exposição)**&nbsp;— alteração linear do&nbsp;brilho geral.
* **Saturation (Saturação)**&nbsp;— alteração uniforme da&nbsp;saturação de&nbsp;todas as&nbsp;cores.
* **Tone Curve (Curva de&nbsp;tons)**&nbsp;— tanto a&nbsp;curva geral paramétrica/de pontos (RGB) quanto as&nbsp;curvas por&nbsp;canal (Red, Green, Blue). *A&nbsp;melhor ferramenta para&nbsp;substituir os&nbsp;controles de&nbsp;Sombras e&nbsp;Realces.*
* **HSL&nbsp;/ Color Mixer (Misturador de&nbsp;cores)**&nbsp;— todas as&nbsp;abas: Hue (Matiz), Saturation (Saturação), Luminance (Luminância).
* **Color Grading (Gradação de&nbsp;cor&nbsp;/ Divisão de&nbsp;tons)**&nbsp;— rodas de&nbsp;cor para&nbsp;Shadows, Midtones, Highlights, bem como os&nbsp;controles Blending e&nbsp;Balance.
* **Calibration (Calibração)**&nbsp;— todos os&nbsp;controles na&nbsp;parte inferior (Shadows Tint, Red/Green/Blue Primary Hue e&nbsp;Saturation). Transferem-se perfeitamente e&nbsp;são fundamentais para&nbsp;a&nbsp;maioria das&nbsp;predefinições autorais (certifique-se de&nbsp;que esteja selecionada a&nbsp;versão de&nbsp;processamento atual **Process Version&nbsp;5/6**).
* **Black&nbsp;&amp;&nbsp;White (Misturador P&amp;B)**&nbsp;— conversão para&nbsp;monocromático e&nbsp;ajuste do&nbsp;brilho de&nbsp;cores individuais em&nbsp;P&amp;B.

## 2. Transferem-se com&nbsp;distorções (melhor substituir e&nbsp;zerar)

Estas ferramentas usam algoritmos adaptativos ou&nbsp;não lineares. Ao&nbsp;serem gravadas na&nbsp;grade LUT perdem flexibilidade e&nbsp;começam a&nbsp;«mentir» em&nbsp;fotos reais:
* **Contrast (Contraste)**&nbsp;— usa uma curva adaptativa que ultrapassa o&nbsp;intervalo dinâmico visível.
  *Pelo que substituir:* curvar suavemente a&nbsp;parte inferior e&nbsp;superior na&nbsp;**Tone Curve**.
* **Vibrance (Vibração)**&nbsp;— protege os&nbsp;tons de&nbsp;pele, mas na&nbsp;LUT essa proteção é&nbsp;simplificada, podendo deixar os&nbsp;rostos alaranjados demais.
  *Pelo que substituir:* zerar e&nbsp;aumentar a&nbsp;saturação de&nbsp;cores individuais em&nbsp;**HSL**.
* **Highlights e&nbsp;Shadows (Realces e&nbsp;Sombras)**&nbsp;— no&nbsp;Lightroom atuam localmente (levam em&nbsp;conta o&nbsp;brilho das áreas vizinhas para&nbsp;preservar detalhes). Na&nbsp;LUT funcionam como uma curva brusca, deixando a&nbsp;imagem chapada.
  *Pelo que substituir:* moldar suavemente a&nbsp;parte inferior e&nbsp;superior na&nbsp;**Tone Curve**.
* **Whites e&nbsp;Blacks (Brancos e&nbsp;Pretos)**&nbsp;— trabalham com&nbsp;corte de&nbsp;brilho que, na&nbsp;conversão para&nbsp;LUT, muitas vezes exagera ou&nbsp;afunda o&nbsp;contraste nas bordas.
  *Pelo que substituir:* deslocar os&nbsp;pontos extremos na&nbsp;**Tone Curve**.
* **Profile (Perfil de&nbsp;câmera no&nbsp;topo)**&nbsp;— perfis personalizados ou&nbsp;perfis de&nbsp;câmera (*Camera Standard*, *Vivid*, etc.) contêm LUTs e&nbsp;curvas ocultas embutidas que não são aplicadas à&nbsp;tabela PNG Hald CLUT. Se&nbsp;a&nbsp;predefinição usar um&nbsp;perfil base neutro (**Adobe Standard**&nbsp;/ **Color**)&nbsp;— está tudo certo; se&nbsp;usar um&nbsp;perfil de&nbsp;câmera&nbsp;— ao&nbsp;transferir para&nbsp;PNG o&nbsp;contraste e&nbsp;as&nbsp;tonalidades podem mudar.
* **Temp e&nbsp;Tint em&nbsp;Kelvin (Equilíbrio de&nbsp;branco RAW)**&nbsp;— se&nbsp;a&nbsp;predefinição salvava o&nbsp;equilíbrio de&nbsp;branco em&nbsp;Kelvin absolutos (por&nbsp;exemplo, *As&nbsp;Shot* ou&nbsp;5500&nbsp;K), ao&nbsp;aplicá-la ao&nbsp;PNG o&nbsp;controle **Temp** na&nbsp;escala `-100…+100` pode se&nbsp;deslocar de&nbsp;forma diferente do&nbsp;RAW. Verifique sempre visualmente se&nbsp;o&nbsp;calor da&nbsp;tonalidade na&nbsp;tabela Hald coincide com&nbsp;a&nbsp;foto de&nbsp;referência.

## 3. Não se&nbsp;transferem ou&nbsp;danificam a&nbsp;LUT (desativar obrigatoriamente)

Estas ferramentas analisam pixels vizinhos, a&nbsp;geometria do&nbsp;enquadramento ou&nbsp;aplicam texturas. No&nbsp;degradê suave da&nbsp;tabela Hald criam artefatos digitais e&nbsp;cores parasitas:
* **Texture (Textura)**&nbsp;— microcontraste local (zerar em&nbsp;**0**).
* **Clarity (Claridade)**&nbsp;— contraste local dos&nbsp;meios-tons (zerar em&nbsp;**0**).
* **Dehaze (Desembaçar)**&nbsp;— análise espacial de&nbsp;profundidade e&nbsp;contraste (zerar em&nbsp;**0**).
* **Sharpening (Nitidez) e&nbsp;Noise Reduction (Redução de&nbsp;ruído)**&nbsp;— na&nbsp;aba Detail (zerar tudo em&nbsp;**0**).
* **Vignetting (Vinheta)**&nbsp;— nas abas Lens Corrections e&nbsp;Effects (zerar em&nbsp;**0**).
* **Grain (Granulação)**&nbsp;— adiciona ruído aleatório na&nbsp;tabela Hald, que vira pixels defeituosos na&nbsp;LUT (zerar em&nbsp;**0**).
* **Lens Corrections** (Correção de&nbsp;distorção e&nbsp;aberrações cromáticas)&nbsp;— desmarcar todas as&nbsp;caixas.
* **Máscaras (Masks)**&nbsp;— degradês, pincéis, filtros radiais e&nbsp;principalmente **máscaras de&nbsp;IA** (seleção de&nbsp;céu, assunto, pessoas)&nbsp;— excluir totalmente antes de&nbsp;copiar os&nbsp;ajustes para&nbsp;a&nbsp;Hald.

## Algoritmo rápido de&nbsp;exportação Hald a&nbsp;partir do&nbsp;Lightroom Classic

1. Importe no&nbsp;**Lightroom Classic** a&nbsp;carta de&nbsp;referência **Hald CLUT** (ou&nbsp;**OBS CLUT**) do&nbsp;tamanho necessário, gerada no&nbsp;**Aura LUT Converter**.
2. No&nbsp;módulo **Develop**, certifique-se de&nbsp;que na&nbsp;aba **Basic&nbsp;→ Profile** esteja selecionado o&nbsp;perfil base **Adobe Standard** (ou&nbsp;**Color**).
3. Aplique a&nbsp;predefinição desejada e&nbsp;depois zere as&nbsp;correções espaciais e&nbsp;adaptativas: **Contrast**, **Vibrance**, **Highlights**, **Shadows**, **Whites**, **Blacks**, **Texture**, **Clarity**, **Dehaze**, **Vignetting**, **Grain**, além de&nbsp;excluir todas as&nbsp;máscaras locais e&nbsp;de&nbsp;IA.
4. Para&nbsp;o&nbsp;ajuste fino de&nbsp;cor e&nbsp;contraste use apenas **White Balance**, **Exposure**, **Saturation**, **Tone Curve**, **HSL&nbsp;/ Color Mixer**, **Color Grading**, **Calibration** e&nbsp;**Black&nbsp;&amp;&nbsp;White**.
5. Abra a&nbsp;janela de&nbsp;exportação (**File&nbsp;→ Export**) e&nbsp;confira 4&nbsp;parâmetros obrigatórios:
   * **File Settings&nbsp;→ Image Format:** rigorosamente **PNG** ou&nbsp;**TIFF** (sem compressão ou&nbsp;com compressão **LZW&nbsp;/ ZIP**).
   * **File Settings&nbsp;→ Color Space &amp;&nbsp;Bit Depth:** rigorosamente **sRGB** e&nbsp;**16&nbsp;bits/component**.
   * **Image Sizing&nbsp;→ Resize to&nbsp;Fit:** **desativar** (a&nbsp;caixa deve estar desmarcada para&nbsp;manter a&nbsp;resolução exata da&nbsp;tabela, por&nbsp;exemplo 512×512&nbsp;px).
   * **Output Sharpening&nbsp;→ Sharpen For:** **desativar** (desmarcada a&nbsp;caixa de&nbsp;nitidez de&nbsp;saída).
6. Converta o&nbsp;arquivo obtido para&nbsp;**.CUBE** (ou&nbsp;outro formato desejado) no&nbsp;**Aura LUT Converter**.

> [!TIP]
> **Dica prática para&nbsp;ajuste fino preciso da&nbsp;cor:** o&nbsp;olho humano não vê a&nbsp;cor nos quadradinhos coloridos da&nbsp;Hald CLUT como a&nbsp;matemática a&nbsp;lê. Por&nbsp;isso, é&nbsp;muito mais prático ajustar e&nbsp;afinar a&nbsp;predefinição em&nbsp;uma foto de&nbsp;controle comum importada no&nbsp;Lightroom como **imagem matricial (PNG ou&nbsp;TIFF de&nbsp;16&nbsp;bits em&nbsp;sRGB)** e&nbsp;não RAW. Essa imagem é&nbsp;processada exatamente pelo mesmo motor de&nbsp;cor que a&nbsp;tabela Hald CLUT: ative o&nbsp;modo de&nbsp;comparação com&nbsp;referência (**Reference View**, tecla <kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>R</kbd>), ajuste as&nbsp;curvas e&nbsp;tonalidades no&nbsp;PNG/TIFF de&nbsp;controle até coincidirem totalmente com&nbsp;a&nbsp;predefinição RAW original e&nbsp;depois copie simplesmente os&nbsp;ajustes prontos (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> no&nbsp;Windows ou&nbsp;<kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> no&nbsp;macOS) para&nbsp;a&nbsp;carta Hald CLUT de&nbsp;referência.
