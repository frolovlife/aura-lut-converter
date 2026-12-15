# Como aplicar LUT em&nbsp;diferentes programas

Abaixo estão reunidas instruções breves sobre como carregar LUT prontas a&nbsp;usar nos editores de&nbsp;vídeo, editores de&nbsp;fotografia, programas de&nbsp;streaming e&nbsp;aplicações móveis mais populares.

<details>
<summary>Adobe Premiere Pro</summary>

1. Abra a&nbsp;área de&nbsp;trabalho **Color** (Cor) ou&nbsp;o&nbsp;painel **Lumetri Color** (Cor Lumetri).
2. Para&nbsp;uma correção técnica básica (por&nbsp;exemplo, conversão de&nbsp;Log para&nbsp;Rec.709), abra o&nbsp;separador **Basic Correction (Correção básica)&nbsp;→ Input LUT (LUT de&nbsp;entrada)&nbsp;→ Browse... (Procurar...)** e&nbsp;selecione o&nbsp;ficheiro **.CUBE**.
3. Para&nbsp;uma gradação criativa, abra o&nbsp;separador **Creative (Criativo)&nbsp;→ Look (Aspeto)&nbsp;→ Browse... (Procurar...)**, escolha o&nbsp;ficheiro **.CUBE** e, se&nbsp;necessário, ajuste a&nbsp;intensidade com&nbsp;o&nbsp;controlo deslizante **Intensity (Intensidade)**.
</details>

<details>
<summary>DaVinci Resolve</summary>

1. Abra as&nbsp;definições do&nbsp;projeto (**File&nbsp;→ Project Settings** ou&nbsp;o&nbsp;ícone de&nbsp;roda dentada no&nbsp;canto inferior direito) e&nbsp;aceda à&nbsp;secção **Color Management** (Gestão de&nbsp;cor).
2. No&nbsp;bloco **Lookup Tables** (Tabelas LUT), clique em&nbsp;**Open LUT Folder** (Abrir pasta LUT), copie os&nbsp;seus ficheiros **.CUBE** ou&nbsp;**.3DL** para&nbsp;a&nbsp;pasta aberta e&nbsp;clique em&nbsp;**Update Lists** (Atualizar listas), seguido de&nbsp;**Save** (Guardar).
3. Vá&nbsp;ao&nbsp;separador **Color** (Cor), clique com&nbsp;o&nbsp;botão direito do&nbsp;rato no&nbsp;nó pretendido, escolha **LUT** e&nbsp;indique o&nbsp;ficheiro adicionado (ou&nbsp;arraste a&nbsp;LUT diretamente do&nbsp;painel **LUTs** no&nbsp;canto superior esquerdo para&nbsp;o&nbsp;nó).
</details>

<details>
<summary>Adobe Photoshop</summary>

1. Abra o&nbsp;painel **Adjustments** (Ajustes) e&nbsp;crie uma camada de&nbsp;ajuste **Color Lookup** (Pesquisa de&nbsp;cores).
2. No&nbsp;painel **Properties** (Propriedades), clique na&nbsp;lista pendente **3DLUT File (Ficheiro 3DLUT)&nbsp;→ Load 3D&nbsp;LUT... (Carregar 3D&nbsp;LUT...)**.
3. Selecione o&nbsp;ficheiro **.CUBE** ou&nbsp;**.3DL**. A&nbsp;intensidade do&nbsp;efeito pode ser regulada suavemente através da&nbsp;opacidade da&nbsp;camada (*Opacity*).
</details>

<details>
<summary>Affinity Photo</summary>

1. Na&nbsp;parte inferior do&nbsp;painel **Layers** (Camadas), clique no&nbsp;ícone de&nbsp;camadas de&nbsp;ajuste (**Adjustments**) e&nbsp;escolha **LUT**.
2. Na&nbsp;janela que se&nbsp;abre, clique em&nbsp;**Load LUT...** (Carregar LUT...) e&nbsp;indique o&nbsp;ficheiro **.CUBE** ou&nbsp;**.3DL**.
3. Se&nbsp;necessário, ajuste a&nbsp;opacidade da&nbsp;camada (*Opacity*) ou&nbsp;o&nbsp;modo de&nbsp;mistura.
</details>

<details>
<summary>Final Cut Pro</summary>

1. Abra o&nbsp;navegador de&nbsp;efeitos (**Effects**, tecla <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>5</kbd>) e&nbsp;procure o&nbsp;efeito **Custom LUT** (LUT personalizado) na&nbsp;secção **Color** (Cor).
2. Arraste **Custom LUT** para&nbsp;o&nbsp;clipe pretendido ou&nbsp;para&nbsp;uma camada de&nbsp;ajuste na&nbsp;linha cronológica.
3. No&nbsp;inspetor à&nbsp;direita, abra a&nbsp;lista **LUT&nbsp;→ Choose Custom LUT... (Escolher LUT personalizado...)**, escolha o&nbsp;ficheiro **.CUBE** e&nbsp;ajuste a&nbsp;intensidade com&nbsp;o&nbsp;controlo deslizante **Mix** (Mistura).
</details>

