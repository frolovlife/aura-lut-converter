# Perguntas frequentes (FAQ)

<details>
<summary>As&nbsp;minhas fotografias e&nbsp;LUT são carregadas para&nbsp;algum servidor?</summary>

Não. Todo o processamento, a geração de tabelas, a renderização do monitor visual e a criação de arquivos ZIP ocorrem exclusivamente na memória RAM do seu navegador. Os seus ficheiros e predefinições pessoais nunca saem do seu computador.
</details>

<details>
<summary>Que nível Hald CLUT e&nbsp;tamanho de&nbsp;LUT de&nbsp;saída escolher?</summary>

Para&nbsp;a&nbsp;grande maioria das&nbsp;tarefas de&nbsp;processamento de&nbsp;fotografia e&nbsp;vídeo é&nbsp;ideal gerar uma referência **Level&nbsp;8 (512×512&nbsp;px)** e, na&nbsp;conversão, escolher a&nbsp;grelha **33×33×33**. Se&nbsp;trabalhar com&nbsp;degradês suaves de&nbsp;céu ou&nbsp;material logarítmico (Log) em&nbsp;projetos cinematográficos, utilize **Level&nbsp;12** ou&nbsp;**Level&nbsp;16** e&nbsp;a&nbsp;grelha de&nbsp;saída **65×65×65**.
</details>

<details>
<summary>Porquê utilizar PNG de&nbsp;16&nbsp;bits em&nbsp;vez de&nbsp;PNG de&nbsp;8&nbsp;bits normal ou&nbsp;JPEG para&nbsp;Hald CLUT?</summary>

Uma imagem de&nbsp;8&nbsp;bits armazena apenas 256&nbsp;níveis de&nbsp;brilho por&nbsp;canal&nbsp;— ao&nbsp;criar uma LUT densa (**Level&nbsp;8** e&nbsp;superior) isso não chega, fazendo surgir degraus (banding) nas transições suaves do&nbsp;céu e&nbsp;da&nbsp;pele. Também é&nbsp;terminantemente desaconselhado guardar Hald CLUT no&nbsp;formato **JPEG**, pois a&nbsp;compressão com&nbsp;perdas distorce os&nbsp;valores exatos dos&nbsp;píxeis e&nbsp;destrói o&nbsp;cubo de&nbsp;cor. Utilize apenas **PNG ou&nbsp;TIFF de&nbsp;16&nbsp;bits sem perdas**.
</details>

<details>
<summary>Porque surgiu um&nbsp;aviso de&nbsp;vinheta, ruído ou&nbsp;nitidez ao&nbsp;carregar Hald CLUT?</summary>

Uma 3D&nbsp;LUT guarda apenas a&nbsp;transformação global de&nbsp;cor («que cor entra&nbsp;→ que cor sai») e&nbsp;fisicamente não consegue reproduzir efeitos locais&nbsp;— vinhetagem, grão de&nbsp;película, aumento de&nbsp;nitidez, Texture, Clarity ou&nbsp;Dehaze. Se&nbsp;estes controlos não tiverem sido desativados no&nbsp;Lightroom, Camera Raw ou&nbsp;Capture One antes de&nbsp;exportar a&nbsp;tabela Hald, transformar-se-ão em&nbsp;manchas de&nbsp;cor aleatórias e&nbsp;artefactos. O&nbsp;conversor avisa sobre isto antes de&nbsp;iniciar o&nbsp;trabalho.
</details>

<details>
<summary>Porque é&nbsp;que a&nbsp;verificação de&nbsp;defeitos por&nbsp;vezes falha?</summary>

Ao&nbsp;voltar a&nbsp;guardar ficheiros **.CUBE** ou&nbsp;**.3DL** já&nbsp;existentes com&nbsp;uma alteração acentuada da&nbsp;densidade da&nbsp;grelha (por&nbsp;exemplo, de&nbsp;**17³** para&nbsp;**65³**) ou&nbsp;com curvas artísticas de&nbsp;contraste extremo, a&nbsp;interpolação matemática pode assemelhar-se ao&nbsp;algoritmo a&nbsp;microcontraste ou&nbsp;grão. Ainda assim, na&nbsp;grande maioria dos&nbsp;casos funciona de&nbsp;forma excelente e&nbsp;o&nbsp;algoritmo está em&nbsp;constante aperfeiçoamento.
</details>

<details>
<summary>Porque é&nbsp;que o&nbsp;meu ficheiro .VLT foi renomeado para&nbsp;um&nbsp;nome curto de&nbsp;8&nbsp;caracteres e&nbsp;recebeu uma grelha 17³?</summary>

