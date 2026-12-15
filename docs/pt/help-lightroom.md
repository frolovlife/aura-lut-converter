# Criar LUT a&nbsp;partir de&nbsp;predefinições do&nbsp;Lightroom Classic e&nbsp;Camera Raw

Guia completo sobre as&nbsp;ferramentas do&nbsp;Lightroom Classic ao&nbsp;converter uma predefinição em&nbsp;3D&nbsp;LUT através de&nbsp;Hald CLUT. Todas as&nbsp;definições estão divididas em&nbsp;três grupos consoante a&nbsp;precisão com&nbsp;que a&nbsp;matemática das&nbsp;tabelas LUT as&nbsp;compreende.

> [!IMPORTANT]
> **RAW versus PNG/TIFF:** o&nbsp;Lightroom Classic e&nbsp;o&nbsp;Adobe Camera Raw utilizam uma matemática diferente do&nbsp;motor de&nbsp;cor para&nbsp;**ficheiros RAW** e&nbsp;imagens matriciais (**JPEG, PNG, TIFF**). Ao&nbsp;importar a&nbsp;tabela de&nbsp;referência Hald CLUT (PNG), não estão disponíveis os perfis de&nbsp;câmara (por&nbsp;exemplo, *Adobe Color*, *Camera Vivid* ou&nbsp;perfis DCP de&nbsp;terceiros) e&nbsp;o&nbsp;equilíbrio de&nbsp;brancos é&nbsp;recalculado de&nbsp;Kelvin para&nbsp;uma escala relativa `-100…+100`. Devido a&nbsp;estas características técnicas do&nbsp;próprio Lightroom, muitas predefinições RAW não podem ser transferidas para&nbsp;uma LUT com&nbsp;100&nbsp;% de&nbsp;exatidão automaticamente e&nbsp;requerem um&nbsp;ligeiro ajuste manual antes da&nbsp;exportação.

## 1. Transferem-se perfeitamente (utilizar sem receio)

Estas ferramentas atuam estritamente píxel a&nbsp;píxel&nbsp;— alteram a&nbsp;cor e&nbsp;o&nbsp;brilho de&nbsp;um ponto específico sem depender dos píxeis vizinhos. São gravadas na&nbsp;LUT com&nbsp;a&nbsp;máxima precisão:
* **White Balance (Temperatura e&nbsp;Tonalidade&nbsp;/ Temp&nbsp;&amp;&nbsp;Tint)**&nbsp;— desvio linear do&nbsp;equilíbrio de&nbsp;cor (tendo em&nbsp;conta a&nbsp;particularidade da&nbsp;conversão de&nbsp;Kelvin, ver abaixo).
* **Exposure (Exposição)**&nbsp;— alteração linear do&nbsp;brilho geral.
* **Saturation (Saturação)**&nbsp;— alteração uniforme da&nbsp;saturação de&nbsp;todas as&nbsp;cores.
* **Tone Curve (Curva de&nbsp;tons)**&nbsp;— tanto a&nbsp;curva geral paramétrica/de pontos (RGB) como as&nbsp;curvas por&nbsp;canal (Red, Green, Blue). *A&nbsp;melhor ferramenta para&nbsp;substituir os&nbsp;controlos de&nbsp;Sombras e&nbsp;Realces.*
* **HSL&nbsp;/ Color Mixer (Misturador de&nbsp;cores)**&nbsp;— todos os&nbsp;separadores: Hue (Matiz), Saturation (Saturação), Luminance (Luminância).
* **Color Grading (Gradação de&nbsp;cor&nbsp;/ Divisão de&nbsp;tons)**&nbsp;— rodas de&nbsp;cor para&nbsp;Shadows, Midtones, Highlights, bem como os&nbsp;controlos Blending e&nbsp;Balance.
* **Calibration (Calibração)**&nbsp;— todos os&nbsp;controlos na&nbsp;parte inferior (Shadows Tint, Red/Green/Blue Primary Hue e&nbsp;Saturation). Transferem-se perfeitamente e&nbsp;são cruciais para&nbsp;a&nbsp;maioria das&nbsp;predefinições de&nbsp;autor (certifique-se de&nbsp;que está selecionada a&nbsp;versão de&nbsp;processamento atual **Process Version&nbsp;5/6**).
* **Black&nbsp;&amp;&nbsp;White (Misturador P&amp;B)**&nbsp;— conversão para&nbsp;monocromático e&nbsp;ajuste do&nbsp;brilho de&nbsp;cores individuais em&nbsp;P&amp;B.

## 2. Transferem-se com&nbsp;distorções (melhor substituir e&nbsp;repor a&nbsp;zero)

