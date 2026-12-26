# Definições do programa

Guia detalhado de todas as secções do menu **Definições**, das regras de escolha do espaço de cor de visualização (**sRGB** / **Display P3**) e dos parâmetros avançados de gestão da gama tonal durante a conversão de LUT.

## 1. Guardar parâmetros

Esta secção controla que definições e dados de trabalho o **Aura LUT Converter** memoriza no armazenamento local do navegador entre sessões:

* **Tamanho da grelha (no gerador)** — memoriza o nível **Hald CLUT** selecionado (Level 4–16 ou OBS CLUT) no gerador de referências.
* **Formato LUT de saída** — guarda os formatos de exportação selecionados (**.CUBE**, **.3DL**, **.XMP**, etc.).
* **Tamanho da grelha de saída** — memoriza a densidade escolhida para o cubo final (17³–65³ ou «1:1»).
* **Estado de visualização** — memoriza se o monitor visual está ativado ou desativado, bem como o modo de apresentação escolhido («Vista dividida», «Apenas LUT» ou «Original»).
* **Fotografias carregadas** — guarda na base de dados do navegador as fotografias personalizadas adicionadas (até 15 imagens), evitando ter de as carregar novamente sempre que abre o programa.
* **Cartas e fotografias ativas** — guarda o estado de todos os interruptores individuais e gerais na galeria de cartas de calibração e fotografias personalizadas.
* **Carta ou fotografia de teste atual** — memoriza a carta ou fotografia específica que estava aberta no monitor visual ao fechar o separador.

> [!NOTE]
> Todas as definições e fotografias guardadas são armazenadas exclusivamente de forma local no seu navegador e nunca são enviadas para a rede. Em modo de navegação privada (incógnito), o navegador limpa estes dados assim que a janela é fechada.

## 2. Opções

Definições gerais de apresentação da interface, reprodução de cor do monitor visual e gravação de capturas comparativas:

* **Mostrar gerador Hald CLUT** — mostra ou oculta o módulo gerador de referências no painel esquerdo. Conveniente desativar se trabalha apenas com LUT existentes e pretende libertar mais espaço para a fila de ficheiros.
* **Display P3 em vez de sRGB** — alterna a gama de cor do monitor visual do **sRGB** padrão para o espaço alargado **Display P3** (opção ativa apenas se o ecrã e o navegador suportarem a gama ampla P3).
* **Captura em PNG em vez de JPG** — define o formato principal de gravação de capturas (para o botão sob o monitor visual e <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd>). Por predefinição, as capturas são guardadas como ficheiros **JPG** leves. Ao ativar esta opção, o **PNG** sem perdas passa a ser o formato principal, enquanto <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> guarda sempre no formato alternativo.
* **Qualidade JPG** — grau de compressão ao guardar capturas comparativas no formato **JPG** (predefinição: 92 — equilíbrio ideal entre qualidade e tamanho do ficheiro).

### sRGB ou Display P3: porque não deve ativar Display P3 sem necessidade

À primeira vista, o modo **Display P3** parece ser sempre melhor se o monitor o suportar. Na prática não é assim — na maioria dos fluxos de trabalho é mais correto manter o **sRGB** padrão:

1. **A grande maioria dos LUT é criada para Rec.709 / sRGB.** Os LUT criativos clássicos para vídeo, streaming, redes sociais e publicação web são concebidos para a gama **sRGB** (e o muito próximo **Rec.709**). Esticar à força as suas coordenadas para o triângulo mais amplo **Display P3** torna os vermelhos, verdes e laranjas saturados artificialmente exagerados e néon — os espectadores em ecrãs normais verão uma imagem muito diferente da sua.
2. **As cartas de calibração integradas e a maioria das fotografias têm perfil sRGB.** Se visualizar uma imagem sRGB normal no modo **Display P3**, as cores no ecrã parecerão visualmente «inchadas» na saturação e não verá o efeito real do LUT em análise.
3. **Quando o Display P3 é realmente necessário:** ative este modo apenas quando estiver a testar deliberadamente LUT para um fluxo de gama ampla (por exemplo, gradação em **Display P3** / **DCI-P3** para dispositivos Apple ou projeção de cinema) utilizando imagens de teste de gama ampla adequadas.

## 3. Definições avançadas

Os parâmetros deste bloco destinam-se a utilizadores avançados que trabalham com tabelas logarítmicas (Log), HDR ou de intervalo não padrão. Por predefinição, todos os três interruptores estão desligados — este é o modo ideal e mais previsível para a maioria das tarefas.

