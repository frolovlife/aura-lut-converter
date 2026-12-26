# Configurações do programa

Guia detalhado de todas as seções do menu **Configurações**, das regras para escolher o espaço de cor de visualização (**sRGB** / **Display P3**) e dos parâmetros avançados de tratamento da faixa tonal durante a conversão de LUTs.

## 1. Salvar parâmetros

Esta seção controla quais configurações e dados de trabalho o **Aura LUT Converter** memoriza no armazenamento local do seu navegador entre sessões:

* **Tamanho da grade (no gerador)** — memoriza o nível **Hald CLUT** selecionado (Level 4–16 ou OBS CLUT) no gerador de referências.
* **Formato LUT de saída** — salva os formatos de exportação selecionados (**.CUBE**, **.3DL**, **.XMP**, etc.).
* **Tamanho da grade de saída** — memoriza a densidade escolhida para o cubo final (17³–65³ ou "1:1").
* **Estado de visualização** — memoriza se o monitor visual está ativado ou desativado, bem como o modo de exibição escolhido ("Visualização dividida", "Apenas LUT" ou "Original").
* **Fotos carregadas** — salva no banco de dados do navegador as fotos personalizadas que você adicionou (até 15 imagens), evitando ter que carregá-las novamente toda vez que abrir o programa.
* **Cartas e fotos ativas** — salva o estado de todos os interruptores individuais e gerais na galeria de cartas de calibração e fotos personalizadas.
* **Carta ou foto de teste atual** — memoriza a carta ou fotografia específica que estava aberta no monitor visual ao fechar a aba.

> [!NOTE]
> Todas as configurações e fotos salvas são armazenadas exclusivamente de forma local no seu navegador e nunca são enviadas pela rede. No modo anônimo (janela privada), o navegador apaga esses dados assim que a janela é fechada.

## 2. Opções

Configurações gerais de exibição da interface, reprodução de cor do monitor visual e salvamento de capturas comparativas:

* **Mostrar gerador Hald CLUT** — exibe ou oculta o módulo gerador de referências no painel esquerdo. Conveniente desativar se você trabalha apenas com LUTs prontos e quer liberar mais espaço para a fila de arquivos.
* **Display P3 em vez de sRGB** — alterna a gama de cor do monitor visual do **sRGB** padrão para o espaço ampliado **Display P3** (opção ativa apenas se sua tela e navegador suportarem a gama ampla P3).
* **Captura em PNG em vez de JPG** — define o formato principal de salvamento de capturas (para o botão abaixo do monitor visual e <kbd>Ctrl/Cmd</kbd> + <kbd>S</kbd>). Por padrão, as capturas são salvas como arquivos **JPG** leves. Ao ativar esta opção, o **PNG** sem perdas torna-se o formato principal, enquanto <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> sempre salva no formato alternativo.
* **Qualidade JPG** — grau de compressão ao salvar capturas comparativas no formato **JPG** (padrão: 92 — equilíbrio ideal entre qualidade e tamanho do arquivo).

### sRGB ou Display P3: por que não ativar Display P3 sem necessidade

À primeira vista, parece que o modo **Display P3** é sempre melhor se o monitor o suporta. Na prática não é bem assim — na maioria dos fluxos de trabalho é mais correto manter o **sRGB** padrão:

1. **A grande maioria dos LUTs é criada para Rec.709 / sRGB.** Os LUTs criativos clássicos para vídeo, streaming, redes sociais e publicação na web são projetados para a gama **sRGB** (e o muito próximo **Rec.709**). Esticar à força suas coordenadas para o triângulo mais amplo **Display P3** deixa os vermelhos, verdes e laranjas saturados artificialmente exagerados e neon — os espectadores em telas comuns verão uma imagem bem diferente da sua.
2. **As cartas de calibração integradas e a maioria das fotos têm perfil sRGB.** Se você visualizar uma imagem sRGB normal no modo **Display P3**, as cores na tela parecerão visualmente "infladas" na saturação e você não verá o efeito real do LUT em análise.
3. **Quando o Display P3 é realmente necessário:** ative este modo apenas quando estiver testando deliberadamente LUTs para um fluxo de gama ampla (por exemplo, color grading em **Display P3** / **DCI-P3** para dispositivos Apple ou projeção de cinema) usando imagens de teste de gama ampla adequadas.

## 3. Configurações avançadas

Os parâmetros deste bloco são voltados para usuários avançados que trabalham com tabelas logarítmicas (Log), HDR ou de faixa fora do padrão. Por padrão, todos os três interruptores vêm desligados — este é o modo ideal e mais previsível para a maioria das tarefas.

