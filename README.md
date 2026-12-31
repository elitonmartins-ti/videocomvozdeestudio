# Vídeo com Voz de Estúdio

Seu vídeo já editado, com voz de estúdio — limpeza de ruído, grave aveludado
(bass boost), sem estourar e sem o som robotizado da lapela.

PWA em HTML/CSS/JavaScript puro: escolha o vídeo pronto, ouça comparando
**Original × Tratado**, ajuste o preset e salve o vídeo tratado. Tudo roda no
próprio celular; nenhum vídeo é enviado para servidor.

## Uso

1. Abra o app pelo GitHub Pages e instale na tela inicial (botão **Instalar
   app** no topo, ou menu do Chrome → Instalar app).
2. **Escolher vídeo** — o vídeo já editado, do jeito que iria para o TikTok.
3. Toque em play e alterne **Original × Tratado** para comparar sem reiniciar.
4. Escolha o preset — **Estúdio aveludado** (padrão), **Limpeza forte**
   (ruído/robotizado), **Natural leve** ou **Recuperação suave** (vídeo
   antigo gravado com antirruído, voz áspera/rouca) — e ajuste os sliders
   se quiser, incluindo **Suavizar aspereza**. O **Volume final** é manual:
   o app não normaliza nem abaixa o volume sozinho (a normalização
   automática foi removida na v9 a pedido do usuário). O selo acima do
   botão de tratar mostra o que está aplicado — o nome do preset quando
   os ajustes estão exatamente nos números dele, **Personalizado** quando
   algum slider foi mexido (tocar no preset de novo volta aos números).
   O app **sempre abre no preset Estúdio aveludado** (70/75/55/65/45/100):
   ajustes personalizados valem durante o uso, mas não vencem a abertura
   seguinte. A **lixeira** no topo da tela (como no RostoNoCanto) limpa
   tudo com confirmação: remove o vídeo carregado e volta preset e
   ajustes ao padrão; o botão **Restaurar ajustes (mantém o vídeo)** da
   folha volta só os ajustes. A tela de progresso sempre diz qual
   caminho de exportação está rodando e, se cair para o tradicional, o
   motivo.
5. **Tratar e salvar vídeo**: o app tenta primeiro o **caminho rápido**
   (v6): copia a imagem do vídeo sem reencodar — qualidade idêntica, bit a
   bit — e trata só o áudio, fora do tempo real, então costuma terminar
   bem antes da duração do vídeo e dá para usar outros apps enquanto isso,
   sem janelinha, com aviso por notificação e vibração ao terminar. Não
   feche o app (o Android encerra o processo e o tratamento se perde) e
   evite bloquear a tela por muito tempo (o Android pode pausar/encerrar
   o app). Se o arquivo não servir para o caminho rápido, o app cai
   sozinho para o caminho tradicional em tempo real (leva o tempo do
   vídeo), com a **Janelinha flutuante** para usar outros apps; nesse
   caminho, fechar a janelinha ou bloquear a tela pausa limpo e continua
   de onde parou ao voltar. Nos dois caminhos a qualidade é a mesma:
   nada é reduzido para acelerar. No fim, **Compartilhar** ou **Baixar**.

## Dica da lapela

Grave com o **antirruído da lapela desligado** e deixe o app limpar — é
o que dá o melhor resultado. O app melhora muito o que já foi gravado, mas não
recupera o que o antirruído já apagou da voz.

## Como o áudio é tratado

Cadeia Web Audio, idêntica na prévia e na exportação: filtro passa-alta
(75 Hz) → gate/expander suave + arredondamento de pico estourado + de-esser
aproximado + suavizar aspereza (EQ dinâmico na banda áspera ~2,5–5 kHz,
AudioWorklet) → EQ (grave aveludado, corte da "lama" ~300 Hz, presença
~4 kHz, ar suave) → compressor → ganho de compensação/volume → limitador
firme como último da cadeia (teto em −4,5 dB, pico tratado com margem de
≈−2 dBFS ou abaixo, sem estourar na reencodificação do TikTok).

O preset **Estúdio aveludado** usa como referência de resultado o Adobe
Podcast/Enhance Speech (voz limpa e presente), sem prometer equivalência: lá
é IA em servidor e exige subir só o áudio; aqui o processamento é local com
Web Audio e o vídeo entra e sai pronto. O slider **Intensidade** faz o papel
da força do tratamento.

A exportação mantém a resolução original (teto 1080×1920, sem esticar),
bitrate alto e áudio a 192 kbps, preferindo MP4. A duração é escrita no
cabeçalho do arquivo (mesma correção do RostoNoCanto), para galeria e TikTok
lerem o tempo certo.