<details>
<summary>OBS Studio</summary>

1. No&nbsp;bloco **Sources** (Fontes), clique com&nbsp;o&nbsp;botão direito do&nbsp;rato na&nbsp;câmara, captura de&nbsp;jogo ou&nbsp;cena e&nbsp;selecione **Filters** (Filtros).
2. Na&nbsp;secção **Effect Filters** (Filtros de&nbsp;efeitos), clique em&nbsp;**+** e&nbsp;adicione o&nbsp;filtro **Apply LUT** (Aplicar LUT).
3. Clique em&nbsp;**Browse** (Procurar) e&nbsp;indique o&nbsp;ficheiro **.CUBE** ou&nbsp;**OBS CLUT** (`*_OBS.png`), depois ajuste a&nbsp;intensidade com&nbsp;o&nbsp;controlo deslizante **Amount** (Quantidade).
</details>

<details>
<summary>Concat</summary>

A&nbsp;interface do&nbsp;**Concat** está organizada da&nbsp;mesma forma em&nbsp;todas as&nbsp;plataformas (Windows, macOS, Linux, Android, iOS):
1. Abra o&nbsp;projeto, selecione o&nbsp;videoclipe pretendido na&nbsp;linha cronológica e&nbsp;abra o&nbsp;painel **Adjust** (Ajustar) ou&nbsp;**Filters** (Filtros).
2. Aceda à&nbsp;categoria **LUT**, toque no&nbsp;botão de&nbsp;importação (**+&nbsp;/ Import**) e&nbsp;escolha o&nbsp;ficheiro **.CUBE**.
3. Regule a&nbsp;intensidade de&nbsp;aplicação da&nbsp;LUT com&nbsp;o&nbsp;controlo deslizante.

*Nota:* nalgumas compilações móveis recentes do&nbsp;Concat, os&nbsp;programadores ocultaram temporariamente o&nbsp;botão de&nbsp;importação de&nbsp;LUT personalizadas durante a&nbsp;atualização do&nbsp;motor&nbsp;— assim que a&nbsp;funcionalidade regressar, a&nbsp;importação funcionará pelo mesmo algoritmo.
</details>

<details>
<summary>Movavi</summary>

1. Aceda ao&nbsp;separador **Filtros** (ícone da&nbsp;varinha mágica no&nbsp;painel esquerdo) e&nbsp;abra a&nbsp;categoria **LUT**.
2. Clique em&nbsp;**Adicionar LUT** (ou&nbsp;no&nbsp;ícone **+**) e&nbsp;selecione o&nbsp;ficheiro **.CUBE** ou&nbsp;**.3DL** no&nbsp;computador.
3. Arraste a&nbsp;LUT adicionada para&nbsp;o&nbsp;fragmento de&nbsp;vídeo pretendido na&nbsp;linha cronológica e&nbsp;ajuste a&nbsp;intensidade clicando no&nbsp;ícone da&nbsp;estrela no&nbsp;clipe.
</details>

<details>
<summary>CapCut (Desktop)</summary>

1. Abra o&nbsp;separador **Adjustment** (Ajuste) no&nbsp;menu superior esquerdo e&nbsp;aceda à&nbsp;secção **LUT**.
2. Clique em&nbsp;**Import** (Importar) e&nbsp;carregue o&nbsp;ficheiro **.CUBE** ou&nbsp;**.3DL**.
3. Arraste a&nbsp;LUT carregada para&nbsp;a&nbsp;faixa acima do&nbsp;vídeo e&nbsp;regule a&nbsp;sua força com&nbsp;o&nbsp;controlo deslizante **Strength** (Intensidade).
</details>

<details>
<summary>VN Video Editor</summary>

1. Selecione o&nbsp;vídeo na&nbsp;linha cronológica, toque em&nbsp;**Filter** (Filtro) no&nbsp;menu inferior e&nbsp;depois no&nbsp;botão **+** (Adicionar) à&nbsp;esquerda da&nbsp;lista de&nbsp;filtros.
2. Toque em&nbsp;**Import from File App** (Importar da&nbsp;aplicação Ficheiros) ou&nbsp;envie o&nbsp;ficheiro **.CUBE** para&nbsp;o&nbsp;VN através do&nbsp;menu do&nbsp;sistema «Partilhar».
3. Crie ou&nbsp;selecione uma pasta para&nbsp;predefinições, aplique a&nbsp;LUT importada ao&nbsp;vídeo e&nbsp;ajuste a&nbsp;sua intensidade.
</details>
