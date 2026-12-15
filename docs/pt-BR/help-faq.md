# Perguntas frequentes (FAQ)

<details>
<summary>Minhas fotos e&nbsp;LUTs são enviadas para&nbsp;algum servidor?</summary>

Não. Todo o&nbsp;processamento, geração de&nbsp;tabelas, renderização de&nbsp;pré-visualização e&nbsp;criação de&nbsp;arquivos ZIP ocorrem exclusivamente na&nbsp;memória operacional do&nbsp;seu navegador. Seus arquivos e&nbsp;predefinições autorais nunca saem do&nbsp;seu computador.
</details>

<details>
<summary>Qual nível Hald CLUT e&nbsp;tamanho de&nbsp;LUT de&nbsp;saída escolher?</summary>

Para&nbsp;a&nbsp;grande maioria das&nbsp;tarefas de&nbsp;processamento de&nbsp;foto e&nbsp;vídeo é&nbsp;ideal gerar uma referência **Level&nbsp;8 (512×512&nbsp;px)** e, na&nbsp;conversão, escolher a&nbsp;grade **33×33×33**. Se&nbsp;você trabalhar com&nbsp;degradês suaves de&nbsp;céu ou&nbsp;material logarítmico (Log) em&nbsp;projetos cinematográficos, use **Level&nbsp;12** ou&nbsp;**Level&nbsp;16** e&nbsp;a&nbsp;grade de&nbsp;saída **65×65×65**.
</details>

<details>
<summary>Por que usar PNG de&nbsp;16&nbsp;bits em&nbsp;vez de&nbsp;PNG de&nbsp;8&nbsp;bits comum ou&nbsp;JPEG para&nbsp;Hald CLUT?</summary>

Uma imagem de&nbsp;8&nbsp;bits armazena apenas 256&nbsp;níveis de&nbsp;brilho por&nbsp;canal&nbsp;— ao&nbsp;criar uma LUT densa (**Level&nbsp;8** e&nbsp;superior) isso não basta, fazendo surgir degraus (banding) nas transições suaves do&nbsp;céu e&nbsp;da&nbsp;pele. Também é&nbsp;terminantemente desaconselhado salvar Hald CLUT no&nbsp;formato **JPEG**, pois a&nbsp;compressão com&nbsp;perdas distorce os&nbsp;valores exatos dos&nbsp;pixels e&nbsp;destrói o&nbsp;cubo de&nbsp;cor. Use apenas **PNG ou&nbsp;TIFF de&nbsp;16&nbsp;bits sem perdas**.
</details>

<details>
<summary>Por que surgiu um&nbsp;aviso de&nbsp;vinheta, ruído ou&nbsp;nitidez ao&nbsp;carregar Hald CLUT?</summary>

Uma 3D&nbsp;LUT guarda apenas a&nbsp;transformação global de&nbsp;cor («qual cor entra&nbsp;→ qual cor sai») e&nbsp;fisicamente não consegue reproduzir efeitos locais&nbsp;— vinheta, granulação de&nbsp;filme, aumento de&nbsp;nitidez, Texture, Clarity ou&nbsp;Dehaze. Se&nbsp;esses controles não tiverem sido desativados no&nbsp;Lightroom, Camera Raw ou&nbsp;Capture One antes de&nbsp;exportar a&nbsp;tabela Hald, eles vão virar manchas de&nbsp;cor aleatórias e&nbsp;artefatos. O&nbsp;conversor avisa sobre isso antes de&nbsp;iniciar o&nbsp;trabalho.
</details>

<details>
<summary>Por que a&nbsp;verificação de&nbsp;defeitos às&nbsp;vezes falha?</summary>

