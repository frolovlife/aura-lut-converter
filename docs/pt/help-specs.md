# Especificações técnicas e referência de formatos

Descrição detalhada das funcionalidades do **Aura LUT Converter**, dos formatos de ficheiros suportados e recomendações para escolher a densidade da grelha 3D.

## Especificações técnicas

* **Geração de referências (Identity CLUT):**
  * Tabelas matriciais **Hald CLUT** de 16 bits sem perdas (**PNG**) para os níveis **Level 4–16** (grelhas de 16³ a 256³).
  * Referência **OBS CLUT** de 16 bits (512×512 px, grelha 64³ em disposição de mosaico 8×8) para OBS Studio e XSplit.
* **Importação e descodificação de formatos:**
  * **Tabelas matriciais Hald CLUT e OBS CLUT:** **PNG** (8/16 bits, RGB/RGBA) e **TIFF** (8/16 bits, RGB/RGBA, sem compressão ou com compressão **LZW** e **ZIP/Deflate** na ordem de bytes IBM e Macintosh).
  * **LUT 3D de texto e XML:** **.CUBE** (qualquer tamanho cúbico e intervalo DOMAIN_MIN / DOMAIN_MAX, incluindo intervalo alargado), **.3DL** (deteção automática de profundidade 8/10/12/16 bits, suporte para tabela shaper de entrada), **.CSP** (CineSpace com suporte para curvas 1D pre-LUT), **.VLT** (Panasonic VariCam / Lumix), **.LOOK** (Iridas / SpeedGrade XML com tabela 3D) e **.XMP** (apenas LUT 3D incorporadas em perfis Adobe Lightroom e Camera Raw).
  * **Perfis de cor e pacotes de estilos:** **.ICC** / **.ICM** (perfis de cor de dispositivo com etiquetas A2B0/B2A0 / mft1/mft2/mAB/mBA) e **.COSTYLEPACK** (pacotes de estilos Capture One com ficheiros **.ICC** e **.COSTYLE** incorporados) com extração automática de todas as tabelas do pacote.
  * **LUT 1D de texto:** **.CUBE**, **.CSP**, **.VLT**, **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.CMS**, **.ALUT**, **.TXT**, **.DAT** com expansão direta de curvas 1D para a grelha 3D de destino na exportação (ou para **65³** no modo **«Igual à origem (1:1)»**).
  * **Arquivos e pastas:** leitura recursiva automática de pastas ao arrastar e largar e extração de arquivos **ZIP** com filtragem de duplicados.
  * **Pipeline em fluxo com consumo mínimo de memória:** as tabelas 1D são mantidas na fila como curvas originais e expandidas para a grelha 3D um ficheiro de cada vez na exportação, enquanto tabelas 3D pesadas (acima de 65³) libertam a RAM logo após a verificação na importação e são carregadas a pedido.
* **Controlo de qualidade e diagnóstico:**
  * Verificação de cabeçalhos, profundidade de cor, modelo de cor (rejeição de CMYK e escala de cinzentos), proporção quadrada e resoluções válidas de tabelas matriciais.
  * Análise automática do cubo 3D para detetar tabelas vazias (identity), ruído e grão, artefactos de nitidez (microcontraste), quebras nas curvas e irregularidades espaciais (vinhetagem, gradientes, máscaras).
* **Conversão em lote e empacotamento:**
  * Carregamento simultâneo de vários ficheiros ao arrastar e largar ou através do seletor com gestão flexível da fila (seleção, inversão, ordenação, remoção) e omissão automática de operações nulas (conversão para exatamente o mesmo formato e tamanho).
  * Interpolação 3D tetraédrica dos pontos de referência (quando as grelhas de entrada e saída diferem) para máxima precisão de conversão.
  * Empacotamento dos ficheiros gerados num único arquivo **ZIP** com organização automática em subpastas ao selecionar vários formatos de saída.
