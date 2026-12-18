# Visão geral da interface e dos módulos

A janela do **Aura LUT Converter** está dividida numa barra superior com o menu principal e três módulos de trabalho que cobrem todo o fluxo: desde a geração de um modelo Hald CLUT até à conversão em lote e inspeção visual.

## 1. Menu principal

* **Gama de cores (`sRGB` / `Display P3`)** — seletor do perfil de cor da área de pré-visualização.
* **Atalhos** — folha de consulta de atalhos de teclado.
* **Ajuda** — guias passo a passo, folhas de referência para editores de fotografia, referência de formatos e perguntas frequentes.
* **Sobre** — capacidades do programa, lista completa de funcionalidades e informações da versão.
* **Idioma** — seletor de idioma da interface e da documentação.

## 2. Gerador Identity Hald CLUT

O módulo no canto superior esquerdo cria uma tabela neutra de referência sem correção de cor (PNG de 16 bits sem perdas) para captar ajustes de qualquer editor:

* **Level 4–16** — gera uma Hald CLUT quadrada equivalente a uma grelha 3D de **16³** a **256³**.
* **OBS CLUT (64³)** — cria uma Hald CLUT com estrutura em mosaico para OBS Studio e XSplit.

## 3. Conversor de LUT em lote

O módulo principal na coluna esquerda para descodificar, validar e converter ficheiros através de interpolação tetraédrica:

* **Filtro de Hald de entrada** — filtra Hald CLUTs matriciais de dimensões indesejadas antes da conversão (`Auto` permite converter todos os tamanhos suportados).
* **Formato LUT de saída** — formato LUT na exportação. Pode selecionar várias opções em simultâneo.
* **Tamanho da grelha de saída** — define a densidade do cubo 3D final (`Auto` mantém a dimensão original, `.VLT` é fixado em **17³**, `OBS CLUT` em **64³**).
* **Fila de ficheiros importados** — suporta arrastar e largar, seleção múltipla e remoção de ficheiros da fila. Destaca os ficheiros rejeitados e alerta para potenciais problemas.

## 4. Pré-visualização de LUT

Módulo interativo na coluna direita para verificação imediata da LUT selecionada na fila:

* **Janela de pré-visualização** — tem três modos: com cortina (predefinição), com LUT e sem LUT.
* **Intensidade da LUT (0%–100%)** — ajusta suavemente a força da LUT aplicada. Um duplo clique na etiqueta ou na percentagem repõe o controlo para 100%.
* **Controlos de visualização** — botão para ativar e desativar a pré-visualização e seletor de modos.
* **Tabelas de teste e fotos** — tabelas de calibração integradas e as suas fotos carregadas.

<br>

> [!NOTE]
> Passe o cursor sobre os ícones <span data-icon="info"></span> e <span data-icon="help"></span> junto aos controlos da interface para ver dicas detalhadas sobre o seu funcionamento.