## Versões

- **v1** — primeira versão: escolher vídeo, comparar Original × Tratado ao
  vivo, três presets, cinco ajustes (intensidade, grave, clareza, redução de
  ruído, volume), medidor de nível, tratar e salvar com progresso/cancelar,
  compartilhar/baixar, PWA instalável e offline, escolhas salvas no aparelho.

- **v2** — novo nome **Vídeo com Voz de Estúdio** (repositório
  `videocomvozdeestudio`, endereço
  https://elitonmartins-ti.github.io/videocomvozdeestudio/), cores no padrão
  do RostoNoCanto (preto, salmão `#FE2C55`, ciano `#25F4EE`), tela do play
  reorganizada (vídeo limpo e central, controles abaixo, sem informações ao
  lado do vídeo), slider **Suavizar aspereza** + preset **Recuperação
  suave** para vídeos antigos com voz rouca/áspera, e teto do áudio mais
  conservador (limitador em −4,5 dB depois do ganho final; medidor só fica
  vermelho raspando 0 dB). Configurações salvas da v1 são migradas.

- **v3** — **normalização de loudness** automática (inspirada no Auphonic):
  ao escolher o vídeo, o app mede em segundo plano o volume percebido
  (loudness integrado aproximado, ponderação K da BS.1770 com gating) da voz
  já tratada — decodifica o áudio a 24 kHz e renderiza a mesma cadeia num
  `OfflineAudioContext` — e aplica ganho automático para o alvo de
  **−14 LUFS** (padrão TikTok/YouTube), limitado a ±12 dB e ao teto de pico
  pré-limitador (−2,5 dB), sempre antes do limitador. A prévia já soa
  normalizada e a exportação usa o mesmo ganho; mudar preset/sliders remede
  (com debounce). Interruptor **Normalizar volume (loudness)** ligado por
  padrão e salvo; leitura "original → final ≈ LUFS" na tela do play; o
  slider **Volume final** vira ajuste fino sobre o normalizado. Se não der
  para medir (formato não decodificável, arquivo >300 MB ou vídeo >20 min),
  a normalização desliga sozinha com aviso discreto e o tratamento segue
  como na v2.

- **v4** — ajustes a partir do teste no aparelho: preset **Estúdio
  aveludado** com os números testados pelo usuário (intensidade 70, grave
  75, clareza 55, suavizar aspereza 65, redução de ruído 45, volume 100,
  normalização ligada); tela do play sem o texto de apresentação ao lado do
  vídeo (ele some ao carregar o vídeo, que ocupa o quadro inteiro; a frase
  de privacidade vira uma linha discreta abaixo dos controles); e **plano B
  de medição de loudness por amostragem** — arquivo >300 MB, vídeo >10 min
  ou decode que falha não desligam mais a normalização: um segundo elemento
  de vídeo toca trechos espalhados (6–12 trechos de 1,6 s, velocidade
  normal, mudo, em segundo plano, sem interromper a prévia) por uma cópia
  da cadeia tratada, um worklet medidor calcula a potência ponderada K por
  segmento de 100 ms e a estimativa usa o mesmo gating da medição completa
  (leitura marcada com “amostragem”, pico com margem extra de 1,5 dB). Se o
  navegador exigir um toque para tocar os trechos, a medição espera o play.
  Só se a amostragem também falhar é que trata sem normalizar.

- **v5** — **sair da tela durante o tratamento, sem perder qualidade**
  (resolução, bitrates e cadeia de áudio idênticos aos da v4; continua em
  tempo real). Botão **Janelinha flutuante** na tela de progresso entra em
  Picture-in-Picture do vídeo: com a janelinha aberta dá para usar outros
  apps e o tratamento segue em velocidade cheia (desenho dirigido por
  `requestVideoFrameCallback`, que dispara para frame apresentado também
  no PiP). Vigia de exportação: página oculta sem PiP, janelinha fechada,
  tela bloqueada, vídeo pausado ou frames parados viram **pausa limpa**
  (`MediaRecorder.pause` + vídeo pausado juntos, máquina de estados
  testada em Node) com retomada automática ao voltar/reabrir a janelinha —
  nunca quadro congelado ou vídeo aos pulos no arquivo. Media Session
  mostra o progresso na notificação do sistema (play/pause/stop
  funcionais); permissão de notificação é pedida no toque em **Tratar** e,
  se concedida, avisa "pausado" e "pronto" via service worker
  (`showNotification`, toque volta ao app), com vibração ao concluir.
  Limites honestos: fechar o app encerra o processo, bloquear a tela
  pausa até voltar, e o Android pode matar o processo em segundo plano
  sob pressão de memória — não é background total. **Acelerar além do
  tempo real ficou para uma próxima versão**: o caminho é WebCodecs +
  demux/mux MP4 (idealmente copiando a faixa de vídeo sem reencodar e
  trocando só o áudio tratado offline), mas exige biblioteca de
  demux/mux via CDN, tratar rotação/VFR/codecs e o arquivo gigante em
  memória, sem baixar qualidade — arriscado demais para entrar sem um
  teste dedicado no aparelho com vídeo curto primeiro, mantendo o caminho
  atual como reserva. `playbackRate` maior foi descartado: encurtaria o
  arquivo e deformaria a voz.

- **v6** — **caminho rápido fora do tempo real** (o relato do aparelho na
  v5: a janelinha flutuante aparecia, mas a porcentagem só andava com o
  app na tela — página oculta não apresenta frames no Chrome Android
  dele). Agora o app tenta primeiro um pipeline WebCodecs: demux com
  **mp4box.js 0.5.2** (só parseia o `moov`/tabela de amostras; os dados
  são lidos em janelas via `File.slice`, memória proporcional à janela,
  mesmo com `moov` no fim e arquivo de centenas de MB), **cópia dos
  pacotes H.264 sem reencodar** quando compatível (qualidade bit a bit,
  rotação `tkhd` e timestamps/B-frames preservados), reencode H.264 na
  mesma resolução (teto 1080×1920) e mesmo bitrate da v5 quando não dá
  para copiar (HEVC/VP9/AV1, 4K etc.), áudio decodificado por pacotes,
  mesma cadeia tratada renderizada offline em trechos (com pré-rolo para
  não "piscar" na emenda), loudness e limitador na mesma ordem, AAC
  192 kbps, e mux com **mp4-muxer 5.2.2** em streaming para Blob em
  partes. Bibliotecas via CDN com versão fixa (jsDelivr, unpkg de
  reserva; ~147 KB + ~32 KB, ~40 KB gzip no total), carregadas só ao
  tratar e guardadas pelo service worker (cache
  `videocomvozdeestudio-v6`) para funcionar offline depois da primeira
  vez. Progresso real por amostras processadas; WakeLock, Media Session,
  notificação e vibração mantidos. **Qualquer falha** (codec não
  suportado, MP4 fragmentado, edit list complexa, WebM de entrada, CDN
  fora do ar na primeira vez, arquivo >~1,5 GB ou vídeo >30 min) volta
  ao caminho tradicional da v5, intacto como reserva, com aviso
  discreto. Limites honestos: fechar o app perde o tratamento; bloquear
  a tela por muito tempo pode fazer o Android congelar/matar a página;
  o tempo do caminho rápido depende do aparelho (cópia de imagem tende a
  ser bem mais rápida que o tempo real, sem promessa de número).

- **v7** — **cara de app + compartilhar corrigido** (pedido dele após testar
  a v6: vídeo de 8:01 tratado bem mais rápido, mas o Compartilhar falhou
  com `NotAllowedError` num arquivo de 128,6 MB). Causa: o Chromium recusa
  compartilhar arquivo acima de **50 MiB** no total
  (`kMaxSharedFileBytes` no `navigator_share.cc`) e o `canShare()` não
  confere tamanho — diz que pode e o `share()` recusa. Correção: decisão
  de compartilhar confere o tamanho antes, no clique, sem `await` antes do
  `navigator.share` (arquivo já preparado na tela de resultado, MIME base
  sem codecs, `AbortError` tratado como cancelamento, não erro); acima de
  50 MB o botão principal vira **Baixar p/ compartilhar**, a tela explica o
  limite do Chrome e o caminho é baixar e compartilhar da galeria/Downloads,
  sem reduzir qualidade. Layout no espírito do RostoNoCanto: vídeo em tela
  cheia, **trilho lateral** sobre o vídeo (Vídeo/Trocar, Preset, Ajustes,
  Ajuda — ícone + rótulo, alvo de 48px, ativo salmão), presets/ajustes
  finos/dicas escondidos numa **folha** que sobe de baixo (fundo
  translúcido escuro sem blur, fecha no ✕, no toque fora ou no Esc;
  mudanças valem ao vivo na prévia), transporte/A/B/medidor/leitura LUFS e
  o botão **Tratar e salvar vídeo** sempre visíveis na base. Cadeia de
  áudio, preset nos números dele (70/75/55/65/45/100), loudness/amostragem,
  caminho rápido e fallback intactos; configurações salvas preservadas.
  Cache `videocomvozdeestudio-v7`.

- **v8** — **auditoria dos ajustes de áudio** (ele aprovou o visual da v7,
  mas não teve certeza de que os ajustes funcionavam como antes no
  Original × Tratado e ao salvar). Conferência: o JS de áudio da v7 era
  idêntico ao da v6 (diff só folha/compartilhar) e A/B/sliders foram
  provados em teste com mocks (seco/tratado 1/0, parâmetros chegando aos
  nós). Dois problemas reais encontrados e corrigidos: (1) com a folha de
  ajustes aberta, a base com play e Original × Tratado ficava escondida
  atrás dela — não dava para ouvir enquanto ajustava sem fechar a folha;
  a folha ganhou o próprio play + Original/Tratado, sincronizados com os
  da base. (2) Corrida de loudness: mudar um slider e tratar em seguida
  (dentro do debounce de 600 ms, ou durante a medição inicial) podia
  salvar com o ganho de normalização dos ajustes anteriores, e a
  exportação lia os ajustes globais a cada trecho. Agora a medição guarda
  a assinatura dos ajustes que representa, o toque em Tratar confere e
  remede se estiver velha, tira uma foto dos ajustes que vale do começo
  ao fim (caminho rápido, tradicional e tela de resultado) e
  preset/sliders/normalização ficam travados durante o salvamento.
  Qualidade, cadeia, preset nos números dele, layout v7, compartilhar v7,
  caminho rápido e fallback intactos. Cache `videocomvozdeestudio-v8`.

- **v9** — **normalização de loudness removida por completo** (pedido dele em
  2026-12-31: continuava achando o tratamento mais fraco que antes e
  suspeitou da normalização — com razão: na captura dele o resultado saiu
  a ≈ −19 LUFS, ou seja, o ganho automático, limitado pelo teto de pico
  pré-limitador, estava **abaixando** o volume tratado em vez de só
  igualar). Saíram interruptor, medição completa e por amostragem, ganho
  de normalização, leitura LUFS, mensagens de medição e a
  assinatura/remedida da v8; a chave antiga salva é ignorada sem erro. A
  cadeia volta a ser a da v2 aprovada: tratamento → **Volume final**
  manual → limitador por último, na prévia, no caminho rápido offline e
  no tradicional. Auditoria da força com o preset dele (70/75/55/65/45/
  100): grave +4,7 dB de lowshelf (+3,7 dB em 80 Hz na resposta do EQ),
  presença +2,3 dB, gate fechando o fundo entre frases, suavizar
  aspereza atuando na banda 2,5–5 kHz, makeup 1,35× antes do limitador
  (−4,5 dB, ratio 20) — e a exportação offline por segmentos igual à
  prévia contínua no teste sintético (diferença RMS relativa < −25 dB).
  Também entrou o **selo do preset aplicado** (nome do preset ×
  **Personalizado**, na base e na folha; botão do preset só acende
  quando aplicado de verdade), porque na captura dele os ajustes salvos
  estavam longe do preset ("Suavizar aspereza 3%") com o preset marcado
  como ativo. Layout v7/v8, compartilhar v7, caminho rápido v6, fallback
  tradicional, foto dos ajustes e qualidade intactos.
  Cache `videocomvozdeestudio-v9`.

- **v10** — dois ajustes pedidos por ele em 2026-12-31, depois de testar a
  v9 e dizer que o tratamento aparentemente voltou a funcionar (ele
  suspeita que o RostoNoCanto aberto ao mesmo tempo no celular
  interferia — observação registrada, sem causa afirmada): (1) **ícone
  de lixeira no topo direito**, como o `clearBtn` do RostoNoCanto, para
  restaurar as configurações com confirmação — mesma função do botão
  **Restaurar padrão** da folha, bloqueada com aviso durante um
  tratamento e sem apagar o vídeo carregado; (2) o app **sempre abre
  com o preset Estúdio aveludado aplicado** (70/75/55/65/45/100, selo
  "Preset aplicado: Estúdio aveludado"): sliders personalizados valem
  durante o uso, mas os ajustes salvos de sessões anteriores não são
  mais lidos na abertura. Sem loudness (removida na v9), qualidade,
  layout, compartilhar, caminho rápido e fallback intactos.
  Cache `videocomvozdeestudio-v10`.

- **v11** — dois pedidos dele em 2026-12-31 após testar a v10, mais a
  causa raiz encontrada: (1) a **lixeira limpa tudo**, como no
  RostoNoCanto — popup "Limpar tudo? O vídeo carregado será removido e
  os ajustes voltam ao padrão", remove o vídeo (volta à tela inicial,
  libera memória), restaura o Estúdio aveludado (70/75/55/65/45/100) e
  limpa resultado/progresso; cancelar não muda nada; durante um
  tratamento a confirmação é reforçada (cancela o tratamento, nada é
  salvo, e só então limpa). O botão da folha virou **Restaurar ajustes
  (mantém o vídeo)**, só ajustes, para não confundir com a lixeira.
  (2) **"O preset não veio como padrão" — causa real:** na remoção do
  loudness (v9), um `;` no lugar de `,` numa declaração fazia o script
  morrer no meio (`'use strict'`: atribuir a variável não declarada,
  `wakeLock is not defined`). Tudo abaixo daquele ponto nunca rodava:
  o `syncUI()` da abertura (sliders/selo/preset marcado), o botão
  Tratar e o registro do service worker. Corrigido o `;` para `,`, com
  comentário no código. Reforços: preset reaplicado ao voltar da
  memória (`pageshow` persistido e retorno após >20 s oculto, nunca
  durante tratamento), selo do preset visível desde a abertura,
  versão do app mostrada na ajuda (**v11**), service worker registrado
  com `updateViaCache:'none'` + `reg.update()` e recarregamento único
  ao trocar de controlador, e arquivos do app buscados com
  `cache:'no-store'` (o GitHub Pages manda `max-age=600`).
  Cache `videocomvozdeestudio-v11`.

