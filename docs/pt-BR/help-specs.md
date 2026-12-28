# Especificações técnicas e referência de formatos

Descrição detalhada dos recursos do **Aura LUT Converter**, dos formatos de arquivos suportados e recomendações para escolher a densidade da grade 3D.

## Especificações técnicas

* **Geração de referências (Identity CLUT):**
  * Tabelas matriciais **Hald CLUT** de 16 bits sem perdas (**PNG**) para os níveis **Level 4–16** (grades de 16³ a 256³).
  * Referência **OBS CLUT** de 16 bits (512×512 px, grade 64³ em layout de blocos 8×8) para OBS Studio e XSplit.
* **Importação e decodificação de formatos:**
  * **Tabelas matriciais Hald CLUT e OBS CLUT:** **PNG** (8/16 bits, RGB/RGBA) e **TIFF** (8/16 bits, RGB/RGBA, sem compressão ou com compressão **LZW** e **ZIP/Deflate** na ordem de bytes IBM e Macintosh).
  * **LUTs 3D de texto e XML:** **.CUBE** (qualquer tamanho cúbico e intervalo DOMAIN_MIN / DOMAIN_MAX, incluindo intervalo estendido), **.3DL** (detecção automática de profundidade de 8/10/12/16 bits, suporte para tabela shaper de entrada), **.CSP** (CineSpace com suporte para curvas 1D pre-LUT), **.VLT** (Panasonic VariCam / Lumix), **.LOOK** (Iridas / SpeedGrade XML com tabela 3D) e **.XMP** (apenas LUTs 3D incorporadas em perfis Adobe Lightroom e Camera Raw).
  * **Perfis de cor e pacotes de estilos:** **.ICC** / **.ICM** (perfis de cor de dispositivo com tags A2B0/B2A0 / mft1/mft2/mAB/mBA) e **.COSTYLEPACK** (pacotes de estilos Capture One com arquivos **.ICC** e **.COSTYLE** incorporados) com extração automática de todas as tabelas do pacote.
  * **LUTs 1D de texto:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** com expansão direta de curvas 1D para a grade 3D de destino na exportação (ou para **65³** no modo **“Igual à origem (1:1)”**).
  * **Arquivos compactados e pastas:** leitura recursiva automática de pastas ao arrastar e soltar e extração de arquivos **ZIP** com filtragem de duplicatas.
  * **Pipeline em fluxo com consumo mínimo de memória:** as tabelas 1D são mantidas na fila como curvas originais e expandidas para a grade 3D um arquivo por vez na exportação, enquanto tabelas 3D pesadas (acima de 65³) liberam a RAM logo após a verificação na importação e são carregadas sob demanda.
* **Controle de qualidade e diagnóstico:**
  * Verificação de cabeçalhos, profundidade de cor, modelo de cor (rejeição de CMYK e tons de cinza), proporção quadrada e resoluções válidas de tabelas matriciais.
  * Análise automática do cubo 3D para detectar tabelas vazias (identity), ruído e granulação, artefatos de nitidez (microcontraste), quebras nas curvas e irregularidades espaciais (vinheta, gradientes, máscaras).
* **Conversão em lote e empacotamento:**
  * Carregamento simultâneo de vários arquivos ao arrastar e soltar ou pelo seletor com gerenciamento flexível da fila (seleção, inversão, ordenação, remoção) e omissão automática de operações nulas (conversão para exatamente o mesmo formato e tamanho).
  * Interpolação 3D tetraédrica dos pontos de referência (quando as grades de entrada e saída diferem) para máxima precisão de conversão.
  * Empacotamento dos arquivos gerados em um único arquivo **ZIP** com organização automática em subpastas ao selecionar vários formatos de saída.
