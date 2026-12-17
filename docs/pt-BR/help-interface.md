# Visão geral da interface e dos módulos

A janela do **Aura LUT Converter** é dividida em uma barra superior com o menu principal e três módulos de trabalho que cobrem todo o fluxo: desde a criação de um modelo Identity Hald CLUT até a conversão em lote e inspeção visual.

## 1. Menu principal

* **Gama de cores (`sRGB` / `Display P3`)** — alterna o perfil de cor da área de pré-visualização (`Display P3` fica ativo em monitores e navegadores com suporte a ampla gama de cores).
* **Atalhos** — abre uma cola com atalhos de teclado e ações do mouse para a fila, pré-visualização e documentação.
* **Ajuda** — guias passo a passo, colas para editores de fotos, referência de formatos e perguntas frequentes.
* **Sobre** — capacidades do programa, lista completa de recursos e informações da versão.
* **Idioma** — troca instantânea da interface e de toda a documentação entre 20 idiomas.

## 2. Gerador Identity Hald CLUT

O módulo no canto superior esquerdo cria uma tabela neutra de referência sem correção de cor (PNG de 16 bits sem perdas) para capturar ajustes de qualquer editor:

* **Level 4–16** — gera uma Hald CLUT quadrada equivalente a uma grade 3D de **16³** a **256³** (o equilíbrio ideal entre velocidade e precisão é **Level 8**, **64³**).
* **OBS CLUT (64³)** — cria uma tabela quadrada de **512×512 px** com estrutura em ladrilhos pronta para o filtro **Aplicar LUT** no OBS Studio.

## 3. Conversor de LUT em lote

O módulo principal na coluna esquerda para decodificar, validar e converter arquivos usando interpolação tetraédrica:

* **Filtro de tamanho de entrada** — filtra Hald CLUTs raster de dimensões indesejadas antes da conversão (`Auto` permite converter todos os tamanhos compatíveis).
* **Formatos de saída** — seleção múltipla de `.CUBE`, `.3DL`, `.VLT` e `OBS CLUT`. Quando vários formatos são selecionados ao mesmo tempo, o arquivo ZIP resultante os organiza em pastas separadas.
* **Tamanho da grade de saída** — define a densidade do cubo 3D final (`Auto` mantém a dimensão original; `.VLT` é fixado em **17³** e `OBS CLUT` em **64³**).
* **Fila de arquivos** — suporta arrastar e soltar, seleção múltipla e remoção de arquivos (todos os atalhos de teclado e mouse estão na cola do menu principal).
* **Diagnóstico e limpeza** — destaca automaticamente arquivos inválidos e alerta sobre possíveis problemas (LUT vazia sem alterações, corte de alcance, saltos bruscos de cor). O botão **Remover inválidos** limpa os arquivos com erros em um clique.

## 4. Pré-visualização de LUT

Módulo interativo na coluna direita para verificação imediata da LUT selecionada na fila:

* **Janela de comparação** — arrastar a cortina compara a imagem original (esquerda) com o resultado com LUT (direita).
* **Intensidade da LUT (0%–100%)** — ajusta suavemente a força da LUT aplicada. Um clique duplo no rótulo ou na porcentagem redefine o controle para **100%**.
* **Tabelas de teste e fotos próprias** — 8 tabelas de calibração integradas (mix cinema, tons de pele, tabela de 24 amostras, gradientes, recorte, sistema de zonas, vetorescópio e gama de cores) além do carregamento de suas próprias imagens.
* **Controles de visualização** — o botão do olho ativa e desativa a pré-visualização, enquanto o seletor ao lado da lista alterna rapidamente entre **Dividida**, **Com LUT** e **Sem LUT**.
