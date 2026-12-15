# Referência de&nbsp;formatos e&nbsp;tamanhos de&nbsp;grelha LUT

Diferentes programas, câmaras e&nbsp;motores de&nbsp;streaming utilizam diferentes formatos de&nbsp;tabelas de&nbsp;gradação de&nbsp;cor e&nbsp;diferentes densidades de&nbsp;grelha. Abaixo encontra um&nbsp;resumo rápido sobre qual o&nbsp;formato e&nbsp;o&nbsp;tamanho a&nbsp;escolher para&nbsp;a&nbsp;sua tarefa.

## Formatos de&nbsp;ficheiros

| Formato | Tipo | Onde é&nbsp;aplicado | Características |
| :--- | :--- | :--- | :--- |
| **.CUBE** | Texto (1D&nbsp;/&nbsp;3D) | DaVinci Resolve, Premiere Pro, Final Cut Pro, Photoshop, Affinity Photo, OBS Studio, CapCut, VN, Concat, Movavi e&nbsp;muitos outros. | Padrão industrial universal de&nbsp;vírgula flutuante. Suporta quaisquer tamanhos de&nbsp;grelha. |
| **.3DL** | Texto (3D) | Versões antigas do&nbsp;Autodesk Flame / Lustre, Nuke e&nbsp;Photoshop, caixas LUT profissionais | Utiliza valores inteiros (habitualmente de&nbsp;10 ou&nbsp;12&nbsp;bits). |
| **.VLT** | Texto (1D&nbsp;/&nbsp;3D) | Câmaras Panasonic VariCam e&nbsp;série Lumix (S1H, S5, S5II, GH5, GH6, etc.) | Grelha rígida de&nbsp;**17×17×17** e&nbsp;nomes de&nbsp;ficheiros até **8&nbsp;caracteres** (o&nbsp;conversor ajusta o&nbsp;nome automaticamente). |
| **Hald CLUT** | Matricial (PNG&nbsp;/&nbsp;TIFF) | RawTherapee, Darktable, ImageMagick, transferência de&nbsp;predefinições a&nbsp;partir de&nbsp;editores de&nbsp;fotografia | Cubo de&nbsp;cor desdobrado numa imagem quadrada (Level&nbsp;4–16). |
| **OBS CLUT** | Matricial (PNG) | OBS Studio, XSplit Broadcaster | Tabela em&nbsp;mosaico de&nbsp;**64³** com&nbsp;**512×512&nbsp;px** (8×8&nbsp;mosaicos). Carrega na&nbsp;memória de&nbsp;vídeo instantaneamente. |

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