* **Exportação:**
  * **.CUBE** — padrão industrial com precisão de vírgula flutuante de 32 bits (32-bit float).
  * **.3DL** — formato inteiro de 12 bits (0–4095) com tabela shaper de 10 bits (0–1023).
  * **.CSP** — formato CineSpace com precisão de vírgula flutuante de 32 bits (todas as curvas são integradas diretamente no cubo 3D).
  * **.VLT** — formato de 12 bits para câmaras Panasonic VariCam e Lumix (grelha fixa de 17³ e adaptação automática de nomes de ficheiros ao padrão 8.3).
  * **.XMP** — perfil criativo Adobe Lightroom e Camera Raw com tabela 3D incorporada.
  * **.ICC** — perfil de cor de dispositivo com tabela de conversão A2B0 (mft2).
  * **.COSTYLEPACK** — pacote de estilo pronto a usar para Capture One com ficheiros **.ICC** e **.COSTYLE**.
  * **OBS CLUT** — imagem matricial **PNG** de 16 bits sem perdas (512×512 px, grelha 64³ em mosaico 8×8).
* **Monitor visual e controlo:**
  * Seleção do espaço de cor de pré-visualização (**sRGB** / **Display P3**) com deteção automática de suporte do monitor.
  * Comparação antes / depois em tempo real com cortina deslizante, alternância rápida de modos («Cortina», «LUT», «Original») e ajuste de intensidade da LUT (0–100%).
  * 9 cartas de calibração procedurais com descrições integradas e carregamento de até 15 fotografias personalizadas com gravação opcional entre sessões.
  * Gravação rápida de capturas comparativas em **JPG** ou **PNG** (qualidade e formato principal configuráveis nas Definições e gravação direta em ambos os formatos através de <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd> e <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>).
  * Localização completa da interface e da documentação integrada em 20 idiomas com alternância imediata e atalhos de teclado.

## Referência de formatos de ficheiros

