# Histórico de versões

## v2.0

Grande atualização arquitetónica: o **Aura LUT Converter** evoluiu de um simples utilitário para uma ferramenta de estúdio completa para trabalho de cor, análise de tabelas e controlo visual.

* **Interface de estúdio de três painéis.** O espaço de trabalho foi reorganizado segundo a lógica dos sistemas de correção de cor: gerador de tabelas de referência e conversor à esquerda, um grande monitor visual ao centro e galeria de cartas de teste e fotografias à direita.
* **Novos formatos, perfis de cor e arquivos.** Adicionadas importação e exportação em **.CSP** (com suporte para curvas 1D Pre-LUT), **perfis XMP** para Adobe Lightroom e Camera Raw, perfis de cor **.ICC** / **.ICM** e pacotes **.COSTYLEPACK** para Capture One, bem como extração automática de **arquivos ZIP** na importação.
* **Suporte alargado para LUT 1D.** Implementada a importação de tabelas 1D profissionais de estúdio: **Sony F5LT**, **LUT16**, **Autodesk Lustre** (planar e entrelaçado), **Truelight Cube**, **Digital Vision Nucoda**, além de **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.ALUT**, **.DAT** e **.TXT**.
* **Controlo flexível da gama dinâmica.** Adicionadas preservação da gama HDR alargada sem corte (para **.CUBE** e **.CSP**), compressão suave nos limites da gama (*Soft Knee*) e opção de excluir curvas 1D de entrada ao importar **.CSP**.
* **Motor GPU por hardware para o monitor visual.** A renderização da pré-visualização passou totalmente para **WebGL2** com texturas 3D por hardware e cálculos de vírgula flutuante, acelerando significativamente o desempenho em altas resoluções e grelhas densas.
* **Novas capacidades de visualização.** Adicionada uma carta de teste de néon e cores saturadas, bem como gravação configurável de capturas em **JPG / PNG** com ajuste de qualidade.
* **Maior precisão de diagnóstico.** Algoritmos de análise de LUT aperfeiçoados para uma deteção mais rigorosa de defeitos e anomalias.
* **Menu de definições unificado.** Todos os parâmetros de funcionamento, gama de cor, capturas, processamento matemático e registos de depuração reunidos num só local no menu principal com gravação flexível das opções.
* **Fila de ficheiros mais funcional.** Reordenação por arrastar e largar, seleção múltipla flexível e telemetria de estado renovada.
* **Controlo por teclado evoluído.** Atalhos significativamente melhorados para navegação na fila e galeria, modos do monitor, gravação de capturas e deslocação na documentação.
* **Documentação reformulada.** A ajuda integrada foi profundamente revista, ampliada e alinhada com a nova arquitetura nos 20 idiomas.
* **Identidade visual e logótipo atualizados.** O logótipo foi redesenhado segundo princípios de minimalismo e funcionalismo puro, onde a forma segue rigorosamente a função: um cubo sóbrio com setas direcionais traduz com exatidão a conversão LUT e a transformação de cor.

## v1.2

### Novidades
* Adicionado um controlo deslizante suave de intensidade LUT (0%–100%) no painel de pré-visualização com aceleração por hardware e reposição a 100% com duplo clique na etiqueta ou na percentagem.
* Adicionado o botão **Remover defeituosos** no cabeçalho da fila para limpar com um clique os ficheiros com erros, ignorados e avisos de diagnóstico.
* Adicionados novos atalhos de teclado para a seleção na fila de ficheiros: selecionar tudo, desmarcar tudo, inverter seleção, alternar o item ativo e alternar deslocando para cima/baixo (todos os atalhos constam na folha de referência).
* Adicionado o guia breve **Visão geral da interface e dos módulos** na secção **Ajuda** nos 20 idiomas.
* Adicionada uma notificação automática aquando do lançamento de uma nova versão com acesso rápido ao histórico de versões.

