# Início rápido e visão geral da interface

## Início rápido

Se você precisa apenas converter um ou vários LUTs sem configurações extras:

1. **Adicione arquivos** — arraste os LUTs desejados (ou uma pasta inteira / arquivo ZIP) diretamente para a área de importação no painel esquerdo ou clique nela para selecionar os arquivos manualmente.
2. **Escolha o formato de saída** — marque na lista o formato desejado (por exemplo, **.CUBE**, **.3DL**, **.XMP**, **.COSTYLEPACK** ou **OBS CLUT**).
3. **Clique em "Converter"** — o programa verificará se há erros nos LUTs, fará o cálculo conforme a grade escolhida e oferecerá salvar o arquivo final ou um arquivo ZIP estruturado.

Se você quiser criar seu próprio LUT do zero, ajustar com precisão os parâmetros de conversão ou selecionar visualmente os melhores LUTs em cartas de calibração e em suas próprias fotos, confira abaixo uma visão geral de todos os módulos do programa.

---

## Visão geral dos módulos do programa

A janela do **Aura LUT Converter** é dividida em uma barra superior com o menu principal e três painéis com quatro módulos de trabalho que cobrem todo o ciclo de trabalho com cores.

### 1. Menu principal

* **Teclas de atalho** — guia rápido completo com as combinações de teclas para o seu sistema operacional.
* **Configurações** — escolha do espaço de cor de visualização (**sRGB** / **Display P3**), exibição dos módulos, comportamento da fila e das notificações, formato e qualidade das capturas de tela, salvamento de configurações e fotos carregadas entre sessões e opções de diagnóstico de LUT.
* **Ajuda** — guias passo a passo, dicas rápidas para editores de fotos, especificações técnicas e perguntas frequentes com respostas.
* **Sobre** — breve descrição dos recursos, histórico de versões e informações sobre o autor.
* **Idioma** — troca instantânea do idioma da interface e da documentação (20 idiomas).

### 2. Gerador de Identity Hald CLUT

Este módulo na parte superior do painel esquerdo (pode ser desativado nas [configurações](help-settings.md)) cria uma tabela neutra de referência sem color grading (**PNG** de 16 bits sem perdas) para capturar a correção de cor de qualquer editor:

* **Level 4–16** — gera um **Hald CLUT** quadrado equivalente a uma grade 3D de **16³** a **256³**.
* **OBS CLUT (64³)** — cria um **Hald CLUT** em blocos (8×8 blocos, 512×512 px) para OBS Studio e XSplit.

### 3. Conversor

Módulo principal no painel esquerdo para decodificar, verificar e reamostrar arquivos por meio de interpolação 3D tetraédrica:

* **Área de importação e fila de arquivos** — aceita arquivos individuais, pastas inteiras e arquivos ZIP por Drag & Drop ou pelo seletor, descartando duplicatas automaticamente. Conta com ferramentas de seleção em massa, inversão, ordenação e limpeza, verifica cada LUT e alerta sobre arquivos vazios (identity), ruído, nitidez, quebras nas curvas ou vinheta.
* **Formato LUT de saída** — formato de exportação. Você pode escolher vários formatos de uma vez — o programa organizará os resultados em subpastas dentro de um único arquivo ZIP.
* **Tamanho da grade de saída** — define a densidade do cubo 3D final ("1:1" mantém a densidade original, para **.VLT** é fixado em **17³** e para **OBS CLUT** em **64³**).

### 4. Monitor visual

Módulo interativo no painel central para verificação visual instantânea do LUT selecionado na fila:

* **Janela de visualização** — desligada por padrão; após ativada, funciona em três modos: **"Cortina"** (visualização dividida com cortina), **"LUT"** e **"Original"**.
* **Controles de visualização** — ativação e desativação da visualização e seletor de modos de exibição.
* **Intensidade do LUT (0–100%)** — ajusta suavemente a força de aplicação do LUT. Um clique duplo no rótulo ou no valor percentual redefine o controle deslizante para 100%.
* **Navegação na galeria e captura** — botões "Anterior" e "Próximo" para navegar pelas cartas de calibração e fotos da galeria, além de um botão para salvar rapidamente uma captura comparativa.

### 5. Galeria de cartas de calibração e fotos

Módulo no painel direito para escolher a imagem na qual o funcionamento do LUT é testado:

* **Cartas de calibração** — 9 cartas integradas para avaliar tons de pele, suavidade de gradientes e recorte nos realces e sombras, com dicas detalhadas para cada carta.
* **Fotos personalizadas** — possibilidade de carregar até 15 fotos próprias para testar LUTs em imagens reais e, se desejar, mantê-las salvas entre sessões.

Cada miniatura na galeria tem seu próprio interruptor que controla sua participação na navegação sequencial. Quando ativado, a carta ou foto participa ao avançar com as setas <kbd>←</kbd> / <kbd>→</kbd> no teclado e com os botões "Anterior" / "Próximo" abaixo da janela de visualização.

Se você desativar miniaturas desnecessárias, elas não são excluídas da galeria, mas são puladas ao navegar — assim você pode montar um conjunto rápido de trabalho com duas ou três fotos ou cartas adequadas e alternar rapidamente apenas entre elas.

Além disso, nos cabeçalhos das subseções "Cartas" e "Minhas fotos" há interruptores gerais que permitem desativar com um clique todas as cartas ou todas as fotos carregadas (desde que permaneça pelo menos um item ativo na subseção vizinha) e reativar de uma vez todas as cartas ou fotos que estavam ativadas antes de serem desligadas.
<br>

> [!NOTE]
> Passe o cursor sobre os ícones <span data-icon="tipInfo"></span> e <span data-icon="tipHelp"></span> ao lado dos elementos da interface para ver dicas detalhadas sobre seu funcionamento.
