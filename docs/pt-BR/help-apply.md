# Como aplicar LUTs em&nbsp;diferentes programas

Abaixo estão reunidas instruções breves sobre como carregar LUTs prontas nos editores de&nbsp;vídeo, editores de&nbsp;fotos, programas de&nbsp;streaming e&nbsp;aplicativos móveis mais populares.

<details>
<summary>Adobe Premiere Pro</summary>

1. Abra a&nbsp;área de&nbsp;trabalho **Color** (Cor) ou&nbsp;o&nbsp;painel **Lumetri Color** (Cor Lumetri).
2. Para&nbsp;uma correção técnica básica (por&nbsp;exemplo, conversão de&nbsp;Log para&nbsp;Rec.709), abra a&nbsp;aba **Basic Correction (Correção básica)&nbsp;→ Input LUT (LUT de&nbsp;entrada)&nbsp;→ Browse... (Procurar...)** e&nbsp;selecione o&nbsp;arquivo **.CUBE**.
3. Para&nbsp;uma gradação criativa, abra a&nbsp;aba **Creative (Criativo)&nbsp;→ Look (Aparência)&nbsp;→ Browse... (Procurar...)**, escolha o&nbsp;arquivo **.CUBE** e, se&nbsp;necessário, ajuste a&nbsp;intensidade com&nbsp;o&nbsp;controle deslizante **Intensity (Intensidade)**.
</details>

<details>
<summary>DaVinci Resolve</summary>

1. Abra as&nbsp;configurações do&nbsp;projeto (**File&nbsp;→ Project Settings** ou&nbsp;o&nbsp;ícone de&nbsp;engrenagem no&nbsp;canto inferior direito) e&nbsp;vá para&nbsp;a&nbsp;seção **Color Management** (Gerenciamento de&nbsp;cor).
2. No&nbsp;bloco **Lookup Tables** (Tabelas LUT), clique em&nbsp;**Open LUT Folder** (Abrir pasta LUT), copie seus arquivos **.CUBE** ou&nbsp;**.3DL** para&nbsp;a&nbsp;pasta aberta e&nbsp;clique em&nbsp;**Update Lists** (Atualizar listas), seguido de&nbsp;**Save** (Salvar).
3. Vá para&nbsp;a&nbsp;aba **Color** (Cor), clique com&nbsp;o&nbsp;botão direito do&nbsp;mouse no&nbsp;nó desejado, escolha **LUT** e&nbsp;indique o&nbsp;arquivo adicionado (ou&nbsp;arraste a&nbsp;LUT diretamente do&nbsp;painel **LUTs** no&nbsp;canto superior esquerdo para&nbsp;o&nbsp;nó).
</details>

<details>
<summary>Adobe Photoshop</summary>

1. Abra o&nbsp;painel **Adjustments** (Ajustes) e&nbsp;crie uma camada de&nbsp;ajuste **Color Lookup** (Pesquisa de&nbsp;cores).
2. No&nbsp;painel **Properties** (Propriedades), clique na&nbsp;lista suspensa **3DLUT File (Arquivo 3DLUT)&nbsp;→ Load 3D&nbsp;LUT... (Carregar 3D&nbsp;LUT...)**.
3. Selecione o&nbsp;arquivo **.CUBE** ou&nbsp;**.3DL**. A&nbsp;intensidade do&nbsp;efeito pode ser regulada suavemente pela opacidade da&nbsp;camada (*Opacity*).
</details>

<details>
<summary>Affinity Photo</summary>

1. Na&nbsp;parte inferior do&nbsp;painel **Layers** (Camadas), clique no&nbsp;ícone de&nbsp;camadas de&nbsp;ajuste (**Adjustments**) e&nbsp;escolha **LUT**.
2. Na&nbsp;janela que se&nbsp;abre, clique em&nbsp;**Load LUT...** (Carregar LUT...) e&nbsp;indique o&nbsp;arquivo **.CUBE** ou&nbsp;**.3DL**.
3. Se&nbsp;necessário, ajuste a&nbsp;opacidade da&nbsp;camada (*Opacity*) ou&nbsp;o&nbsp;modo de&nbsp;mesclagem.
</details>

<details>
<summary>Final Cut Pro</summary>

1. Abra o&nbsp;navegador de&nbsp;efeitos (**Effects**, tecla <kbd>Cmd</kbd>&nbsp;+&nbsp;<kbd>5</kbd>) e&nbsp;procure o&nbsp;efeito **Custom LUT** (LUT personalizado) na&nbsp;seção **Color** (Cor).
2. Arraste **Custom LUT** para&nbsp;o&nbsp;clipe desejado ou&nbsp;para&nbsp;uma camada de&nbsp;ajuste na&nbsp;linha do&nbsp;tempo.
3. No&nbsp;inspetor à&nbsp;direita, abra a&nbsp;lista **LUT&nbsp;→ Choose Custom LUT... (Escolher LUT personalizado...)**, escolha o&nbsp;arquivo **.CUBE** e&nbsp;ajuste a&nbsp;intensidade com&nbsp;o&nbsp;controle deslizante **Mix** (Mistura).
</details>

