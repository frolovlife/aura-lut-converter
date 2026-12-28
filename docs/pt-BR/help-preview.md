# Verificação visual e seleção de LUT

O módulo integrado **Monitor visual** permite avaliar em tempo real o comportamento de qualquer LUT adicionado antes da conversão — tanto em cartas de calibração profissionais como em suas próprias fotos.

## Cartas de calibração e fotos próprias

* **9 cartas de calibração integradas.** Escolha na galeria do painel direito tabelas especializadas para diagnosticar rapidamente exposição, contraste, balanço de brancos, tons de pele, suavidade de gradientes e gamas de cor. Passe o cursor sobre o ícone <span data-icon="tipInfo"></span> ao lado da miniatura para ver exatamente o que observar.
* **Adição das suas fotos.** Clique no botão **"+ Foto"** na subseção **"Minhas fotos"** do painel direito ou arraste até **15 imagens** diretamente para a galeria. Suas fotos nunca são enviadas para a Internet e são processadas na **GPU (WebGL2)** em tempo real. Se desejar, você pode salvá-las entre sessões nas [configurações](help-settings.md). Fotos acima de **4K (3840 px)** são redimensionadas automaticamente para esse limite ao carregar.
* **Escolha da gama de cores de visualização.** Nas configurações, você pode alternar entre **sRGB** e **Display P3** (se o seu monitor e navegador suportarem gama ampla de cores). Saiba mais sobre as particularidades de ambas as gamas na página de [configurações do programa](help-settings.md).

## Modos de comparação

* **Ativação da visualização e escolha do modo.** Por padrão, o monitor visual vem desligado — ative-o no interruptor no canto inferior esquerdo da área de visualização e escolha um dos três modos: **"Cortina"** (visualização dividida com cortina deslizante), **"LUT"** (LUT em toda a área de visualização) ou **"Original"** (imagem original em toda a área de visualização).
* **Intensidade do LUT (0–100%).** O controle deslizante sob a janela de visualização ajusta suavemente a força de aplicação do LUT. Um clique duplo no rótulo ou no valor percentual redefine a força para 100%.
* **Captura comparativa rápida.** Clique no botão **"Salvar captura"** sob a janela de visualização para salvar o quadro comparativo atual em **JPG** ou **PNG**.
* **Teclas de atalho.** Existem atalhos de teclado para percorrer rapidamente os LUTs, alternar entre cartas e fotos, mudar modos de visualização e salvar capturas. Você pode conferir o guia completo no item **Teclas de atalho** do menu principal.

> [!TIP]
> **Economia de recursos em PCs mais fracos:** se você trabalha em um computador mais lento ou está apenas percorrendo e organizando uma fila grande de arquivos sem precisar visualizar cada um deles, desligue a visualização e ative-a apenas quando quiser observar o efeito de um LUT específico. Isso elimina a carga causada pelo redesenho frequente de fotos 4K e pela leitura do disco de tabelas pesadas (**Hald CLUT Level 12/16**, **.CUBE 256³**), cuja abertura escurece a visualização por 1–2 segundos com um indicador central de espera.