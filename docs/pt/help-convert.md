# Conversão de LUT

O **Aura LUT Converter** permite converter numa única passagem dezenas ou mesmo centenas de tabelas de cor de um formato para outro e alterar a densidade da respetiva grelha com elevada precisão.

## Ficheiros suportados

* **Tabelas matriciais:** **Hald CLUT** (Level 4–16) e **OBS CLUT** nos formatos **PNG** e **TIFF** (8 ou 16 bits).
* **LUT 3D de texto e XML:** **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.LOOK** e LUT 3D incorporadas em perfis **.XMP** (Adobe Lightroom / Camera Raw).
* **Perfis de cor e pacotes de estilos:** **.ICC** / **.ICM** e pacotes de estilos Capture One **.COSTYLEPACK**.
* **LUTs 1D de texto:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** (expandidas diretamente para o tamanho de grelha 3D de saída escolhido na exportação, ou para **65³** no modo **«Igual à origem (1:1)»**).
* **Pastas e arquivos:** pastas inteiras ao arrastar e largar e arquivos **ZIP** com extração automática de todas as tabelas suportadas.

## Como efetuar a conversão

1. **Adicione ficheiros à fila.**
   Arraste os ficheiros pretendidos, uma pasta inteira ou um arquivo **ZIP** para a área de importação do módulo **Conversor** ou clique nela para selecionar os ficheiros manualmente. Os ficheiros duplicados são descartados automaticamente.
2. **Escolha um ou mais formatos de saída.**
   No menu **Formato LUT de saída**, marque os formatos pretendidos:
   * **.CUBE** — padrão universal para edição e gradação de cor.
   * **.3DL** — para sistemas clássicos de gradação e caixas LUT profissionais.
   * **.CSP** — formato CineSpace com precisão de vírgula flutuante de 32 bits.
   * **.VLT** — para câmaras Panasonic VariCam e Lumix (grelha fixa de 17³ e nomes até 8 caracteres).
   * **.XMP** — perfil criativo para Adobe Lightroom e Camera Raw.
   * **.ICC** — perfil de cor de dispositivo.
   * **.COSTYLEPACK** — pacote de estilo pronto para Capture One.
   * **OBS CLUT** — ficheiro *_OBS.png pronto para o filtro «Aplicar LUT» no OBS Studio.
3. **Defina o tamanho da grelha de saída.**
   Para a grande maioria das tarefas, escolha **33×33×33**. Se pretender manter a densidade original do cubo sem alterações, selecione **Igual à origem (1:1)**.
4. **Inicie a conversão.**
   Clique em **«Converter»** (ou prima <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>Enter</kbd>). Se converter um único ficheiro num único formato, o programa proporá guardá-lo diretamente; se houver vários ficheiros ou formatos, criará um **arquivo ZIP** estruturado (organizado em subpastas ao escolher vários formatos de saída).

> [!NOTE]
> **Controlo de qualidade e omissão de operações desnecessárias:** ao carregar, cada LUT é analisado automaticamente quanto a defeitos (tabela vazia, ruído, nitidez, quebras nas curvas, vinheta) — caso sejam detetados problemas, surge um aviso na lista. Além disso, o programa ignora automaticamente conversões redundantes se o ficheiro de origem já tiver o formato e o tamanho de grelha escolhidos.