<details>
<summary>OBS Studio</summary>

1. No&nbsp;bloco **Sources** (Fontes), clique com&nbsp;o&nbsp;botão direito do&nbsp;mouse na&nbsp;câmera, captura de&nbsp;jogo ou&nbsp;cena e&nbsp;selecione **Filters** (Filtros).
2. Na&nbsp;seção **Effect Filters** (Filtros de&nbsp;efeitos), clique em&nbsp;**+** e&nbsp;adicione o&nbsp;filtro **Apply LUT** (Aplicar LUT).
3. Clique em&nbsp;**Browse** (Procurar) e&nbsp;indique o&nbsp;arquivo **.CUBE** ou&nbsp;**OBS CLUT** (`*_OBS.png`), depois ajuste a&nbsp;intensidade com&nbsp;o&nbsp;controle deslizante **Amount** (Quantidade).
</details>

<details>
<summary>Concat</summary>

A&nbsp;interface do&nbsp;**Concat** é&nbsp;organizada da&nbsp;mesma forma em&nbsp;todas as&nbsp;plataformas (Windows, macOS, Linux, Android, iOS):
1. Abra o&nbsp;projeto, selecione o&nbsp;videoclipe desejado na&nbsp;linha do&nbsp;tempo e&nbsp;abra o&nbsp;painel **Adjust** (Ajustar) ou&nbsp;**Filters** (Filtros).
2. Vá para&nbsp;a&nbsp;categoria **LUT**, toque no&nbsp;botão de&nbsp;importação (**+&nbsp;/ Import**) e&nbsp;escolha o&nbsp;arquivo **.CUBE**.
3. Regule a&nbsp;intensidade de&nbsp;aplicação da&nbsp;LUT com&nbsp;o&nbsp;controle deslizante.

*Nota:* em&nbsp;algumas compilações móveis recentes do&nbsp;Concat, os&nbsp;desenvolvedores ocultaram temporariamente o&nbsp;botão de&nbsp;importação de&nbsp;LUTs personalizadas durante a&nbsp;atualização do&nbsp;motor&nbsp;— assim que o&nbsp;recurso voltar, a&nbsp;importação funcionará pelo mesmo algoritmo.
</details>

<details>
<summary>Movavi</summary>

1. Vá para&nbsp;a&nbsp;aba **Filtros** (ícone da&nbsp;varinha mágica no&nbsp;painel esquerdo) e&nbsp;abra a&nbsp;categoria **LUT**.
2. Clique em&nbsp;**Adicionar LUT** (ou&nbsp;no&nbsp;ícone **+**) e&nbsp;selecione o&nbsp;arquivo **.CUBE** ou&nbsp;**.3DL** no&nbsp;computador.
3. Arraste a&nbsp;LUT adicionada para&nbsp;o&nbsp;trecho de&nbsp;vídeo desejado na&nbsp;linha do&nbsp;tempo e&nbsp;ajuste a&nbsp;intensidade clicando no&nbsp;ícone da&nbsp;estrela no&nbsp;clipe.
</details>

<details>
<summary>CapCut (Desktop)</summary>

1. Abra a&nbsp;aba **Adjustment** (Ajuste) no&nbsp;menu superior esquerdo e&nbsp;vá para&nbsp;a&nbsp;seção **LUT**.
2. Clique em&nbsp;**Import** (Importar) e&nbsp;carregue o&nbsp;arquivo **.CUBE** ou&nbsp;**.3DL**.
3. Arraste a&nbsp;LUT carregada para&nbsp;a&nbsp;faixa acima do&nbsp;vídeo e&nbsp;regule a&nbsp;força dela com&nbsp;o&nbsp;controle deslizante **Strength** (Intensidade).
</details>

<details>
<summary>VN Video Editor</summary>

1. Selecione o&nbsp;vídeo na&nbsp;linha do&nbsp;tempo, toque em&nbsp;**Filter** (Filtro) no&nbsp;menu inferior e&nbsp;depois no&nbsp;botão **+** (Adicionar) à&nbsp;esquerda da&nbsp;lista de&nbsp;filtros.
2. Toque em&nbsp;**Import from File App** (Importar do&nbsp;app Arquivos) ou&nbsp;envie o&nbsp;arquivo **.CUBE** para&nbsp;o&nbsp;VN pelo menu do&nbsp;sistema «Compartilhar».
3. Crie ou&nbsp;selecione uma pasta para&nbsp;predefinições, aplique a&nbsp;LUT importada ao&nbsp;vídeo e&nbsp;ajuste a&nbsp;intensidade dela.
</details>