| Formato | Tipo | Onde é utilizado | Características |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Texto (1D / 3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, etc. | Padrão industrial universal de vírgula flutuante. Suporta qualquer tamanho de grelha. |
| **.3DL** | Texto (3D) | Autodesk Flame / Lustre, Nuke, Photoshop, caixas LUT profissionais | Utiliza valores inteiros (geralmente de 10 ou 12 bits) com tabela shaper. |
| **.CSP** | Texto (1D / 3D) | Rising Sun CineSpace, Assimilate Scratch, DaVinci Resolve, Nuke | Formato de vírgula flutuante com suporte para curvas 1D prévias (pre-LUT). |
| **.VLT** | Texto (1D / 3D) | Câmaras Panasonic VariCam e série Lumix (S1H, S5, S5II, GH5, GH6, etc.) | Grelha fixa **17×17×17** e nomes de ficheiros até **8 caracteres** (o conversor ajusta o nome automaticamente). |
| **.XMP** | XML / Perfil (3D) | Adobe Lightroom Classic, Lightroom, Adobe Camera Raw (Photoshop) | Perfil criativo com LUT 3D incorporada. Predefinições com controlos de revelação não são suportadas diretamente. |
| **.ICC / .ICM** | Perfil binário (3D) | Gestão de cor do sistema, Photoshop, Capture One, Affinity Photo | Perfil de cor de dispositivo com tabela de conversão multidimensional (A2B0 / B2A0). |
| **.COSTYLEPACK** | Pacote de estilo (3D) | Capture One | Pacote de estilos Capture One com ficheiros **.ICC** e **.COSTYLE** incorporados. Todas as tabelas são extraídas automaticamente na importação. |
| **Hald CLUT** | Matricial (**PNG** / **TIFF**) | RawTherapee, Darktable, ImageMagick, transferência de predefinições de editores de fotografia | Cubo de cor desdobrado numa imagem quadrada (**Level 4–16**). |
| **OBS CLUT** | Matricial (**PNG**) | OBS Studio, XSplit Broadcaster | Tabela em mosaico **64³** de **512×512 px** (8×8 mosaicos). Carrega instantaneamente na memória de vídeo. |

## Como escolher o&nbsp;tamanho da&nbsp;grelha de&nbsp;saída (densidade do&nbsp;cubo)

O&nbsp;tamanho da&nbsp;grelha determina quantos pontos de&nbsp;referência ao&nbsp;longo de&nbsp;cada um&nbsp;dos três eixos (Red, Green, Blue) a&nbsp;3D&nbsp;LUT armazena. Quanto mais pontos&nbsp;— mais precisas e&nbsp;suaves serão as&nbsp;transições, mas maiores serão o&nbsp;tamanho do&nbsp;ficheiro e&nbsp;a&nbsp;carga no&nbsp;sistema durante a&nbsp;conversão de&nbsp;cor.

| Grelha | Pontos de&nbsp;referência | Finalidade e&nbsp;compatibilidade |
| :--- | :--- | :--- |
| **17×17×17** | 4&nbsp;913 | Opção leve e&nbsp;rápida para&nbsp;câmaras e&nbsp;monitores de&nbsp;câmara (único tamanho para&nbsp;**.VLT**). Devido ao&nbsp;reduzido número de&nbsp;pontos, estas LUT possuem baixa precisão de&nbsp;conversão de&nbsp;cor. |
| **25×25×25** | 15&nbsp;625 | Equilíbrio compacto entre velocidade de&nbsp;processamento e&nbsp;suavidade das&nbsp;transições tonais. Utilizado onde a&nbsp;precisão máxima de&nbsp;reprodução cromática não é&nbsp;crítica. |
| **32×32×32** | 32&nbsp;768 | Tamanho nativo de&nbsp;grelha par para&nbsp;programas Adobe (embora suportem sem problemas outros tamanhos). É&nbsp;recalculado por&nbsp;hardware bastante depressa. |
| **33×33×33** | 35&nbsp;937 | **Padrão da&nbsp;indústria** para&nbsp;DaVinci Resolve, Final Cut Pro, câmaras modernas e&nbsp;monitores. Utilizado em&nbsp;todo o&nbsp;lado. Possui precisão suficiente para&nbsp;evitar erros visíveis de&nbsp;cor, sendo processado rapidamente tanto por&nbsp;software como por&nbsp;hardware. |
| **64×64×64** | 262&nbsp;144 | Alta precisão com&nbsp;grelha par para&nbsp;processamento por&nbsp;hardware em&nbsp;tempo real (típico de&nbsp;**Hald CLUT Level&nbsp;8** e&nbsp;**OBS CLUT**). |
| **65×65×65** | 274&nbsp;625 | Precisão máxima para&nbsp;produção cinematográfica (DaVinci Resolve, Autodesk Flame, Baselight) e&nbsp;arquivo de&nbsp;master LUT. Pouco adequada para&nbsp;tempo real, pois devido à&nbsp;alta resolução e&nbsp;aos lados ímpares o&nbsp;recálculo de&nbsp;cor demora mais tempo. |
| **Igual à&nbsp;origem (1:1)** | Como no&nbsp;original | Mantém a&nbsp;densidade original do&nbsp;cubo sem recálculo da&nbsp;grelha (prático na&nbsp;conversão mútua entre **.CUBE** e&nbsp;**.3DL**). |

> [!NOTE]
> **Grelha par ou&nbsp;ímpar?** Nos programas e&nbsp;dispositivos, as&nbsp;tabelas 3D&nbsp;LUT com&nbsp;lados pares (**32³**, **64³**) são processadas a&nbsp;nível de&nbsp;hardware ligeiramente mais depressa do&nbsp;que os&nbsp;seus equivalentes ímpares, uma vez que o&nbsp;tamanho é&nbsp;múltiplo de&nbsp;potência de&nbsp;dois. Contudo, as&nbsp;tabelas com&nbsp;lados ímpares (**17³**, **33³**, **65³**) convertem as&nbsp;cores com&nbsp;maior exatidão do&nbsp;que os&nbsp;seus equivalentes pares, pois possuem um&nbsp;ponto de&nbsp;referência exato para&nbsp;o&nbsp;cinzento neutro (50&nbsp;%).
>
> Assim, para&nbsp;trabalhar com&nbsp;material fotográfico, de&nbsp;vídeo e&nbsp;cinematográfico são mais indicadas as&nbsp;tabelas ímpares, enquanto para&nbsp;transmissão em&nbsp;direto convêm os&nbsp;seus equivalentes pares.

---

> [!TIP]
> **Que nível Hald CLUT escolher para&nbsp;exportar a&nbsp;partir do&nbsp;editor?** Para&nbsp;uma grelha de&nbsp;saída **33³** chega com&nbsp;margem a&nbsp;referência **Level&nbsp;8 (64³&nbsp;/ 512×512&nbsp;px)**. Se&nbsp;estiver a&nbsp;preparar uma master LUT de&nbsp;**65³**, utilize **Level&nbsp;12 (144³&nbsp;/ 1728×1728&nbsp;px)** ou&nbsp;**Level&nbsp;16 (256³&nbsp;/ 4096×4096&nbsp;px)**.
