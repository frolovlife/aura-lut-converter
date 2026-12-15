# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><nobr><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg">&nbsp;English</a></nobr> · <nobr><a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg">&nbsp;Русский</a></nobr> · <nobr><a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg">&nbsp;Deutsch</a></nobr> · <nobr><a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg">&nbsp;Français</a></nobr> · <nobr><a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg">&nbsp;Español</a></nobr> · <nobr><a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg">&nbsp;Italiano</a></nobr> · <nobr><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg">&nbsp;<b>Português</b></nobr> · <nobr><a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg">&nbsp;Português (Brasil)</a></nobr> · <nobr><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg">&nbsp;Nederlands</a></nobr> · <nobr><a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg">&nbsp;Polski</a></nobr> · <nobr><a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg">&nbsp;Čeština</a></nobr> · <nobr><a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg">&nbsp;Română</a></nobr> · <nobr><a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg">&nbsp;Srpski (gajica)</a></nobr> · <nobr><a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg">&nbsp;Türkçe</a></nobr> · <nobr><a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg">&nbsp;Tiếng Việt</a></nobr> · <nobr><a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg">&nbsp;Bahasa Indonesia</a></nobr> · <nobr><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg">&nbsp;日本語</a></nobr> · <nobr><a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg">&nbsp;한국어</a></nobr> · <nobr><a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg">&nbsp;简体中文</a></nobr> · <nobr><a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg">&nbsp;繁體中文（香港）</a></nobr></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"></p>

---

**Aura LUT Converter** é uma&nbsp;ferramenta dedicada ao&nbsp;trabalho com&nbsp;Look-Up Tables (LUTs) utilizadas na&nbsp;gradação de&nbsp;cor de&nbsp;fotografia, vídeo e&nbsp;cinema. Foi concebida para&nbsp;fotógrafos, videógrafos, retocadores, editores de&nbsp;vídeo, coloristas, streamers e&nbsp;criadores de&nbsp;conteúdo.

Esta aplicação web autónoma gera cartas **Hald&nbsp;CLUT** neutras (identity) sem&nbsp;perdas para&nbsp;criar as&nbsp;suas próprias LUTs e&nbsp;realiza conversões em&nbsp;lote entre formatos LUT com&nbsp;precisão cirúrgica através de&nbsp;interpolação 3D&nbsp;tetraédrica. Um&nbsp;visualizador interativo Antes&nbsp;/ Depois integrado ajuda a&nbsp;avaliar e&nbsp;escolher a&nbsp;LUT certa para&nbsp;cada plano.

**Aura LUT Converter** funciona totalmente de&nbsp;forma local no&nbsp;seu navegador&nbsp;— nenhum ficheiro é alguma vez enviado para&nbsp;um&nbsp;servidor e&nbsp;não são utilizadas bibliotecas externas.

## Funcionalidades

* **Predefinições do&nbsp;Lightroom e&nbsp;Photoshop&nbsp;— prontas para&nbsp;qualquer editor de&nbsp;vídeo.** Transforme as&nbsp;suas predefinições de&nbsp;cor favoritas em&nbsp;LUTs 3D&nbsp;universais para&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio e&nbsp;monitores de&nbsp;câmara.
* **Privacidade total e&nbsp;velocidade instantânea.** Tudo é processado localmente dentro do&nbsp;seu navegador. As&nbsp;suas imagens originais, predefinições comerciais e&nbsp;fotogramas de&nbsp;teste nunca saem do&nbsp;seu computador.
* **Inspeção Antes&nbsp;/ Depois em&nbsp;tempo real nas&nbsp;suas fotos e&nbsp;cartas de&nbsp;teste.** Compare gradações ao&nbsp;vivo com&nbsp;a&nbsp;cortina divisória interativa: verifique tons de&nbsp;pele, suavidade de&nbsp;gradientes e&nbsp;corte nas&nbsp;sombras e&nbsp;altas-luzes em&nbsp;cartas de&nbsp;referência ou&nbsp;nas&nbsp;suas próprias fotografias.
* **Proteção inteligente contra LUTs defeituosas.** O&nbsp;conversor avisa-o automaticamente se&nbsp;uma&nbsp;LUT incluir acidentalmente vinhetagem, grão de&nbsp;filme, nitidez ou&nbsp;se&nbsp;revelar uma&nbsp;tabela neutra vazia.
* **Conversão em&nbsp;lote.** Arraste dezenas de&nbsp;ficheiros de&nbsp;uma&nbsp;só vez, converta-os simultaneamente para&nbsp;vários formatos e&nbsp;transfira um&nbsp;arquivo ZIP devidamente organizado.
* **Fluxo de&nbsp;trabalho rápido por&nbsp;teclado.** Percorra as&nbsp;LUTs em&nbsp;fila, alterne cartas de&nbsp;teste e&nbsp;fotos, ative/desative a&nbsp;pré-visualização e&nbsp;remova ficheiros da&nbsp;lista diretamente a&nbsp;partir do&nbsp;teclado.

