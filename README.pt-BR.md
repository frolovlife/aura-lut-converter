# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><nobr><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg">&nbsp;English</a></nobr> · <nobr><a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg">&nbsp;Русский</a></nobr> · <nobr><a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg">&nbsp;Deutsch</a></nobr> · <nobr><a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg">&nbsp;Français</a></nobr> · <nobr><a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg">&nbsp;Español</a></nobr> · <nobr><a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg">&nbsp;Italiano</a></nobr> · <nobr><a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg">&nbsp;Português</a></nobr> · <nobr><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg">&nbsp;<b>Português (Brasil)</b></nobr> · <nobr><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg">&nbsp;Nederlands</a></nobr> · <nobr><a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg">&nbsp;Polski</a></nobr> · <nobr><a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg">&nbsp;Čeština</a></nobr> · <nobr><a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg">&nbsp;Română</a></nobr> · <nobr><a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg">&nbsp;Srpski (gajica)</a></nobr> · <nobr><a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg">&nbsp;Türkçe</a></nobr> · <nobr><a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg">&nbsp;Tiếng Việt</a></nobr> · <nobr><a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg">&nbsp;Bahasa Indonesia</a></nobr> · <nobr><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg">&nbsp;日本語</a></nobr> · <nobr><a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg">&nbsp;한국어</a></nobr> · <nobr><a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg">&nbsp;简体中文</a></nobr> · <nobr><a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg">&nbsp;繁體中文（香港）</a></nobr></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"></p>

---

**Aura LUT Converter** é uma&nbsp;ferramenta dedicada ao&nbsp;trabalho com&nbsp;Look-Up Tables (LUTs) usadas na&nbsp;gradação de&nbsp;cores de&nbsp;fotografia, vídeo e&nbsp;cinema. Foi criada para&nbsp;fotógrafos, videomakers, retocadores, editores de&nbsp;vídeo, coloristas, streamers e&nbsp;criadores de&nbsp;conteúdo.

Esta aplicação web independente gera cartas **Hald&nbsp;CLUT** neutras (identity) sem&nbsp;perdas para&nbsp;criar suas próprias LUTs e&nbsp;realiza conversões em&nbsp;lote entre formatos LUT com&nbsp;precisão cirúrgica por&nbsp;meio de&nbsp;interpolação 3D&nbsp;tetraédrica. Um&nbsp;visualizador interativo Antes&nbsp;/ Depois integrado ajuda você a&nbsp;avaliar e&nbsp;escolher a&nbsp;LUT ideal para&nbsp;cada cena.

**Aura LUT Converter** roda totalmente localmente no&nbsp;seu navegador&nbsp;— nenhum arquivo é enviado a&nbsp;servidores e&nbsp;nenhuma biblioteca externa é utilizada.

## Recursos

* **Presets do&nbsp;Lightroom e&nbsp;Photoshop&nbsp;— prontos para&nbsp;qualquer editor de&nbsp;vídeo.** Transforme seus presets de&nbsp;cor favoritos em&nbsp;LUTs 3D&nbsp;universais para&nbsp;DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio e&nbsp;monitores de&nbsp;câmera.
* **Privacidade completa e&nbsp;velocidade instantânea.** Tudo é processado localmente direto no&nbsp;seu navegador. Suas imagens originais, presets comerciais e&nbsp;quadros de&nbsp;teste nunca saem do&nbsp;seu computador.
* **Inspeção Antes&nbsp;/ Depois em&nbsp;tempo real nas&nbsp;suas fotos e&nbsp;cartas de&nbsp;teste.** Compare gradações ao&nbsp;vivo usando a&nbsp;cortina divisória interativa: avalie tons de&nbsp;pele, suavidade de&nbsp;gradientes e&nbsp;corte em&nbsp;sombras e&nbsp;altas-luzes em&nbsp;cartas de&nbsp;referência ou&nbsp;nas&nbsp;suas próprias fotos.
* **Proteção inteligente contra LUTs defeituosas.** O&nbsp;conversor avisa automaticamente se&nbsp;uma&nbsp;LUT tiver incorporado acidentalmente vinheta, grão de&nbsp;filme, nitidez ou&nbsp;se&nbsp;for uma&nbsp;tabela neutra vazia.
* **Conversão em&nbsp;lote.** Arraste dezenas de&nbsp;arquivos de&nbsp;uma&nbsp;só vez, converta-os simultaneamente para&nbsp;vários formatos e&nbsp;baixe um&nbsp;arquivo ZIP perfeitamente organizado.
* **Fluxo de&nbsp;trabalho rápido pelo teclado.** Navegue pelas LUTs na&nbsp;fila, alterne cartas de&nbsp;teste e&nbsp;fotos, ative/desative a&nbsp;pré-visualização e&nbsp;remova arquivos da&nbsp;lista diretamente pelo teclado.

