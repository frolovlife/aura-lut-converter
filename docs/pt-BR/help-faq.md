# Perguntas frequentes (FAQ)

<details>
<summary>Minhas fotos e&nbsp;LUTs são enviadas para&nbsp;algum servidor?</summary>

Não. Todo o processamento, a geração de tabelas, a renderização do monitor visual e a montagem de arquivos ZIP ocorrem exclusivamente na memória RAM do seu navegador. Seus arquivos e predefinições pessoais nunca saem do seu computador.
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
<summary>Por que alguns arquivos são ignorados com o status "Duplicado"?</summary>

Se um arquivo de entrada já tiver exatamente o mesmo formato e tamanho de grade selecionados na saída (por exemplo, ao converter **.CUBE 33³** para **.CUBE 33³**), o conversor o ignora com o status **"Duplicado"** para não sobrescrever um arquivo idêntico à toa. Se você precisar salvar a tabela novamente em outro formato ou alterar a densidade do cubo, selecione o formato ou o tamanho de grade correspondente.
</details>

<details>
<summary>Por que as cores no monitor visual podem parecer ligeiramente diferentes do meu editor de vídeo ou player?</summary>

A exibição depende da gama de cor do seu monitor (**sRGB** ou **Display P3** — alternada nas [configurações](help-settings.md)) e do espaço de cor do material original (**Rec.709** versus **Log / HLG / PQ**). O monitor visual aplica o LUT diretamente no espaço da gama selecionada, sem desvios de gama ocultos do sistema nem configurações extras de cor do editor.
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
<summary>Por que minhas 1D&nbsp;LUTs são convertidas em&nbsp;um&nbsp;cubo 3D?</summary>

Para que você possa usar suas curvas 1D em quaisquer programas, câmeras e players de streaming sem a menor perda de suavidade nas transições tonais, o conversor expande automaticamente uma tabela 1D em um cubo 3D completo. Ao escolher um tamanho específico para a grade de saída, a curva 1D é expandida diretamente para ele, enquanto no modo **“Igual à origem (1:1)”** é usada uma grade de alta densidade de **65³**.
</details>