## Lista completa de&nbsp;funcionalidades

* **Geração de&nbsp;referências neutras (Identity):**
  * Modelos PNG **Hald CLUT** de&nbsp;16&nbsp;bits sem&nbsp;perdas para&nbsp;os&nbsp;níveis **Level&nbsp;4–16**.
  * Modelo **OBS CLUT** de&nbsp;16&nbsp;bits sem&nbsp;perdas (disposição em&nbsp;mosaico 8×8) para&nbsp;OBS Studio e&nbsp;XSplit.
* **Importação e&nbsp;descodificação de&nbsp;formatos:**
  * Imagens raster **Hald CLUT** e&nbsp;**OBS CLUT**: **PNG** (8/16&nbsp;bits, RGB/RGBA) e&nbsp;**TIFF** (8/16&nbsp;bits, RGB/RGBA, sem&nbsp;compressão bem como comprimido com&nbsp;**LZW** e&nbsp;**ZIP/Deflate** na&nbsp;ordem de&nbsp;bytes IBM e&nbsp;Macintosh).
  * LUTs 3D&nbsp;de&nbsp;texto: **.CUBE** (qualquer tamanho de&nbsp;grelha cúbica e&nbsp;intervalo de&nbsp;sinal de&nbsp;entrada personalizado), **.3DL** (deteção automática de&nbsp;profundidade de&nbsp;8/10/12/16&nbsp;bits e&nbsp;suporte para&nbsp;tabela shaper) e&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * LUTs 1D&nbsp;de&nbsp;texto: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT** e&nbsp;**.LUT** com&nbsp;expansão automática de&nbsp;curvas para&nbsp;um&nbsp;cubo 3D&nbsp;de&nbsp;65³.
* **Controlo de&nbsp;qualidade e&nbsp;diagnóstico:**
  * Validação de&nbsp;cabeçalhos, profundidade de&nbsp;bits, modelo de&nbsp;cor (rejeição de&nbsp;CMYK e&nbsp;tons de&nbsp;cinzento), proporção quadrada e&nbsp;resoluções de&nbsp;imagem suportadas.
  * Diagnóstico automático do&nbsp;cubo 3D&nbsp;para&nbsp;tabelas vazias (identity), ruído e&nbsp;grão, halos de&nbsp;nitidez&nbsp;/ microcontraste e&nbsp;irregularidades espaciais (vinhetagem, gradientes, máscaras).
* **Conversão em&nbsp;lote e&nbsp;empacotamento:**
  * Carregamento de&nbsp;vários ficheiros por&nbsp;Drag&nbsp;&amp;&nbsp;Drop ou&nbsp;seletor de&nbsp;ficheiros com&nbsp;filtragem automática de&nbsp;duplicados.
  * Filtragem de&nbsp;imagens Hald de&nbsp;entrada por&nbsp;nível e&nbsp;omissão automática de&nbsp;conversões redundantes (converter um&nbsp;ficheiro exatamente para&nbsp;o&nbsp;mesmo formato e&nbsp;tamanho de&nbsp;grelha).
  * Interpolação 3D&nbsp;tetraédrica de&nbsp;pontos de&nbsp;controlo (sempre que os&nbsp;tamanhos das&nbsp;grelhas de&nbsp;entrada e&nbsp;saída diferem) para&nbsp;máxima precisão cromática.
  * Empacotamento automático dos&nbsp;resultados do&nbsp;lote num&nbsp;único arquivo ZIP, organizado em&nbsp;subpastas por&nbsp;formato quando são selecionados vários formatos de&nbsp;saída.
