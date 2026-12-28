# Conversão de LUT

O **Aura LUT Converter** permite converter em uma única passagem dezenas ou até centenas de tabelas de cor de um formato para outro e alterar a densidade da grade com alta precisão.

## Arquivos suportados

* **Tabelas matriciais:** **Hald CLUT** (Level 4–16) e **OBS CLUT** nos formatos **PNG** e **TIFF** (8 ou 16 bits).
* **LUTs 3D de texto e XML:** **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.LOOK** e LUTs 3D incorporadas em perfis **.XMP** (Adobe Lightroom / Camera Raw).
* **Perfis de cor e pacotes de estilos:** **.ICC** / **.ICM** e pacotes de estilos Capture One **.COSTYLEPACK**.
* **LUTs 1D de texto:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** (expandidas diretamente para o tamanho de grade 3D de saída escolhido na exportação, ou para **65³** no modo **“Igual à origem (1:1)”**).
* **Pastas e arquivos compactados:** pastas inteiras ao arrastar e soltar e arquivos **ZIP** com extração automática de todas as tabelas suportadas.

## Como fazer a conversão

1. **Adicione arquivos à fila.**
   Arraste os arquivos desejados, uma pasta inteira ou um arquivo **ZIP** para a área de importação do módulo **Conversor** ou clique nela para selecionar os arquivos manualmente. Arquivos duplicados são descartados automaticamente.
2. **Escolha um ou mais formatos de saída.**
   No menu **Formato LUT de saída**, marque os formatos desejados:
   * **.CUBE** — padrão universal para edição e color grading.
   * **.3DL** — para sistemas clássicos de grading e caixas LUT profissionais.
   * **.CSP** — formato CineSpace com precisão de ponto flutuante de 32 bits.
   * **.VLT** — para câmeras Panasonic VariCam e Lumix (grade fixa de 17³ e nomes de até 8 caracteres).
   * **.XMP** — perfil criativo para Adobe Lightroom e Camera Raw.
   * **.ICC** — perfil de cor de dispositivo.
   * **.COSTYLEPACK** — pacote de estilo pronto para Capture One.
   * **OBS CLUT** — arquivo *_OBS.png pronto para o filtro "Aplicar LUT" no OBS Studio.
3. **Defina o tamanho da grade de saída.**
   Para a grande maioria das tarefas, escolha **33×33×33**. Se quiser manter a densidade original do cubo sem alterações, selecione **Igual à origem (1:1)**.
4. **Inicie a conversão.**
   Clique em **"Converter"** (ou pressione <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>Enter</kbd>). Se converter um único arquivo para um único formato, o programa oferecerá salvá-lo diretamente; se houver vários arquivos ou formatos, criará um **arquivo ZIP** estruturado (organizado em subpastas ao selecionar vários formatos de saída).

> [!NOTE]
> **Controle de qualidade e omissão de operações desnecessárias:** ao carregar, cada LUT é verificado automaticamente quanto a defeitos (tabela vazia, ruído, nitidez, quebras nas curvas, vinheta) — se forem encontrados problemas, um aviso aparecerá na lista. Além disso, o programa pula automaticamente conversões sem efeito caso o arquivo original já tenha o formato e o tamanho de grade selecionados.
