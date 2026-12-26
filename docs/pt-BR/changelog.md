# Histórico de versões

## v2.0

Grande atualização arquitetônica: o **Aura LUT Converter** evoluiu de um simples utilitário para uma ferramenta de estúdio completa para trabalho com cores, análise de tabelas e controle visual.

* **Interface de estúdio de três painéis.** O espaço de trabalho foi reorganizado segundo a lógica dos sistemas de color grading: gerador de tabelas de referência e conversor à esquerda, um grande monitor visual ao centro e galeria de tabelas de teste e fotos à direita.
* **Novos formatos, perfis de cor e arquivos compactados.** Adicionadas importação e exportação em **.CSP** (com suporte a curvas 1D Pre-LUT), **perfis XMP** para Adobe Lightroom e Camera Raw, perfis de cor **.ICC** / **.ICM** e pacotes de estilos **.COSTYLEPACK** para Capture One, além de extração automática de **arquivos ZIP** na importação.
* **Suporte ampliado para LUT 1D.** Implementada a importação de tabelas 1D profissionais de estúdio: **Sony F5LT**, **LUT16**, **Autodesk Lustre** (planar e entrelaçado), **Truelight Cube**, **Digital Vision Nucoda**, além de **.1DLUT**, **.1DL**, **.ILUT**, **.LUT**, **.ALUT**, **.DAT** e **.TXT**.
* **Controle flexível de faixa dinâmica.** Adicionadas preservação da faixa HDR estendida sem corte (para **.CUBE** e **.CSP**), compressão suave nos limites da faixa (*Soft Knee*) e opção de excluir curvas 1D de entrada ao importar **.CSP**.
* **Motor GPU por hardware para o monitor visual.** A renderização da pré-visualização passou totalmente para **WebGL2** com texturas 3D por hardware e cálculos em ponto flutuante, multiplicando o desempenho em altas resoluções e grades densas.
* **Novos recursos de visualização.** Adicionada uma tabela de teste de néon e cores saturadas, bem como salvamento configurável de capturas em **JPG / PNG** com ajuste de qualidade.
* **Maior precisão no diagnóstico.** Algoritmos de análise de LUT aprimorados para detecção mais precisa de defeitos e anomalias.
* **Menu de configurações unificado.** Todos os parâmetros de operação, gama de cores, capturas, processamento matemático e logs de depuração reunidos em um só lugar no menu principal com salvamento flexível das opções.
* **Fila de arquivos mais funcional.** Reordenação por arrastar e soltar, seleção múltipla flexível e telemetria de status renovada.
* **Controle avançado pelo teclado.** Atalhos significativamente aprimorados para navegação na fila e galeria, modos do monitor, salvamento de capturas e rolagem da documentação.
* **Documentação reformulada.** A ajuda integrada foi profundamente revisada, ampliada e alinhada à nova arquitetura nos 20 idiomas.
* **Identidade visual e logotipo atualizados.** O logotipo foi redesenhado sob princípios de minimalismo e funcionalismo puro, onde a forma segue rigorosamente a função: um cubo limpo com setas direcionais transmite com exatidão a essência da conversão LUT e da transformação de cores.

## v1.2

### Novidades
* Adicionado um controle deslizante suave de intensidade LUT (0%–100%) no painel de pré-visualização com aceleração por hardware e redefinição para 100% com clique duplo no rótulo ou na porcentagem.
* Adicionado o botão **Remover defeituosos** no cabeçalho da fila para limpar com um clique os arquivos com erros, ignorados e avisos de diagnóstico.
* Adicionados novos atalhos de teclado para seleção na fila de arquivos: selecionar tudo, desmarcar tudo, inverter seleção, alternar o item ativo e alternar movendo para cima/baixo (todos os atalhos estão listados na cola rápida).
* Adicionado o guia breve **Visão geral da interface e dos módulos** na seção **Ajuda** em todos os 20 idiomas.
* Adicionada uma notificação automática no lançamento de uma nova versão com acesso rápido ao histórico de versões.

