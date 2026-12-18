<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** é&nbsp;uma aplicação para&nbsp;trabalhar com&nbsp;tabelas de&nbsp;consulta de&nbsp;cores (LUT) utilizadas na&nbsp;gradação de&nbsp;cor de&nbsp;fotografias, vídeos e&nbsp;material cinematográfico. Foi concebida para&nbsp;fotógrafos, videógrafos, retocadores, editores, coloristas, streamers e&nbsp;criadores de&nbsp;conteúdo.

Esta aplicação web autónoma permite gerar cartas Identity Hald CLUT para&nbsp;criar as&nbsp;suas próprias LUT e&nbsp;converter em&nbsp;lote ficheiros LUT de&nbsp;um&nbsp;formato para&nbsp;outro com&nbsp;elevada precisão através de&nbsp;interpolação 3D&nbsp;tetraédrica. Um&nbsp;visualizador interativo Antes / Depois integrado ajuda a&nbsp;escolher a&nbsp;LUT certa para&nbsp;cada projeto.

**Aura LUT Converter** funciona totalmente de&nbsp;forma local no&nbsp;seu navegador, sem enviar ficheiros para&nbsp;qualquer servidor e&nbsp;sem dependências externas.

## Funcionalidades principais

* **Predefinições do&nbsp;Lightroom e&nbsp;Photoshop&nbsp;— em&nbsp;qualquer editor de&nbsp;vídeo.** Transforme as&nbsp;suas predefinições de&nbsp;cor favoritas em&nbsp;3D&nbsp;LUT universais para&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio e&nbsp;monitores de&nbsp;câmara.
* **Privacidade total e&nbsp;velocidade instantânea.** Todos os&nbsp;ficheiros são processados diretamente no&nbsp;seu navegador. O&nbsp;material original, as&nbsp;predefinições comerciais e&nbsp;as&nbsp;imagens de&nbsp;teste nunca saem do&nbsp;seu computador.
* **Inspeção Antes / Depois em&nbsp;tempo real nas suas fotos e&nbsp;cartas de&nbsp;teste.** Avalie o&nbsp;comportamento de&nbsp;uma LUT em&nbsp;tempo real com&nbsp;o&nbsp;controlo deslizante: verifique tons de&nbsp;pele, suavidade de&nbsp;degradês e&nbsp;corte de&nbsp;sombras e&nbsp;altas luzes em&nbsp;cartas de&nbsp;diagnóstico ou&nbsp;nas suas próprias fotografias.
* **Proteção inteligente contra LUT defeituosas.** O&nbsp;conversor avisa automaticamente se&nbsp;tiverem sido incluídos por&nbsp;engano vinhetagem, grão de&nbsp;película ou&nbsp;nitidez numa LUT, ou&nbsp;se&nbsp;a&nbsp;tabela estiver vazia (identidade).
* **Conversão em&nbsp;lote.** Arraste dezenas de&nbsp;ficheiros de&nbsp;uma só vez, converta-os para&nbsp;vários formatos em&nbsp;simultâneo e&nbsp;transfira um&nbsp;arquivo ZIP organizado e&nbsp;estruturado.
* **Fluxo de&nbsp;trabalho completo por&nbsp;teclado.** Percorra rapidamente as&nbsp;LUT carregadas, alterne entre cartas de&nbsp;teste e&nbsp;fotos, ative ou&nbsp;desative a&nbsp;pré-visualização e&nbsp;remova ficheiros desnecessários da&nbsp;fila através de&nbsp;atalhos de&nbsp;teclado.

## Lista completa de&nbsp;funcionalidades

* **Geração de&nbsp;cartas de&nbsp;referência (Identity Hald CLUT):**
  * Cartas PNG **Hald CLUT** de&nbsp;16&nbsp;bits sem perdas para&nbsp;**Level&nbsp;4–16**.
  * Carta de&nbsp;referência **OBS CLUT** de&nbsp;16&nbsp;bits (disposição em&nbsp;mosaico 8×8) para&nbsp;OBS Studio e&nbsp;XSplit.
* **Importação e&nbsp;descodificação de&nbsp;formatos:**
  * Cartas matriciais **Hald CLUT** e&nbsp;**OBS CLUT**: **PNG** (8/16&nbsp;bits, RGB/RGBA) e&nbsp;**TIFF** (8/16&nbsp;bits, RGB/RGBA, sem compressão ou&nbsp;comprimido com&nbsp;**LZW** e&nbsp;**ZIP/Deflate** na&nbsp;ordem de&nbsp;bytes IBM e&nbsp;Macintosh).
  * 3D&nbsp;LUT de&nbsp;texto: **.CUBE** (qualquer tamanho cúbico de&nbsp;grelha e&nbsp;intervalo de&nbsp;sinal/entrada personalizado), **.3DL** (deteção automática de&nbsp;profundidade de&nbsp;8/10/12/16&nbsp;bits e&nbsp;suporte de&nbsp;tabela shaper) e&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * 1D&nbsp;LUT de&nbsp;texto: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT** com&nbsp;expansão automática das&nbsp;curvas para&nbsp;um&nbsp;cubo 3D&nbsp;de&nbsp;65³.
* **Controlo de&nbsp;qualidade e&nbsp;diagnóstico:**
  * Validação de&nbsp;cabeçalhos, profundidade de&nbsp;bits, modelo de&nbsp;cor (rejeição de&nbsp;CMYK e&nbsp;escala de&nbsp;cinzentos), proporção quadrada e&nbsp;resoluções suportadas.
  * Análise automática do&nbsp;cubo 3D&nbsp;para&nbsp;detetar tabelas vazias (identidade), ruído/grão, nitidez/microcontraste e&nbsp;irregularidades espaciais (vinhetagem, degradês, máscaras).