## Lista completa de&nbsp;recursos

* **Geração de&nbsp;referências neutras (Identity):**
  * Modelos PNG **Hald CLUT** de&nbsp;16&nbsp;bits sem&nbsp;perdas para&nbsp;os&nbsp;níveis **Level&nbsp;4–16**.
  * Modelo **OBS CLUT** de&nbsp;16&nbsp;bits sem&nbsp;perdas (layout em&nbsp;grade 8×8) para&nbsp;OBS Studio e&nbsp;XSplit.
* **Importação e&nbsp;decodificação de&nbsp;formatos:**
  * Imagens raster **Hald CLUT** e&nbsp;**OBS CLUT**: **PNG** (8/16&nbsp;bits, RGB/RGBA) e&nbsp;**TIFF** (8/16&nbsp;bits, RGB/RGBA, sem&nbsp;compressão bem como comprimido em&nbsp;**LZW** e&nbsp;**ZIP/Deflate** na&nbsp;ordem de&nbsp;bytes IBM e&nbsp;Macintosh).
  * LUTs 3D&nbsp;de&nbsp;texto: **.CUBE** (qualquer tamanho de&nbsp;grade cúbica e&nbsp;faixa de&nbsp;sinal de&nbsp;entrada personalizada), **.3DL** (detecção automática de&nbsp;profundidade de&nbsp;8/10/12/16&nbsp;bits e&nbsp;suporte a&nbsp;tabela shaper) e&nbsp;**.VLT** (Panasonic VariCam&nbsp;/ Lumix).
  * LUTs 1D&nbsp;de&nbsp;texto: **.CUBE**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT** e&nbsp;**.LUT** com&nbsp;expansão automática de&nbsp;curvas para&nbsp;um&nbsp;cubo 3D&nbsp;de&nbsp;65³.
* **Controle de&nbsp;qualidade e&nbsp;diagnóstico:**
  * Validação de&nbsp;cabeçalhos, profundidade de&nbsp;bits, modelo de&nbsp;cor (rejeitando CMYK e&nbsp;tons de&nbsp;cinza), proporção quadrada e&nbsp;resoluções de&nbsp;imagem suportadas.
  * Diagnóstico automático do&nbsp;cubo 3D&nbsp;para&nbsp;tabelas vazias (identity), ruído e&nbsp;grão, halos de&nbsp;nitidez&nbsp;/ microcontraste e&nbsp;irregularidades espaciais (vinheta, gradientes, máscaras).
* **Conversão em&nbsp;lote e&nbsp;empacotamento:**
  * Carregamento de&nbsp;vários arquivos via Drag&nbsp;&amp;&nbsp;Drop ou&nbsp;seletor de&nbsp;arquivos com&nbsp;filtragem automática de&nbsp;duplicados.
  * Filtragem de&nbsp;imagens Hald de&nbsp;entrada por&nbsp;nível e&nbsp;ignoração automática de&nbsp;conversões redundantes (converter um&nbsp;arquivo exatamente para&nbsp;o&nbsp;mesmo formato e&nbsp;tamanho de&nbsp;grade).
  * Interpolação 3D&nbsp;tetraédrica de&nbsp;pontos de&nbsp;controle (sempre que os&nbsp;tamanhos das&nbsp;grades de&nbsp;entrada e&nbsp;saída forem diferentes) para&nbsp;máxima precisão de&nbsp;cor.
  * Empacotamento automático dos&nbsp;resultados em&nbsp;lote em&nbsp;um&nbsp;único arquivo ZIP, organizado em&nbsp;subpastas por&nbsp;formato quando vários formatos de&nbsp;saída são selecionados.
* **Exportação:**
  * **.CUBE**&nbsp;— formato padrão da&nbsp;indústria em&nbsp;ponto flutuante de&nbsp;32&nbsp;bits.
  * **.3DL**&nbsp;— formato inteiro de&nbsp;12&nbsp;bits (0–4095) com&nbsp;tabela shaper de&nbsp;10&nbsp;bits (0–1023).
  * **.VLT**&nbsp;— formato de&nbsp;12&nbsp;bits para&nbsp;câmeras Panasonic VariCam e&nbsp;Lumix (grade fixa de&nbsp;17³ e&nbsp;formatação automática de&nbsp;nomes de&nbsp;arquivo em&nbsp;8.3).
  * **OBS CLUT**&nbsp;— PNG de&nbsp;16&nbsp;bits sem&nbsp;perdas (512×512&nbsp;px, grade de&nbsp;64³ em&nbsp;layout 8×8) para&nbsp;OBS Studio e&nbsp;XSplit.
