# VozStudio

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
   (ruído/robotizado) ou **Natural leve** — e ajuste os sliders se quiser.
   As escolhas ficam salvas; **Restaurar padrão** volta à configuração de fábrica.
5. **Tratar e salvar vídeo**: o tratamento leva o tempo do vídeo (tempo real,
   no aparelho), com barra de progresso e botão cancelar. No fim,
   **Compartilhar** ou **Baixar** o vídeo pronto.

## Dica da lapela

Grave com o **antirruído da lapela desligado** e deixe o VozStudio limpar — é
o que dá o melhor resultado. O app melhora muito o que já foi gravado, mas não
recupera o que o antirruído já apagou da voz.

## Como o áudio é tratado

Cadeia Web Audio, idêntica na prévia e na exportação: filtro passa-alta
(75 Hz) → gate/expander suave + arredondamento de pico estourado + de-esser
aproximado (AudioWorklet) → EQ (grave aveludado, corte da "lama" ~300 Hz,
presença ~4 kHz, ar suave) → compressor → limitador firme (pico em −3 dB,
headroom para a reencodificação do TikTok) → ganho final.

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
