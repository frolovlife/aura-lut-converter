# Visão geral da interface e dos módulos

A janela do **Aura LUT Converter** é dividida em uma barra superior com o menu principal e três módulos de trabalho que cobrem todo o fluxo: desde a criação de um modelo Hald CLUT até a conversão em lote e inspeção visual.

## 1. Menu principal

* **Gama de cores (`sRGB` / `Display P3`)** — seletor do perfil de cor da área de pré-visualização.
* **Atalhos** — cola de atalhos de teclado.
* **Ajuda** — guias passo a passo, colas para editores de fotos, referência de formatos e perguntas frequentes.
* **Sobre** — capacidades do programa, lista completa de recursos e informações da versão.
* **Idioma** — seletor de idioma da interface e da documentação.

## 2. Gerador Identity Hald CLUT

O módulo no canto superior esquerdo cria uma tabela neutra de referência sem correção de cor (PNG de 16 bits sem perdas) para capturar ajustes de qualquer editor:

* **Level 4–16** — gera uma Hald CLUT quadrada equivalente a uma grade 3D de **16³** a **256³**.
* **OBS CLUT (64³)** — cria uma Hald CLUT com estrutura em ladrilhos para OBS Studio e XSplit.

## 3. Conversor de LUT em lote

O módulo principal na coluna esquerda para decodificar, validar e converter arquivos usando interpolação tetraédrica:

* **Filtro de Hald de entrada** — filtra Hald CLUTs raster de dimensões indesejadas antes da conversão (`Auto` permite converter todos os tamanhos compatíveis).
* **Formato LUT de saída** — formato de LUT na exportação. É possível selecionar várias opções ao mesmo tempo.
* **Tamanho da grade de saída** — define a densidade do cubo 3D final (`Auto` mantém a dimensão original, `.VLT` é fixado em **17³**, `OBS CLUT` em **64³**).
* **Fila de arquivos importados** — suporta arrastar e soltar, seleção múltipla e remoção de arquivos da fila. Destaca os arquivos rejeitados e alerta sobre possíveis problemas.

## 4. Pré-visualização de LUT

Módulo interativo na coluna direita para verificação imediata da LUT selecionada na fila:

* **Janela de pré-visualização** — possui três modos: com cortina (padrão), com LUT e sem LUT.
* **Intensidade da LUT (0%–100%)** — ajusta suavemente a força da LUT aplicada. Um clique duplo no rótulo ou na porcentagem redefine o controle para 100%.
* **Controles de visualização** — botão para ativar e desativar a pré-visualização e seletor de modos.
* **Tabelas de teste e fotos** — tabelas de calibração integradas e suas fotos carregadas.

<br>

> [!NOTE]
> Passe o cursor sobre os ícones <span data-icon="info"></span> e <span data-icon="help"></span> ao lado dos controles da interface para ver dicas detalhadas sobre o funcionamento deles.