Ao&nbsp;salvar novamente arquivos **.CUBE** ou&nbsp;**.3DL** já&nbsp;existentes com&nbsp;uma alteração acentuada da&nbsp;densidade da&nbsp;grade (por&nbsp;exemplo, de&nbsp;**17³** para&nbsp;**65³**) ou&nbsp;com curvas artísticas de&nbsp;contraste extremo, a&nbsp;interpolação matemática pode parecer ao&nbsp;algoritmo microcontraste ou&nbsp;granulação. Ainda assim, na&nbsp;grande maioria dos&nbsp;casos ela funciona muito bem e&nbsp;o&nbsp;algoritmo é&nbsp;aprimorado continuamente.
</details>

<details>
<summary>Por que meu arquivo .VLT foi renomeado para&nbsp;um&nbsp;nome curto de&nbsp;8&nbsp;caracteres e&nbsp;recebeu uma grade 17³?</summary>

O&nbsp;tamanho compacto do&nbsp;cubo **17³** e&nbsp;os nomes curtos do&nbsp;padrão **8.3** (até 8&nbsp;caracteres latinos sem espaços)&nbsp;— são requisitos técnicos das&nbsp;câmeras mais antigas das&nbsp;séries **Panasonic VariCam e&nbsp;Lumix**, que ainda são amplamente usadas em&nbsp;filmagens. Para&nbsp;que o&nbsp;arquivo seja reconhecido com&nbsp;garantia pelo firmware dessas câmeras a&nbsp;partir do&nbsp;cartão de&nbsp;memória, o&nbsp;conversor adapta automaticamente o&nbsp;nome e&nbsp;a&nbsp;densidade da&nbsp;grade a&nbsp;esse padrão.
</details>

<details>
<summary>Por que alguns arquivos são pulados com&nbsp;o&nbsp;status «Já é&nbsp;.CUBE 33³»?</summary>

Se&nbsp;o&nbsp;arquivo de&nbsp;entrada já&nbsp;tiver exatamente o&nbsp;mesmo formato e&nbsp;tamanho de&nbsp;grade selecionados na&nbsp;saída (por&nbsp;exemplo, se&nbsp;você estiver convertendo **.CUBE 33³** para&nbsp;**.CUBE 33³**), o&nbsp;conversor o&nbsp;pula para&nbsp;não regravar à&nbsp;toa um&nbsp;arquivo idêntico. Se&nbsp;precisar salvar novamente a&nbsp;tabela em&nbsp;outro formato ou&nbsp;alterar a&nbsp;densidade do&nbsp;cubo, selecione o&nbsp;formato ou&nbsp;tamanho de&nbsp;grade correspondente.
</details>

<details>
<summary>Por que as&nbsp;cores na&nbsp;pré-visualização podem diferir ligeiramente do&nbsp;meu editor de&nbsp;vídeo ou&nbsp;player?</summary>

A&nbsp;exibição é&nbsp;influenciada pela gama de&nbsp;cores do&nbsp;seu monitor (**sRGB** ou&nbsp;**Display P3**&nbsp;— alternável no&nbsp;cabeçalho do&nbsp;conversor) e&nbsp;pelo espaço de&nbsp;cor do&nbsp;material original (**Rec.709** contra **Log / HLG / PQ**). O&nbsp;conversor aplica a&nbsp;LUT diretamente no&nbsp;espaço da&nbsp;gama selecionada, sem desvios ocultos de&nbsp;gama do&nbsp;sistema nem configurações adicionais de&nbsp;cor no&nbsp;editor.
</details>

<details>
<summary>Para&nbsp;que o&nbsp;OBS Studio precisa do&nbsp;formato OBS CLUT, se&nbsp;ele já&nbsp;entende .CUBE?</summary>