### Preservar intervalo alargado

A maioria dos LUT 3D padrão funciona num intervalo normalizado de sinal de 0.0 (preto puro) a 1.0 (branco de pico). Contudo, algumas tabelas nos formatos **.CUBE** e **.CSP** utilizam um intervalo de entrada e saída alargado (DOMAIN_MIN / DOMAIN_MAX) que ultrapassa 0.0–1.0 (por exemplo, de -0.1 a 1.5 para preservar margem nas sombras e altas luzes em material Log ou HDR).

* **Quando desligado (predefinição):** o LUT de saída é convertido para o intervalo padrão 0.0–1.0, garantindo total compatibilidade com todos os editores de vídeo, câmaras, monitores de câmara e formatos que não suportam limites de sinal personalizados (como **.3DL**, **.VLT**, **.XMP**, **.ICC**, **Hald CLUT** e **OBS CLUT**).
* **Quando ligado:** ao exportar para formatos de vírgula flutuante (**.CUBE** e **.CSP**), o conversor preserva os limites alargados originais DOMAIN_MIN / DOMAIN_MAX e os valores fora de 0.0–1.0 sem cortar a margem nas altas luzes e sombras.

> [!WARNING]
> Ative a preservação do intervalo alargado apenas se tiver a certeza de que o seu software de edição ou fluxo de trabalho lê corretamente DOMAIN_MIN / DOMAIN_MAX e valores negativos ou superbrancos. Alguns programas e leitores ignoram o cabeçalho de domínio não padrão ou causam desvios de contraste e cor.

### Joelho suave nos limites do intervalo

Se um LUT de origem contiver valores que ultrapassam o intervalo padrão 0.0–1.0, mas o converter para o intervalo padrão (quando **Preservar intervalo alargado** está desligado ou o formato de destino suporta apenas 0.0–1.0), como devem ser tratados os picos fora de 0.0–1.0?

* **Quando desligado (corte rígido / Hard Clip, predefinição):** todos os valores abaixo de 0.0 e acima de 1.0 são rigorosamente cortados nos limites do intervalo. Dentro do intervalo útil 0.0–1.0, a matemática da curva permanece 100% intacta.
* **Quando ligado (joelho suave / Soft Knee):** junto aos limites inferior e superior é aplicada uma suavização de compressão (roll-off) que acomoda suavemente os picos excedentes em 0.0–1.0 sem cortes bruscos nem degraus rígidos nas sombras profundas e altas luzes.

> [!TIP]
> Se estiver a converter um LUT artístico Log-to-Rec.709 com reflexos muito brilhantes para um **.CUBE** ou **.VLT** normal para câmara e notar um degrau brusco de corte nas altas luzes, experimente ativar **Joelho suave nos limites do intervalo**. Para LUT técnicos e de medição, mantenha este interruptor desligado para não afetar a linearidade nas extremidades.

### Excluir 1D Pre-LUT de .CSP

O formato CineSpace (**.CSP**) permite guardar num único ficheiro não só o cubo 3D, mas também curvas unidimensionais prévias (1D Pre-LUT) aplicadas ao sinal *antes* de entrar na tabela 3D (frequentemente usadas para converter de Log para linear ou gama).

* **Quando desligado (predefinição):** ao importar **.CSP**, o conversor considera as curvas 1D prévias e integra-as cuidadosamente juntamente com o cubo 3D principal para que o LUT final reproduza exatamente a mesma imagem do CineSpace.
* **Quando ligado:** as curvas 1D prévias são ignoradas ao importar **.CSP**, extraindo apenas o cubo 3D puro. Isto é útil quando o 1D Pre-LUT de entrada em **.CSP** realiza uma conversão de espaço de cor (por exemplo, Log-to-Lin) que já efetua através de um nó separado ou da gestão de cor do seu editor.

## 4. Depuração

Secção de serviço na coluna direita do menu Definições para diagnosticar o funcionamento dos analisadores e a criação de ficheiros:

* **Registar analisadores de importação** — grava num registo interno informações técnicas detalhadas sobre o reconhecimento de cabeçalhos, grelha, profundidade de bits e controlo de qualidade dos ficheiros carregados.
* **Registar exportação e compilação** — regista as etapas de interpolação, transformação de intervalo, empacotamento de ficheiros e criação do arquivo final.
* **Guardar registo (.log)** — transfere o registo textual de depuração acumulado para o disco. Útil ao investigar o comportamento atípico de um ficheiro raro ou ao abrir um relatório de erro (Issue) no GitHub.
