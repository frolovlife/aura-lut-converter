<center><img src="assets/logo-lockup-light.svg" alt="Aura LUT Converter" width="440"></center>
<br>

**Aura LUT Converter** é um conversor em lote de LUT 3D/1D, um visualizador visual de coleções de LUT e um gerador de referências (identity) Hald CLUT. O programa foi criado para fotógrafos, videógrafos, retocadores, editores de vídeo, coloristas, streamers e criadores de conteúdo.

A aplicação funciona totalmente de forma local no seu navegador — sem envio de ficheiros para servidores, sem registo e sem bibliotecas externas. Todos os cálculos são efetuados diretamente no seu dispositivo utilizando interpolação 3D tetraédrica de alta precisão.


## Funcionalidades

* **Conversão em lote e geração de referências.** Converta dezenas de LUT entre os formatos **.CUBE**, **.3DL**, **.CSP**, **.VLT**, **.XMP** (perfil), **.ICC**, **.COSTYLEPACK** e **OBS CLUT**, empacotando os resultados num arquivo ZIP estruturado. Gere modelos **Hald CLUT** (Levels 4–16) e **OBS CLUT** de 16 bits sem perdas para criar as suas próprias tabelas de raiz.
* **Predefinições e estilos de editores de fotografia — prontos para qualquer editor de vídeo.** Transforme a gradação de cor do Lightroom, Camera Raw, Capture One, Photoshop ou Affinity Photo em LUT 3D universais para DaVinci Resolve, Premiere Pro, Final Cut, OBS Studio e monitores de câmara — ou vice-versa, crie perfis de cor **.XMP** e estilos **.COSTYLEPACK** a partir de LUT existentes.
* **Visualizador visual completo de LUT.** Carregue uma pasta inteira ou um arquivo com dezenas de tabelas para a fila e percorra-as com as teclas de seta no grande monitor visual. Compare antes / depois, avalie a cor em 9 cartas de calibração ou nas suas próprias fotografias, ajuste a intensidade da LUT (0–100%) e guarde capturas comparativas.
* **Proteção inteligente contra LUT defeituosas.** O conversor verifica automaticamente cada ficheiro quanto a tabelas vazias (identity), ruído e grão, artefactos de nitidez, quebras nas curvas e efeitos espaciais como vinhetagem.
* **Privacidade total e velocidade instantânea.** Os seus ficheiros originais, predefinições comerciais e fotografias de teste nunca saem do seu computador. Suporta os espaços de cor **sRGB** e **Display P3**, bem como a gravação opcional de definições e fotografias carregadas no navegador.
* **Controlo cómodo por teclado e 20 idiomas.** Localização completa da interface e da documentação com alternância imediata, além de atalhos de teclado rápidos para um fluxo de trabalho ágil.

Para especificações técnicas detalhadas, descrição de formatos e recomendações sobre a densidade da grelha, consulte [Especificações técnicas e referência de formatos](help-specs.md).

## Histórico de versões

Pode consultar o registo completo de alterações na página [Histórico de versões](changelog.md).

## Sobre o&nbsp;autor

**Aura LUT Converter** foi criado por&nbsp;**Alexey Frolov**, fotógrafo, retocador e&nbsp;criador de&nbsp;conteúdo russo. O&nbsp;projeto nasceu da&nbsp;falta de&nbsp;uma ferramenta leve, rápida e&nbsp;fiável para&nbsp;converter e&nbsp;inspecionar LUT&nbsp;— mesmo entre software comercial.

O&nbsp;repositório do&nbsp;projeto está disponível no&nbsp;[GitHub](https://github.com/frolovlife/aura-lut-converter).

> [!NOTE]
> A&nbsp;interface e&nbsp;a&nbsp;documentação originais foram escritas em&nbsp;russo. As&nbsp;traduções para&nbsp;outros idiomas foram criadas com&nbsp;ajuda de&nbsp;IA. Se&nbsp;detetar alguma imprecisão ou&nbsp;quiser comunicar um&nbsp;erro, abra uma&nbsp;**Issue** ou&nbsp;um&nbsp;**Pull Request** no&nbsp;GitHub em&nbsp;inglês ou&nbsp;em&nbsp;russo.

---

![Zero Dependencies](https://img.shields.io/badge/dependencies-zero-brightgreen) ![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-yellow) ![GPU Accelerated](https://img.shields.io/badge/GPU-Accelerated-990000) ![License: MPL 2.0](https://img.shields.io/badge/license-MPL_2.0-orange) [![GitHub stars](https://img.shields.io/github/stars/frolovlife/aura-lut-converter?style=flat&logo=github&label=GitHub%20Stars&color=d4af37)](https://github.com/frolovlife/aura-lut-converter)

---

*Este projeto não é afiliado, associado, autorizado, endossado nem de qualquer forma oficialmente ligado à Adobe, Lightroom, Camera Raw, Photoshop, DaVinci Resolve, Capture One, Panasonic, OBS Studio, etc. Todos os nomes de produtos, empresas e logótipos são marcas comerciais™ ou marcas registadas® dos respetivos proprietários.*
