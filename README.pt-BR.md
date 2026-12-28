# Aura LUT Converter

<img width="100%" src="assets/og-preview.png">

<p align="center"><a href="https://github.com/frolovlife/aura-lut-converter#aura-lut-converter"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/en.svg"> English</a> · <a href="README.ru.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ru.svg"> Русский</a> · <a href="README.de.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/de.svg"> Deutsch</a> · <a href="README.fr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/fr.svg"> Français</a> · <a href="README.es.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/es.svg"> Español</a> · <a href="README.it.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/it.svg"> Italiano</a> · <a href="README.pt.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt.svg"> Português</a> · <img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pt-BR.svg"> <b>Português (Brasil)</b><br><a href="README.nl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/nl.svg"> Nederlands</a> · <a href="README.pl.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/pl.svg"> Polski</a> · <a href="README.cs.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/cs.svg"> Čeština</a> · <a href="README.ro.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ro.svg"> Română</a> · <a href="README.sr-Latn.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/sr.svg"> Srpski (gajica)</a> · <a href="README.tr.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/tr.svg"> Türkçe</a> · <a href="README.vi.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/vi.svg"> Tiếng Việt</a> · <a href="README.id.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/id.svg"> Bahasa Indonesia</a><br><a href="README.ja.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ja.svg"> 日本語</a> · <a href="README.ko.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/ko.svg"> 한국어</a> · <a href="README.zh.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh.svg"> 简体中文</a> · <a href="README.zh-HK.md"><img src="https://raw.githubusercontent.com/frolovlife/frolovlife/refs/heads/main/assets/flags/zh-HK.svg"> 繁體中文（香港）</a></p>

<p align="center"><img src="https://shields.io/badge/dependencies-zero-brightgreen" alt="Zero Dependencies"> <img src="https://shields.io/badge/JavaScript-Vanilla-yellow" alt="Vanilla JS"> <img src="https://shields.io/badge/GPU-Accelerated-990000" alt="GPU Accelerated"> <img src="https://shields.io/badge/license-MPL_2.0-orange" alt="License: MPL 2.0"></p>

---

**Conversor em lote de LUT 3D/1D, visualizador visual de LUT e gerador de referências (identity) Hald CLUT.**

Um aplicativo web gratuito e independente para fotógrafos, videomakers, retocadores, coloristas e streamers. Funciona totalmente no seu navegador — sem envio de arquivos para servidores, sem cadastro e sem dependências externas.

## Recursos

* **Conversão em lote e geração de referências.** Converta dezenas de LUTs entre os formatos `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.XMP` (perfil), `.ICC`, `.COSTYLEPACK` e `OBS CLUT` usando interpolação 3D tetraédrica e empacote os resultados em um arquivo ZIP estruturado. Gere modelos **Hald CLUT** (Levels 4–16) e **OBS CLUT** de 16 bits sem perdas para criar suas próprias tabelas do zero.
* **Presets e estilos de editores de fotos — prontos para qualquer editor de vídeo.** Transforme o color grading do Lightroom, Camera Raw, Capture One, Photoshop ou Affinity Photo em LUTs 3D universais para DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio e monitores de câmera — ou vice-versa, crie perfis de cor `.XMP` e estilos `.COSTYLEPACK` a partir de LUTs existentes.
* **Visualizador completo de coleções de LUTs.** Carregue uma pasta inteira ou um arquivo com dezenas de tabelas na fila e percorra-as com as teclas de seta no grande monitor visual. Compare antes / depois, avalie as cores em 9 cartas de calibração ou nas suas próprias fotos, ajuste a intensidade da LUT (`0–100%`) e salve capturas comparativas.
* **Proteção inteligente contra LUTs defeituosas.** O conversor verifica automaticamente cada arquivo em busca de tabelas vazias (identity), ruído e granulação, artefatos de nitidez, quebras nas curvas e efeitos espaciais como vinheta.
* **Privacidade total e velocidade instantânea.** Todos os arquivos são decodificados e processados localmente na memória do seu navegador. Seus arquivos originais, presets comerciais e fotos de teste nunca saem do seu computador.
* **Configurações flexíveis e 20 idiomas de interface.** Suporte para os espaços de cor **sRGB** e **Display P3**, salvamento opcional de configurações e fotos enviadas no navegador e ajuda integrada com guias passo a passo.

## Suporte de formatos

