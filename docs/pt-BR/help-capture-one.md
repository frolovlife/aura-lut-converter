# Criar LUT a&nbsp;partir de&nbsp;estilos e&nbsp;ajustes do&nbsp;Capture One

O&nbsp;**Capture&nbsp;One** é&nbsp;conhecido pelo seu motor de&nbsp;cor e&nbsp;pelo flexível editor de&nbsp;cor (*Color Editor*), mas não dispõe de&nbsp;exportação nativa para&nbsp;**.CUBE**. Com&nbsp;o&nbsp;**Hald CLUT** você pode transferir seus estilos e&nbsp;gradação de&nbsp;cor do&nbsp;Capture&nbsp;One para&nbsp;uma 3D&nbsp;LUT completa.

> [!NOTE]
> O **Aura LUT Converter** oferece suporte à importação direta de pacotes de estilos **.COSTYLEPACK** e perfis de cor **.ICC** / **.ICM**. Se você já tem um arquivo de estilo ou perfil pronto, basta arrastá-lo para o conversor. O guia abaixo é útil quando você precisa transformar em LUT uma correção de cor manual ou uma combinação de ajustes diretamente de um projeto ativo do Capture One.

> [!IMPORTANT]
> **Particularidades do&nbsp;motor de&nbsp;cor do&nbsp;Capture&nbsp;One:** assim como no&nbsp;Lightroom, os&nbsp;arquivos RAW no&nbsp;Capture&nbsp;One utilizam o&nbsp;**perfil ICC de&nbsp;entrada da&nbsp;câmera** e&nbsp;uma curva tonal de&nbsp;base (*Film Standard*, *Film Extra Shadow*, etc.), ao&nbsp;passo que um&nbsp;PNG importado com&nbsp;a&nbsp;tabela Hald CLUT é&nbsp;processado como uma imagem sRGB pronta. Além disso, o&nbsp;Capture&nbsp;One constrói a&nbsp;pré-visualização com&nbsp;base na&nbsp;receita de&nbsp;processamento ativa (**Proof Profile**)&nbsp;— por&nbsp;isso, antes de&nbsp;começar, ative obrigatoriamente a&nbsp;pré-visualização do&nbsp;perfil **sRGB**.

## 1. Transferem-se perfeitamente (usar sem medo)

Estas ferramentas funcionam estritamente pixel a&nbsp;pixel sem analisar áreas vizinhas e&nbsp;são gravadas no&nbsp;Hald CLUT com&nbsp;máxima precisão:
* **White Balance (Equilíbrio de&nbsp;branco)**&nbsp;— controles *Kelvin* e&nbsp;*Tint* (em&nbsp;um&nbsp;arquivo PNG atuam como deslocamento linear do&nbsp;equilíbrio de&nbsp;cor).
* **Exposure, Brightness, Saturation (Exposição, Brilho, Saturação)**&nbsp;— alteração global do&nbsp;brilho e&nbsp;da&nbsp;saturação.
* **Levels (Níveis)**&nbsp;— tanto o&nbsp;canal geral *RGB* quanto os&nbsp;níveis por&nbsp;canal (*Red*, *Green*, *Blue*).
* **Curve (Curvas: RGB e&nbsp;Luma)**&nbsp;— transfere-se tanto a&nbsp;*curva RGB* clássica (que aumenta simultaneamente a&nbsp;saturação) quanto a&nbsp;exclusiva **curva Luma** (altera apenas o&nbsp;brilho sem distorcer as&nbsp;tonalidades).
* **Color Editor (Editor de&nbsp;cor: Basic, Advanced, Skin Tone)**&nbsp;— a&nbsp;ferramenta principal do&nbsp;Capture&nbsp;One: os&nbsp;deslocamentos de&nbsp;*Hue*, *Saturation*, *Lightness* e&nbsp;a&nbsp;uniformização dos&nbsp;tons de&nbsp;pele (*Uniformity*) transferem-se para&nbsp;a&nbsp;LUT praticamente sem perdas.
* **Color Balance (Equilíbrio de&nbsp;cor)**&nbsp;— rodas de&nbsp;cor e&nbsp;controles de&nbsp;brilho para&nbsp;*Shadow*, *Midtone*, *Highlight*, bem como o&nbsp;geral *Master*.
* **Black&nbsp;&amp;&nbsp;White (Preto e&nbsp;branco)**&nbsp;— conversão para&nbsp;monocromático e&nbsp;misturador de&nbsp;canais de&nbsp;cor.