### Preservar faixa estendida

A maioria dos LUTs 3D padrão trabalha em uma faixa normalizada de sinal de 0.0 (preto puro) a 1.0 (branco de pico). Contudo, algumas tabelas nos formatos **.CUBE** e **.CSP** usam uma faixa de entrada e saída estendida (DOMAIN_MIN / DOMAIN_MAX) que ultrapassa 0.0–1.0 (por exemplo, de -0.1 a 1.5 para preservar margem nas sombras e nos realces em material Log ou HDR).

* **Quando desligado (padrão):** o LUT de saída é trazido para a faixa padrão 0.0–1.0, garantindo total compatibilidade com todos os editores de vídeo, câmeras, monitores de câmera e formatos que não suportam limites de sinal personalizados (como **.3DL**, **.VLT**, **.XMP**, **.ICC**, **Hald CLUT** e **OBS CLUT**).
* **Quando ligado:** ao exportar para formatos de ponto flutuante (**.CUBE** e **.CSP**), o conversor preserva os limites estendidos originais DOMAIN_MIN / DOMAIN_MAX e os valores fora de 0.0–1.0 sem cortar a margem nos realces e nas sombras.

> [!WARNING]
> Ative a preservação da faixa estendida apenas se tiver certeza de que seu software de edição ou fluxo de trabalho lê corretamente DOMAIN_MIN / DOMAIN_MAX e valores negativos ou superbrancos. Alguns programas e players ignoram o cabeçalho de domínio fora do padrão ou causam desvios de contraste e cor.

### Joelho suave nos limites da faixa

Se um LUT de origem contiver valores que ultrapassam a faixa padrão 0.0–1.0, mas você o converter para a faixa padrão (quando **Preservar faixa estendida** está desligado ou o formato de destino suporta apenas 0.0–1.0), como devem ser tratados os picos fora de 0.0–1.0?

* **Quando desligado (corte rígido / Hard Clip, padrão):** todos os valores abaixo de 0.0 e acima de 1.0 são rigorosamente cortados nos limites da faixa. Dentro da faixa útil 0.0–1.0, a matemática da curva permanece 100% intacta.
* **Quando ligado (joelho suave / Soft Knee):** próximo aos limites inferior e superior é aplicada uma suavização de compressão (roll-off) que acomoda suavemente os picos excedentes em 0.0–1.0 sem cortes bruscos nem degraus rígidos nas sombras profundas e nos realces brilhantes.

> [!TIP]
> Se você estiver convertendo um LUT artístico Log-to-Rec.709 com reflexos muito brilhantes para um **.CUBE** ou **.VLT** comum para câmera e notar um degrau brusco de corte nos realces, experimente ativar **Joelho suave nos limites da faixa**. Para LUTs técnicos e de medição, mantenha este interruptor desligado para não afetar a linearidade nas extremidades.

### Excluir 1D Pre-LUT de .CSP

O formato CineSpace (**.CSP**) permite armazenar em um único arquivo não apenas o cubo 3D, mas também curvas unidimensionais prévias (1D Pre-LUT) aplicadas ao sinal *antes* de entrar na tabela 3D (frequentemente usadas para converter de Log para linear ou gama).

* **Quando desligado (padrão):** ao importar **.CSP**, o conversor considera as curvas 1D prévias e as incorpora cuidadosamente junto com o cubo 3D principal para que o LUT final reproduza exatamente a mesma imagem do CineSpace.
* **Quando ligado:** as curvas 1D prévias são ignoradas ao importar **.CSP**, extraindo apenas o cubo 3D puro. Isso é útil quando o 1D Pre-LUT de entrada em **.CSP** realiza uma conversão de espaço de cor (por exemplo, Log-to-Lin) que você já faz por meio de um nó separado ou do gerenciamento de cor do seu editor.

## 4. Depuração

Seção de serviço na coluna direita do menu Configurações para diagnosticar o funcionamento dos analisadores e a geração de arquivos:

* **Registrar analisadores de importação** — grava em um registro interno informações técnicas detalhadas sobre o reconhecimento de cabeçalhos, grade, profundidade de bits e controle de qualidade dos arquivos carregados.
* **Registrar exportação e compilação** — registra as etapas de interpolação, transformação de faixa, empacotamento de arquivos e geração do arquivo final.
* **Salvar registro (.log)** — baixa o registro textual de depuração acumulado para o disco. Útil ao investigar o comportamento atípico de um arquivo raro ou ao abrir um relatório de erro (Issue) do programa no GitHub.
