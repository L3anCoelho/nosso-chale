/* <------------------------------------------------------------------------>
   ARQUIVO: rooms/paint.js
   NOSSO CHALÉ: desenho PROVISÓRIO dos cômodos novos (pisos, paredes, portas e
   móveis em blocos coloridos) e carregamento dos sprites definitivos.

   O que faz: gera, em canvas, o fundo de cada cômodo (piso + paredes + tapetes
              + portas) e cada móvel. Se existir um sprite definitivo listado
              em assets/manifest.js, ele é usado NO LUGAR do desenho provisório,
              sem mexer em mais nada (colisões, luzes e interações continuam
              nos arquivos rooms/<cômodo>.js).
   Para alterar: o jeito dos pisos e paredes provisórios em floor() e shell();
                 o jeito dos blocos de móveis em propCanvas(). Para trocar por
                 arte de verdade, NÃO edite aqui: veja rooms/README.md.

   MAPA DESTE ARQUIVO (procure com Ctrl+F, ex.: [PT-03])
   [PT-01] Ferramentas (cores, canvas, sorteio com semente)
   [PT-02] Sprites definitivos (manifest, load, urlOf)
   [PT-03] Piso e paredes do cômodo (floor, shell)
   [PT-04] Portas (doors)
   [PT-05] Móveis (propCanvas, objects)
   [PT-06] Fundo da casa inteira (roomBg, compose)
   <------------------------------------------------------------------------> */
