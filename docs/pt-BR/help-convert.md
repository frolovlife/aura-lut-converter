# Conversão em&nbsp;lote de&nbsp;LUTs prontas

O&nbsp;**Aura LUT Converter** permite converter em&nbsp;uma única passagem dezenas e&nbsp;até centenas de&nbsp;tabelas de&nbsp;cores de&nbsp;um&nbsp;formato para&nbsp;outro e&nbsp;alterar a&nbsp;densidade da&nbsp;grade com&nbsp;alta precisão.

## Quais arquivos podem ser carregados

* **Cartas matriciais:** **Hald CLUT** (Level&nbsp;4–16) e&nbsp;**OBS CLUT** nos formatos **PNG** e&nbsp;**TIFF** (8&nbsp;ou&nbsp;16&nbsp;bits).
* **3D&nbsp;LUTs de&nbsp;texto:** **.CUBE**, **.3DL** e&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix) de&nbsp;qualquer tamanho cúbico.
* **1D&nbsp;LUTs de&nbsp;texto:** **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** (são expandidas automaticamente para&nbsp;um&nbsp;cubo 3D&nbsp;completo de&nbsp;65³).

## Como fazer uma conversão em&nbsp;lote

1. **Adicione arquivos à&nbsp;fila.**
   Arraste os&nbsp;arquivos desejados (ou&nbsp;todo o&nbsp;conteúdo de&nbsp;uma pasta) para&nbsp;a&nbsp;área da&nbsp;lista do&nbsp;**Conversor em&nbsp;lote** ou&nbsp;clique em&nbsp;**«Adicionar arquivos»**. Arquivos duplicados são filtrados automaticamente.
2. **Filtre as&nbsp;imagens Hald de&nbsp;entrada, se&nbsp;necessário.**
   Se&nbsp;você carregou uma pasta com&nbsp;arquivos mistos e&nbsp;quer converter apenas cartas de&nbsp;um&nbsp;nível específico (por&nbsp;exemplo, apenas **Level&nbsp;8**), selecione o&nbsp;tamanho desejado em&nbsp;**«Filtro Hald de&nbsp;entrada»**. Este filtro não afeta arquivos **.CUBE**, **.3DL** e&nbsp;**.VLT** prontos.
3. **Escolha um&nbsp;ou&nbsp;mais formatos de&nbsp;saída.**
   No&nbsp;menu **«Formato LUT de&nbsp;saída»**, marque os&nbsp;formatos desejados:
   * **.CUBE**&nbsp;— padrão universal para&nbsp;edição e&nbsp;gradação de&nbsp;cor.
   * **.3DL**&nbsp;— para&nbsp;sistemas clássicos de&nbsp;gradação e&nbsp;algumas caixas LUT.
   * **.VLT**&nbsp;— para&nbsp;câmeras Panasonic VariCam e&nbsp;Lumix (grade fixa de&nbsp;17³ e&nbsp;nomes de&nbsp;até 8&nbsp;caracteres).
   * **OBS CLUT**&nbsp;— arquivo pronto `*_OBS.png` para&nbsp;o&nbsp;filtro «Aplicar LUT» no&nbsp;OBS Studio.
4. **Defina o&nbsp;tamanho da&nbsp;grade de&nbsp;saída.**
   Para&nbsp;a&nbsp;grande maioria das&nbsp;tarefas escolha **33×33×33**. Se&nbsp;precisar manter a&nbsp;densidade original do&nbsp;cubo sem alterações, escolha **Igual à&nbsp;origem (1:1)**.
5. **Inicie a&nbsp;conversão.**
   Clique em&nbsp;**«Converter e&nbsp;salvar»** (ou&nbsp;pressione <kbd>Enter</kbd>). Se&nbsp;um único arquivo for convertido para&nbsp;um&nbsp;só formato, ele será baixado diretamente; se&nbsp;houver vários arquivos ou&nbsp;formatos, o&nbsp;programa criará um&nbsp;**arquivo ZIP** organizado (distribuído em&nbsp;subpastas ao&nbsp;escolher vários formatos de&nbsp;saída).

> [!NOTE]
> **Controle de&nbsp;qualidade e&nbsp;pulo de&nbsp;operações desnecessárias:** ao&nbsp;carregar cada arquivo, a&nbsp;LUT é&nbsp;verificada automaticamente quanto a&nbsp;defeitos (tabela vazia, ruído, nitidez, vinheta)&nbsp;— se&nbsp;forem detectados problemas, um&nbsp;aviso aparecerá na&nbsp;lista. Além disso, o&nbsp;programa pula automaticamente conversões redundantes caso o&nbsp;arquivo de&nbsp;origem já&nbsp;tenha o&nbsp;formato e&nbsp;o&nbsp;tamanho de&nbsp;grade selecionados.