### Alterações
* O número da versão atual agora é exibido ao lado do título principal no cabeçalho.
* O número da versão usada para criar os arquivos é incorporado nos comentários de cabeçalho dos arquivos .CUBE e .3DL exportados. Isso ajuda a diagnosticar mais rapidamente eventuais erros de conversão.
* Redesenhada a cola rápida **Atalhos** em um layout modular de duas colunas com ícones de ações do mouse e símbolos de teclas do macOS.
* A ativação/desativação da pré-visualização foi movida para <kbd>0</kbd> e <kbd>\</kbd> foi adicionada como atalho alternativo para o modo de visualização dividida.
* Aprimorados o layout e o fundo da caixa de diálogo de confirmação de exclusão.
* Refatorados o gerenciamento da fila de arquivos, a janela de confirmação e a renderização da pré-visualização em módulos limpos e independentes com atualização instantânea da seleção.

### Correções
* Os atalhos de modo de visualização da pré-visualização (<kbd>/</kbd>, <kbd>\</kbd>, <kbd>+</kbd>, <kbd>-</kbd>) agora funcionam de forma confiável no teclado principal em qualquer layout.
* Corrigida a ancoragem da seleção de intervalo ao usar <kbd>Shift</kbd> + Clique na fila de arquivos.
* Uniformizados os tamanhos dos ícones de informação e ajuda em toda a interface e documentação.

## v1.1

### Novidades
* Permite selecionar arquivos inválidos ou que não sejam LUT na fila (por clique ou navegação pelo teclado) para remoção rápida com <kbd>Delete</kbd> / <kbd>Backspace</kbd>.
* Permite selecionar vários arquivos na fila via <kbd>Ins</kbd>, mouse e teclas modificadoras com contador de seleção e caixa de diálogo de confirmação personalizada (todos os atalhos estão listados na cola rápida).
* Exibe um emblema de erro centralizado sobre a área de pré-visualização quando um arquivo inválido é selecionado.
* Adicionados botões de troca rápida de modo de visualização (Visualização dividida, Com LUT, Sem LUT) ao lado do seletor de tabelas de teste.

### Alterações
* Substituída MPLUSRounded1c pela fonte variável Noto Sans JP e uniformizada a nomenclatura de fontes CJK nos estilos da documentação.
* Encurtadas as mensagens de validação de arquivos e erros de formato em todos os 20 idiomas.
* Reatribuídas <kbd>PgUp</kbd>, <kbd>PgDn</kbd>, <kbd>Home</kbd> e <kbd>End</kbd> à navegação na fila e movidos os modos de pré-visualização para <kbd>/</kbd>, <kbd>+</kbd> e <kbd>-</kbd>.
* Redesenhadas as ilustrações mascote da área de pré-visualização.
* Reordenados os emblemas de cabeçalho nos arquivos README.

### Correções
* Evitado que mensagens de erro longas quebrassem em duas linhas e se sobrepusessem aos ícones na fila de arquivos.
* Alinhado o recuo esquerdo de listas ordenadas, não ordenadas e listas de tarefas dentro de seções expansíveis na documentação.
* Suavizada a rolagem da fila de arquivos sem cortar a borda do item ativo durante a navegação pelo teclado.

## v1.0

Primeiro lançamento público do **Aura LUT Converter** — um aplicativo web independente e sem dependências externas para gerar, converter, inspecionar e pré-visualizar LUTs 3D e 1D localmente no navegador.

### Destaques
* **Gerador de referências:** modelos PNG de 16 bits sem perdas Hald CLUT (níveis 4–16) e OBS CLUT (layout em mosaico 8×8).
* **Importação e exportação multiformato:** suporte completo para .CUBE, .3DL (com tabela shaper de 10 bits), .VLT (Panasonic VariCam / Lumix com nomes de arquivo automáticos 8.3), LUTs 1D (.1DLUT, .1DL, .ILUT, .LUT) e imagens PNG / TIFF de 8/16 bits Hald e OBS CLUT.
* **Interpolação 3D de alta precisão:** interpolação tetraédrica em tamanhos de grade personalizados (17³, 25³, 32³, 33³, 64³, 65³ ou 1:1).
* **Diagnóstico inteligente de LUT:** detecção automática de tabelas neutras (identity), granulação/ruído, halos de nitidez e irregularidades espaciais (vinheta/gradientes).
* **Pré-visualização Antes / Depois em tempo real:** cortina interativa, suporte para sRGB e Display P3, 8 tabelas de teste procedimentais e carregamento de fotos do usuário.
* **20 idiomas e documentação offline:** localização completa da interface, da documentação integrada e dos arquivos README.