### Alterações
* O número da versão atual passa a ser apresentado junto ao título principal no cabeçalho.
* O número da versão utilizada para criar os ficheiros é incorporado nos comentários de cabeçalho dos ficheiros .CUBE e .3DL exportados. Isto ajuda a diagnosticar mais rapidamente eventuais erros de conversão.
* Redesenhada a folha de referência **Atalhos** numa disposição modular de duas colunas com ícones de ações do rato e símbolos de teclas do macOS.
* A ativação/desativação da pré-visualização foi movida para <kbd>0</kbd> e <kbd>\</kbd> foi adicionada como atalho alternativo para o modo de vista dividida.
* Melhorados a disposição e o fundo da caixa de diálogo de confirmação de eliminação.
* Refatorizada a gestão da fila de ficheiros, a janela de confirmação e a renderização da pré-visualização em módulos limpos e independentes com atualização instantânea da seleção.

### Correções
* Os atalhos de modo de visualização da pré-visualização (<kbd>/</kbd>, <kbd>\</kbd>, <kbd>+</kbd>, <kbd>-</kbd>) funcionam agora de forma fiável no teclado principal em qualquer disposição.
* Corrigida a ancoragem da seleção de intervalo ao utilizar <kbd>Shift</kbd> + Clique na fila de ficheiros.
* Uniformizados os tamanhos dos ícones de informação e ajuda em toda a interface e documentação.

## v1.1

### Novidades
* Permite selecionar ficheiros inválidos ou que não sejam LUT na fila (por clique ou navegação por teclado) para remoção rápida com <kbd>Delete</kbd> / <kbd>Backspace</kbd>.
* Permite selecionar vários ficheiros na fila através de <kbd>Ins</kbd>, rato e teclas modificadoras com contador de seleção e diálogo de confirmação personalizado (todos os atalhos constam na folha de referência).
* Apresenta um emblema de erro centrado sobre a área de pré-visualização quando é selecionado um ficheiro inválido.
* Adicionados botões de mudança rápida de modo de visualização (Vista dividida, Com LUT, Sem LUT) junto ao seletor de tabelas de teste.

### Alterações
* Substituída MPLUSRounded1c pela fonte variável Noto Sans JP e uniformizada a nomenclatura de fontes CJK nos estilos da documentação.
* Encurtadas as mensagens de validação de ficheiros e erros de formato nos 20 idiomas.
* Reatribuídas <kbd>PgUp</kbd>, <kbd>PgDn</kbd>, <kbd>Home</kbd> e <kbd>End</kbd> à navegação na fila e movidos os modos de pré-visualização para <kbd>/</kbd>, <kbd>+</kbd> e <kbd>-</kbd>.
* Redesenhadas as ilustrações mascote da área de pré-visualização.
* Reordenados os emblemas de cabeçalho nos ficheiros README.

### Correções
* Evitado que mensagens de erro longas quebrassem em duas linhas e se sobrepusessem aos ícones na fila de ficheiros.
* Alinhado o avanço esquerdo de listas ordenadas, não ordenadas e listas de tarefas dentro de secções expansíveis na documentação.
* Suavizada a deslocação da fila de ficheiros sem cortar a margem do item ativo durante a navegação por teclado.

## v1.0

Primeiro lançamento público do **Aura LUT Converter** — uma aplicação web autónoma e sem dependências externas para gerar, converter, inspecionar e pré-visualizar LUT 3D e 1D localmente no navegador.

### Destaques
* **Gerador de referências:** modelos PNG de 16 bits sem perdas Hald CLUT (níveis 4–16) e OBS CLUT (disposição em mosaico 8×8).
* **Importação e exportação multiformato:** suporte completo para .CUBE, .3DL (com tabela shaper de 10 bits), .VLT (Panasonic VariCam / Lumix com nomes de ficheiro automáticos 8.3), LUT 1D (.1DLUT, .1DL, .ILUT, .LUT) e imagens PNG / TIFF de 8/16 bits Hald e OBS CLUT.
* **Interpolação 3D de alta precisão:** interpolação tetraédrica em tamanhos de grelha personalizados (17³, 25³, 32³, 33³, 64³, 65³ ou 1:1).
* **Diagnóstico inteligente de LUT:** deteção automática de tabelas neutras (identity), grão/ruído, halos de nitidez e irregularidades espaciais (vinhetagem/gradientes).
* **Pré-visualização Antes / Depois em tempo real:** cortina interativa, suporte para sRGB e Display P3, 8 tabelas de teste procedimentais e carregamento de fotografias do utilizador.
* **20 idiomas e documentação offline:** localização completa da interface, da documentação integrada e dos ficheiros README.
