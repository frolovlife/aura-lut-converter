# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg"> English</a> · <a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg"> Русский</a> · <a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg"> Deutsch</a> · <a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg"> Français</a> · <a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg"> Español</a> · <a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg"> Italiano</a> · <img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg"> <b>Português</b> · <a href="README.pt-BR.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg"> Português (Brasil)</a><br><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg"> Nederlands</a> · <a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg"> Polski</a> · <a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg"> Čeština</a> · <a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg"> Română</a> · <a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg"> Srpski (gajica)</a> · <a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg"> Türkçe</a> · <a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg"> Tiếng Việt</a> · <a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg"> Bahasa Indonesia</a><br><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg"> 日本語</a> · <a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg"> 한국어</a> · <a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg"> 简体中文</a> · <a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg"> 繁體中文（香港）</a></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"> <img src="https://shields.io/badge/GPU-Accelerated-990000" alt="GPU Accelerated"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"></p>

---

**Conversor em lote de LUT 3D/1D, visualizador visual de LUT e gerador de referências (identity) Hald CLUT.**

Uma aplicação web gratuita e autónoma para fotógrafos, videógrafos, retocadores, coloristas e streamers. Funciona totalmente no seu navegador — sem envio de ficheiros para servidores, sem registo e sem dependências externas.

## Funcionalidades

* **Conversão em lote e geração de referências.** Converta dezenas de LUT entre os formatos `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.XMP` (perfil), `.ICC`, `.COSTYLEPACK` e `OBS CLUT` com interpolação 3D tetraédrica e empacote os resultados num arquivo ZIP estruturado. Gere modelos **Hald CLUT** (Levels 4–16) e **OBS CLUT** de 16 bits sem perdas para criar as suas próprias tabelas de raiz.
* **Predefinições e estilos de editores de fotografia — prontos para qualquer editor de vídeo.** Transforme a gradação de cor do Lightroom, Camera Raw, Capture One, Photoshop ou Affinity Photo em LUT 3D universais para DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio e monitores de câmara — ou vice-versa, crie perfis de cor `.XMP` e estilos `.COSTYLEPACK` a partir de LUT existentes.
* **Visualizador completo de coleções de LUT.** Carregue uma pasta inteira ou um arquivo com dezenas de tabelas para a fila e percorra-as com as teclas de seta no grande monitor visual. Compare antes / depois, avalie a cor em 9 cartas de calibração ou nas suas próprias fotografias, ajuste a intensidade da LUT (`0–100%`) e guarde capturas comparativas.
* **Proteção inteligente contra LUT defeituosas.** O conversor verifica automaticamente cada ficheiro quanto a tabelas vazias (identity), ruído e grão, artefactos de nitidez, quebras nas curvas e efeitos espaciais como vinhetagem.
* **Privacidade total e velocidade instantânea.** Todos os ficheiros são descodificados e processados localmente na memória do seu navegador. Os seus ficheiros originais, predefinições comerciais e fotografias de teste nunca saem do seu computador.
* **Definições flexíveis e 20 idiomas de interface.** Suporte para os espaços de cor **sRGB** e **Display P3**, gravação opcional de definições e fotografias carregadas no navegador e ajuda integrada com guias passo a passo.

## Suporte de formatos

* **Todos os formatos abertos e atuais de LUT 3D e 1D.** O conversor lê e converte os formatos de texto e binários mais comuns de tabelas 3D e 1D (incluindo `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.ICC`, `.COSTYLEPACK`, `Hald CLUT`, `OBS CLUT` e vários formatos 1D).
* **Ficheiros `.XMP`.** Suporta a importação e exportação de perfis criativos para Adobe Lightroom e Camera Raw que contenham uma tabela 3D incorporada. As predefinições de revelação padrão com ajustes de controlos deslizantes (exposição, curvas de tons, controlos de cor) **não são suportadas** diretamente. Para converter uma predefinição deste tipo numa LUT, aplique-a a uma referência **Hald CLUT** e carregue a imagem resultante no conversor (instruções detalhadas estão disponíveis na aplicação).

