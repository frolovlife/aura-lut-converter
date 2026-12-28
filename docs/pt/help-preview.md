# Verificação visual e seleção de LUT

O módulo integrado **Monitor visual** permite avaliar em tempo real o comportamento de qualquer LUT adicionado antes da conversão — tanto em cartas de calibração profissionais como nas suas próprias fotografias.

## Cartas de calibração e fotografias próprias

* **9 cartas de calibração integradas.** Escolha na galeria do painel direito tabelas especializadas para diagnosticar rapidamente exposição, contraste, balanço de brancos, tons de pele, suavidade de gradientes e gamas de cor. Passe o cursor sobre o ícone <span data-icon="tipInfo"></span> junto à miniatura para ver exatamente o que observar.
* **Adição das suas fotografias.** Clique no botão **«+ Foto»** na subsecção **«As minhas fotos»** do painel direito ou arraste até **15 imagens** diretamente para a galeria. As suas fotografias nunca são enviadas para a Internet e são processadas na **GPU (WebGL2)** em tempo real. Se desejar, pode guardá-las entre sessões nas [definições](help-settings.md). As imagens acima de **4K (3840 px)** são reduzidas automaticamente para este limite ao carregar.
* **Escolha da gama de cor de pré-visualização.** Nas definições pode alternar entre **sRGB** e **Display P3** (se o seu monitor e navegador suportarem gama de cores alargada). Saiba mais sobre as particularidades de ambas as gamas na página sobre as [definições do programa](help-settings.md).

## Modos de comparação

* **Ativação da visualização e escolha do modo.** Por predefinição, o monitor visual está desligado — ative-o no interruptor no canto inferior esquerdo da área de visualização e escolha um dos três modos: **«Cortina»** (vista dividida com cortina deslizante), **«LUT»** (LUT em toda a área de visualização) ou **«Original»** (imagem original em toda a área de visualização).
* **Intensidade do LUT (0–100%).** O controlo deslizante sob a janela de visualização ajusta suavemente a força de aplicação do LUT. Um duplo clique na legenda ou no valor percentual repõe a força para 100%.
* **Captura comparativa rápida.** Clique no botão **«Guardar captura»** sob a janela de visualização para guardar o fotograma comparativo atual em **JPG** ou **PNG**.
* **Teclas de atalho.** Existem combinações de teclas para percorrer rapidamente os LUT, alternar entre cartas e fotografias, mudar modos de visualização e guardar capturas. Pode consultar a cábula completa na opção **Teclas de atalho** do menu principal.

> [!TIP]
> **Poupança de recursos em PCs menos potentes:** se trabalha num computador mais lento ou está apenas a percorrer e ordenar uma grande fila de ficheiros sem precisar de ver cada um deles, desligue a visualização e volte a ligá-la apenas quando quiser observar o efeito de um LUT específico. Isto elimina a carga causada pelo redesenho frequente de fotografias 4K e pela leitura do disco de tabelas pesadas (**Hald CLUT Level 12/16**, **.CUBE 256³**), cuja abertura escurece a pré-visualização por 1–2 segundos com um indicador central de espera.