## 2. Transferem-se com&nbsp;distorções (melhor substituir e&nbsp;zerar)

Estas ferramentas usam algoritmos adaptativos e&nbsp;dependência do&nbsp;perfil de&nbsp;entrada:
* **Contrast (Contraste)**&nbsp;— usa uma curva em&nbsp;S não linear dependente do&nbsp;perfil de&nbsp;base.
  *Pelo que substituir:* zerar e&nbsp;construir o&nbsp;contraste em&nbsp;**Curve** (*RGB* ou&nbsp;*Luma*).
* **High Dynamic Range (HDR: Highlight, Shadow, White, Black)**&nbsp;— no&nbsp;Capture&nbsp;One atua localmente levando em&nbsp;conta os&nbsp;pixels vizinhos. Na&nbsp;LUT transforma-se em&nbsp;uma curva brusca e&nbsp;deixa a&nbsp;imagem chapada.
  *Pelo que substituir:* zerar todos os&nbsp;4&nbsp;controles e&nbsp;curvar suavemente as&nbsp;extremidades em&nbsp;**Curve** ou&nbsp;**Levels**.
* **Base Characteristics (Características de&nbsp;base: ICC Profile e&nbsp;Curve)**&nbsp;— em&nbsp;uma imagem RAW, a&nbsp;curva *Film Standard* já&nbsp;adiciona um&nbsp;contraste de&nbsp;base notório, ao&nbsp;passo que na&nbsp;tabela PNG é&nbsp;usado um&nbsp;perfil sRGB linear. Se&nbsp;o&nbsp;seu estilo foi criado para&nbsp;*Film Standard*, após aplicar o&nbsp;estilo ao&nbsp;Hald CLUT adicione uma ligeira curva em&nbsp;S em&nbsp;**Curve**.

## 3. Não se&nbsp;transferem ou&nbsp;danificam a&nbsp;LUT (desativar obrigatoriamente)

Filtros espaciais e&nbsp;efeitos de&nbsp;textura geram artefatos de&nbsp;cor e&nbsp;ruído ao&nbsp;atingirem a&nbsp;tabela Hald CLUT:
* **Clarity e&nbsp;Structure (Claridade e&nbsp;Estrutura)**&nbsp;— com&nbsp;qualquer método (*Natural*, *Punch*, *Neutral*, *Classic*) desligar em&nbsp;**0**.
* **Dehaze (Desembaçar)**&nbsp;— desligar em&nbsp;**0**.
* **Sharpening e&nbsp;Noise Reduction (Nitidez e&nbsp;Redução de&nbsp;ruído)**&nbsp;— na&nbsp;aba *Details* colocar em&nbsp;**0**.
* **Film Grain (Granulação de&nbsp;filme)**&nbsp;— desligar (*Impact* em&nbsp;**0**).
* **Vignetting e&nbsp;Lens Correction (Vinheta e&nbsp;Correção de&nbsp;lente)**&nbsp;— desativar vinheta, distorção e&nbsp;aberrações cromáticas.
* **Layers (Camadas com&nbsp;máscaras)**&nbsp;— excluir todas as&nbsp;camadas de&nbsp;ajuste com&nbsp;máscaras, degradês e&nbsp;máscaras de&nbsp;luminosidade.
* **Máscaras de&nbsp;seleção no&nbsp;Color Editor**&nbsp;— antes de&nbsp;exportar certifique-se de&nbsp;que esteja desmarcada a&nbsp;opção **View Selected Color Range** (caso contrário, a&nbsp;tabela será exportada em&nbsp;preto e&nbsp;branco com&nbsp;a&nbsp;cor destacada!).