Estas ferramentas utilizam algoritmos adaptativos ou&nbsp;não lineares. Ao&nbsp;serem gravadas na&nbsp;grelha LUT perdem flexibilidade e&nbsp;começam a&nbsp;«mentir» em&nbsp;fotografias reais:
* **Contrast (Contraste)**&nbsp;— utiliza uma curva adaptativa que ultrapassa o&nbsp;intervalo dinâmico visível.
  *Pelo que substituir:* curvar suavemente a&nbsp;parte inferior e&nbsp;superior na&nbsp;**Tone Curve**.
* **Vibrance (Vibração)**&nbsp;— protege os&nbsp;tons de&nbsp;pele, mas na&nbsp;LUT essa proteção é&nbsp;simplificada, podendo tornar os&nbsp;rostos demasiado alaranjados.
  *Pelo que substituir:* repor a&nbsp;0&nbsp;e&nbsp;aumentar a&nbsp;saturação de&nbsp;cores individuais em&nbsp;**HSL**.
* **Highlights e&nbsp;Shadows (Realces e&nbsp;Sombras)**&nbsp;— no&nbsp;Lightroom atuam localmente (têm em&nbsp;conta o&nbsp;brilho das áreas vizinhas para&nbsp;preservar detalhes). Na&nbsp;LUT funcionam como uma curva brusca, tornando a&nbsp;imagem plana.
  *Pelo que substituir:* moldar suavemente a&nbsp;parte inferior e&nbsp;superior na&nbsp;**Tone Curve**.
* **Whites e&nbsp;Blacks (Brancos e&nbsp;Pretos)**&nbsp;— trabalham com&nbsp;corte de&nbsp;brilho que, na&nbsp;conversão para&nbsp;LUT, muitas vezes exagera ou&nbsp;afunda o&nbsp;contraste nos limites.
  *Pelo que substituir:* deslocar os&nbsp;pontos extremos na&nbsp;**Tone Curve**.
* **Profile (Perfil de&nbsp;câmara no&nbsp;topo)**&nbsp;— perfis personalizados ou&nbsp;perfis de&nbsp;câmara (*Camera Standard*, *Vivid*, etc.) contêm LUT e&nbsp;curvas ocultas incorporadas que não são aplicadas à&nbsp;tabela PNG Hald CLUT. Se&nbsp;a&nbsp;predefinição usar um&nbsp;perfil base neutro (**Adobe Standard**&nbsp;/ **Color**)&nbsp;— está tudo bem; se&nbsp;usar um&nbsp;perfil de&nbsp;câmara&nbsp;— ao&nbsp;transferir para&nbsp;PNG podem alterar-se o&nbsp;contraste e&nbsp;as&nbsp;tonalidades.
* **Temp e&nbsp;Tint em&nbsp;Kelvin (Equilíbrio de&nbsp;brancos RAW)**&nbsp;— se&nbsp;a&nbsp;predefinição guardava o&nbsp;equilíbrio de&nbsp;brancos em&nbsp;Kelvin absolutos (por&nbsp;exemplo, *As&nbsp;Shot* ou&nbsp;5500&nbsp;K), ao&nbsp;aplicá-la ao&nbsp;PNG o&nbsp;controlo **Temp** na&nbsp;escala `-100…+100` pode deslocar-se de&nbsp;forma diferente do&nbsp;RAW. Verifique sempre visualmente se&nbsp;o&nbsp;calor da&nbsp;tonalidade na&nbsp;tabela Hald coincide com&nbsp;a&nbsp;foto de&nbsp;referência.

## 3. Não se&nbsp;transferem ou&nbsp;danificam a&nbsp;LUT (desativar obrigatoriamente)

Estas ferramentas analisam píxeis vizinhos, a&nbsp;geometria do&nbsp;enquadramento ou&nbsp;aplicam texturas. No&nbsp;degradê suave da&nbsp;tabela Hald criam artefactos digitais e&nbsp;cores parasitas:
* **Texture (Textura)**&nbsp;— microcontraste local (repor a&nbsp;**0**).
* **Clarity (Claridade)**&nbsp;— contraste local dos&nbsp;meios-tons (repor a&nbsp;**0**).
* **Dehaze (Desembaçar)**&nbsp;— análise espacial de&nbsp;profundidade e&nbsp;contraste (repor a&nbsp;**0**).
* **Sharpening (Nitidez) e&nbsp;Noise Reduction (Redução de&nbsp;ruído)**&nbsp;— no&nbsp;separador Detail (repor tudo a&nbsp;**0**).
* **Vignetting (Vinhetagem)**&nbsp;— nos separadores Lens Corrections e&nbsp;Effects (repor a&nbsp;**0**).
* **Grain (Grão)**&nbsp;— adiciona ruído aleatório na&nbsp;tabela Hald, que se&nbsp;transforma em&nbsp;píxeis defeituosos na&nbsp;LUT (repor a&nbsp;**0**).
* **Lens Corrections** (Correção de&nbsp;distorção e&nbsp;aberrações cromáticas)&nbsp;— desmarcar todas as&nbsp;caixas.
* **Máscaras (Masks)**&nbsp;— degradês, pincéis, filtros radiais e&nbsp;especialmente **máscaras IA** (seleção de&nbsp;céu, sujeito, pessoas)&nbsp;— eliminar totalmente antes de&nbsp;copiar os&nbsp;ajustes para&nbsp;a&nbsp;Hald.