- **v12** — ele confirmou a v11 (lixeira/preset) e perguntou se o caminho
  rápido da v6 tinha sido mantido, porque estava lento como antes.
  Auditoria: o caminho rápido continuava no código e tentado primeiro,
  mas a queda para o tradicional era **silenciosa** (motivo só no
  console, ou um aviso passageiro) — não dava para saber qual caminho
  estava rodando nem por quê. Correções: a tela de progresso sempre diz
  o caminho ("Caminho rápido: copiando o vídeo sem reencodar…" ×
  "Caminho tradicional em tempo real… Motivo: …" em linguagem simples,
  incluindo MP4 fragmentado de gravação de tela/RostoNoCanto e reencode
  quando não dá para copiar); cópia H.264 não é mais limitada a 1080p
  (copiar não decodifica: 2K/4K também copia bit a bit); bibliotecas do
  caminho rápido ganharam cache permanente no service worker (antes
  eram apagadas a cada atualização do app e baixadas de novo no
  primeiro tratamento) e são pré-carregadas ao escolher o vídeo;
  desempenho do pipeline (trechos de áudio de 12 s, janelas de 4 s,
  leitura de amostras sem espera por amostra, módulo do worklet
  reaproveitado). Qualidade, sem loudness, layout e fallback intactos.
  Cache `videocomvozdeestudio-v12`.