O&nbsp;formato **OBS CLUT**&nbsp;— é&nbsp;uma textura nativa para&nbsp;o&nbsp;OBS Studio com&nbsp;**512×512&nbsp;px** (grade 64³), carregada diretamente na&nbsp;memória de&nbsp;vídeo sem análise de&nbsp;coordenadas de&nbsp;texto nem recálculo de&nbsp;grade. Na&nbsp;prática, isso traz três vantagens:
1. **Inicialização e&nbsp;troca de&nbsp;cenas instantâneas** sem microengasgos, mesmo que várias LUTs pesadas estejam aplicadas às fontes.
2. **Maior densidade da&nbsp;tabela (64³)** em&nbsp;comparação com&nbsp;os **.CUBE** padrão (33³), eliminando degraus em&nbsp;degradês suaves de&nbsp;fundo ou&nbsp;iluminação do&nbsp;streamer.
3. **Menor carga na&nbsp;placa de&nbsp;vídeo (GPU) em&nbsp;tempo real:** a&nbsp;textura 2D&nbsp;nativa no&nbsp;formato PNG/RGBA é&nbsp;lida pelo shader do&nbsp;OBS diretamente com&nbsp;filtragem bilinear por&nbsp;hardware, o&nbsp;que é&nbsp;especialmente perceptível em&nbsp;PCs mais modestos e&nbsp;notebooks com&nbsp;gráficos integrados.
</details>

<details>
<summary>É&nbsp;possível transferir uma predefinição do&nbsp;Lightroom ou&nbsp;Photoshop para&nbsp;o&nbsp;formato do&nbsp;OBS Studio?</summary>

Sim, e&nbsp;sem dupla reconversão: no&nbsp;gerador selecione logo a&nbsp;referência **OBS CLUT (512×512&nbsp;px)**, aplique nela a&nbsp;sua predefinição no&nbsp;Lightroom ou&nbsp;Photoshop e&nbsp;exporte em&nbsp;PNG de&nbsp;16&nbsp;bits&nbsp;— o&nbsp;arquivo obtido está pronto para&nbsp;ser usado no&nbsp;filtro «Aplicar LUT» no&nbsp;OBS Studio. Saiba mais sobre a&nbsp;transferência correta de&nbsp;predefinições nos artigos sobre [Lightroom](help-lightroom.md) e&nbsp;[Photoshop](help-photoshop.md).
</details>

<details>
<summary>Por que minhas 1D&nbsp;LUTs são convertidas em&nbsp;um&nbsp;cubo 3D&nbsp;de&nbsp;65³?</summary>

Os&nbsp;formatos **.3DL**, **.VLT**, **Hald CLUT** e&nbsp;**OBS CLUT** são, por&nbsp;natureza, tridimensionais (3D). Para&nbsp;que você possa usar suas curvas 1D&nbsp;em quaisquer programas, câmeras e&nbsp;players de&nbsp;streaming sem a&nbsp;menor perda de&nbsp;suavidade das&nbsp;transições tonais, o&nbsp;conversor desdobra automaticamente a&nbsp;tabela 1D&nbsp;em&nbsp;um&nbsp;cubo 3D&nbsp;de&nbsp;alta densidade com&nbsp;**65×65×65**.
</details>

<details>
<summary>Por que algumas das&nbsp;minhas 1D&nbsp;LUTs não são detectadas corretamente?</summary>

Diferentes programas e&nbsp;calibradores podem usar a&nbsp;mesma extensão de&nbsp;arquivo (por&nbsp;exemplo, **.lut**, **.1dl** ou&nbsp;**.1dlut**) para&nbsp;formatos estruturalmente distintos&nbsp;— desde tabelas de&nbsp;texto Iridas até arquivos binários proprietários, curvas com&nbsp;cabeçalhos fora do&nbsp;padrão ou&nbsp;tabelas com&nbsp;shaper embutido. Devido à&nbsp;ausência de&nbsp;um&nbsp;padrão único para&nbsp;essas extensões, um&nbsp;analisador universal nem sempre consegue identificar de&nbsp;forma inequívoca um&nbsp;dialeto raro. Nesses casos, recomenda-se exportar previamente a&nbsp;tabela a&nbsp;partir do&nbsp;programa original para&nbsp;o&nbsp;formato padrão **.CUBE**.
</details>
