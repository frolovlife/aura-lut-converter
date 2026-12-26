# Início rápido e visão geral da interface

## Início rápido

Se precisa apenas de converter um ou vários LUT sem configurações adicionais:

1. **Adicione ficheiros** — arraste os LUT pretendidos (ou uma pasta inteira / arquivo ZIP) diretamente para a área de importação no painel esquerdo, ou clique nela para selecionar os ficheiros manualmente.
2. **Escolha o formato de saída** — selecione na lista o formato pretendido (por exemplo, **.CUBE**, **.3DL**, **.XMP**, **.COSTYLEPACK** ou **OBS CLUT**).
3. **Clique em «Converter»** — o programa verificará se existem erros nos LUT, efetuará o cálculo com a grelha escolhida e proporá guardar o ficheiro final ou um arquivo ZIP estruturado.

Se pretende criar o seu próprio LUT de raiz, ajustar com precisão os parâmetros de conversão ou selecionar visualmente os melhores LUT em cartas de calibração e nas suas próprias fotografias, encontra abaixo uma visão geral de todos os módulos do programa.

---

## Visão geral dos módulos do programa

A janela do **Aura LUT Converter** está dividida numa barra superior com o menu principal e três painéis com quatro módulos de trabalho que cobrem todo o ciclo de trabalho com a cor.

### 1. Menu principal

* **Teclas de atalho** — guia rápido completo das combinações de teclas para o seu sistema operativo.
* **Definições** — seleção do espaço de cor de visualização (**sRGB** / **Display P3**), visibilidade dos módulos, comportamento da fila e notificações, formato e qualidade das capturas de ecrã, gravação de definições e fotografias carregadas entre sessões e opções de diagnóstico de LUT.
* **Ajuda** — guias passo a passo, cábulas para editores de fotografia, especificações técnicas e perguntas frequentes com respostas.
* **Sobre** — breve descrição das funcionalidades, histórico de versões e informações sobre o autor.
* **Idioma** — alternância imediata do idioma da interface e da documentação (20 idiomas).

### 2. Gerador de Identity Hald CLUT

Este módulo na parte superior do painel esquerdo (pode ser desativado nas [definições](help-settings.md)) cria uma tabela neutra de referência sem gradação de cor (**PNG** de 16 bits sem perdas) para captar a correção de cor de qualquer editor:

* **Level 4–16** — gera um **Hald CLUT** quadrado equivalente a uma grelha 3D de **16³** a **256³**.
* **OBS CLUT (64³)** — cria um **Hald CLUT** em mosaico (8×8 mosaicos, 512×512 px) para OBS Studio e XSplit.

### 3. Conversor

Módulo principal no painel esquerdo para descodificar, verificar e reamostrar ficheiros através de interpolação 3D tetraédrica:

* **Área de importação e fila de ficheiros** — aceita ficheiros individuais, pastas inteiras e arquivos ZIP por Drag & Drop ou através do explorador, descartando duplicados automaticamente. Inclui ferramentas de seleção em massa, inversão, ordenação e limpeza, verifica cada LUT e alerta sobre ficheiros vazios (identity), ruído, nitidez, quebras nas curvas ou vinhetagem.
* **Formato LUT de saída** — formato de exportação. Pode escolher vários formatos em simultâneo — o programa organizará os resultados em subpastas dentro de um único arquivo ZIP.
* **Tamanho da grelha de saída** — define a densidade do cubo 3D final («1:1» mantém a densidade original, para **.VLT** é fixado em **17³** e para **OBS CLUT** em **64³**).

### 4. Monitor visual

Módulo interativo no painel central para verificação visual imediata do LUT selecionado na fila:

* **Janela de visualização** — desligada por predefinição; após ser ativada, funciona em três modos: **«Cortina»** (vista dividida com cortina), **«LUT»** e **«Original»**.
* **Controlos de vista** — ativação e desativação da visualização e seletor de modos de apresentação.
* **Intensidade do LUT (0–100%)** — regula suavemente a força de aplicação do LUT. Um duplo clique na legenda ou no valor percentual repõe o controlo deslizante para 100%.
* **Navegação na galeria e captura** — botões «Anterior» e «Seguinte» para percorrer as cartas de calibração e fotografias da galeria, bem como um botão para guardar rapidamente uma captura comparativa.

### 5. Galeria de cartas de calibração e fotografias

Módulo no painel direito para escolher a imagem na qual é testado o funcionamento do LUT:

* **Cartas de calibração** — 9 cartas integradas para avaliar tons de pele, suavidade de gradientes e corte nas altas luzes e sombras, com notas explicativas detalhadas para cada carta.
* **Fotografias personalizadas** — possibilidade de carregar até 15 fotografias próprias para testar LUT em imagens reais e, se necessário, guardá-las entre sessões.

Cada miniatura na galeria tem o seu próprio interruptor que controla a sua participação na navegação sequencial. Quando o interruptor está ativado, a carta ou fotografia participa ao percorrer com as setas <kbd>←</kbd> / <kbd>→</kbd> no teclado e os botões «Anterior» / «Seguinte» abaixo da janela de visualização.

Se desativar as miniaturas desnecessárias, elas não são eliminadas da galeria, mas são ignoradas ao percorrer — permitindo reunir um conjunto curto de trabalho com duas ou três fotografias ou cartas adequadas e alternar rapidamente apenas entre elas.

Além disso, nos cabeçalhos das subsecções «Cartas» e «As minhas fotos» existem interruptores gerais que permitem desativar com um clique todas as cartas ou todas as fotografias carregadas (desde que permaneça pelo menos um elemento ativo na subsecção vizinha) e voltar a ativar de uma vez todas as cartas ou fotografias que estavam ativas antes de serem desligadas.
<br>

> [!NOTE]
> Passe o cursor sobre os ícones <span data-icon="tipInfo"></span> e <span data-icon="tipHelp"></span> junto aos elementos da interface para ver sugestões detalhadas sobre o seu funcionamento.