- **v13** — relato dele na v12: o vídeo gravado com o RostoNoCanto caiu
  no caminho tradicional ("codec de vídeo não suportado") e, tocando em
  Janelinha flutuante, a exportação pausava ao navegar em outros apps.
  Diagnóstico: o RostoNoCanto grava **MP4 fragmentado H.264+AAC**
  (MediaRecorder do Chrome Android; conferido em arquivo real dele), e o
  probe só lia ftyp+moov, sem montar a tabela de amostras dos
  fragmentos. Correções: o probe detecta `moof` e alimenta o arquivo
  inteiro em fatias ao mp4box (descartando os dados do mdat), montando a
  tabela dos fragmentos — fragmentado entra no caminho rápido copiando
  bit a bit. HEVC/VP9/AV1 com descrição no arquivo também copiam sem
  reencodar (muxer escreve hvc1/vp09/av01; VP9 com colorSpace), NAL com
  prefixo menor que 4 bytes é convertido em vez de desistir, e o motivo
  da queda nomeia o codec (ex.: "HEVC/H.265 (hvc1…)"). Janelinha: a
  faixa de vídeo do caminho tradicional agora vem direto do elemento
  (`captureStream`), sem desenho em canvas — com a página oculta em PiP
  o desenho congelava (rVFC para) e o vigia pausava limpo; o vigia agora
  decide pelo avanço do tempo do vídeo (e áudio suspenso sem voltar),
  nunca por frame desenhado, e o PiP é pedido com o vídeo em exportação
  tocando. No caminho rápido a janelinha continua desnecessária.
  Qualidade, sem loudness, preset padrão, lixeira e layout intactos.
  Cache `videocomvozdeestudio-v13`.
