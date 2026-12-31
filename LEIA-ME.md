# Vídeo com Voz de Estúdio v13

Escolha o vídeo já editado, trate a voz (limpeza, grave aveludado, sem
estourar) e salve o vídeo pronto para postar.
Tudo roda no próprio celular: nenhum vídeo é enviado para servidor.

## Como usar no celular como app (recomendado)

O app precisa estar hospedado uma única vez em endereço **https** para
instalar como PWA; depois de instalado, abre da tela inicial como qualquer
app e funciona até offline.

Caminho combinado (igual ao RostoNoCanto): **GitHub Pages** — repositório
público `videocomvozdeestudio` na conta `elitonmartins-ti`, arquivos desta
pasta na branch `main`, Settings → Pages → Deploy from a branch → `main` →
`/(root)`. O endereço fica
`https://elitonmartins-ti.github.io/videocomvozdeestudio/`.

Depois de abrir o endereço no Chrome do celular: toque em **Instalar app** no
topo (ou menu ⋮ → Instalar app). Ele ganha ícone na tela inicial e abre em
tela cheia. Qualquer pessoa com o link pode abrir e instalar — e o código do
repositório público fica visível.

> Abrir o `index.html` direto da pasta de Downloads não instala como app nem
> garante o funcionamento completo. A hospedagem https uma vez é o caminho.

## Como usar

1. **Escolher vídeo** já editado.
2. Play e compare **Original × Tratado** (alterna na hora, sem reiniciar).
3. No **trilho lateral** sobre o vídeo ficam **Vídeo/Trocar**, **Preset**,
   **Ajustes** e **Ajuda**; presets, ajustes finos e dicas abrem numa folha
   que sobe de baixo e fecha no ✕ ou tocando fora. Preset: **Estúdio
   aveludado** (padrão), **Limpeza forte**, **Natural leve** ou
   **Recuperação suave** (vídeo antigo, voz áspera); ajuste
   intensidade, grave, clareza, suavizar aspereza, redução de ruído e volume.
   O **Volume final** é manual: o app não normaliza nem abaixa o volume
   sozinho. O preset **Estúdio aveludado** já vem nos ajustes testados
   (70/75/55/65/45/100); tocar nele, em **Restaurar padrão** ou na
   **lixeira** no topo da tela volta a esses números. O app **sempre abre
   no preset Estúdio aveludado**: ajustes mexidos valem enquanto o app
   está aberto, mas ao fechar e abrir ele volta ao preset padrão. O selo acima do botão de tratar mostra o que está
   aplicado: o nome do preset, ou **Personalizado** se algum slider foi
   mexido.
4. **Tratar e salvar vídeo** — o app tenta primeiro o **caminho rápido**:
   copia a imagem do vídeo sem reencodar (qualidade idêntica) e trata só
   o áudio, fora do tempo real. Costuma terminar bem antes da duração do
   vídeo e dá para usar outros apps enquanto isso, sem janelinha; ele
   avisa com notificação e vibração quando terminar. Não feche o app e
   evite bloquear a tela por muito tempo. Se o arquivo não servir para o
   caminho rápido, o app trata do jeito tradicional, em tempo real, com
   a **Janelinha flutuante** do vídeo em exportação para usar outros
   apps. Vídeo gravado no RostoNoCanto entra no caminho rápido.
5. **Compartilhar** (direto para o TikTok) ou **Baixar** para Downloads.
   Atenção: o Chrome só compartilha arquivo de até **50 MB** direto do app
   (limite do navegador). Vídeo tratado maior que isso, o app avisa na tela
   e o botão vira **Baixar p/ compartilhar**: baixe e compartilhe da
   galeria/Downloads, ou suba no TikTok pelo arquivo baixado — a qualidade
   é a mesma.

## Privacidade

O vídeo escolhido é lido e tratado **no próprio aparelho**. A hospedagem
guarda só os arquivos do app; nenhum vídeo, áudio ou dado seu é enviado para
servidor. Sem login, sem conta, sem rastreamento.

## Limites honestos

- **Antirruído da lapela**: grave com ele **desligado** e deixe o app limpar.
  O app melhora muito o já gravado, mas não recupera o que o antirruído
  já apagou da voz.
- **Tempo de tratamento**: no **caminho rápido** (o normal para MP4
  H.264/HEVC/VP9/AV1, inclusive o fragmentado do RostoNoCanto), a imagem é copiada sem perda e só o áudio é tratado, fora do
  tempo real — tende a terminar bem antes da duração do vídeo, sem
  promessa de número, e dá para usar outros apps enquanto isso. O que
  não pode: **fechar o app** (o Android encerra o processo e o
  tratamento se perde); bloquear a tela por muito tempo também pode
  fazer o Android pausar ou encerrar o app. Se o arquivo não servir
  para o caminho rápido (formato/codec diferente, arquivo gigante), o
  app cai para o **caminho tradicional em tempo real** e a tela de
  progresso mostra o motivo (ela sempre diz qual caminho está rodando) (vídeo de 4
  minutos leva ~4 minutos), com a **janelinha flutuante** para usar
  outros apps; fechar a janelinha ou bloquear a tela **pausa limpo**,
  sem estragar o arquivo, e continua ao voltar. Nos dois caminhos a
  qualidade é a mesma: nada é reduzido para acelerar.
- **Primeira vez**: o caminho rápido usa duas bibliotecas pequenas
  baixadas de CDN (só código, nenhum vídeo sai do celular); depois da
  primeira vez elas ficam guardadas e funciona offline. Sem internet na
  primeira vez, o app usa o caminho tradicional.
- **Redução de ruído** é um gate/expander suave (fecha o fundo entre as
  frases), não uma remoção espectral tipo IA: ruído constante *durante* a fala
  diminui menos que o fundo entre frases.
- **Volume**: sem normalização automática (removida na v9). O volume de
  saída é o do tratamento com o slider **Volume final** que você escolher,
  com o limitador segurando o pico para não estourar.
- A qualidade final (formato MP4/WebM, velocidade) depende do Chrome do
  aparelho; o app prefere MP4 e cai para WebM se o navegador não gravar MP4.

## Arquivos

- `index.html` — o app inteiro (interface + lógica + cadeia de áudio).
- `manifest.webmanifest` + `sw.js` — instalação como app e uso offline
  (cache `videocomvozdeestudio-v13`).
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` — ícones do app.
- `logo.svg` / `logo.png` — logotipo/símbolo (vetor e imagem).
