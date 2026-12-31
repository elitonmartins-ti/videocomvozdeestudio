// Vídeo com Voz de Estúdio — cache do app para abrir offline depois de instalado.
const CACHE = 'videocomvozdeestudio-v12';
// cache separado e permanente das bibliotecas do caminho rápido: antes
// elas ficavam no cache da versão e eram apagadas a cada atualização do
// app, então o primeiro tratamento depois de atualizar baixava tudo de
// novo (e sem internet, caía para o caminho tradicional lento)
const LIB_CACHE = 'videocomvozdeestudio-libs-v1';
const FILES = ['./', './index.html', './manifest.webmanifest', './logo.svg',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
// bibliotecas do caminho rápido (versões fixas, carregadas só ao tratar):
// depois da primeira vez ficam no cache e o caminho rápido funciona offline
const LIBS = [
  'https://cdn.jsdelivr.net/npm/mp4box@0.5.2/dist/mp4box.all.min.js',
  'https://unpkg.com/mp4box@0.5.2/dist/mp4box.all.min.js',
  'https://cdn.jsdelivr.net/npm/mp4-muxer@5.2.2/build/mp4-muxer.min.js',
  'https://unpkg.com/mp4-muxer@5.2.2/build/mp4-muxer.min.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== LIB_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const isLib = LIBS.includes(e.request.url);
  // rede primeiro (pega versão nova quando houver), cache como reserva offline;
  // só guarda resposta boa para não envenenar o cache com erro. As
  // bibliotecas vêm de outro domínio sem CORS: a resposta é "opaca"
  // (status 0), então para elas basta a rede ter respondido.
  // arquivos do próprio app: sem cache HTTP (o GitHub Pages manda
  // max-age=600; sem isto, uma versão nova podia demorar a aparecer)
  const sameOrigin=new URL(e.request.url).origin===self.location.origin;
  if (isLib) {
    // bibliotecas com versão fixa na URL são imutáveis: cache primeiro,
    // rede só na primeira vez (e guarda no cache permanente)
    e.respondWith(
      caches.match(e.request, { ignoreSearch: true }).then(hit => hit ||
        fetch(e.request).then(res => {
          if (res.ok || res.type === 'opaque') {
            const copy = res.clone();
            caches.open(LIB_CACHE).then(c => c.put(e.request, copy)).catch(() => {});
          }
          return res;
        }))
    );
    return;
  }
  e.respondWith(
    fetch(e.request,sameOrigin?{cache:'no-store'}:undefined)
      .then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});

// toque na notificação de "pronto/pausado": volta para o app
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const c of list) {
        if ('focus' in c) return c.focus();
      }
      return clients.openWindow(url);
    })
  );
});