* **Exportação:**
  * **.CUBE**&nbsp;— formato padrão da&nbsp;indústria em&nbsp;vírgula flutuante de&nbsp;32&nbsp;bits.
  * **.3DL**&nbsp;— formato inteiro de&nbsp;12&nbsp;bits (0–4095) com&nbsp;tabela shaper de&nbsp;10&nbsp;bits (0–1023).
  * **.VLT**&nbsp;— formato de&nbsp;12&nbsp;bits para&nbsp;câmaras Panasonic VariCam e&nbsp;Lumix (grelha fixa de&nbsp;17³ e&nbsp;formatação automática de&nbsp;nomes de&nbsp;ficheiros em&nbsp;8.3).
  * **OBS CLUT**&nbsp;— PNG de&nbsp;16&nbsp;bits sem&nbsp;perdas (512×512&nbsp;px, grelha de&nbsp;64³ em&nbsp;mosaico 8×8) para&nbsp;OBS Studio e&nbsp;XSplit.
* **Pré-visualização interativa e&nbsp;controlos:**
  * Gama de&nbsp;cores de&nbsp;pré-visualização selecionável (**sRGB**&nbsp;/ **Display P3**) com&nbsp;deteção automática das&nbsp;capacidades do&nbsp;monitor.
  * Comparação Antes&nbsp;/ Depois em&nbsp;tempo real com&nbsp;cortina divisória arrastável e&nbsp;modos de&nbsp;visualização rápida (Vista dividida, Apenas LUT, Apenas original).
  * 8&nbsp;cartas de&nbsp;teste procedurais com&nbsp;descrições integradas e&nbsp;suporte para&nbsp;até 10&nbsp;fotos do&nbsp;utilizador com&nbsp;deteção de&nbsp;duplicados.
  * Localização completa da&nbsp;interface e&nbsp;da&nbsp;documentação com&nbsp;alternância instantânea ao&nbsp;vivo.
  * Atalhos de&nbsp;teclado para&nbsp;navegar na&nbsp;fila de&nbsp;LUTs, remover itens, iniciar a&nbsp;conversão, alternar cartas de&nbsp;teste/fotos e&nbsp;alterar modos de&nbsp;pré-visualização.

## Tamanhos de&nbsp;grelha suportados

* **Cartas e&nbsp;tabelas de&nbsp;entrada:** **Hald CLUT Level&nbsp;4–16** (16³–256³), **LUTs 3D** de&nbsp;texto de&nbsp;qualquer tamanho cúbico e&nbsp;**LUTs 1D** (256–4.096+ pontos expandidos automaticamente para&nbsp;65³).
* **Tabelas de&nbsp;saída:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** e&nbsp;**Igual à&nbsp;origem (1:1)**.

## Executar a&nbsp;aplicação

Recomenda-se vivamente executar a&nbsp;aplicação online através do&nbsp;**GitHub Pages** em&nbsp;**[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (adicione-a aos&nbsp;favoritos do&nbsp;navegador) para&nbsp;utilizar sempre a&nbsp;versão mais recente.

Se&nbsp;necessário, pode transferir o&nbsp;repositório e&nbsp;executar a&nbsp;aplicação localmente através de&nbsp;qualquer servidor HTTP (como o&nbsp;servidor integrado do&nbsp;Python ou&nbsp;Node.js):

#### Opção 1: Python 3
No&nbsp;terminal, a&nbsp;partir da&nbsp;pasta raiz do&nbsp;projeto:

```bash
python -m http.server 8080
```

#### Opção 2: Node.js
No&nbsp;terminal, a&nbsp;partir da&nbsp;pasta raiz do&nbsp;projeto (não requer instalação&nbsp;— o&nbsp;`npx` iniciará automaticamente um&nbsp;servidor local):

```bash
npx serve -l 8080 .
```

Após iniciar, abra `http://localhost:8080` num&nbsp;navegador moderno (`Chrome`, `Edge`, `Firefox`, `Safari`).

> [!WARNING]
> Abrir `index.html` diretamente a&nbsp;partir do&nbsp;disco (`file://`) não funcionará devido às&nbsp;restrições de&nbsp;segurança dos&nbsp;navegadores para&nbsp;módulos ES (`type="module"`).

---

> [!NOTE]
> A&nbsp;interface e&nbsp;a&nbsp;documentação originais foram escritas em&nbsp;russo. As&nbsp;traduções para&nbsp;outros idiomas foram criadas com&nbsp;a&nbsp;ajuda de&nbsp;IA. Se&nbsp;detetar alguma imprecisão ou&nbsp;quiser reportar um&nbsp;erro, abra uma&nbsp;**Issue** ou&nbsp;um&nbsp;**Pull Request** no&nbsp;GitHub em&nbsp;inglês ou&nbsp;russo.

---

Distribuído sob a&nbsp;**Mozilla Public License 2.0 (MPL-2.0)**. Consulte [LICENSE](LICENSE) para&nbsp;obter mais detalhes.
