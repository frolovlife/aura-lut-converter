# Visão geral da interface e dos módulos

A janela do **Aura LUT Converter** está dividida numa barra superior com o menu principal e três módulos de trabalho que cobrem todo o fluxo: desde a geração de um modelo Identity Hald CLUT até à conversão em lote e inspeção visual.

## 1. Menu principal

* **Gama de cores (`sRGB` / `Display P3`)** — alterna o perfil de cor da área de pré-visualização (`Display P3` fica ativo em monitores e navegadores com suporte a gama alargada).
* **Atalhos** — abre uma folha de consulta com atalhos de teclado e ações do rato para a fila, pré-visualização e documentação.
* **Ajuda** — guias passo a passo, folhas de referência para editores de fotografia, referência de formatos e perguntas frequentes.
* **Sobre** — capacidades do programa, lista completa de funcionalidades e informações da versão.
* **Idioma** — mudança instantânea da interface e de toda a documentação entre 20 idiomas.

## 2. Gerador Identity Hald CLUT

O módulo no canto superior esquerdo cria uma tabela neutra de referência sem correção de cor (PNG de 16 bits sem perdas) para captar ajustes de qualquer editor:

* **Level 4–16** — gera uma Hald CLUT quadrada equivalente a uma grelha 3D de **16³** a **256³** (o equilíbrio ideal entre velocidade e precisão é **Level 8**, **64³**).
* **OBS CLUT (64³)** — cria uma tabela quadrada de **512×512 px** com estrutura em mosaico pronta para o filtro **Aplicar LUT** no OBS Studio.

## 3. Conversor de LUT em lote

O módulo principal na coluna esquerda para descodificar, validar e converter ficheiros através de interpolação tetraédrica:

* **Filtro de tamanho de entrada** — filtra Hald CLUTs matriciais de dimensões indesejadas antes da conversão (`Auto` permite converter todos os tamanhos suportados).
* **Formatos de saída** — seleção múltipla de `.CUBE`, `.3DL`, `.VLT` e `OBS CLUT`. Quando vários formatos são selecionados, o arquivo ZIP resultante organiza-os em pastas separadas.
* **Tamanho da grelha de saída** — define a densidade do cubo 3D final (`Auto` mantém a dimensão original; `.VLT` é fixado em **17³** e `OBS CLUT` em **64³**).
* **Fila de ficheiros** — suporta arrastar e largar, seleção múltipla e remoção de ficheiros (todos os atalhos de teclado e rato estão na folha de consulta do menu principal).
* **Diagnóstico e limpeza** — destaca automaticamente ficheiros inválidos e alerta para potenciais problemas (LUT vazia sem alterações, corte de gama, saltos bruscos de cor). O botão **Remover inválidos** limpa os ficheiros com erros num clique.

## 4. Pré-visualização de LUT

Módulo interativo na coluna direita para verificação imediata da LUT selecionada na fila:

* **Janela de comparação** — arrastar a cortina compara a imagem original (esquerda) e o resultado com LUT (direita).
* **Intensidade da LUT (0%–100%)** — ajusta suavemente a força da LUT aplicada. Um duplo clique na etiqueta ou na percentagem repõe o controlo para **100%**.
* **Tabelas de teste e fotos próprias** — 8 tabelas de calibração integradas (mistura cinema, tons de pele, tabela de 24 amostras, gradientes, recorte, sistema de zonas, vetorescópio e gama de cores) além do carregamento de imagens próprias.
* **Controlos de visualização** — o botão do olho ativa e desativa a pré-visualização, e o seletor ao lado da lista alterna rapidamente entre **Dividida**, **Com LUT** e **Sem LUT**.