* **Exportação:**
  * **.CUBE** — padrão da indústria com precisão de ponto flutuante de 32 bits (32-bit float).
  * **.3DL** — formato inteiro de 12 bits (0–4095) com tabela shaper de 10 bits (0–1023).
  * **.CSP** — formato CineSpace com precisão de ponto flutuante de 32 bits (todas as curvas são gravadas diretamente no cubo 3D).
  * **.VLT** — formato de 12 bits para câmeras Panasonic VariCam e Lumix (grade fixa de 17³ e ajuste automático de nomes de arquivos ao padrão 8.3).
  * **.XMP** — perfil criativo Adobe Lightroom e Camera Raw com tabela 3D incorporada.
  * **.ICC** — perfil de cor de dispositivo com tabela de conversão A2B0 (mft2).
  * **.COSTYLEPACK** — pacote de estilo pronto para uso no Capture One com arquivos **.ICC** e **.COSTYLE**.
  * **OBS CLUT** — imagem matricial **PNG** de 16 bits sem perdas (512×512 px, grade 64³ em blocos 8×8).
* **Monitor visual e controle:**
  * Seleção do espaço de cor de visualização (**sRGB** / **Display P3**) com detecção automática de suporte do monitor.
  * Comparação antes / depois em tempo real com cortina deslizante, alternância rápida de modos ("Cortina", "LUT", "Original") e ajuste de intensidade da LUT (0–100%).
  * 9 cartas de calibração procedurais com descrições integradas e carregamento de até 15 fotos personalizadas com salvamento opcional entre sessões.
  * Salvamento rápido de capturas comparativas em **JPG** ou **PNG** (qualidade e formato principal configuráveis nas Configurações e salvamento direto em ambos os formatos via <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd> e <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>).
  * Localização completa da interface e da documentação integrada em 20 idiomas com alternância imediata e atalhos de teclado.

## Referência de formatos de arquivos