## Algoritmo passo a&nbsp;passo de&nbsp;exportação Hald a&nbsp;partir do&nbsp;Capture One

1. Gere no&nbsp;**Aura LUT Converter** uma carta de&nbsp;referência (**Identity Hald CLUT**&nbsp;— idealmente **Level&nbsp;8&nbsp;— 512×512&nbsp;px** ou&nbsp;**OBS CLUT**, se&nbsp;você estiver criando uma LUT para&nbsp;transmissões).
2. Importe o&nbsp;arquivo para&nbsp;um&nbsp;catálogo ou&nbsp;sessão do&nbsp;**Capture&nbsp;One** e&nbsp;ative a&nbsp;pré-visualização do&nbsp;perfil sRGB: **View&nbsp;→ Proof Profile&nbsp;→ sRGB IEC61966-2.1**.
3. Aplique o&nbsp;estilo ou&nbsp;ajustes pretendidos e&nbsp;depois zere as&nbsp;ferramentas proibidas: **Contrast**, **HDR** (*Highlight*, *Shadow*, *White*, *Black*), **Clarity**, **Structure**, **Dehaze**, **Sharpening**, **Noise Reduction**, **Film Grain**, **Vignetting** e&nbsp;exclua todas as&nbsp;camadas com&nbsp;máscaras.
4. Para&nbsp;o&nbsp;ajuste fino de&nbsp;cor e&nbsp;contraste use apenas **White Balance**, **Exposure**, **Brightness**, **Saturation**, **Levels**, **Curve**, **Color Editor** e&nbsp;**Color Balance**.
5. Configure uma receita de&nbsp;exportação (**Export / Process Recipe**) com&nbsp;parâmetros rigorosos:
   * **Format:** **PNG** ou&nbsp;**TIFF** (sem compressão ou&nbsp;**ZIP / LZW**).
   * **Bit Depth:** **16&nbsp;bits** (*16&nbsp;bit*).
   * **ICC Profile:** **sRGB IEC61966-2.1**.
   * **Scale:** **Fixed&nbsp;— 100%** (o&nbsp;tamanho do&nbsp;arquivo de&nbsp;saída deve permanecer exatamente 512×512&nbsp;px).
   * **Adjustments / Sharpening:** **No Output Sharpening** (nitidez de&nbsp;saída totalmente desativada).
6. Adicione o&nbsp;arquivo exportado no&nbsp;módulo **Conversor** do&nbsp;**Aura LUT Converter** e&nbsp;converta-o para&nbsp;**.CUBE** (recomenda-se grade **33×33×33**) ou&nbsp;para&nbsp;outro formato pretendido.

> [!TIP]
> **Ajuste prático do&nbsp;estilo antes de&nbsp;exportar:** assim como no&nbsp;Lightroom, ajustar um&nbsp;estilo nos quadradinhos coloridos da&nbsp;Hald CLUT é&nbsp;pouco prático. Importe no&nbsp;Capture&nbsp;One uma foto de&nbsp;controlo em&nbsp;**PNG ou&nbsp;TIFF de&nbsp;16&nbsp;bits em&nbsp;sRGB**, ative o&nbsp;modo de&nbsp;comparação (**Before / After**, tecla <kbd>Y</kbd>), ajuste nessa foto as&nbsp;curvas e&nbsp;o&nbsp;*Color Editor* até coincidirem com&nbsp;o&nbsp;estilo RAW original e&nbsp;depois transfira os&nbsp;ajustes para&nbsp;a&nbsp;Hald CLUT de&nbsp;referência através de&nbsp;**Copy Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>C</kbd>) e&nbsp;**Apply Adjustments** (<kbd>Ctrl</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>&nbsp;/ <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>Shift</kbd>&nbsp;+&nbsp;<kbd>V</kbd>).