* **Todos os formatos abertos e atuais de LUT 3D e 1D.** O conversor lê e converte os formatos de texto e binários mais comuns de tabelas 3D e 1D (incluindo `.CUBE`, `.3DL`, `.CSP`, `.VLT`, `.ICC`, `.COSTYLEPACK`, `Hald CLUT`, `OBS CLUT` e vários formatos 1D).
* **Arquivos `.XMP`.** Suporta a importação e exportação de perfis criativos para Adobe Lightroom e Camera Raw que contêm uma tabela 3D incorporada. Presets padrão de revelação com ajustes de controles deslizantes (exposição, curvas de tons, controles de cor) **não são suportados** diretamente. Para converter um preset desse tipo em uma LUT, aplique-o a uma referência **Hald CLUT** e carregue a imagem resultante no conversor (instruções detalhadas estão disponíveis dentro do aplicativo).

## Executando o aplicativo

É altamente recomendável executar o aplicativo online via **GitHub Pages** em **[frolovlife.github.io/aura-lut-converter](https://frolovlife.github.io/aura-lut-converter/)** (adicione-o aos favoritos do navegador) para usar sempre a versão mais recente com todas as atualizações e novidades.

Para execução local (a verificação de atualizações não funcionará), não é necessária compilação nem instalação de dependências — basta iniciar qualquer servidor HTTP estático a partir da pasta raiz do aplicativo:

#### Opção 1: Python 3
No terminal, a partir da pasta raiz do aplicativo:

```bash
python -m http.server 8080
```

#### Opção 2: Node.js
No terminal, a partir da pasta raiz do aplicativo (nenhuma instalação necessária — o `npx` iniciará um servidor local automaticamente):

```bash
npx serve -l 8080 .
```

Depois de iniciar, abra `http://localhost:8080` em um navegador moderno (`Chrome`, `Edge`, `Firefox`, `Safari`). Navegadores baseados em Chromium são recomendados para arrastar e soltar pastas e obter o máximo desempenho do Canvas.

> [!WARNING]
> Abrir o `index.html` diretamente do disco (`file:///`) não funcionará devido às restrições de segurança dos navegadores para módulos ES (`type="module"`).

## Atalhos de teclado

Passe o cursor sobre **"Atalhos de teclado"** no cabeçalho do aplicativo para ver a folha de referência completa para o seu sistema operacional (Windows/Linux ou macOS). Atalhos principais:

| Tecla | Ação |
| :--- | :--- |
| `↑` / `↓` | LUT anterior / próxima na fila |
| `Delete` / `Backspace` | Remover arquivos selecionados da fila |
| `Ctrl/Cmd + A` | Selecionar todos os arquivos na fila |
| `Ctrl/Cmd + Enter` | Iniciar conversão |
| `←` / `→` | Carta de teste ou foto anterior / próxima |
| `1` / `2` / `3` | Modos do monitor: Vista dividida / Apenas LUT / Original |
| `0` | Ativar / desativar monitor visual |
| `Ctrl/Cmd + S` | Salvar captura |
| `Ctrl/Cmd + Shift + S` | Salvar captura em outro formato |
| `H` ou `?` | Abrir ajuda integrada |
| `Esc` | Fechar janela ou menu aberto |

## Estrutura do projeto

```text
┌── index.html                  # Estrutura da interface
├── assets/                     # Estilos, logotipos e fontes locais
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
> A interface e a documentação originais foram escritas em russo. As traduções para outros idiomas foram criadas com a ajuda de IA. Se você notar alguma imprecisão ou quiser relatar um erro, abra uma **Issue** ou um **Pull Request** no GitHub em inglês ou russo.

Se você achar este projeto útil, dar uma estrela no GitHub ajuda outras pessoas a descobri-lo ⭐

Distribuído sob a licença livre **Mozilla Public License 2.0 (MPL-2.0)**. Consulte o arquivo [LICENSE](LICENSE) para mais detalhes.

---

<p align="center">
  Dê cor à sua vida!<br>
  <strong><a href="https://frolovlife.github.io/aura-lut-converter/">Abrir Aura LUT Converter →</a></strong>
</p>

---

*Este projeto não é afiliado, associado, autorizado, endossado nem de qualquer forma oficialmente conectado à Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio, etc. Todos os nomes de produtos, empresas e logotipos são marcas comerciais™ ou marcas registradas® de seus respectivos proprietários.*