* **Conversão em&nbsp;lote e&nbsp;empacotamento:**
  * Carregamento múltiplo por&nbsp;arrastar e&nbsp;largar ou&nbsp;seletor de&nbsp;ficheiros com&nbsp;filtragem automática de&nbsp;duplicados.
  * Filtragem por&nbsp;nível Hald de&nbsp;entrada e&nbsp;omissão automática de&nbsp;conversões redundantes (converter um&nbsp;ficheiro exatamente para&nbsp;o&nbsp;mesmo formato e&nbsp;tamanho de&nbsp;grelha).
  * Interpolação 3D&nbsp;tetraédrica dos&nbsp;nós (quando os&nbsp;tamanhos de&nbsp;grelha de&nbsp;entrada e&nbsp;saída diferem) para&nbsp;a&nbsp;máxima precisão cromática.
  * Empacotamento dos&nbsp;ficheiros convertidos num&nbsp;único arquivo ZIP organizado automaticamente em&nbsp;subpastas ao&nbsp;selecionar vários formatos de&nbsp;saída.
* **Exportação:**
  * **.CUBE**&nbsp;— padrão da&nbsp;indústria com&nbsp;precisão de&nbsp;vírgula flutuante de&nbsp;32&nbsp;bits.
  * **.3DL**&nbsp;— formato de&nbsp;12&nbsp;bits (0–4095) com&nbsp;tabela shaper de&nbsp;10&nbsp;bits (0–1023).
  * **.VLT**&nbsp;— formato de&nbsp;12&nbsp;bits para&nbsp;câmaras Panasonic VariCam e&nbsp;Lumix (grelha fixa de&nbsp;17³ e&nbsp;normalização automática de&nbsp;nomes de&nbsp;ficheiros 8.3).
  * **OBS CLUT**&nbsp;— PNG matricial de&nbsp;16&nbsp;bits sem perdas (512×512&nbsp;px, grelha de&nbsp;64³ em&nbsp;mosaico 8×8).
* **Pré-visualização interativa e&nbsp;controlos:**
  * Seleção da&nbsp;gama de&nbsp;cores de&nbsp;pré-visualização (**sRGB**&nbsp;/ **Display P3**) com&nbsp;deteção automática das&nbsp;capacidades do&nbsp;ecrã.
  * Controlo deslizante Antes / Depois em&nbsp;tempo real e&nbsp;alternância instantânea de&nbsp;modo (Vista dividida, Só LUT, Só original).
  * 8&nbsp;cartas de&nbsp;teste de&nbsp;diagnóstico procedurais com&nbsp;descrições integradas e&nbsp;suporte para&nbsp;até 10&nbsp;fotos personalizadas com&nbsp;deteção de&nbsp;duplicados.
  * Localização completa da&nbsp;interface e&nbsp;da&nbsp;documentação integrada com&nbsp;alternância instantânea.
  * Navegação por&nbsp;teclado: percorrer as&nbsp;LUT na&nbsp;fila, remover itens da&nbsp;fila, iniciar a&nbsp;conversão, alternar cartas de&nbsp;teste e&nbsp;fotos e&nbsp;controlar os&nbsp;modos de&nbsp;pré-visualização.

## Tamanhos de&nbsp;grelha suportados

* **Cartas e&nbsp;tabelas de&nbsp;entrada:** **Hald CLUT Level&nbsp;4–16** (16³–256³), **3D&nbsp;LUT** de&nbsp;texto de&nbsp;qualquer tamanho cúbico e&nbsp;**1D&nbsp;LUT** (256–4.096+ pontos expandidos automaticamente para&nbsp;65³).
* **Tabelas de&nbsp;saída:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** e&nbsp;**Igual à&nbsp;origem (1:1)**. Consulte a&nbsp;[Referência de&nbsp;formatos e&nbsp;tamanhos de&nbsp;grelha LUT](help-formats.md) para&nbsp;especificações detalhadas e&nbsp;recomendações de&nbsp;escolha.

## Histórico de versões

Pode consultar o registo completo de alterações na página [Histórico de versões](changelog.md).

## Sobre o&nbsp;autor

**Aura LUT Converter** foi criado por&nbsp;**Alexey Frolov**, fotógrafo, retocador e&nbsp;criador de&nbsp;conteúdo russo. O&nbsp;projeto nasceu da&nbsp;falta de&nbsp;uma ferramenta leve, rápida e&nbsp;fiável para&nbsp;converter e&nbsp;inspecionar LUT&nbsp;— mesmo entre software comercial.

O&nbsp;repositório do&nbsp;projeto está disponível no&nbsp;[GitHub](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> A&nbsp;interface e&nbsp;a&nbsp;documentação originais foram escritas em&nbsp;russo. As&nbsp;traduções para&nbsp;outros idiomas foram criadas com&nbsp;ajuda de&nbsp;IA. Se&nbsp;detetar alguma imprecisão ou&nbsp;quiser comunicar um&nbsp;erro, abra uma&nbsp;**Issue** ou&nbsp;um&nbsp;**Pull Request** no&nbsp;GitHub em&nbsp;inglês ou&nbsp;em&nbsp;russo.

---

![Zero Dependencies](https://shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://shields.io/badge/JavaScript-Vanilla-yellow) ![License: MPL 2.0](https://shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)