(function () {
  'use strict';
  const World = window.ChaleWorld;
  if (!World) return;

  // <--- [PT-01] Ferramentas (cores, canvas, sorteio com semente) --->
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
  function seeded(seed) {
    return () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  }
  const hash = (s) => [...s].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);
  /** Clareia (f > 0) ou escurece (f < 0) uma cor #rrggbb. */
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    const ch = (v) => Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f);
    return '#' + [n >> 16 & 255, n >> 8 & 255, n & 255].map(v => ch(v).toString(16).padStart(2, '0')).join('');
  }

  const P = World.paint = { images: {}, shade };

  // <--- [PT-02] Sprites definitivos (manifest, load, urlOf) --->
  /** assets/manifest.js define window.CHALE_ASSETS = { rooms: {id: url}, props: {'id/móvel': url ou {src,...}} } */
  const manifest = () => window.CHALE_ASSETS || { rooms: {}, props: {} };
  const srcOf = (v) => (v && typeof v === 'object') ? v.src : v;
  P.urls = () => {
    const m = manifest(), out = new Set();
    for (const v of Object.values(m.rooms || {})) if (srcOf(v)) out.add(srcOf(v));
    for (const v of Object.values(m.props || {})) if (srcOf(v)) out.add(srcOf(v));
    return [...out];
  };
  /** Carrega os sprites listados no manifest. Devolve quantos carregaram (0 = tudo provisório). */
  P.load = () => Promise.all(P.urls().map(url => new Promise(res => {
    const img = new Image();
    img.onload = () => { P.images[url] = img; res(1); };
    img.onerror = () => { console.warn('sprite não encontrado (usando o provisório):', url); res(0); };
    img.src = url;
  }))).then(r => r.reduce((a, b) => a + b, 0));
  const imgOf = (v) => { const s = srcOf(v); return s ? P.images[s] || null : null; };

  // <--- [PT-03] Piso e paredes do cômodo (floor, shell) --->
  function floor(g, r, y0, y1) {
    const f = r.theme.floor || { kind: 'planks', colors: ['#8a5a34'] }, cols = f.colors, rnd = seeded(hash(r.id));
    const R = (col, x, y, w, h) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    if (f.kind === 'tiles') {
      const s = 16;
      for (let y = y0, j = 0; y < y1; y += s, j++) for (let x = 0, i = 0; x < r.w; x += s, i++) {
        R(cols[(i + j) % 2], x, y, s, s);
        R(f.grout || '#555', x, y, s, 1); R(f.grout || '#555', x, y, 1, s);
        R('rgba(255,255,255,.12)', x + 1, y + 1, s - 2, 1);
      }
    } else if (f.kind === 'carpet') {
      R(cols[0], 0, y0, r.w, y1 - y0);
      for (let i = 0; i < 700; i++) R(cols[1 + Math.floor(rnd() * (cols.length - 1))], Math.floor(rnd() * r.w), y0 + Math.floor(rnd() * (y1 - y0)), 2, 1);
    } else {                                   // 'planks' (madeira) e 'deck' (tábuas do lado de fora)
      const bh = f.kind === 'deck' ? 11 : 12;
      for (let y = y0; y < y1; y += bh) {
        let x = -Math.floor(rnd() * 60);
        while (x < r.w) {
          const len = f.kind === 'deck' ? r.w : 56 + Math.floor(rnd() * 70), col = cols[Math.floor(rnd() * cols.length)];
          R(col, x, y, len, bh);
          R(shade(col, -.5), x, y + bh - 1, len, 1); R(shade(col, -.5), x + len - 1, y, 1, bh);
          R('rgba(255,220,160,.08)', x, y, len, 1);
          for (let k = 0; k < 3; k++) R('rgba(50,25,10,.16)', x + Math.floor(rnd() * len), y + 2 + Math.floor(rnd() * (bh - 5)), 6 + Math.floor(rnd() * 16), 1);
          x += len;
        }
      }
    }
  }

  /** Pinta paredes e piso provisórios do cômodo (sem móveis e sem portas). */
  function shell(r) {
    const c = mk(r.w, r.h), g = c.getContext('2d'), rnd = seeded(hash(r.id) + 3);
    const R = (col, x, y, w, h) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    const W = r.theme.wall || { base: '#4f2e1d', light: '#643c25', dark: '#3a2014', edge: '#231009' };
    const S = r.theme.side || { base: '#3a2014', light: '#59331e' };

    floor(g, r, r.wall, r.h);
    // parede do fundo em toras
    for (let y = 0; y < r.wall; y += 13) {
      R(W.base, 0, y, r.w, 13); R(W.light, 0, y + 2, r.w, 4); R(W.dark, 0, y + 9, r.w, 3); R(W.edge, 0, y + 12, r.w, 1);
      for (let k = 0; k < 14; k++) R('rgba(20,8,3,.28)', Math.floor(rnd() * r.w), y + 3 + Math.floor(rnd() * 7), 8 + Math.floor(rnd() * 26), 1);
    }
    R(W.edge, 0, r.wall - 4, r.w, 4);
    R('rgba(20,8,3,.3)', 0, r.wall, r.w, 7);
    R(W.dark, 0, 0, r.w, 10); R(W.edge, 0, 10, r.w, 2);
    // paredes laterais e da frente
    R(S.base, 0, r.wall - 4, r.side, r.h); R(S.base, r.w - r.side, r.wall - 4, r.side, r.h);
    R(S.light, 3, r.wall, 3, r.h); R(S.light, r.w - 7, r.wall, 3, r.h);
    R(S.base, 0, r.h - r.bottom, r.w, r.bottom); R(S.light, 0, r.h - r.bottom + 4, r.w, 3);

    if (r.theme.rail) {                          // varanda: laterais e frente viram guarda-corpo
      const rl = r.h - r.bottom;
      R('#2b160c', 0, rl, r.w, r.bottom);
      R('#9a7a54', 0, rl, r.w, 8); R('#6e5236', 0, rl + 8, r.w, 2); R('#5c3d27', 0, rl + 18, r.w, 4);
      for (let x = 6; x < r.w - 8; x += 14) { R('#7a5535', x, rl + 10, 5, 8); R('#4a3120', x + 4, rl + 10, 1, 8); }
      for (let x = 0; x <= r.w - 10; x += r.w - 10) R('#6e5236', x, rl - 28, 10, 36);
      for (let y = r.wall; y < rl; y += 14) { R('#7a5535', 0, y, r.side, 8); R('#7a5535', r.w - r.side, y, r.side, 8); }
      for (let x = 14; x < r.w - 14; x += 12) R(((x / 12) | 0) % 2 ? '#ffe29a' : '#ffcf66', x, rl + 3, 2, 2);   // luzinhas
    }
    // molduras das janelas (o vidro é desenhado a cada quadro)
    for (const w of r.windows) {
      R('#22110a', w.x - 4, w.y - 4, w.w + 8, w.h + 8); R('#7a4e2c', w.x - 2, w.y - 2, w.w + 4, w.h + 4);
      R('#8c5c35', w.x - 8, w.y + w.h + 2, w.w + 16, 6); R('#3a1e10', w.x - 8, w.y + w.h + 8, w.w + 16, 2);
    }
    return c;
  }

  // <--- [PT-04] Portas (doors) --->
  /** Abre as portas do cômodo no desenho: soleira de piso e batentes escuros. */
  P.doors = function (canvas, r) {
    const g = canvas.getContext('2d');
    const R = (col, x, y, w, h) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    const f = (r.theme.floor && r.theme.floor.colors) || ['#8a5a34'];
    for (const d of r.doors) {
      const q = World.doorRect(r, d), horiz = d.side === 'left' || d.side === 'right';
      // soleira: tábuas do piso passando pela parede
      if (horiz) {
        for (let y = q.y; y < q.y + q.h; y += 12) { R(f[((y / 12) | 0) % f.length], q.x, y, q.w, 12); R('rgba(30,12,4,.4)', q.x, y + 11, q.w, 1); }
        R('#1b0c06', q.x, q.y - 2, q.w, 3); R('#1b0c06', q.x, q.y + q.h - 1, q.w, 3);
        R('rgba(255,225,170,.2)', q.x, q.y + 1, q.w, 1);
        R('rgba(0,0,0,.28)', q.x, q.y + 2, q.w, 4); R('rgba(0,0,0,.28)', q.x, q.y + q.h - 6, q.w, 4);
      } else {
        for (let y = q.y; y < q.y + q.h; y += 12) { R(f[((y / 12) | 0) % f.length], q.x, y, q.w, Math.min(12, q.y + q.h - y)); R('rgba(30,12,4,.4)', q.x, y + 11, q.w, 1); }
        R('#1b0c06', q.x - 3, q.y, 4, q.h); R('#1b0c06', q.x + q.w - 1, q.y, 4, q.h);
        R('rgba(0,0,0,.28)', q.x + 1, q.y, 4, q.h); R('rgba(0,0,0,.28)', q.x + q.w - 5, q.y, 4, q.h);
        if (d.side === 'top') { R('rgba(0,0,0,.35)', q.x, q.y, q.w, 8); R('rgba(0,0,0,.18)', q.x, q.y + 8, q.w, 8); }
      }
    }
  };

  // <--- [PT-05] Móveis (propCanvas, objects) --->
  /** Desenho provisório de um móvel: bloco com tampo claro e frente escura. Se houver sprite
   *  definitivo no manifest, usa a imagem (esticada na caixa do móvel, ou do tamanho natural). */
  function propCanvas(r, p) {
    const v = (manifest().props || {})[r.id + '/' + p.id], img = imgOf(v);
    if (img) {
      const nat = v && typeof v === 'object' && v.natural;
      const c = mk(nat ? img.width : p.w, nat ? img.height : p.h), g = c.getContext('2d');
      g.imageSmoothingEnabled = false;
      g.drawImage(img, 0, 0, c.width, c.height);
      return { c, ox: nat ? (v.ox || 0) : 0, oy: nat ? (v.oy || 0) : 0, real: true };
    }
    const c = mk(p.w, p.h), g = c.getContext('2d');
    const R = (col, x, y, w, h) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    const col = p.color || '#8a8a8a', dark = shade(col, -.45), flat = p.layer === 'floor' || p.layer === 'wall';
    if (p.layer === 'floor') {                                   // tapete
      R(dark, 0, 0, p.w, p.h); R(col, 2, 2, p.w - 4, p.h - 4);
      R(shade(col, .22), 6, 6, p.w - 12, p.h - 12); R(col, 8, 8, p.w - 16, p.h - 16);
    } else if (p.layer === 'wall') {                              // quadro, armário alto, enfeite
      R(dark, 0, 0, p.w, p.h);
      if (p.h > 7) { R(col, 1, 1, p.w - 2, p.h - 2); R(shade(col, .25), 2, 2, p.w - 4, 2); } else R(col, 0, 1, p.w, Math.max(1, p.h - 2));
    } else {                                                      // objeto: tampo + frente
      const th = Math.max(3, Math.min(22, Math.round(p.h * .34)));
      R('rgba(10,3,0,.28)', 2, p.h - 3, p.w - 2, 3);
      R(dark, 0, 0, p.w, p.h - 2);
      R(shade(col, .28), 1, 1, p.w - 2, th);
      R(col, 1, th + 1, p.w - 2, p.h - th - 4);
      R(shade(col, -.2), 1, p.h - 5, p.w - 2, 3);
    }
    if (p.label && p.w >= 22 && p.h >= 10) {                      // etiqueta com o nome (só no provisório)
      let size = 7;
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = `bold ${size}px monospace`;
      while (size > 5 && g.measureText(p.label).width > p.w - 4) { size--; g.font = `bold ${size}px monospace`; }
      if (g.measureText(p.label).width <= p.w - 2) {
        const cy = flat ? p.h / 2 : Math.max(8, Math.round(p.h * .34) + (p.h - Math.round(p.h * .34)) / 2);
        g.fillStyle = 'rgba(0,0,0,.55)'; g.fillText(p.label, p.w / 2 + 1, cy + 1);
        g.fillStyle = '#fff6dc'; g.fillText(p.label, p.w / 2, cy);
      }
    }
    return { c, ox: 0, oy: 0, real: false };
  }

  /** Móveis (camada de objeto) de todos os cômodos novos, em coordenadas do mundo, para
   *  entrarem na ordenação por profundidade junto com os personagens. */
  P.objects = function () {
    const out = [];
    for (const r of World.list()) {
      if (r.legacy) continue;
      for (const p of r.props) {
        if (p.layer === 'floor' || p.layer === 'wall') continue;
        const o = propCanvas(r, p);
        out.push({ img: o.c, x: r.x + p.x + o.ox, y: r.y + p.y + o.oy, base: r.y + (p.base != null ? p.base : p.y + p.h), room: r.id, id: p.id });
      }
    }
    return out;
  };

  // <--- [PT-06] Fundo da casa inteira (roomBg, compose) --->
  /** Fundo de UM cômodo: piso + paredes + tapetes + enfeites de parede + portas (ou o fundo
   *  definitivo, se estiver no manifest). `base` é um canvas já pronto (usado pela sala original). */
  P.roomBg = function (r, base) {
    const full = imgOf((manifest().rooms || {})[r.id]);
    if (full) {
      const c = mk(r.w, r.h), g = c.getContext('2d');
      g.imageSmoothingEnabled = false; g.drawImage(full, 0, 0, r.w, r.h);
      return c;
    }
    const c = base || shell(r), g = c.getContext('2d');
    if (!base) for (const p of r.props) {
      if (p.layer !== 'floor' && p.layer !== 'wall') continue;
      const o = propCanvas(r, p);
      g.drawImage(o.c, p.x + o.ox, p.y + o.oy);
    }
    P.doors(c, r);
    return c;
  };
  /** Junta o fundo de todos os cômodos em um canvas único (o mapa estático da casa). A sala
   *  original entra como `salaCanvas`. Devolve { canvas, x, y } (x, y = canto no mundo). */
  P.compose = function (salaCanvas) {
    const b = World.bounds(), c = mk(b.w, b.h), g = c.getContext('2d');
    for (const r of World.list()) g.drawImage(P.roomBg(r, r.legacy ? salaCanvas : null), r.x - b.x, r.y - b.y);
    return { canvas: c, x: b.x, y: b.y };
  };
})();