* **Pré-visualização interativa e&nbsp;controles:**
  * Gama de&nbsp;cores de&nbsp;pré-visualização selecionável (**sRGB**&nbsp;/ **Display P3**) com&nbsp;detecção automática de&nbsp;suporte do&nbsp;monitor.
  * Comparação Antes&nbsp;/ Depois em&nbsp;tempo real com&nbsp;cortina divisória arrastável e&nbsp;modos de&nbsp;visualização rápida (Vista dividida, Apenas LUT, Apenas original).
  * 8&nbsp;cartas de&nbsp;teste procedurais com&nbsp;descrições integradas e&nbsp;suporte para&nbsp;até 10&nbsp;fotos do&nbsp;usuário com&nbsp;detecção de&nbsp;duplicados.
  * Localização completa da&nbsp;interface e&nbsp;da&nbsp;documentação com&nbsp;alternância instantânea ao&nbsp;vivo.
  * Atalhos de&nbsp;teclado para&nbsp;navegar na&nbsp;fila de&nbsp;LUTs, remover itens, iniciar a&nbsp;conversão, alternar cartas de&nbsp;teste/fotos e&nbsp;alterar modos de&nbsp;pré-visualização.

## Tamanhos de&nbsp;grade suportados

* **Cartas e&nbsp;tabelas de&nbsp;entrada:** **Hald CLUT Level&nbsp;4–16** (16³–256³), **LUTs 3D** de&nbsp;texto de&nbsp;qualquer tamanho cúbico e&nbsp;**LUTs 1D** (256–4.096+ pontos expandidos automaticamente para&nbsp;65³).
* **Tabelas de&nbsp;saída:** **17³**, **25³**, **32³**, **33³**, **64³**, **65³** e&nbsp;**Igual à&nbsp;origem (1:1)**.

## Executando o&nbsp;aplicativo

É&nbsp;altamente recomendável executar o&nbsp;aplicativo online via **GitHub Pages** em&nbsp;**[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (salve nos&nbsp;favoritos do&nbsp;seu navegador) para&nbsp;usar sempre a&nbsp;versão mais recente.

Se&nbsp;necessário, você pode baixar o&nbsp;repositório e&nbsp;executar o&nbsp;aplicativo localmente usando qualquer servidor HTTP (como o&nbsp;servidor integrado do&nbsp;Python ou&nbsp;Node.js):

#### Opção 1: Python 3
No&nbsp;terminal, a&nbsp;partir da&nbsp;pasta raiz do&nbsp;projeto:

```bash
python -m http.server 8080
```

#### Opção 2: Node.js
No&nbsp;terminal, a&nbsp;partir da&nbsp;pasta raiz do&nbsp;projeto (sem&nbsp;necessidade de&nbsp;instalação&nbsp;— o&nbsp;`npx` iniciará um&nbsp;servidor local automaticamente):

```bash
npx serve -l 8080 .
```

Após iniciar, abra `http://localhost:8080` em&nbsp;qualquer navegador moderno (`Chrome`, `Edge`, `Firefox`, `Safari`).

> [!WARNING]
> Abrir `index.html` diretamente do&nbsp;disco (`file://`) não funcionará devido às&nbsp;restrições de&nbsp;segurança dos&nbsp;navegadores para&nbsp;módulos ES (`type="module"`).

---

> [!NOTE]
> A&nbsp;interface e&nbsp;a&nbsp;documentação originais foram escritas em&nbsp;russo. As&nbsp;traduções para&nbsp;outros idiomas foram feitas com&nbsp;a&nbsp;ajuda de&nbsp;IA. Se&nbsp;você notar alguma imprecisão ou&nbsp;quiser relatar um&nbsp;bug, abra uma&nbsp;**Issue** ou&nbsp;um&nbsp;**Pull Request** no&nbsp;GitHub em&nbsp;inglês ou&nbsp;russo.

---

Distribuído sob a&nbsp;**Mozilla Public License 2.0 (MPL-2.0)**. Consulte [LICENSE](LICENSE) para&nbsp;mais detalhes.