## Executar a aplicação

Recomenda-se vivamente executar a aplicação online através do **GitHub Pages** em **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (adicione-a aos favoritos do navegador) para utilizar sempre a versão mais recente com todas as atualizações e novidades.

Para execução local (a verificação de atualizações não funcionará), não é necessária compilação nem instalação de dependências — basta iniciar qualquer servidor HTTP estático a partir da pasta raiz da aplicação:

#### Opção 1: Python 3
No terminal, a partir da pasta raiz da aplicação:

```bash
python -m http.server 8080
```

#### Opção 2: Node.js
No terminal, a partir da pasta raiz da aplicação (não requer instalação — o `npx` iniciará um servidor local automaticamente):

```bash
npx serve -l 8080 .
```

Depois de iniciar, abra `http://localhost:8080` num navegador moderno (`Chrome`, `Edge`, `Firefox`, `Safari`). Recomendam-se navegadores baseados em Chromium para arrastar pastas e obter o máximo desempenho de Canvas.

> [!WARNING]
> Abrir o `index.html` diretamente a partir do disco (`file:///`) não funcionará devido às restrições de segurança dos navegadores para módulos ES (`type="module"`).

## Atalhos de teclado

Passe o cursor sobre **«Atalhos de teclado»** no cabeçalho da aplicação para ver a folha de referência completa para o seu sistema operativo (Windows/Linux ou macOS). Atalhos principais:

| Tecla | Ação |
| :--- | :--- |
| `↑` / `↓` | LUT anterior / seguinte na fila |
| `Delete` / `Backspace` | Remover ficheiros selecionados da fila |
| `Ctrl/Cmd + A` | Selecionar todos os ficheiros na fila |
| `Ctrl/Cmd + Enter` | Iniciar conversão |
| `←` / `→` | Carta de teste ou fotografia anterior / seguinte |
| `1` / `2` / `3` | Modos do monitor: Vista dividida / Apenas LUT / Original |
| `0` | Ativar / desativar monitor visual |
| `Ctrl/Cmd + S` | Guardar captura |
| `Ctrl/Cmd + Shift + S` | Guardar captura noutro formato |
| `H` ou `?` | Abrir ajuda integrada |
| `Esc` | Fechar janela ou menu aberto |

## Estrutura do projeto

```text
┌── index.html                  # Estrutura da interface
├── assets/                     # Estilos, logótipos e tipos de letra locais
├── js/
│   ├── app.js                  # Inicialização e coordenação de módulos
│   ├── core/                   # Componentes principais
│   ├── codecs/                 # Analisadores e geradores de formatos
│   └── ui/                     # Componentes de interface e janelas modais
├── locales/                    # Dicionários de tradução (20 idiomas)
└── docs/                       # Ajuda integrada e histórico de versões
```

---

> [!NOTE]
> A interface e a documentação originais foram escritas em russo. As traduções para outros idiomas foram criadas com a ajuda de IA. Se detetar alguma imprecisão ou quiser reportar um erro, abra uma **Issue** ou um **Pull Request** no GitHub em inglês ou russo.

Se este projeto lhe for útil, dar uma estrela no GitHub ajuda outras pessoas a descobri-lo ⭐

Distribuído sob a licença livre **Mozilla Public License 2.0 (MPL-2.0)**. Consulte o ficheiro [LICENSE](LICENSE) para mais detalhes.

---

<p align="center">
  Dê cor à sua vida!<br>
  <strong><a href="https://frolovlife.github.io/aura-lut-converter/">Abrir Aura LUT Converter →</a></strong>
</p>

---

*Este projeto não é afiliado, associado, autorizado, endossado nem de qualquer forma oficialmente ligado à Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio, etc. Todos os nomes de produtos, empresas e logótipos são marcas comerciais™ ou marcas registadas® dos respetivos proprietários.*
