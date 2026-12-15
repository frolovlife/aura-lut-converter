# Conversão em&nbsp;lote de&nbsp;LUT prontas a&nbsp;usar

O&nbsp;**Aura LUT Converter** permite converter numa única passagem dezenas e&nbsp;até centenas de&nbsp;tabelas de&nbsp;cores de&nbsp;um&nbsp;formato para&nbsp;outro e&nbsp;alterar a&nbsp;densidade da&nbsp;respetiva grelha com&nbsp;elevada precisão.

## Que ficheiros podem ser carregados

* **Cartas matriciais:** **Hald CLUT** (Level&nbsp;4–16) e&nbsp;**OBS CLUT** nos formatos **PNG** e&nbsp;**TIFF** (8&nbsp;ou&nbsp;16&nbsp;bits).
* **3D&nbsp;LUT de&nbsp;texto:** **.CUBE**, **.3DL** e&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix) de&nbsp;qualquer tamanho cúbico.
* **1D&nbsp;LUT de&nbsp;texto:** **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** (são expandidas automaticamente para&nbsp;um&nbsp;cubo 3D&nbsp;completo de&nbsp;65³).

## Como efetuar uma conversão em&nbsp;lote

1. **Adicione ficheiros à&nbsp;fila.**
   Arraste os&nbsp;ficheiros pretendidos (ou&nbsp;todo o&nbsp;conteúdo de&nbsp;uma pasta) para&nbsp;a&nbsp;área da&nbsp;lista do&nbsp;**Conversor em&nbsp;lote** ou&nbsp;clique em&nbsp;**«Adicionar ficheiros»**. Os&nbsp;ficheiros duplicados são filtrados automaticamente.
2. **Filtre as&nbsp;imagens Hald de&nbsp;entrada, se&nbsp;necessário.**
   Se&nbsp;carregou uma pasta com&nbsp;ficheiros mistos e&nbsp;pretende converter apenas cartas de&nbsp;um&nbsp;nível específico (por&nbsp;exemplo, apenas **Level&nbsp;8**), selecione o&nbsp;tamanho pretendido em&nbsp;**«Filtro Hald de&nbsp;entrada»**. Este filtro não afeta ficheiros **.CUBE**, **.3DL** e&nbsp;**.VLT** prontos.
3. **Escolha um&nbsp;ou&nbsp;mais formatos de&nbsp;saída.**
   No&nbsp;menu **«Formato LUT de&nbsp;saída»**, marque os&nbsp;formatos pretendidos:
   * **.CUBE**&nbsp;— padrão universal para&nbsp;edição e&nbsp;gradação de&nbsp;cor.
   * **.3DL**&nbsp;— para&nbsp;sistemas clássicos de&nbsp;gradação e&nbsp;algumas caixas LUT.
   * **.VLT**&nbsp;— para&nbsp;câmaras Panasonic VariCam e&nbsp;Lumix (grelha fixa de&nbsp;17³ e&nbsp;nomes até 8&nbsp;caracteres).
   * **OBS CLUT**&nbsp;— ficheiro pronto `*_OBS.png` para&nbsp;o&nbsp;filtro «Aplicar LUT» no&nbsp;OBS Studio.
4. **Defina o&nbsp;tamanho da&nbsp;grelha de&nbsp;saída.**
   Para&nbsp;a&nbsp;grande maioria das&nbsp;tarefas escolha **33×33×33**. Se&nbsp;precisar de&nbsp;manter a&nbsp;densidade original do&nbsp;cubo sem alterações, escolha **Igual à&nbsp;origem (1:1)**.
5. **Inicie a&nbsp;conversão.**
   Clique em&nbsp;**«Converter e&nbsp;guardar»** (ou&nbsp;prima <kbd>Enter</kbd>). Se&nbsp;for convertido um&nbsp;único ficheiro para&nbsp;um&nbsp;só formato, será transferido diretamente; se&nbsp;houver vários ficheiros ou&nbsp;formatos, o&nbsp;programa criará um&nbsp;**arquivo ZIP** organizado (distribuído por&nbsp;subpastas ao&nbsp;escolher vários formatos de&nbsp;saída).

> [!NOTE]
> **Controlo de&nbsp;qualidade e&nbsp;omissão de&nbsp;operações desnecessárias:** ao&nbsp;carregar cada ficheiro, a&nbsp;LUT é&nbsp;analisada automaticamente quanto a&nbsp;defeitos (tabela vazia, ruído, nitidez, vinhetagem)&nbsp;— se&nbsp;forem detetados problemas, surge um&nbsp;aviso na&nbsp;lista. Além disso, o&nbsp;programa ignora automaticamente conversões redundantes caso o&nbsp;ficheiro de&nbsp;origem já&nbsp;tenha o&nbsp;formato e&nbsp;o&nbsp;tamanho de&nbsp;grelha selecionados.