O&nbsp;tamanho compacto do&nbsp;cubo **17³** e&nbsp;os nomes curtos do&nbsp;padrão **8.3** (até 8&nbsp;caracteres latinos sem espaços)&nbsp;— são requisitos técnicos das&nbsp;câmaras mais antigas das&nbsp;séries **Panasonic VariCam e&nbsp;Lumix**, que ainda são amplamente utilizadas em&nbsp;filmagens. Para&nbsp;que o&nbsp;ficheiro seja reconhecido de&nbsp;forma garantida pelo firmware dessas câmaras a&nbsp;partir do&nbsp;cartão de&nbsp;memória, o&nbsp;conversor adapta automaticamente o&nbsp;nome e&nbsp;a&nbsp;densidade da&nbsp;grelha a&nbsp;esse padrão.
</details>

<details>
<summary>Porque é que alguns ficheiros são ignorados com o estado «Duplicado»?</summary>

Se um ficheiro de entrada já tiver exatamente o mesmo formato e tamanho de grelha selecionados na saída (por exemplo, ao converter **.CUBE 33³** para **.CUBE 33³**), o conversor ignora-o com o estado **«Duplicado»** para não reescrever um ficheiro idêntico sem necessidade. Se precisar de guardar novamente a tabela noutro formato ou alterar a densidade do cubo, selecione o formato ou tamanho de grelha correspondente.
</details>

<details>
<summary>Porque é que as cores no monitor visual podem parecer ligeiramente diferentes do meu editor de vídeo ou leitor?</summary>

A visualização depende da gama de cor do seu monitor (**sRGB** ou **Display P3** — alternada nas [definições](help-settings.md)) e do espaço de cor do material original (**Rec.709** versus **Log / HLG / PQ**). O monitor visual aplica o LUT diretamente no espaço da gama selecionada, sem desvios de gama ocultos do sistema nem definições de cor adicionais do editor.
</details>

<details>
<summary>Para&nbsp;que precisa o&nbsp;OBS Studio do&nbsp;formato OBS CLUT, se&nbsp;já&nbsp;compreende .CUBE?</summary>

O&nbsp;formato **OBS CLUT**&nbsp;— é&nbsp;uma textura nativa para&nbsp;o&nbsp;OBS Studio com&nbsp;**512×512&nbsp;px** (grelha 64³), carregada diretamente na&nbsp;memória de&nbsp;vídeo sem análise de&nbsp;coordenadas de&nbsp;texto nem recálculo de&nbsp;grelha. Na&nbsp;prática, isto oferece três vantagens:
1. **Arranque e&nbsp;mudança de&nbsp;cenas instantâneos** sem micro-engasgos, mesmo que várias LUT pesadas estejam aplicadas às fontes.
2. **Maior densidade da&nbsp;tabela (64³)** em&nbsp;comparação com&nbsp;os **.CUBE** padrão (33³), eliminando degraus em&nbsp;degradês suaves de&nbsp;fundo ou&nbsp;iluminação do&nbsp;streamer.
3. **Menor carga na&nbsp;placa gráfica (GPU) em&nbsp;tempo real:** a&nbsp;textura 2D&nbsp;nativa no&nbsp;formato PNG/RGBA é&nbsp;lida pelo shader do&nbsp;OBS diretamente com&nbsp;filtragem bilinear por&nbsp;hardware, o&nbsp;que é&nbsp;especialmente notório em&nbsp;PC mais modestos e&nbsp;portáteis com&nbsp;gráficos integrados.
</details>

<details>
<summary>É&nbsp;possível transferir uma predefinição do&nbsp;Lightroom ou&nbsp;Photoshop para&nbsp;o&nbsp;formato do&nbsp;OBS Studio?</summary>

Sim, e&nbsp;sem dupla reconversão: no&nbsp;gerador selecione de&nbsp;imediato a&nbsp;referência **OBS CLUT (512×512&nbsp;px)**, aplique-lhe a&nbsp;sua predefinição no&nbsp;Lightroom ou&nbsp;Photoshop e&nbsp;exporte em&nbsp;PNG de&nbsp;16&nbsp;bits&nbsp;— o&nbsp;ficheiro obtido está pronto a&nbsp;ser utilizado no&nbsp;filtro «Aplicar LUT» no&nbsp;OBS Studio. Saiba mais sobre a&nbsp;transferência correta de&nbsp;predefinições nos artigos sobre [Lightroom](help-lightroom.md) e&nbsp;[Photoshop](help-photoshop.md).
</details>

<details>
<summary>Porque é&nbsp;que as&nbsp;minhas 1D&nbsp;LUT são convertidas num&nbsp;cubo 3D?</summary>

Para que possa utilizar as suas curvas 1D em quaisquer programas, câmaras e leitores de streaming sem a menor perda de suavidade nas transições tonais, o conversor expande automaticamente uma tabela 1D num cubo 3D completo. Ao escolher um tamanho específico para a grelha de saída, a curva 1D é expandida diretamente para esse tamanho, enquanto no modo **«Igual à origem (1:1)»** é utilizada uma grelha de alta densidade de **65³**.
</details>