## Algoritmo rápido de&nbsp;exportação Hald a&nbsp;partir do&nbsp;Lightroom Classic

1. Importe no&nbsp;**Lightroom Classic** a&nbsp;carta de&nbsp;referência **Hald CLUT** (ou&nbsp;**OBS CLUT**) do&nbsp;tamanho necessário, gerada no&nbsp;**Aura LUT Converter**.
2. No&nbsp;módulo **Develop**, certifique-se de&nbsp;que no&nbsp;separador **Basic&nbsp;→ Profile** está selecionado o&nbsp;perfil base **Adobe Standard** (ou&nbsp;**Color**).
3. Aplique a&nbsp;predefinição pretendida e&nbsp;depois reponha a&nbsp;zero as&nbsp;correções espaciais e&nbsp;adaptativas: **Contrast**, **Vibrance**, **Highlights**, **Shadows**, **Whites**, **Blacks**, **Texture**, **Clarity**, **Dehaze**, **Vignetting**, **Grain**, bem como elimine todas as&nbsp;máscaras locais e&nbsp;de&nbsp;IA.
4. Para&nbsp;o&nbsp;ajuste fino de&nbsp;cor e&nbsp;contraste utilize apenas **White Balance**, **Exposure**, **Saturation**, **Tone Curve**, **HSL&nbsp;/ Color Mixer**, **Color Grading**, **Calibration** e&nbsp;**Black&nbsp;&amp;&nbsp;White**.
5. Abra a&nbsp;janela de&nbsp;exportação (**File&nbsp;→ Export**) e&nbsp;verifique 4&nbsp;parâmetros obrigatórios:
   * **File Settings&nbsp;→ Image Format:** rigorosamente **PNG** ou&nbsp;**TIFF** (sem compressão ou&nbsp;com compressão **LZW&nbsp;/ ZIP**).
   * **File Settings&nbsp;→ Color Space &amp;&nbsp;Bit Depth:** rigorosamente **sRGB** e&nbsp;**16&nbsp;bits/component**.
   * **Image Sizing&nbsp;→ Resize to&nbsp;Fit:** **desativar** (a&nbsp;caixa deve estar desmarcada para&nbsp;manter a&nbsp;resolução exata da&nbsp;tabela, por&nbsp;exemplo 512×512&nbsp;px).
   * **Output Sharpening&nbsp;→ Sharpen For:** **desativar** (desmarcada a&nbsp;caixa de&nbsp;nitidez de&nbsp;saída).
6. Converta o&nbsp;ficheiro obtido para&nbsp;**.CUBE** (ou&nbsp;outro formato pretendido) no&nbsp;**Aura LUT Converter**.

> [!TIP]
> **Dica prática para&nbsp;ajuste fino preciso da&nbsp;cor:** o&nbsp;olho humano não vê a&nbsp;cor nos quadradinhos coloridos da&nbsp;Hald CLUT como a&nbsp;matemática a&nbsp;lê. Por&nbsp;isso, é&nbsp;muito mais cómodo ajustar e&nbsp;afinar a&nbsp;predefinição numa fotografia de&nbsp;controlo comum importada no&nbsp;Lightroom como **imagem matricial (PNG ou&nbsp;TIFF de&nbsp;16&nbsp;bits em&nbsp;sRGB)** e&nbsp;não RAW. Esta imagem é&nbsp;processada exatamente pelo mesmo motor de&nbsp;cor que a&nbsp;tabela Hald CLUT: ative o&nbsp;modo de&nbsp;comparação com&nbsp;referência (**Reference View**, tecla <kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>R</kbd>), ajuste as&nbsp;curvas e&nbsp;tonalidades no&nbsp;PNG/TIFF de&nbsp;controlo até coincidirem totalmente com&nbsp;a&nbsp;predefinição RAW original e&nbsp;depois copie simplesmente os&nbsp;ajustes prontos (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> no&nbsp;Windows ou&nbsp;<kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;→ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd> no&nbsp;macOS) para&nbsp;a&nbsp;carta Hald CLUT de&nbsp;referência.