| Formato | Tipo | Onde é utilizado | Características |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Texto (1D / 3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, etc. | Padrão universal da indústria em ponto flutuante. Suporta qualquer tamanho de grade. |
| **.3DL** | Texto (3D) | Autodesk Flame / Lustre, Nuke, Photoshop, caixas LUT profissionais | Usa valores inteiros (geralmente de 10 ou 12 bits) com tabela shaper. |
| **.CSP** | Texto (1D / 3D) | Rising Sun CineSpace, Assimilate Scratch, DaVinci Resolve, Nuke | Formato em ponto flutuante com suporte para curvas 1D prévias (pre-LUT). |
| **.VLT** | Texto (1D / 3D) | Câmeras Panasonic VariCam e série Lumix (S1H, S5, S5II, GH5, GH6, etc.) | Grade fixa **17×17×17** e nomes de arquivos de até **8 caracteres** (o conversor ajusta o nome automaticamente). |
| **.XMP** | XML / Perfil (3D) | Adobe Lightroom Classic, Lightroom, Adobe Camera Raw (Photoshop) | Perfil criativo com LUT 3D incorporada. Presets com controles deslizantes de revelação não são suportados diretamente. |
| **.ICC / .ICM** | Perfil binário (3D) | Gerenciamento de cor do sistema, Photoshop, Capture One, Affinity Photo | Perfil de cor de dispositivo com tabela de conversão multidimensional (A2B0 / B2A0). |
| **.COSTYLEPACK** | Pacote de estilo (3D) | Capture One | Pacote de estilos Capture One com arquivos **.ICC** e **.COSTYLE** incorporados. Todas as tabelas são extraídas automaticamente na importação. |
| **Hald CLUT** | Matricial (**PNG** / **TIFF**) | RawTherapee, Darktable, ImageMagick, transferência de presets de editores de fotos | Cubo de cor desdobrado em uma imagem quadrada (**Level 4–16**). |
| **OBS CLUT** | Matricial (**PNG**) | OBS Studio, XSplit Broadcaster | Tabela em blocos **64³** de **512×512 px** (8×8 blocos). Carrega instantaneamente na memória de vídeo. |

## Como escolher o&nbsp;tamanho da&nbsp;grade de&nbsp;saída (densidade do&nbsp;cubo)

O&nbsp;tamanho da&nbsp;grade determina quantos pontos de&nbsp;referência ao&nbsp;longo de&nbsp;cada um&nbsp;dos três eixos (Red, Green, Blue) a&nbsp;3D&nbsp;LUT armazena. Quanto mais pontos&nbsp;— mais precisas e&nbsp;suaves serão as&nbsp;transições, mas maiores serão o&nbsp;tamanho do&nbsp;arquivo e&nbsp;a&nbsp;carga no&nbsp;sistema durante a&nbsp;conversão de&nbsp;cor.

| Grade | Pontos de&nbsp;referência | Finalidade e&nbsp;compatibilidade |
| :--- | :--- | :--- |
| **17×17×17** | 4&nbsp;913 | Opção leve e&nbsp;rápida para&nbsp;câmeras e&nbsp;monitores de&nbsp;câmera (único tamanho para&nbsp;**.VLT**). Devido ao&nbsp;baixo número de&nbsp;pontos, essas LUTs possuem baixa precisão de&nbsp;conversão de&nbsp;cor. |
| **25×25×25** | 15&nbsp;625 | Equilíbrio compacto entre velocidade de&nbsp;processamento e&nbsp;suavidade das&nbsp;transições tonais. Usado onde a&nbsp;precisão máxima de&nbsp;reprodução cromática não é&nbsp;crítica. |
| **32×32×32** | 32&nbsp;768 | Tamanho nativo de&nbsp;grade par para&nbsp;programas Adobe (embora suportem sem problemas outros tamanhos). É&nbsp;recalculado por&nbsp;hardware bem depressa. |
| **33×33×33** | 35&nbsp;937 | **Padrão da&nbsp;indústria** para&nbsp;DaVinci Resolve, Final Cut Pro, câmeras modernas e&nbsp;monitores. Usado em&nbsp;todos os&nbsp;lugares. Possui precisão suficiente para&nbsp;evitar erros visíveis de&nbsp;cor, sendo processado rapidamente tanto por&nbsp;software quanto por&nbsp;hardware. |
| **64×64×64** | 262&nbsp;144 | Alta precisão com&nbsp;grade par para&nbsp;processamento por&nbsp;hardware em&nbsp;tempo real (típico de&nbsp;**Hald CLUT Level&nbsp;8** e&nbsp;**OBS CLUT**). |
| **65×65×65** | 274&nbsp;625 | Precisão máxima para&nbsp;produção cinematográfica (DaVinci Resolve, Autodesk Flame, Baselight) e&nbsp;arquivamento de&nbsp;master LUTs. Pouco adequada para&nbsp;tempo real, pois devido à&nbsp;alta resolução e&nbsp;aos lados ímpares o&nbsp;recálculo de&nbsp;cor leva mais tempo. |
| **Igual à&nbsp;origem (1:1)** | Como no&nbsp;original | Mantém a&nbsp;densidade original do&nbsp;cubo sem recálculo da&nbsp;grade (prático na&nbsp;conversão mútua entre **.CUBE** e&nbsp;**.3DL**). |

> [!NOTE]
> **Grade par ou&nbsp;ímpar?** Nos programas e&nbsp;dispositivos, as&nbsp;tabelas 3D&nbsp;LUT com&nbsp;lados pares (**32³**, **64³**) são processadas em&nbsp;nível de&nbsp;hardware ligeiramente mais rápido do&nbsp;que suas equivalentes ímpares, já&nbsp;que o&nbsp;tamanho é&nbsp;múltiplo de&nbsp;potência de&nbsp;dois. Contudo, as&nbsp;tabelas com&nbsp;lados ímpares (**17³**, **33³**, **65³**) convertem as&nbsp;cores com&nbsp;maior exatidão do&nbsp;que suas equivalentes pares, pois possuem um&nbsp;ponto de&nbsp;referência exato para&nbsp;o&nbsp;cinza neutro (50%).
>
> Assim, para&nbsp;trabalhar com&nbsp;material fotográfico, de&nbsp;vídeo e&nbsp;cinematográfico são mais indicadas as&nbsp;tabelas ímpares, enquanto para&nbsp;transmissão ao&nbsp;vivo convêm suas equivalentes pares.

---

> [!TIP]
> **Qual nível Hald CLUT escolher para&nbsp;exportar do&nbsp;editor?** Para&nbsp;uma grade de&nbsp;saída **33³** basta com&nbsp;folga a&nbsp;referência **Level&nbsp;8 (64³&nbsp;/ 512×512&nbsp;px)**. Se&nbsp;você estiver preparando uma master LUT de&nbsp;**65³**, use **Level&nbsp;12 (144³&nbsp;/ 1728×1728&nbsp;px)** ou&nbsp;**Level&nbsp;16 (256³&nbsp;/ 4096×4096&nbsp;px)**.
