/* <------------------------------------------------------------------------>
   ARQUIVO: app.js
   NOSSO CHALÉ: jogo 2D em pixel art (JavaScript puro + Canvas).
   Tudo é desenhado por código: não há imagens nem áudios externos.
   Todo o jogo fica dentro do bloco (() => { ... })(); logo abaixo deste mapa.

   MAPA DESTE ARQUIVO (procure com Ctrl+F, ex.: [JS-05])
   [JS-01] UTILIDADES E ARMAZENAMENTO
         [JS-01.1] Atalhos e funções de apoio
         [JS-01.2] Gerador com semente e criação de canvas
         [JS-01.3] Armazenamento no navegador (KEYS e Store)
   [JS-02] SPRITES DOS PERSONAGENS
         [JS-02.1] Modelos e carregamento das imagens
         [JS-02.2] Desenhar um personagem (drawModel)
         [JS-02.3] Direção de 8 lados (dirFrom)
   [JS-03] CRIADOR DE PERSONAGENS E TELA DO CASAL
         [JS-03.1] Criador de personagens (Creator)
         [JS-03.2] Validação dos personagens (sanitizeChars)
         [JS-03.3] Tela de apresentação do casal (drawCouple)
         [JS-03.4] Coração em pixel art (drawHeart)
   [JS-04] TELA INICIAL
         [JS-04.1] Cena animada (Title)
   [JS-05] O CHALÉ: MAPA, MÓVEIS E COLISÕES
         [JS-05.1] Tamanho da sala e colisões (ROOM, SOLIDS)
         [JS-05.2] Luzes do ambiente (LIGHTS)
         [JS-05.3] Pintura do fundo da sala (paintRoom)
         [JS-05.4] Posição das janelas (WINDOWS)
         [JS-05.5] Móveis (buildFurniture)
         [JS-05.6] O gato (drawCat)
         [JS-05.7] A casa: cômodos novos (World, rooms/*.js)
   [JS-06] JOGADORES, MOVIMENTO E CÂMERA
         [JS-06.1] Estado do jogo (Game)
         [JS-06.2] Criação dos jogadores (Game.setCharacters)
         [JS-06.3] Movimento dos jogadores (Game.update)
         [JS-06.4] Câmera (Game.updateCamera)
         [JS-06.5] Partículas (Game.updateParticles)
         [JS-06.6] Colisão com os móveis (collides, moveWithCollision)
   [JS-07] INTERAÇÕES POR PROXIMIDADE
         [JS-07.1] Lista de interações (INTERACTABLES)
         [JS-07.2] Achar e usar a interação mais próxima
         [JS-07.3] Sofá (SEATS, sitDown, standUp)
         [JS-07.4] Mensagens na tela (say)
   [JS-08] RENDERIZAÇÃO, LUZ, FOGO E PARTÍCULAS
         [JS-08.1] Fogo da lareira (fireBuf, updateFire)
         [JS-08.2] Janelas, chuva e relógio de parede
         [JS-08.3] Desenho de cada quadro (render)
         [JS-08.4] Camada de luz e sombra (drawLighting)
         [JS-08.5] Rótulos e indicações na tela (drawLabels)
   [JS-09] MURAL DE SONHOS
         [JS-09.1] Categorias (CATEGORIES)
         [JS-09.2] Dados e salvamento (Mural.load, Mural.save)
         [JS-09.3] Abrir e fechar o mural
         [JS-09.4] Desenhar o mural e os bilhetes (render, noteEl)
         [JS-09.5] Ações e formulário do bilhete (handle, openLetter, submit)
   [JS-10] SOM AMBIENTE
         [JS-10.1] Configuração e início do áudio (Sound.init, Sound.ensure)
         [JS-10.2] Canais de som, volumes e estalos (channel, apply, update)
   [JS-11] MODO ONLINE (SUPABASE): CANAL, POSIÇÃO E PRESENÇA
         [JS-11.1] Configuração do Supabase (ONLINE_CFG)
         [JS-11.2] Estado e acesso ao Supabase (backend, rpc, session, link)
         [JS-11.3] Criar, carregar e salvar o chalé (chale_create, chale_get...)
         [JS-11.4] Entrar no chalé e abrir o canal (start, connect)
         [JS-11.5] Presença e saída (track, disconnect, leave, onPresence)
         [JS-11.6] Avisos de mudança e posição recebida (onChars, onPos)
         [JS-11.7] Enviar e mostrar a posição do outro jogador (send, updateRemote)
   [JS-12] CONVERSA: TEXTO (BALÕES SOBRE OS PERSONAGENS)
         [JS-12.1] Limites e limpeza das mensagens (CHAT_MAX, cleanChatText, cleanChatMsg)
         [JS-12.2] Enviar e receber mensagens (Chat.send, Chat.allow, Chat.onRemote)
         [JS-12.3] Abrir/minimizar e ligação dos botões (Chat.toggle, Chat.bind, Chat.passArrows)
         [JS-12.4] Painel com animação (setPanel)
         [JS-12.5] Balões: criar, empilhar e apagar (Bubbles.say, Bubbles.dismiss, Bubbles.drop)
         [JS-12.6] Balões: seguir o personagem na tela (Bubbles.place, Bubbles.layout)
   [JS-13] CONVERSA: VOZ (WEBRTC)
         [JS-13.1] Servidores e constantes (ICE_SERVERS, SILENCE, IS_IOS)
         [JS-13.2] Estado da voz (Voice)
         [JS-13.3] Entrar e sair da voz (join, leave)
         [JS-13.4] Microfone (toggleMic, retryMic)
         [JS-13.5] Saída de áudio, volume e indicador de quem fala
         [JS-13.6] Presença e sinalização (onPresence, onSignal)
         [JS-13.7] Conexão WebRTC: um único RTCPeerConnection por sala
         [JS-13.8] Interface da voz (statusText, ui, panel, bind)
         [JS-13.9] Avisos de erro do microfone (micProblem)
   [JS-14] CONVERSA: LIGAÇÃO COM O CHALÉ ONLINE (COMMS)
   [JS-15] MODO ONLINE (CONTINUAÇÃO): HUD E TELA DO CONVITE
         [JS-15.1] Apoio e HUD online (cleanDreams, setNames, updateOnlineHud)
         [JS-15.2] Tela do convite (OnlineScreen)
         [JS-15.3] Botão ocupado e mensagens de erro (withBusy)
         [JS-15.4] Abrir o convite pelo link (openInviteFromLink)
   [JS-16] ENTRADA, TELAS E LOOP PRINCIPAL
         [JS-16.1] Teclas e estado da entrada (Input)
         [JS-16.2] Telas e funções de apoio (showScreen, savedChars, showHint, resize)
         [JS-16.3] Ligação dos eventos (bindEvents): teclado
         [JS-16.4] bindEvents: controles de toque
         [JS-16.5] bindEvents: botões das telas
         [JS-16.6] bindEvents: botões do topo do jogo (HUD)
         [JS-16.7] bindEvents: conversa e voz
         [JS-16.8] bindEvents: mural
         [JS-16.9] Loop de animação (loop)
         [JS-16.10] Inicialização (init)
   <------------------------------------------------------------------------> */
(() => {
'use strict';

/* <------------------------------------------------------------------------>
   [JS-01] UTILIDADES E ARMAZENAMENTO
   O que faz: Atalhos usados no jogo todo ($, clamp, lerp, rand...), gerador
              de números com semente, criação de canvas e leitura/gravação de
              dados no navegador (localStorage).
   Para alterar: Nomes das chaves salvas em KEYS; funções de apoio como clamp,
                 rand e uid.
   <------------------------------------------------------------------------> */
// <--- [JS-01.1] Atalhos e funções de apoio --->
const $ = (sel) => document.querySelector(sel);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

// <--- [JS-01.2] Gerador com semente e criação de canvas --->
// Gerador pseudoaleatório com semente: o cenário sai igual em toda visita
function seeded(seed) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

// <--- [JS-01.3] Armazenamento no navegador (KEYS e Store) --->
const KEYS = { chars: 'nossoChale.personagens', dreams: 'nossoChale.sonhos', sound: 'nossoChale.som', online: 'nossoChale.online' };
const Store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { return false; }
  }
};
/* <------ FIM [JS-01] UTILIDADES E ARMAZENAMENTO ------> */

/* <------------------------------------------------------------------------>
   [JS-02] SPRITES DOS PERSONAGENS
   O que faz: Carrega as folhas de sprites (sprites/<modelo>.png: 4 quadros em
              colunas x 8 direções em linhas) e desenha um personagem. A arte
              é usada no tamanho original e reduzida só na hora de desenhar.
   Para alterar: MODELS (modelos disponíveis), SPR_SCALE (tamanho do
                 personagem no chalé) e DEFAULT_CHARS (nomes e modelos
                 iniciais).
   <------------------------------------------------------------------------> */
// <--- [JS-02.1] Modelos e carregamento das imagens --->
const DIR8 = ['sul', 'sudoeste', 'oeste', 'noroeste', 'norte', 'nordeste', 'leste', 'sudeste'];  // ordem das linhas
const MODELS = {
  masculino: { label: 'Masculino', src: 'sprites/masculino.png', fw: 110, fh: 220, foot: 215, top: 16,
    idle: { sul: 2, sudoeste: 3, oeste: 2, noroeste: 2, norte: 2, nordeste: 2, leste: 1, sudeste: 0 } },
  feminino: { label: 'Feminino', src: 'sprites/feminino.png', fw: 116, fh: 220, foot: 215, top: 12,
    idle: { sul: 1, sudoeste: 3, oeste: 2, noroeste: 2, norte: 0, nordeste: 2, leste: 0, sudeste: 3 } }
};
const SPR_SCALE = 0.33;   // tamanho no mundo do chalé (~67px de altura)
const DEFAULT_CHARS = [{ name: '', model: 'masculino' }, { name: '', model: 'feminino' }];

function loadModels() {
  return Promise.all(Object.values(MODELS).map(m => new Promise(res => {
    const img = new Image();
    img.onload = () => { m.img = img; res(true); };
    img.onerror = () => res(false);
    img.src = m.src;
  })));
}

// <--- [JS-02.2] Desenhar um personagem (drawModel) --->
/** Desenha um quadro com os pés no ponto (x, y). frame = null usa a pose parada. */
function drawModel(g, m, dir, frame, x, y, scale) {
  if (!m || !m.img) return;
  const row = DIR8.indexOf(dir), f = frame == null ? m.idle[dir] : frame;
  const w = m.fw * scale, h = m.fh * scale;
  const smooth = g.imageSmoothingEnabled;
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = 'high';
  g.drawImage(m.img, f * m.fw, row * m.fh, m.fw, m.fh, x - w / 2, y - m.foot * scale, w, h);
  g.imageSmoothingEnabled = smooth;
}

// <--- [JS-02.3] Direção de 8 lados (dirFrom) --->
/** Direção de 8 lados a partir do movimento. */
function dirFrom(dx, dy) {
  if (dy < 0) return dx < 0 ? 'noroeste' : dx > 0 ? 'nordeste' : 'norte';
  if (dy > 0) return dx < 0 ? 'sudoeste' : dx > 0 ? 'sudeste' : 'sul';
  return dx < 0 ? 'oeste' : 'leste';
}
/* <------ FIM [JS-02] SPRITES DOS PERSONAGENS ------> */

/* <------------------------------------------------------------------------>
   [JS-03] CRIADOR DE PERSONAGENS E TELA DO CASAL
   O que faz: Telas para criar os dois personagens (nome, modelo), validação
              desses dados e a tela "era uma vez" que apresenta o casal.
   Para alterar: Textos e opções do criador em Creator; regras de validação em
                 sanitizeChars; desenho da tela do casal em drawCouple.
   <------------------------------------------------------------------------> */
// <--- [JS-03.1] Criador de personagens (Creator) --->
const Creator = {
  index: 0,
  draft: [],
  dir: 0,
  walking: true,

  open() {
    const saved = Game.mode === 'online' ? Online.chars : Store.get(KEYS.chars, null);
    this.draft = JSON.parse(JSON.stringify(sanitizeChars(saved) || DEFAULT_CHARS));
    this.show(0);
    showScreen('creator');
  },
  show(i) {
    this.index = i;
    this.dir = 0;
    $('#creator-step').textContent = `etapa ${i + 1} de 2`;
    $('#creator-title').textContent = i === 0 ? 'Personagem 1' : 'Personagem 2';
    $('#char-name').value = this.draft[i].name;
    $('#btn-creator-next').textContent = i === 0 ? 'Próximo personagem' : 'Ver nós dois';
    this.render();
  },
  /* Escolha de modelo: um cartão por personagem desenhado */
  render() {
    const box = $('#creator-options'), cfg = this.draft[this.index];
    box.innerHTML = '<div class="opt-group"><h4>Escolha o personagem</h4><div class="model-list"></div></div>';
    const list = box.querySelector('.model-list');
    for (const [key, m] of Object.entries(MODELS)) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'model-card' + (cfg.model === key ? ' on' : '');
      b.dataset.model = key;
      const c = document.createElement('canvas');
      c.width = 120; c.height = 160;
      drawModel(c.getContext('2d'), m, 'sul', null, 60, 152, .68);
      b.append(c, Object.assign(document.createElement('span'), { textContent: m.label }));
      list.appendChild(b);
    }
  },
  next() {
    const input = $('#char-name'), cfg = this.draft[this.index];
    cfg.name = input.value.trim();
    if (!cfg.name) {
      input.classList.remove('shake'); void input.offsetWidth; input.classList.add('shake');
      input.placeholder = 'Falta o seu nome :)';
      input.focus();
      return;
    }
    input.blur();
    if (this.index === 0) return this.show(1);
    if (Game.mode !== 'online') { Store.set(KEYS.chars, this.draft); Game.setCharacters(this.draft); }
    $('#couple-names').textContent = `${this.draft[0].name} & ${this.draft[1].name}`;
    showScreen('couple');
  },
  back() {
    this.draft[this.index].name = $('#char-name').value.trim();
    if (this.index === 1) this.show(0); else showScreen('title');
  },
  draw(t) {
    const c = $('#preview-canvas'), g = c.getContext('2d');
    g.clearRect(0, 0, c.width, c.height);
    g.fillStyle = 'rgba(0,0,0,.28)';
    g.beginPath(); g.ellipse(c.width / 2, 222, 34, 7, 0, 0, 7); g.fill();
    const frame = this.walking ? Math.floor(t / 170) % 4 : null;
    drawModel(g, MODELS[this.draft[this.index].model], DIR8[this.dir], frame, c.width / 2, 224, 1);
  }
};

// <--- [JS-03.2] Validação dos personagens (sanitizeChars) --->
function sanitizeChars(data) {
  if (!Array.isArray(data) || data.length !== 2) return null;
  return data.map((c, i) => {
    const out = { ...DEFAULT_CHARS[i] };
    if (!c || typeof c !== 'object') return out;
    out.name = typeof c.name === 'string' ? c.name.slice(0, 18) : '';
    if (MODELS[c.model]) out.model = c.model;
    return out;
  });
}

// <--- [JS-03.3] Tela de apresentação do casal (drawCouple) --->
function drawCouple(t) {
  const c = $('#couple-canvas'), g = c.getContext('2d');
  g.clearRect(0, 0, c.width, c.height);
  g.fillStyle = 'rgba(0,0,0,.28)';
  [64, 136].forEach(x => { g.beginPath(); g.ellipse(x, 154, 24, 5, 0, 0, 7); g.fill(); });
  const b = Math.sin(t / 600) > 0 ? 0 : 1;
  const [a, c2] = Creator.draft;
  drawModel(g, MODELS[a.model], 'sul', null, 64, 156 + b, .66);
  drawModel(g, MODELS[c2.model], 'sul', null, 136, 156 - b, .66);
  drawHeart(g, 93, 26 + Math.round(Math.sin(t / 450) * 2), '#d9534f', 2);
}

// <--- [JS-03.4] Coração em pixel art (drawHeart) --->
function drawHeart(g, x, y, color, s = 1) {
  g.fillStyle = color;
  ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000'].forEach((row, j) => {
    for (let i = 0; i < 7; i++) if (row[i] === '1') g.fillRect(x + i * s, y + j * s, s, s);
  });
}
/* <------ FIM [JS-03] CRIADOR DE PERSONAGENS E TELA DO CASAL ------> */

/* <------------------------------------------------------------------------>
   [JS-04] TELA INICIAL
   O que faz: Desenha a cena animada da tela inicial: floresta, montanhas,
              lua, o chalé com fumaça na chaminé e a neve.
   Para alterar: Cores e elementos da paisagem dentro de Title (lua,
                 montanhas, chalé, fumaça, neve).
   <------------------------------------------------------------------------> */
// <--- [JS-04.1] Cena animada (Title) --->
const Title = {
  c: null, g: null, bg: null, w: 0, h: 0, flakes: [], scale: 3,
  resize() {
    this.c = $('#title-canvas'); this.g = this.c.getContext('2d');
    this.scale = Math.max(2, Math.round(Math.min(innerWidth / 340, innerHeight / 230)));
    this.w = Math.ceil(innerWidth / this.scale); this.h = Math.ceil(innerHeight / this.scale);
    this.c.width = this.w; this.c.height = this.h;
    this.bg = this.paint();
    this.flakes = Array.from({ length: Math.round(this.w * this.h / 380) }, () => ({
      x: rand(0, this.w), y: rand(0, this.h), v: rand(6, 22), p: rand(0, 6.28)
    }));
  },
  paint() {
    const { w, h } = this, c = makeCanvas(w, h), g = c.getContext('2d'), r = seeded(7);
    const R = (col, x, y, ww, hh) => { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), ww, hh); };
    ['#120d1a', '#1b1220', '#281724', '#3b1e24', '#542923', '#6f3724'].forEach((col, i) => R(col, 0, i * h * .13, w, Math.ceil(h * .2)));
    for (let i = 0; i < w / 3; i++) R(r() > .7 ? '#f7e6bf' : '#8d7c70', r() * w, r() * h * .5, 1, 1);
    // lua
    const mx = w * .84, my = h * .16;
    for (let y = -9; y <= 9; y++) { const s = Math.round(Math.sqrt(81 - y * y)); R('#f3dfae', mx - s, my + y, s * 2, 1); }
    R('#d9c38f', mx - 3, my - 3, 3, 2); R('#d9c38f', mx + 2, my + 3, 4, 2);
    // montanhas
    for (let x = 0; x < w; x++) {
      const m = h * .58 - Math.abs(Math.sin(x * .013 + 1)) * h * .17 - Math.sin(x * .05) * 4;
      R('#2a1a22', x, m, 1, h); R('#cdbfae', x, m, 1, 2);
    }
    const pine = (x, base, size, col, snow) => {
      R('#1d100b', x - 1, base - 2, 3, 4);
      for (let i = 0; i < size; i++) {
        const tier = (i % Math.ceil(size / 3)) / (size / 3);
        const half = Math.round((i / size) * size * .38 + tier * size * .12) + 1;
        R(col, x - half, base - size + i, half * 2 + 1, 1);
        if (i % Math.ceil(size / 3) === 1) R(snow, x - half, base - size + i, half, 1);
      }
    };
    for (let x = -10; x < w + 10; x += 11) pine(x + r() * 6, h * .72, 26 + r() * 18, '#182019', '#8f9a92');
    R('#cbbba6', 0, h * .72, w, h); R('#b3a08f', 0, h * .86, w, h);
    // chalé
    const cx = Math.round(w / 2), gy = Math.round(h * .86), cw = 96, ch = 46;
    R('rgba(60,30,30,.3)', cx - cw / 2 - 6, gy - 2, cw + 12, 6);
    for (let y = 0; y < ch; y += 6) { R('#5d3521', cx - cw / 2, gy - ch + y, cw, 5); R('#321a10', cx - cw / 2, gy - ch + y + 5, cw, 1); }
    R('#5b4a44', cx + 24, gy - ch - 50, 13, 42);
    for (let i = 0; i < 40; i++) {
      const half = Math.round(i * 1.6) + 3;
      R('#3b1f15', cx - half, gy - ch - 40 + i, half * 2, 1);
      R('#efe7da', cx - half, gy - ch - 40 + i, 7, 1); R('#efe7da', cx + half - 7, gy - ch - 40 + i, 7, 1);
    }
    const win = (x, y) => {
      R('#2b160d', x - 2, y - 2, 24, 22); R('#f6b64d', x, y, 20, 18);
      R('#ffe08a', x + 2, y + 2, 7, 6); R('#2b160d', x + 9, y, 2, 18); R('#2b160d', x, y + 8, 20, 2);
      R('#efe7da', x - 3, y + 20, 26, 3);
    };
    win(cx - 39, gy - 36); win(cx + 19, gy - 36);
    R('#2b160d', cx - 11, gy - 34, 22, 34); R('#7a3d1c', cx - 9, gy - 32, 18, 32); R('#f0c069', cx + 4, gy - 16, 2, 2);
    for (let y = -6; y <= 6; y++) { const s = Math.round(Math.sqrt(36 - y * y)); R('#f6b64d', cx - s, gy - ch - 14 + y, s * 2, 1); }
    pine(cx - cw / 2 - 26, gy + 6, 78, '#101b13', '#dfe3dc');
    pine(cx + cw / 2 + 30, gy + 10, 92, '#101b13', '#dfe3dc');
    pine(w * .08, h + 4, 110, '#0a120c', '#c8cec6'); pine(w * .93, h + 8, 124, '#0a120c', '#c8cec6');
    return c;
  },
  draw(t, dt) {
    const g = this.g;
    g.imageSmoothingEnabled = false;
    g.drawImage(this.bg, 0, 0);
    const cx = Math.round(this.w / 2), gy = Math.round(this.h * .86);
    // fumaça da chaminé
    for (let i = 0; i < 7; i++) {
      const k = ((t / 2600) + i / 7) % 1;
      g.fillStyle = `rgba(220,205,190,${.38 * (1 - k)})`;
      const s = 4 + k * 10;
      g.fillRect(Math.round(cx + 30 + Math.sin(k * 5 + i) * 6 + k * 18 - s / 2), Math.round(gy - 98 - k * 50), Math.round(s), Math.round(s * .7));
    }
    const f = .13 + Math.sin(t / 310) * .03 + Math.sin(t / 97) * .015;
    const glow = g.createRadialGradient(cx, gy - 25, 4, cx, gy - 25, 120);
    glow.addColorStop(0, `rgba(255,170,70,${f})`); glow.addColorStop(1, 'rgba(255,170,70,0)');
    g.fillStyle = glow; g.fillRect(cx - 120, gy - 145, 240, 240);
    g.fillStyle = '#fff';
    for (const p of this.flakes) {
      p.y += p.v * dt; p.x += Math.sin(t / 900 + p.p) * 6 * dt;
      if (p.y > this.h) { p.y = -2; p.x = rand(0, this.w); }
      g.globalAlpha = p.v / 26;
      g.fillRect(Math.round(p.x), Math.round(p.y), 1, 1);
    }
    g.globalAlpha = 1;
  }
};
/* <------ FIM [JS-04] TELA INICIAL ------> */

/* <------------------------------------------------------------------------>
   [JS-05] O CHALÉ: MAPA, MÓVEIS E COLISÕES
   O que faz: Define o tamanho da sala, o que bloqueia a passagem (SOLIDS), as
              luzes, pinta o fundo (piso, paredes, tapetes, janelas), os
              móveis e o gato. SOLIDS e LIGHTS também recebem as paredes, os
              móveis e as luzes dos outros cômodos (cozinha, quarto, banheiro,
              escritório e varanda), que vêm de rooms/*.js (ver [JS-05.7]).
   Para alterar: Posição dos móveis que bloqueiam em SOLIDS; luzes em LIGHTS;
                 desenho de cada móvel em buildFurniture; fundo em paintRoom.
                 Cômodos novos e seus móveis: arquivos em rooms/ (rooms/README.md).
   <------------------------------------------------------------------------> */
// <--- [JS-05.1] Tamanho da sala e colisões (ROOM, SOLIDS) --->
const ROOM = { w: 512, h: 352, wall: 104, side: 12, bottom: 16 };

// A casa (rooms/world.js + rooms/*.js): a sala continua na origem do mundo (0,0 a 512,352) e
// os outros cômodos ficam em volta. Sem esses arquivos o jogo não tem mapa: avisa e para.
const World = window.ChaleWorld;
if (!World || !World.rooms.varanda || !World.paint) {
  document.addEventListener('DOMContentLoaded', () => {
    const el = document.querySelector('.subtitle');
    if (el) el.textContent = 'Não encontrei a pasta "rooms" (e "assets") ao lado do index.html. Coloque-as lá e recarregue a página.';
  });
  return;
}
const WB = World.bounds();    // limites da casa inteira: { x, y, w, h }

// Retângulos sólidos (em pixels do mundo). Para criar um móvel com colisão, basta somar aqui.
const SOLIDS = [
  ...World.wallSolids('sala'),       // paredes da sala (com o vão de cada porta); ver rooms/sala.js
  { x: 106, y: 104, w: 76, h: 12 },  // estante
  { x: 206, y: 104, w: 100, h: 22 }, // lareira
  { x: 222, y: 180, w: 68, h: 24 },  // mesa de centro
  { x: 196, y: 260, w: 120, h: 22 }, // encosto do sofá
  { x: 184, y: 230, w: 14, h: 52 },  // braço esquerdo do sofá
  { x: 314, y: 230, w: 14, h: 52 },  // braço direito do sofá
  { x: 196, y: 232, w: 118, h: 28 }, // assento do sofá
  { x: 70, y: 188, w: 50, h: 34 },   // poltrona
  { x: 350, y: 202, w: 32, h: 18 },  // pufe
  { x: 24, y: 168, w: 24, h: 16 },   // luminária + aparador
  { x: 22, y: 298, w: 30, h: 26 },   // planta esquerda
  { x: 462, y: 298, w: 30, h: 26 },  // planta direita
  { x: 398, y: 206, w: 78, h: 30 },  // escrivaninha
  { x: 310, y: 104, w: 14, h: 10 },  // cesto de lenha
];
// paredes (com portas) e móveis dos outros cômodos
for (const id of World.order) if (id !== 'sala') SOLIDS.push(...World.solids(id));

// <--- [JS-05.2] Luzes do ambiente (LIGHTS) --->
// Luzes do ambiente: posição, raio e intensidade da oscilação
const LIGHTS = [
  { x: 256, y: 120, r: 230, color: '255,150,60',  a: 1,   flicker: .14 },  // lareira
  { x: 36,  y: 136, r: 140, color: '255,205,120', a: .9,  flicker: .025 }, // luminária
  { x: 458, y: 190, r: 130, color: '255,205,120', a: .85, flicker: .025 }, // abajur
  { x: 240, y: 172, r: 66,  color: '255,190,100', a: .75, flicker: .1 },   // vela 1
  { x: 275, y: 174, r: 60,  color: '255,190,100', a: .7,  flicker: .12 },  // vela 2
  { x: 102, y: 48,  r: 95,  color: '255,185,95',  a: .7,  flicker: .06 },  // lanterna
  { x: 374, y: 56,  r: 100, color: '255,200,130', a: .55, flicker: .03 },  // arandela do mural
];
// cada luz só ilumina dentro do próprio cômodo (clip); as da sala ficam na sala
LIGHTS.forEach(l => { l.clip = { x: 0, y: 0, w: ROOM.w, h: ROOM.h }; l.room = 'sala'; });
for (const id of World.order) if (id !== 'sala') LIGHTS.push(...World.lights(id));

// <--- [JS-05.3] Pintura do fundo da sala (paintRoom) --->
/* Pinta a sala original (inalterada). As portas são abertas depois, por rooms/paint.js (P.doors). */
function paintRoom() {
  const c = makeCanvas(ROOM.w, ROOM.h), g = c.getContext('2d'), r = seeded(42);
  const R = (col, x, y, w, h) => { g.fillStyle = col; g.fillRect(x, y, w, h); };

  // piso de tábuas
  const planks = ['#8a5a34', '#81522f', '#916039', '#7b4d2c', '#875632'];
  for (let y = ROOM.wall; y < ROOM.h; y += 12) {
    let x = -Math.floor(r() * 60);
    while (x < ROOM.w) {
      const len = 56 + Math.floor(r() * 70);
      R(planks[Math.floor(r() * planks.length)], x, y, len, 12);
      R('#4d2c18', x, y + 11, len, 1); R('#4d2c18', x + len - 1, y, 1, 12);
      R('rgba(255,220,160,.07)', x, y, len, 1);
      for (let k = 0; k < 3; k++) R('rgba(50,25,10,.18)', x + Math.floor(r() * len), y + 2 + Math.floor(r() * 7), 6 + Math.floor(r() * 16), 1);
      if (r() > .6) R('#5a341c', x + 8 + Math.floor(r() * (len - 16)), y + 4, 3, 2);
      x += len;
    }
  }
  // parede do fundo em toras
  for (let y = 0; y < ROOM.wall; y += 13) {
    R('#4f2e1d', 0, y, ROOM.w, 13);
    R('#643c25', 0, y + 2, ROOM.w, 4);
    R('#3a2014', 0, y + 9, ROOM.w, 3);
    R('#231009', 0, y + 12, ROOM.w, 1);
    for (let k = 0; k < 18; k++) R('rgba(20,8,3,.3)', Math.floor(r() * ROOM.w), y + 3 + Math.floor(r() * 7), 8 + Math.floor(r() * 26), 1);
  }
  R('#2a160c', 0, ROOM.wall - 4, ROOM.w, 4);
  R('rgba(20,8,3,.3)', 0, ROOM.wall, ROOM.w, 7);
  // viga mestra e vigas do teto
  R('#2e190e', 0, 0, ROOM.w, 14); R('#432516', 0, 3, ROOM.w, 4); R('#1b0c06', 0, 14, ROOM.w, 2);
  for (const x of [14, 196, 308, 488]) {
    R('#2e190e', x, 0, 10, ROOM.wall); R('#472818', x + 2, 0, 3, ROOM.wall); R('#1b0c06', x + 10, 0, 2, ROOM.wall);
    for (let i = 0; i < 14; i++) R('#2e190e', x + 10 + i, 16 + i, 5, 4);
  }

  // tapetes
  const rug = (x, y, w, h, base, edge, line) => {
    R('rgba(30,10,0,.25)', x + 2, y + 3, w, h);
    R(edge, x, y, w, h); R(line, x + 4, y + 4, w - 8, h - 8); R(base, x + 7, y + 7, w - 14, h - 14);
    for (let i = x + 2; i < x + w; i += 5) { R(line, i, y - 3, 2, 3); R(line, i, y + h, 2, 3); }
    for (let i = x + 20; i < x + w - 16; i += 26)
      for (let j = y + 18; j < y + h - 14; j += 24) {
        R(edge, i, j + 3, 9, 3); R(edge, i + 3, j, 3, 9);
      }
  };
  (function persian(x, y, w, h) {
    R('rgba(30,10,0,.25)', x + 2, y + 3, w, h);
    for (let i = x + 2; i < x + w; i += 4) { R('#b9876a', i, y - 4, 1, 4); R('#b9876a', i, y + h, 1, 4); }
    R('#4a1716', x, y, w, h); R('#a8734a', x + 3, y + 3, w - 6, h - 6);
    R('#6e221e', x + 5, y + 5, w - 10, h - 10); R('#a8734a', x + 17, y + 17, w - 34, h - 34);
    R('#1f1b2b', x + 19, y + 19, w - 38, h - 38);
    const motif = (mx, my, a, b) => { R(a, mx - 3, my - 1, 7, 3); R(a, mx - 1, my - 3, 3, 7); R(b, mx - 1, my - 1, 3, 3); };
    for (let i = x + 11; i < x + w - 6; i += 13) { motif(i, y + 11, '#c99a5b', '#2c3a55'); motif(i, y + h - 11, '#c99a5b', '#2c3a55'); }
    for (let j = y + 24; j < y + h - 16; j += 13) { motif(x + 11, j, '#c99a5b', '#2c3a55'); motif(x + w - 11, j, '#c99a5b', '#2c3a55'); }
    for (let i = x + 30, n = 0; i < x + w - 24; i += 15, n++)
      for (let j = y + 30 + (n % 2) * 7; j < y + h - 24; j += 15)
        motif(i, j, ['#8e3b32', '#b0763f', '#5b6b4d'][(n + j) % 3], '#d8b27a');
  })(166, 140, 180, 128);
  rug(384, 244, 100, 46, '#6f6a3f', '#3e3b1f', '#c9b278');
  // capacho e porta na parede da frente
  R('#a27a43', 232, 314, 48, 18); R('#6e4f26', 236, 318, 40, 10); R('#a27a43', 240, 322, 32, 2);

  // paredes laterais e da frente
  R('#3a2014', 0, ROOM.wall - 4, ROOM.side, ROOM.h); R('#3a2014', ROOM.w - ROOM.side, ROOM.wall - 4, ROOM.side, ROOM.h);
  R('#59331e', 3, ROOM.wall, 3, ROOM.h); R('#59331e', ROOM.w - 7, ROOM.wall, 3, ROOM.h);
  R('#3a2014', 0, ROOM.h - ROOM.bottom, ROOM.w, ROOM.bottom); R('#59331e', 0, ROOM.h - 12, ROOM.w, 3);
  R('#21100a', 226, ROOM.h - ROOM.bottom, 60, ROOM.bottom); R('#70401f', 229, ROOM.h - 13, 54, 13); R('#f0c069', 272, ROOM.h - 8, 3, 3);

  // --- objetos fixos na parede do fundo
  // moldura das janelas (o vidro é animado a cada quadro)
  for (const wx of WINDOWS) {
    R('#22110a', wx - 4, 28, 64, 56); R('#7a4e2c', wx - 2, 30, 60, 52);
    R('#8c5c35', wx - 8, 82, 72, 6); R('#3a1e10', wx - 8, 88, 72, 2);
  }
  // mural de cortiça
  R('rgba(10,3,0,.4)', 328, 29, 100, 64);
  R('#3d1f10', 324, 24, 100, 64); R('#6d4023', 327, 27, 94, 58); R('#b98550', 331, 31, 86, 50);
  for (let i = 0; i < 160; i++) R(r() > .5 ? '#9b6b3b' : '#d0a06a', 331 + Math.floor(r() * 85), 31 + Math.floor(r() * 49), 1, 1);
  const paper = (x, y, w, h, col, pin) => {
    R('rgba(30,10,0,.35)', x + 1, y + 2, w, h); R(col, x, y, w, h);
    for (let j = y + 5; j < y + h - 2; j += 3) R('rgba(70,40,20,.4)', x + 2, j, w - 4, 1);
    R(pin, x + Math.floor(w / 2) - 1, y + 1, 3, 3);
  };
  paper(336, 36, 19, 22, '#f2e3b3', '#a63d2f');
  paper(359, 34, 22, 17, '#e6c3b4', '#38507e');
  paper(390, 37, 21, 25, '#d8ddb8', '#c77428');
  paper(340, 61, 23, 16, '#eed9a0', '#5d7a3a');
  paper(394, 66, 18, 12, '#f0e6d2', '#a63d2f');
  // polaroide
  R('rgba(30,10,0,.35)', 369, 56, 20, 23); R('#f7f0e0', 368, 54, 20, 23);
  R('#8fb0b5', 370, 56, 16, 15); R('#40603f', 370, 65, 16, 6); R('#f3d27a', 380, 58, 4, 4); R('#a63d2f', 377, 55, 3, 3);
  R('#2a160c', 371, 13, 7, 5); R('#ffe3a0', 372, 18, 5, 3);
  // lanterna de ferro pendurada (ref. 1)
  R('#140b07', 101, 16, 2, 16); R('#140b07', 94, 31, 16, 4); R('#140b07', 95, 35, 14, 22);
  R('#f3b64f', 97, 37, 10, 18); R('#ffe7a2', 100, 42, 4, 10); R('#140b07', 101, 35, 2, 22); R('#140b07', 95, 56, 14, 3);
  return c;
}

// <--- [JS-05.4] Posição das janelas (WINDOWS) --->
const WINDOWS = [36, 432];

// <--- [JS-05.5] Móveis (buildFurniture) --->
/* Móveis desenhados com ordenação por profundidade (y da base). */
function buildFurniture() {
  const list = [];
  const add = (x, y, w, h, base, paint) => {
    const c = makeCanvas(w, h), g = c.getContext('2d');
    const R = (col, rx, ry, rw, rh) => { g.fillStyle = col; g.fillRect(rx, ry, rw, rh); };
    paint(R, g);
    const item = { img: c, x, y, base };
    list.push(item);
    return item;
  };

  // estante com livros
  add(104, 28, 80, 90, 116, (R) => {
    const r = seeded(9);
    R('rgba(10,3,0,.35)', 4, 82, 76, 8);
    R('#2b150b', 0, 0, 78, 88); R('#5c3119', 3, 3, 72, 82);
    for (let s = 0; s < 4; s++) {
      const y = 5 + s * 20;
      R('#271209', 6, y, 66, 17); R('#7a4626', 3, y + 17, 72, 3);
      let x = 7;
      while (x < 68) {
        if (r() > .84) {
          if (s % 2) { R('#c77428', x, y + 9, 8, 8); R('#5d7a3a', x + 1, y + 3, 6, 6); }
          else { R('#e8dcc4', x, y + 8, 7, 9); R('#a63d2f', x + 2, y + 11, 3, 3); }
          x += 10; continue;
        }
        const bw = 3 + Math.floor(r() * 3), bh = 11 + Math.floor(r() * 6);
        R(['#8d2f22', '#38507e', '#5d7a3a', '#c08b2e', '#6e4360', '#b9a27e', '#2f6b68'][Math.floor(r() * 7)], x, y + 17 - bh, bw, bh);
        R('rgba(255,230,170,.35)', x, y + 20 - bh, bw, 1);
        x += bw + 1;
      }
    }
  });

  // lareira de pedra (o fogo é desenhado por cima, a cada quadro)
  const hearth = add(200, 0, 112, 130, 126, (R) => {
    const r = seeded(5);
    R('rgba(10,3,0,.35)', 6, 120, 106, 10);
    R('#4e433e', 22, 0, 68, 58);
    R('#5d504a', 6, 58, 100, 68);
    const bricks = ['#8a4430', '#9b5138', '#743827', '#a35f42', '#66342a'];
    for (let y = 2, row = 0; y < 124; y += 6, row++) {
      const x0 = y < 58 ? 24 : 8, x1 = y < 58 ? 88 : 104;
      for (let x = x0 - (row % 2 ? 7 : 0); x < x1; x += 14) {
        const a = Math.max(x, x0), b = Math.min(x + 13, x1);
        if (b > a) { R(bricks[Math.floor(r() * 5)], a, y, b - a, 5); R('rgba(255,220,180,.13)', a, y, b - a, 1); }
      }
    }
    // console de madeira com enfeites
    R('#2b150b', 0, 54, 112, 10); R('#7a4626', 0, 54, 112, 4);
    R('#e8dcc4', 12, 41, 6, 13); R('#ffcf66', 14, 35, 2, 6);
    R('#e8dcc4', 94, 45, 6, 9); R('#ffcf66', 96, 39, 2, 6);
    R('#3d1f10', 25, 34, 22, 20); R('#f7f0e0', 28, 37, 16, 14); R('#d9534f', 32, 41, 3, 3); R('#d9534f', 37, 41, 3, 3); R('#d9534f', 33, 43, 6, 3); R('#d9534f', 35, 46, 2, 2);
    R('#2f6b68', 72, 39, 10, 15); R('#5d7a3a', 68, 26, 6, 14); R('#77994a', 76, 22, 6, 18); R('#5d7a3a', 82, 30, 5, 10);
    // boca
    R('#2a211e', 26, 72, 60, 50); R('#0f0807', 30, 78, 52, 44); R('#0f0807', 36, 75, 40, 4);
    R('#3b312d', 14, 120, 84, 8); R('#6d5e56', 14, 120, 84, 2);
    // lenha
    R('#4a2513', 36, 112, 40, 6); R('#6b3a1d', 42, 107, 30, 6); R('#c08a55', 72, 107, 3, 6); R('#c08a55', 36, 112, 3, 6);
  });
  hearth.fire = true;      // o fogo animado é desenhado por cima deste móvel (render)

  // cesto de lenha
  add(306, 92, 24, 26, 114, (R) => {
    R('#5a321a', 3, 2, 18, 6); R('#c08a55', 3, 2, 3, 6); R('#6b3a1d', 6, 6, 16, 6); R('#c08a55', 19, 6, 3, 6);
    R('#8b6736', 0, 10, 24, 15); for (let i = 2; i < 24; i += 4) R('#614520', i, 10, 2, 15);
    R('#b48b4e', 0, 10, 24, 2);
  });

  // mesa de centro
  add(218, 156, 76, 54, 204, (R) => {
    R('rgba(10,3,0,.3)', 6, 44, 70, 10);
    R('#3b1d0e', 8, 38, 6, 12); R('#3b1d0e', 62, 38, 6, 12);
    R('#2b150b', 2, 16, 72, 30); R('#8a5430', 4, 18, 68, 22); R('#613518', 4, 40, 68, 4);
    for (let i = 24; i < 40; i += 7) R('rgba(40,15,0,.25)', 4, i, 68, 1);
    R('#e8dcc4', 19, 12, 6, 16); R('#d5c4a3', 23, 12, 2, 16); R('#ffd36e', 21, 5, 2, 6);
    R('#e8dcc4', 54, 17, 6, 12); R('#d5c4a3', 58, 17, 2, 12); R('#ffd36e', 56, 10, 2, 6);
    R('#a63d2f', 31, 24, 9, 9); R('#3a1a0e', 32, 25, 7, 3); R('#a63d2f', 40, 26, 2, 4);
    R('#38507e', 42, 28, 9, 9); R('#3a1a0e', 43, 29, 7, 3);
    R('#e9d7b0', 9, 31, 14, 7); R('#8d2f22', 9, 36, 14, 2);
  });

  // sofá, parte de trás da cena: assento, braços e almofadas
  add(182, 220, 148, 66, 236, (R) => {
    R('rgba(10,3,0,.3)', 6, 58, 142, 8);
    R('#3b160f', 14, 8, 120, 40); R('#7c3425', 16, 10, 116, 36);
    R('#8f4030', 18, 12, 36, 28); R('#8f4030', 56, 12, 36, 28); R('#8f4030', 94, 12, 36, 28);
    R('#d3a634', 19, 14, 16, 14); R('#a67f1f', 19, 26, 16, 2);
    R('#e8dcc4', 113, 14, 16, 14); R('#bfae8e', 113, 26, 16, 2);
  });
  // sofá, encosto e braços: ficam NA FRENTE de quem está sentado
  add(182, 220, 148, 66, 284, (R) => {
    R('#3b160f', 0, 6, 18, 58); R('#6b2a1e', 2, 8, 14, 54); R('#86382a', 2, 8, 14, 12);
    R('#3b160f', 130, 6, 18, 58); R('#6b2a1e', 132, 8, 14, 54); R('#86382a', 132, 8, 14, 12);
    R('#3b160f', 14, 37, 120, 27); R('#6b2a1e', 16, 39, 116, 23); R('#86382a', 16, 39, 116, 5);
    R('#4f1d14', 54, 44, 2, 18); R('#4f1d14', 92, 44, 2, 18);
    // manta xadrez jogada no encosto
    R('#d9c49a', 96, 36, 32, 27);
    for (let i = 100; i < 128; i += 8) R('rgba(150,60,35,.65)', i, 36, 3, 27);
    for (let j = 40; j < 63; j += 8) R('rgba(150,60,35,.65)', 96, j, 32, 3);
    for (let i = 97; i < 128; i += 4) R('#d9c49a', i, 63, 2, 3);
  });

  // poltrona
  add(66, 168, 58, 58, 222, (R) => {
    R('rgba(10,3,0,.3)', 6, 50, 52, 8);
    R('#24301b', 4, 0, 50, 36); R('#4f6235', 6, 2, 46, 32); R('#63783f', 6, 2, 46, 6);
    R('#24301b', 0, 20, 58, 36); R('#3f5029', 2, 22, 12, 32); R('#3f5029', 44, 22, 12, 32);
    R('#5a6f39', 14, 30, 30, 20); R('#3f5029', 14, 50, 30, 4);
    R('#c77428', 19, 17, 20, 16); R('#e8dcc4', 19, 23, 20, 3);
    const r = seeded(11);
    R('#9d7c62', 38, 6, 20, 34);
    for (let i = 0; i < 80; i++) R(r() > .5 ? '#cdb39b' : '#6f523d', 38 + Math.floor(r() * 19), 6 + Math.floor(r() * 32), 1, 3);
  });

  // pufe de pele
  add(348, 190, 38, 34, 221, (R) => {
    R('rgba(10,3,0,.3)', 4, 27, 34, 7);
    R('#3a2417', 2, 4, 32, 27); R('#8b6a50', 4, 10, 28, 19); R('#b0917a', 4, 4, 28, 13);
    const r = seeded(3);
    for (let i = 0; i < 70; i++) R(r() > .5 ? '#d2b9a1' : '#7a5b44', 4 + Math.floor(r() * 27), 4 + Math.floor(r() * 23), 1, 3);
  });

  // luminária de pé com aparador
  add(16, 104, 40, 82, 184, (R) => {
    R('rgba(10,3,0,.3)', 6, 75, 34, 7);
    R('#2b150b', 8, 62, 24, 18); R('#7a4626', 10, 64, 20, 5);
    R('#2a211e', 19, 34, 3, 30);
    R('#3b2313', 7, 12, 27, 26); R('#f3c871', 9, 14, 23, 22); R('#ffe6a5', 14, 16, 8, 18);
    R('#3b2313', 12, 6, 17, 7); R('#e0ae55', 14, 8, 13, 5);
  });

  // escrivaninha com abajur, cartas e xícara
  add(396, 160, 82, 80, 236, (R) => {
    R('rgba(10,3,0,.3)', 6, 70, 76, 10);
    R('#2b150b', 0, 40, 82, 38); R('#8a5430', 2, 42, 78, 18); R('#5c3119', 2, 60, 78, 16);
    R('#3b1d0e', 10, 64, 26, 8); R('#3b1d0e', 46, 64, 26, 8); R('#f0c069', 22, 67, 3, 2); R('#f0c069', 58, 67, 3, 2);
    R('#3b2313', 50, 10, 26, 22); R('#f3c871', 52, 12, 22, 18); R('#ffe6a5', 58, 14, 7, 14);
    R('#2a211e', 62, 32, 3, 18); R('#2a211e', 55, 49, 17, 4);
    R('#f2e3b3', 10, 46, 22, 10); R('#d9534f', 19, 49, 4, 3);
    R('#e8dcc4', 38, 44, 9, 10); R('#3a1a0e', 39, 45, 7, 3);
  });

  // plantas
  const plant = (x) => add(x, 254, 36, 72, 324, (R) => {
    R('rgba(10,3,0,.3)', 4, 65, 32, 7);
    R('#3f5a26', 14, 4, 8, 44); R('#56782f', 2, 16, 12, 24); R('#6d9239', 22, 10, 12, 28); R('#4b6b29', 6, 4, 10, 20);
    R('#7ba244', 16, 0, 6, 16); R('#6d9239', 0, 30, 10, 14); R('#56782f', 26, 32, 10, 12);
    R('#5c2c17', 4, 42, 28, 8); R('#9a4f2a', 6, 49, 24, 21); R('#b86b3b', 6, 49, 24, 4);
  });
  plant(19); plant(459);

  return list;
}

// <--- [JS-05.6] O gato (drawCat) --->
/* O gato: dorme no tapete pequeno, sem colisão */
function drawCat(g, t) {
  const b = Math.sin(t / 900) > 0 ? 1 : 0, x = 420, y = 254;
  const R = (col, rx, ry, rw, rh) => { g.fillStyle = col; g.fillRect(x + rx, y + ry, rw, rh); };
  R('rgba(10,3,0,.25)', 0, 17, 36, 5);
  R('#2b1a10', 3, 3 - b, 31, 18 + b); R('#d98c3a', 4, 4 - b, 29, 16 + b);
  R('#a85f1e', 16, 4 - b, 3, 7); R('#a85f1e', 23, 4 - b, 3, 7);
  R('#2b1a10', -2, 1, 19, 17); R('#e89b45', -1, 4, 17, 13);
  R('#e89b45', -1, 0, 4, 5); R('#e89b45', 12, 0, 4, 5);
  R('#2b1a10', 2, 10, 4, 1); R('#2b1a10', 10, 10, 4, 1); R('#c5606a', 7, 12, 2, 2);
  R('#f4dcc0', 14, 17, 20, 3);
  if ((t / 1400) % 2 < 1.4) {
    g.fillStyle = 'rgba(255,240,210,.8)';
    const k = (t / 1400) % 1;
    g.font = '7px monospace';
    g.fillText('z', x + 2 + k * 6, y - 4 - k * 14);
  }
}

// <--- [JS-05.7] A casa: cômodos novos (World, rooms/*.js) --->
/* Os cômodos novos (cozinha, quarto, banheiro, escritório e varanda) são DADOS em rooms/<id>.js:
   tamanho, portas, móveis provisórios com colisão, luzes, janelas e interações. O desenho provisório
   fica em rooms/paint.js. Aqui só se junta tudo: o fundo estático da casa inteira (a sala original
   é pintada por paintRoom e ganha as portas) e a lista de móveis ordenados por profundidade.
   Chamada na inicialização e de novo quando os sprites definitivos (assets/manifest.js) carregam. */
let worldBg = null;       // { canvas, x, y }: fundo estático da casa, com o canto em (x, y) no mundo
function buildWorld() {
  worldBg = World.paint.compose(paintRoom());
  Game.furniture = buildFurniture().concat(World.paint.objects());
}
/* <------ FIM [JS-05] O CHALÉ: MAPA, MÓVEIS E COLISÕES ------> */

/* <------------------------------------------------------------------------>
   [JS-06] JOGADORES, MOVIMENTO E CÂMERA
   O que faz: Guarda os dois personagens, move cada um pelas teclas ou toques
              (8 direções), controla a câmera (que percorre a casa inteira) e as
              partículas e impede de atravessar paredes e móveis.
   Para alterar: Regras de movimento em Game.update; zoom e seguimento da
                 câmera em Game.updateCamera; caixa de colisão em collides.
   <------------------------------------------------------------------------> */
// <--- [JS-06.1] Estado do jogo (Game) --->
// Quanto a câmera mostra a mais do que antes: 1.3 = campo de visão 30% maior (zoom mais afastado).
// Para voltar ao enquadramento antigo use 1; para ver ainda mais, aumente.
const CAM_EXPAND = 1.3;

const Game = {
  players: [],
  furniture: [],
  particles: [],
  hearts: [],
  cam: { x: 256, y: 176, z: 2 },
  mode: 'local',      // 'local' (os dois no mesmo aparelho) ou 'online'
  me: 0,              // no online: qual personagem este aparelho controla
  light: null, lctx: null,

  // <--- [JS-06.2] Criação dos jogadores (Game.setCharacters) --->
  setCharacters(chars) {
    const starts = [{ x: 154, y: 310 }, { x: 358, y: 310 }];
    this.players = chars.map((cfg, i) => ({
      cfg: { ...cfg }, model: MODELS[cfg.model],
      x: starts[i].x, y: starts[i].y, dir: 'norte', dirHold: 0,
      walk: 0, moving: false, seat: null, standPos: null, target: null, hidden: false
    }));
    this.cam.x = 256; this.cam.y = 176;     // os dois começam na sala: a câmera já nasce lá
    setNames(chars);
  },

  // <--- [JS-06.3] Movimento dos jogadores (Game.update) --->
  update(dt) {
    const speed = 92;
    const online = this.mode === 'online';
    this.players.forEach((p, i) => {
      if (online && i !== this.me) return Online.updateRemote(p, dt);
      let dx = 0, dy = 0;
      if (!Mural.isOpen) {
        const k = Input.dirs[i];
        dx = (k.right ? 1 : 0) - (k.left ? 1 : 0);
        dy = (k.down ? 1 : 0) - (k.up ? 1 : 0);
      }
      if (p.seat) {
        if (dx || dy) standUp(p); else { p.moving = false; if (online) Online.send(p, dt); return; }
      }
      p.moving = !!(dx || dy);
      if (p.moving) {
        // 8 direções; ao soltar uma das teclas da diagonal, espera um instante
        // antes de virar, para não "piscar" a direção quando o personagem para
        const nd = dirFrom(dx, dy);
        if (nd === p.dir) p.dirHold = 0;
        else if (p.dir.length > 5 && nd.length <= 5 && (p.dirHold += dt) < .09) { /* mantém a diagonal */ }
        else { p.dir = nd; p.dirHold = 0; }
        const n = Math.hypot(dx, dy);
        const ox = p.x, oy = p.y;
        moveWithCollision(p, dx / n * speed * dt, dy / n * speed * dt);
        p.moving = ox !== p.x || oy !== p.y;
      }
      p.walk = p.moving ? p.walk + dt * 8 : 0;
      p.target = findInteractable(p);
      if (online) Online.send(p, dt);
    });
    this.updateCamera(dt);
    this.updateParticles(dt);
  },

  // <--- [JS-06.4] Câmera (Game.updateCamera) --->
  /* Câmera da casa inteira. O zoom mínimo enquadra uma área do tamanho da sala (como sempre foi),
     mas nunca mais afastado do que cabe dentro da casa: assim a tela não mostra o que está fora do
     mapa. Perto um do outro, a câmera fica entre os dois e aproxima/afasta para manter ambos na tela
     (igual a antes). Longe (cômodos diferentes): no online ela passa a seguir só o seu personagem,
     com transição suave; no mesmo aparelho ela afasta o zoom, até a casa toda se preciso, para
     caber os dois. Quando o foco está dentro de um cômodo só, a câmera enquadra aquele cômodo
     (a sala fica enquadrada como sempre foi) e desliza para o próximo ao passar pela porta.
     Em qualquer caso, nunca passa das bordas da casa. */
  updateCamera(dt) {
    const c = $('#game-canvas'), vw = c.width, vh = c.height;
    const online = this.mode === 'online';
    let [a, b] = this.players;
    if (a.hidden) a = b;            // no online, enquanto o outro não chega, a câmera segue só você
    if (b.hidden) b = a;
    const zRoom = Math.min(vw / (ROOM.w * CAM_EXPAND), vh / (ROOM.h * CAM_EXPAND));   // enquadra uma sala, com folga
    const zCover = Math.max(vw / WB.w, vh / WB.h);                     // o menor zoom que ainda não sai da casa
    const zFit = Math.min(vw / WB.w, vh / WB.h);                       // enquadra a casa inteira
    const zMin = Math.max(zRoom, zCover);
    const needW = Math.abs(a.x - b.x) + 270 * CAM_EXPAND, needH = Math.abs(a.y - b.y) + 310 * CAM_EXPAND;
    let z = Math.min(vw / needW, vh / needH), fx = (a.x + b.x) / 2, fy = (a.y + b.y) / 2;
    const ra = World.roomAt(a.x, a.y), rb = World.roomAt(b.x, b.y);
    let frame = ra && ra === rb ? ra : null;                           // cômodo que enquadra a câmera (se houver um só)
    if (online) {
      const me = this.players[this.me];
      const k = Math.max(needW / (vw / zMin), needH / (vh / zMin));    // > 1: a dupla já não cabe numa tela
      const w = clamp((k - 1) / .4, 0, 1);
      fx = lerp(fx, me.x, w); fy = lerp(fy, me.y, w);
      if (w >= 1) frame = World.roomAt(me.x, me.y);
      z = clamp(z, zMin, zMin * 1.5);
    } else {
      z = clamp(z, zFit, zMin * 1.5);
      if (z < zMin - .001) frame = null;                               // afastou para caber os dois: sem enquadrar
    }
    const s = 1 - Math.exp(-4 * dt);
    this.cam.z = lerp(this.cam.z, z, s);
    const hw = vw / this.cam.z / 2, hh = vh / this.cam.z / 2;
    let tx = fx, ty = fy - 24;
    if (frame) {                                                       // dentro do cômodo (ou centrado nele, se a tela for maior)
      tx = hw * 2 >= frame.w ? frame.x + frame.w / 2 : clamp(tx, frame.x + hw, frame.x + frame.w - hw);
      ty = hh * 2 >= frame.h ? frame.y + frame.h / 2 : clamp(ty, frame.y + hh, frame.y + frame.h - hh);
    }
    tx = hw * 2 >= WB.w ? WB.x + WB.w / 2 : clamp(tx, WB.x + hw, WB.x + WB.w - hw);   // e nunca fora da casa
    ty = hh * 2 >= WB.h ? WB.y + WB.h / 2 : clamp(ty, WB.y + hh, WB.y + WB.h - hh);
    this.cam.x = lerp(this.cam.x, tx, s);
    this.cam.y = lerp(this.cam.y, ty, s);
  },

  // <--- [JS-06.5] Partículas (Game.updateParticles) --->
  updateParticles(dt) {
    const ps = this.particles;
    if (Math.random() < dt * 14) ps.push({ kind: 'ember', x: rand(238, 274), y: rand(98, 112), vx: rand(-8, 8), vy: rand(-32, -14), life: 0, max: rand(.7, 1.8) });
    if (ps.length < 90 && Math.random() < dt * 9) ps.push({ kind: 'dust', x: rand(20, 492), y: rand(110, 330), vx: rand(-4, 4), vy: rand(-5, 2), life: 0, max: rand(4, 8) });
    if (Math.random() < dt * 3) ps.push({ kind: 'steam', x: pick([254, 265]), y: 180, vx: rand(-2, 2), vy: rand(-12, -7), life: 0, max: rand(1.2, 2.2) });
    for (let i = ps.length - 1; i >= 0; i--) {
      const p = ps[i];
      p.life += dt; p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.life > p.max) ps.splice(i, 1);
    }
    for (let i = this.hearts.length - 1; i >= 0; i--) {
      const h = this.hearts[i];
      h.life += dt; h.y -= 16 * dt;
      if (h.life > 2) this.hearts.splice(i, 1);
    }
  }
};

// <--- [JS-06.6] Colisão com os móveis (collides, moveWithCollision) --->
/* Colisão: caixa nos pés, resolvida um eixo por vez (permite deslizar nos móveis). */
function collides(x, y) {
  const bx = x - 7, by = y - 7, bw = 14, bh = 8;
  return SOLIDS.some(s => bx < s.x + s.w && bx + bw > s.x && by < s.y + s.h && by + bh > s.y);
}
function moveWithCollision(p, dx, dy) {
  const steps = Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 2) || 1;
  for (let i = 0; i < steps; i++) {
    if (!collides(p.x + dx / steps, p.y)) p.x += dx / steps;
    if (!collides(p.x, p.y + dy / steps)) p.y += dy / steps;
  }
}
/* <------ FIM [JS-06] JOGADORES, MOVIMENTO E CÂMERA ------> */

/* <------------------------------------------------------------------------>
   [JS-07] INTERAÇÕES POR PROXIMIDADE
   O que faz: Lista o que dá para fazer perto de cada objeto (mural, sofá
              etc.), controla o sentar no sofá e mostra mensagens curtas na
              tela.
   Para alterar: Para criar uma interação nova, adicione um objeto em
                 INTERACTABLES: { id, zone: {x, y, w, h}, onInteract(player,
                 index) }; "zone" é a área do chão em que o personagem precisa
                 estar. Textos de aviso em say().
   <------------------------------------------------------------------------> */
// <--- [JS-07.1] Lista de interações (INTERACTABLES) --->
const INTERACTABLES = [
  { id: 'mural',   zone: { x: 326, y: 104, w: 100, h: 42 }, onInteract: () => Mural.open() },
  { id: 'lareira', zone: { x: 200, y: 124, w: 112, h: 38 }, onInteract: () => say([
      'O fogo estala baixinho. Lá fora pode fazer o frio que for.',
      'Tem lugar mais quente que esse? Tem: o seu abraço.',
      'Se esse momento tivesse um cheiro, seria de lenha e de você.',
      'Um dia a gente vai ter uma lareira dessas de verdade.'
  ]) },
  { id: 'estante', zone: { x: 100, y: 114, w: 88, h: 34 }, onInteract: () => say([
      'Entre todas as histórias dessa estante, a nossa é a favorita.',
      'Tem um bilhete dentro de um livro: "eu te escolheria de novo".',
      'Ainda faltam muitos capítulos pra gente escrever.',
      'Um álbum de fotos vazio. A lombada diz: "próximos 50 anos".'
  ]) },
  { id: 'mesa',    zone: { x: 204, y: 162, w: 104, h: 62 }, onInteract: () => say([
      'Duas canecas de chocolate quente. Alguém pensou em você.',
      'Um bilhete na mesa: "obrigado por dividir os dias comigo".',
      'As velas estão acesas. Hoje pode ser uma noite especial.',
      'Lembrete: perguntar como foi o dia e ouvir a resposta inteira.'
  ]) },
  { id: 'sofa',    zone: { x: 168, y: 210, w: 176, h: 94 }, onInteract: (p) => sitDown(p) },
  { id: 'poltrona',zone: { x: 54, y: 172, w: 84, h: 66 }, onInteract: () => say([
      'A poltrona de ler em voz alta um pro outro.',
      'Cabem dois, se ninguém se importar de ficar bem pertinho.'
  ]) },
  { id: 'escrivaninha', zone: { x: 382, y: 190, w: 110, h: 60 }, onInteract: () => say([
      'Uma carta começada: "Meu amor, se você estiver lendo isso..."',
      'Na margem do papel, dois nomes e um coração.'
  ]) },
  { id: 'gato',    zone: { x: 396, y: 246, w: 84, h: 60 }, onInteract: (p) => {
      Game.hearts.push({ x: 432, y: 246, life: 0 });
      if (Game.mode === 'online') Online.notify('heart', { x: 432, y: 246 });
      say(['Prrrrrr...', 'Ele abriu um olho, aprovou o casal e voltou a dormir.', 'Entrou pra família sem pedir licença.']);
  } },
];
// interações dos outros cômodos (textos e zonas em rooms/<id>.js)
for (const id of World.order) {
  if (id === 'sala') continue;
  for (const it of World.interactions(id)) INTERACTABLES.push({ id: it.id, zone: it.zone, onInteract: () => say(it.say) });
}

// <--- [JS-07.2] Achar e usar a interação mais próxima --->
function findInteractable(p) {
  if (p.seat) return null;
  let best = null, bestD = Infinity;
  for (const it of INTERACTABLES) {
    const z = it.zone;
    if (p.x < z.x || p.x > z.x + z.w || p.y < z.y || p.y > z.y + z.h) continue;
    const d = Math.hypot(p.x - (z.x + z.w / 2), p.y - (z.y + z.h / 2));
    if (d < bestD) { bestD = d; best = it; }
  }
  return best;
}

function interact(i, fallback) {
  if (Mural.isOpen) return;
  if (Game.mode === 'online') { i = Game.me; fallback = false; }
  let p = Game.players[i];
  // a tecla E também atende o personagem 2 quando o 1 não tem nada por perto
  if (fallback && !p.seat && !p.target && (Game.players[1].seat || Game.players[1].target)) { i = 1; p = Game.players[1]; }
  if (p.seat) return standUp(p);
  if (p.target) p.target.onInteract(p, i);
}

// <--- [JS-07.3] Sofá (SEATS, sitDown, standUp) --->
const SEATS = [{ x: 228, taken: null }, { x: 284, taken: null }];
function sitDown(p) {
  const free = SEATS.filter(s => !s.taken).sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))[0];
  if (!free) return;
  free.taken = p;
  p.standPos = { x: p.x, y: p.y };
  p.seat = free; p.target = null; p.moving = false;
  p.x = free.x; p.y = 268; p.dir = 'norte';
  if (SEATS.every(s => s.taken)) {
    Game.hearts.push({ x: 256, y: 224, life: 0 });
    say(['Os dois no sofá, olhando o fogo. Não falta nada.', 'Esse é o meu lugar favorito no mundo: do seu lado.']);
  }
}
function standUp(p) {
  p.seat.taken = null;
  p.seat = null;
  p.x = p.standPos.x; p.y = p.standPos.y;
}

// <--- [JS-07.4] Mensagens na tela (say) --->
let toastTimer = 0;
function say(messages) {
  const el = $('#toast'), p = el.querySelector('p');
  let msg = pick(messages);
  if (messages.length > 1) while (msg === p.textContent) msg = pick(messages);
  p.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 4200);
}
/* <------ FIM [JS-07] INTERAÇÕES POR PROXIMIDADE ------> */

/* <------------------------------------------------------------------------>
   [JS-08] RENDERIZAÇÃO, LUZ, FOGO E PARTÍCULAS
   O que faz: Desenha cada quadro do jogo: fogo da lareira, janelas com chuva,
              relógio, móveis e personagens por profundidade, sombra, luzes e
              textos flutuantes.
   Para alterar: Aparência do fogo em updateFire; janelas e chuva em
                 drawWindows; ordem de desenho e efeitos em render; escuridão
                 e brilho das luzes em drawLighting.
   <------------------------------------------------------------------------> */
// <--- [JS-08.1] Fogo da lareira (fireBuf, updateFire) --->
const fireBuf = { w: 48, h: 40, heat: new Uint8Array(48 * 40), canvas: null, img: null, acc: 0 };

/* Fogo clássico por propagação de calor: cada pixel "sobe" esfriando um pouco. */
function updateFire(dt) {
  const f = fireBuf;
  if (!f.canvas) { f.canvas = makeCanvas(f.w, f.h); f.img = f.canvas.getContext('2d').createImageData(f.w, f.h); }
  f.acc += dt;
  if (f.acc < .055) return;
  f.acc = 0;
  for (let x = 0; x < f.w; x++) {
    const edge = 1 - Math.pow(Math.abs(x - f.w / 2) / (f.w / 2), 2);
    f.heat[(f.h - 1) * f.w + x] = Math.random() < .78 ? Math.floor(255 * edge) : 60;
  }
  for (let y = 0; y < f.h - 1; y++)
    for (let x = 0; x < f.w; x++) {
      const sx = clamp(x + Math.floor(Math.random() * 3) - 1, 0, f.w - 1);
      f.heat[y * f.w + x] = Math.max(0, f.heat[(y + 1) * f.w + sx] - Math.floor(Math.random() * 17));
    }
  const d = f.img.data;
  for (let i = 0; i < f.heat.length; i++) {
    const h = f.heat[i], o = i * 4;
    let c;
    if (h < 55) c = [0, 0, 0, 0];
    else if (h < 105) c = [150, 34, 12, 190];
    else if (h < 160) c = [222, 92, 20, 235];
    else if (h < 215) c = [248, 168, 42, 255];
    else c = [255, 238, 160, 255];
    d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = c[3];
  }
  f.canvas.getContext('2d').putImageData(f.img, 0, 0);
}

// <--- [JS-08.2] Janelas, chuva e relógio de parede --->
const rainDrops = Array.from({ length: 26 }, () => ({ x: Math.random(), y: Math.random(), v: rand(.7, 1.4) }));
/* Uma janela (ou a vista da varanda): céu pela hora do dia, floresta, chuva e, se quiser, caixilho
   e cortinas. Com x=wx, y=32, w=56, h=48 e cortinas é exatamente a janela original da sala. */
function drawWindow(g, t, hour, win) {
  const { x, y, w, h } = win;
  const night = hour < 6 || hour >= 19, dusk = hour >= 17 && hour < 19;
  const sky = night ? ['#101a33', '#1d2b4c'] : dusk ? ['#7a3e4d', '#e08a52'] : ['#8fb3bd', '#cfe0d4'];
  g.save();
  g.beginPath(); g.rect(x, y, w, h); g.clip();
  if (win.lit) {                                        // janela vista de fora: o brilho da sala acesa
    g.fillStyle = '#e9b866'; g.fillRect(x, y, w, h);
    g.fillStyle = '#ffe3a0'; g.fillRect(x + 3, y + 3, w - 6, h - 6);
  } else {
    g.fillStyle = sky[0]; g.fillRect(x, y, w, h);
    g.fillStyle = sky[1]; g.fillRect(x, y + Math.round(h * 20 / 48), w, h);
    if (night) { g.fillStyle = '#f3dfae'; g.fillRect(x + w - 16, y + 7, 7, 7); }
    const n = Math.ceil(w / 11), sc = h / 48;
    for (let i = 0; i < n; i++) {
      const tx = x + i * 11 + 2, th = Math.round((26 + (i * 7) % 15) * sc);
      g.fillStyle = night ? '#0c1710' : i % 2 ? '#2e4a30' : '#213a26';
      for (let k = 0; k < th; k++) {
        const half = Math.floor(k / 3.6) + (k % 8 > 4 ? 2 : 0);
        g.fillRect(tx - half, y + h - th + k, half * 2 + 1, 1);
      }
    }
    g.fillStyle = 'rgba(200,225,240,.55)';
    for (const dp of rainDrops) {
      const yy = (dp.y + t / 1000 * dp.v) % 1;
      g.fillRect(Math.floor(x + dp.x * w), Math.floor(y + yy * h), 1, 4);
    }
    g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(x + 6, y, 8, h);
  }
  g.restore();
  if (win.kind === 'vista') {                           // a vista não tem caixilho: só uma sombra do guarda-corpo
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x, y, w, 3);
    return;
  }
  g.fillStyle = '#5c3820';
  if (w >= 30) g.fillRect(x + Math.floor(w / 2) - 1, y, 3, h);
  g.fillRect(x, y + Math.floor(h / 2) - 1, w, 3);
  if (win.curtain) {                                    // cortinas
    const cy = y - 6, ch = h + 9, tie = y + Math.round(h * 26 / 48);
    g.fillStyle = '#8d3222'; g.fillRect(x - 7, cy, 13, ch); g.fillRect(x + w - 6, cy, 13, ch);
    g.fillStyle = '#632015'; g.fillRect(x - 3, cy, 3, ch); g.fillRect(x + w, cy, 3, ch);
    g.fillStyle = '#f0c069'; g.fillRect(x - 7, tie, 13, 3); g.fillRect(x + w - 6, tie, 13, 3);
  }
}
const SALA_WINDOWS = WINDOWS.map(x => ({ x, y: 32, w: 56, h: 48, curtain: true }));
const HOUSE_WINDOWS = [];      // janelas e vistas dos outros cômodos (rooms/<id>.js), em coordenadas do mundo
for (const id of World.order) HOUSE_WINDOWS.push(...World.windows(id), ...World.views(id));
/* `v` = área visível do mundo {x0, y0, x1, y1}: o que está fora da tela nem é desenhado */
function drawWindows(g, t, hour, v) {
  for (const win of SALA_WINDOWS.concat(HOUSE_WINDOWS))
    if (win.x < v.x1 + 8 && win.x + win.w > v.x0 - 8 && win.y < v.y1 + 8 && win.y + win.h > v.y0 - 8) drawWindow(g, t, hour, win);
}

function drawClock(g, now) {
  const cx = 256, cy = 13;
  g.fillStyle = '#22110a'; g.beginPath(); g.arc(cx, cy + 4, 12, 0, 7); g.fill();
  g.fillStyle = '#efe0c2'; g.beginPath(); g.arc(cx, cy + 4, 10, 0, 7); g.fill();
  const hand = (frac, len, w) => {
    const a = frac * Math.PI * 2 - Math.PI / 2;
    g.strokeStyle = '#3d2718'; g.lineWidth = w;
    g.beginPath(); g.moveTo(cx, cy + 4); g.lineTo(cx + Math.cos(a) * len, cy + 4 + Math.sin(a) * len); g.stroke();
  };
  hand((now.getHours() % 12 + now.getMinutes() / 60) / 12, 5.5, 1.6);
  hand(now.getMinutes() / 60, 8.5, 1);
}

// <--- [JS-08.3] Desenho de cada quadro (render) --->
function flickerOf(l, t, i) {
  return 1 + l.flicker * (Math.sin(t / 131 + i * 2) * .5 + Math.sin(t / 317 + i) * .35 + Math.sin(t / 61 + i * 5) * .15);
}

function render(t) {
  const c = $('#game-canvas'), g = c.getContext('2d');
  const { x, y, z } = Game.cam;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = '#120b08'; g.fillRect(0, 0, c.width, c.height);
  const ox = Math.round(c.width / 2 - x * z), oy = Math.round(c.height / 2 - y * z);
  g.setTransform(z, 0, 0, z, ox, oy);
  g.imageSmoothingEnabled = false;

  const now = new Date();
  // área visível do mundo: só se desenha o que aparece na tela
  const view = { x0: x - c.width / z / 2, x1: x + c.width / z / 2, y0: y - c.height / z / 2, y1: y + c.height / z / 2 };
  g.drawImage(worldBg.canvas, worldBg.x, worldBg.y);
  drawWindows(g, t, now.getHours(), view);

  // ordenação por profundidade: móveis e personagens pelo y da base
  const items = Game.furniture.filter(f => f.x < view.x1 && f.x + f.img.width > view.x0 && f.y < view.y1 && f.y + f.img.height > view.y0).map(f => ({
    base: f.base,
    draw: () => {
      g.drawImage(f.img, f.x, f.y);
      if (f.fire) g.drawImage(fireBuf.canvas, 4, 4, 40, 36, 231, 77, 50, 40); // fogo na lareira
    }
  }));
  for (const p of Game.players) {
    if (p.hidden) continue;
    items.push({
      base: p.seat ? 262 : p.y,
      draw: () => {
        if (p.seat) return void drawModel(g, p.model, 'norte', null, p.x, 281, SPR_SCALE);
        g.fillStyle = 'rgba(10,3,0,.32)';
        g.beginPath(); g.ellipse(p.x, p.y, 12, 4, 0, 0, 7); g.fill();
        drawModel(g, p.model, p.dir, p.moving ? Math.floor(p.walk) % 4 : null, p.x, p.y + 1, SPR_SCALE);
      }
    });
  }
  items.push({ base: 276, draw: () => drawCat(g, t) });
  items.sort((a, b) => a.base - b.base).forEach(it => it.draw());

  drawClock(g, now);
  drawLighting(g, t, now.getHours(), view);

  // partículas e efeitos luminosos, por cima da sombra
  for (const p of Game.particles) {
    const k = p.life / p.max, a = Math.sin(k * Math.PI);
    if (p.kind === 'ember') { g.fillStyle = `rgba(255,${Math.round(200 - k * 140)},70,${a})`; g.fillRect(p.x, p.y, 2, 2); }
    else if (p.kind === 'dust') { g.fillStyle = `rgba(255,225,165,${a * .4})`; g.fillRect(p.x, p.y, 1.5, 1.5); }
    else { g.fillStyle = `rgba(240,225,205,${a * .3})`; g.fillRect(p.x + Math.sin(p.life * 3) * 2, p.y, 3, 3); }
  }
  for (const h of Game.hearts) {
    g.globalAlpha = clamp(2 - h.life, 0, 1);
    drawHeart(g, Math.round(h.x - 3 + Math.sin(h.life * 4) * 3), Math.round(h.y), '#e2605a');
    g.globalAlpha = 1;
  }

  // indicações em coordenadas de tela (texto nítido)
  g.setTransform(1, 0, 0, 1, 0, 0);
  drawLabels(g, ox, oy, z, t);
  Bubbles.place(ox, oy, z);                     // balões de conversa (DOM) seguem os personagens
}

// <--- [JS-08.4] Camada de luz e sombra (drawLighting) --->
/* Camada de luz: escurece levemente a sala e "fura" a sombra onde há fontes de luz. */
/* A camada de luz cobre a casa inteira (em meia resolução). Cada cômodo tem a sua cor de ambiente
   (a da sala é a de sempre) e cada luz só clareia dentro do próprio cômodo. */
function ambientOf(room, hour) {
  const a = room.theme.ambient;
  if (a && a.outdoor) return hour < 6 || hour >= 19 ? '#5d6486' : hour >= 17 ? '#a58a8c' : '#d2cbbb';   // varanda: segue a hora
  return a || '#9d8070';
}
function drawLighting(g, t, hour, view) {
  if (!Game.light) { Game.light = makeCanvas(Math.ceil(WB.w / 2), Math.ceil(WB.h / 2)); Game.lctx = Game.light.getContext('2d'); }
  const l = Game.lctx;
  l.setTransform(.5, 0, 0, .5, -WB.x * .5, -WB.y * .5);
  l.globalCompositeOperation = 'source-over';
  for (const room of World.list()) { l.fillStyle = ambientOf(room, hour); l.fillRect(room.x, room.y, room.w, room.h); }
  l.globalCompositeOperation = 'lighter';
  const seen = LIGHTS.map(s => s.x + s.r > view.x0 && s.x - s.r < view.x1 && s.y + s.r > view.y0 && s.y - s.r < view.y1);
  const clipTo = (ctx, c) => { ctx.save(); ctx.beginPath(); ctx.rect(c.x, c.y, c.w, c.h); ctx.clip(); };
  LIGHTS.forEach((s, i) => {
    if (!seen[i]) return;
    const f = flickerOf(s, t, i), r = s.r * f;
    const gr = l.createRadialGradient(s.x, s.y, 0, s.x, s.y, r);
    gr.addColorStop(0, `rgba(${s.color},${.75 * s.a * f})`);
    gr.addColorStop(.5, `rgba(${s.color},${.3 * s.a * f})`);
    gr.addColorStop(1, `rgba(${s.color},0)`);
    clipTo(l, s.clip);
    l.fillStyle = gr; l.fillRect(s.x - r, s.y - r, r * 2, r * 2);
    l.restore();
  });
  g.save();
  g.imageSmoothingEnabled = true;
  g.globalCompositeOperation = 'multiply';
  g.drawImage(Game.light, WB.x, WB.y, WB.w, WB.h);
  g.globalCompositeOperation = 'lighter';
  LIGHTS.forEach((s, i) => {
    if (!seen[i]) return;
    const f = flickerOf(s, t, i), r = s.r * .55 * f;
    const gr = g.createRadialGradient(s.x, s.y, 0, s.x, s.y, r);
    gr.addColorStop(0, `rgba(${s.color},${.13 * s.a * f})`);
    gr.addColorStop(1, `rgba(${s.color},0)`);
    clipTo(g, s.clip);
    g.fillStyle = gr; g.fillRect(s.x - r, s.y - r, r * 2, r * 2);
    g.restore();
  });
  g.restore();
}

// <--- [JS-08.5] Rótulos e indicações na tela (drawLabels) --->
function drawLabels(g, ox, oy, z, t) {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const cw = g.canvas.width;
  let lastBox = null;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  Game.players.forEach((p, i) => {
    if (p.hidden) return;
    const sx = ox + p.x * z, sy = oy + (p.seat ? 202 : p.y - 74) * z;
    g.font = `600 ${12 * dpr}px Georgia, serif`;
    g.fillStyle = 'rgba(20,8,3,.75)';
    g.fillText(p.cfg.name, sx + dpr, sy + dpr);
    g.fillStyle = i ? '#f3b7ae' : '#f0c069';
    g.fillText(p.cfg.name, sx, sy);
    if (!p.target || Mural.isOpen) return;
    const touch = document.body.classList.contains('touch');
    const text = touch ? 'Toque em E para interagir'
      : Game.mode === 'online' ? 'Pressione E ou Enter para interagir' : `Pressione ${i ? 'Enter' : 'E'} para interagir`;
    g.font = `italic ${14 * dpr}px Georgia, serif`;
    const w = g.measureText(text).width + 22 * dpr, h = 27 * dpr;
    const bx = clamp(sx - w / 2, 4, cw - w - 4);
    let by = sy - 38 * dpr + Math.sin(t / 400) * 2 * dpr;
    if (lastBox && Math.abs(lastBox.y - by) < h && bx < lastBox.x + lastBox.w && bx + w > lastBox.x) by = lastBox.y - h - 4;
    by = Math.max(4, by);
    lastBox = { x: bx, y: by, w };
    g.fillStyle = '#e9d7b0'; g.strokeStyle = '#2b1a12'; g.lineWidth = 2 * dpr;
    g.fillRect(bx, by, w, h); g.strokeRect(bx, by, w, h);
    g.fillStyle = '#3d2718';
    g.fillText(text, bx + w / 2, by + h / 2);
  });
}
/* <------ FIM [JS-08] RENDERIZAÇÃO, LUZ, FOGO E PARTÍCULAS ------> */

/* <------------------------------------------------------------------------>
   [JS-09] MURAL DE SONHOS
   O que faz: O mural de bilhetes (sonhos) dividido em categorias: abrir e
              fechar, desenhar os bilhetes, criar, editar, concluir e excluir,
              e salvar (no aparelho ou no chalé online).
   Para alterar: Categorias em CATEGORIES; aparência dos bilhetes em
                 Mural.noteEl; formulário em Mural.openLetter e Mural.submit.
   <------------------------------------------------------------------------> */
// <--- [JS-09.1] Categorias (CATEGORIES) --->
const CATEGORIES = [
  { id: 'curto', name: 'CURTO PRAZO', desc: 'coisas pra realizar em breve', tint: 'rgba(93,110,48,.42)', note: '#ece2ad', pin: '#5d7a3a',
    icon: '<path d="M12 21V11M12 13C12 8 8 6 4 6c0 5 3 8 8 7zM12 10c0-5 3-7 8-7 0 5-3 8-8 7z"/>' },
  { id: 'medio', name: 'MÉDIO PRAZO', desc: 'conquistas dos próximos meses ou anos', tint: 'rgba(166,82,28,.42)', note: '#edcfa8', pin: '#c77428',
    icon: '<path d="M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6"/>' },
  { id: 'longo', name: 'LONGO PRAZO', desc: 'os grandes sonhos do nosso futuro', tint: 'rgba(110,40,48,.45)', note: '#e8c4b8', pin: '#9d3b25',
    icon: '<path d="M12 3l2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.400 9.400l6-.8z"/>' }
];

// <--- [JS-09.2] Dados e salvamento (Mural.load, Mural.save) --->
const Mural = {
  isOpen: false,
  dreams: [],
  editing: null,   // id do sonho em edição (null = novo)
  deleting: null,

  load() {
    if (Game.mode === 'online') { this.dreams = Online.dreams; Online.refreshDreams(); return; }
    this.dreams = cleanDreams(Store.get(KEYS.dreams, []));
  },
  /* changed: sonho criado/alterado; removedId: sonho excluído */
  save(changed, removedId) {
    if (Game.mode === 'online') {
      Online.dreams = this.dreams;
      const job = removedId ? Online.delDream(removedId) : Online.putDream(changed);
      job.catch(e => { console.warn(e); say(['Não consegui salvar no chalé online. Confira a internet.']); Online.refreshDreams(); });
      return;
    }
    if (!Store.set(KEYS.dreams, this.dreams))
      alert('O navegador não deixou salvar os sonhos. Verifique se não está em modo anônimo ou sem espaço.');
  },

  // <--- [JS-09.3] Abrir e fechar o mural --->
  open() {
    this.isOpen = true;
    Input.reset();
    this.load();
    this.render();
    const el = $('#mural');
    el.classList.add('open'); el.setAttribute('aria-hidden', 'false');
  },
  close() {
    this.isOpen = false;
    this.closeLetter(); this.closeConfirm();
    const el = $('#mural');
    el.classList.remove('open'); el.setAttribute('aria-hidden', 'true');
    document.activeElement?.blur();
  },
  authorName(a) {
    const [p1, p2] = Game.players;
    return a === 'p1' ? p1.cfg.name : a === 'p2' ? p2.cfg.name : `${p1.cfg.name} & ${p2.cfg.name}`;
  },

  // <--- [JS-09.4] Desenhar o mural e os bilhetes (render, noteEl) --->
  render(popId) {
    const wrap = $('#board-columns');
    wrap.textContent = '';
    for (const cat of CATEGORIES) {
      const col = document.createElement('section');
      col.className = 'col';
      col.style.setProperty('--tint', cat.tint);
      col.innerHTML = `
        <div class="col-head">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${cat.icon}</svg>
          <h3>${cat.name}</h3><p>${cat.desc}</p>
        </div>
        <button class="col-add" data-action="add" data-cat="${cat.id}">+ fixar um novo sonho</button>
        <div class="notes"></div>`;
      const notes = col.querySelector('.notes');
      const items = this.dreams.filter(d => d.cat === cat.id).sort((a, b) => (a.done - b.done) || (b.created - a.created));
      if (!items.length) notes.innerHTML = '<p class="empty">Ainda não tem nenhum papel aqui.<br>Que tal o primeiro?</p>';
      items.forEach((d, i) => notes.appendChild(this.noteEl(d, cat, i, d.id === popId)));
      wrap.appendChild(col);
    }
    const n = this.dreams.length, done = this.dreams.filter(d => d.done).length;
    $('#board-count').textContent = n
      ? `${n} ${n === 1 ? 'sonho' : 'sonhos'} · ${done} ${done === 1 ? 'realizado' : 'realizados'}`
      : 'o mural está esperando o nosso primeiro sonho';
  },
  noteEl(d, cat, i, pop) {
    const el = document.createElement('article');
    el.className = 'note' + (d.done ? ' done' : '') + (pop ? ' pop' : '');
    el.style.setProperty('--note', cat.note);
    el.style.setProperty('--tilt', [-1.6, 1.2, -.7, 1.8][i % 4] + 'deg');
    const add = (tag, cls, text) => {
      const e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text != null) e.textContent = text;   // textContent: o texto digitado nunca vira HTML
      el.appendChild(e); return e;
    };
    add('i', 'pin').style.setProperty('--pin', cat.pin);
    if (d.done) add('span', 'seal', '♥').title = 'Sonho realizado';
    add('h4', '', d.title);
    if (d.desc) add('p', 'desc', d.desc);
    let meta = `— ${this.authorName(d.author)}`;
    if (d.date) meta += ` · para ${d.date.split('-').reverse().join('/')}`;
    if (d.done && d.doneAt) meta += ` · realizado em ${new Date(d.doneAt).toLocaleDateString('pt-BR')}`;
    add('p', 'meta', meta);
    const actions = add('div', 'note-actions');
    [['toggle', d.done ? '↺ reabrir' : '♡ realizamos'], ['edit', '✎ editar'], ['delete', '✕ excluir']].forEach(([a, label]) => {
      const b = document.createElement('button');
      b.type = 'button'; b.dataset.action = a; b.dataset.id = d.id; b.textContent = label;
      actions.appendChild(b);
    });
    return el;
  },

  // <--- [JS-09.5] Ações e formulário do bilhete (handle, openLetter, submit) --->
  handle(action, id, cat) {
    const d = this.dreams.find(x => x.id === id);
    if (action === 'add') return this.openLetter(null, cat);
    if (!d) return;
    if (action === 'edit') return this.openLetter(d);
    if (action === 'delete') {
      this.deleting = id;
      $('#confirm-text').textContent = `"${d.title}" vai sair do mural para sempre.`;
      return $('#confirm').classList.add('open');
    }
    if (action === 'toggle') {
      d.done = !d.done;
      d.doneAt = d.done ? Date.now() : null;
      this.save(d); this.render();
    }
  },
  openLetter(dream, cat) {
    this.editing = dream ? dream.id : null;
    $('#letter-title').textContent = dream ? 'Reescrevendo um sonho' : 'Um novo sonho';
    $('#f-title').value = dream ? dream.title : '';
    $('#f-desc').value = dream ? dream.desc || '' : '';
    $('#f-date').value = dream ? dream.date || '' : '';
    $('#f-error').textContent = '';
    const fill = (sel, opts, value) => {
      sel.textContent = '';
      opts.forEach(([v, label]) => sel.add(new Option(label, v, false, v === value)));
    };
    fill($('#f-author'), [['both', 'Nós dois'], ['p1', this.authorName('p1')], ['p2', this.authorName('p2')]], dream ? dream.author : 'both');
    fill($('#f-cat'), CATEGORIES.map(c => [c.id, c.name.charAt(0) + c.name.slice(1).toLowerCase()]), dream ? dream.cat : cat);
    $('#letter').classList.add('open');
    setTimeout(() => $('#f-title').focus(), 80);
  },
  closeLetter() { $('#letter').classList.remove('open'); this.editing = null; },
  closeConfirm() { $('#confirm').classList.remove('open'); this.deleting = null; },
  submit() {
    const title = $('#f-title').value.trim();
    if (!title) { $('#f-error').textContent = 'Todo sonho precisa de um título.'; $('#f-title').focus(); return; }
    const data = { title, desc: $('#f-desc').value.trim(), author: $('#f-author').value, cat: $('#f-cat').value, date: $('#f-date').value };
    let id = this.editing;
    let dream = this.dreams.find(x => x.id === id);
    if (dream) Object.assign(dream, data);
    else { id = uid(); dream = { id, ...data, done: false, doneAt: null, created: Date.now() }; this.dreams.push(dream); }
    this.save(dream);
    this.closeLetter();
    this.render(id);
  },
  confirmDelete() {
    const id = this.deleting;
    this.dreams = this.dreams.filter(x => x.id !== id);
    this.save(null, id);
    this.closeConfirm();
    this.render();
  }
};
/* <------ FIM [JS-09] MURAL DE SONHOS ------> */

/* <------------------------------------------------------------------------>
   [JS-10] SOM AMBIENTE
   O que faz: Sons gerados por código (Web Audio): estalos da lareira e chuva,
              com liga/desliga e volume lembrados no aparelho.
   Para alterar: Volumes e timbres em Sound (apply, update, channel).
   <------------------------------------------------------------------------> */
// <--- [JS-10.1] Configuração e início do áudio (Sound.init, Sound.ensure) --->
const Sound = {
  ctx: null, fire: null, rain: null, crackleTimer: 0,
  cfg: { fire: false, rain: false, volFire: 50, volRain: 35 },

  init() {
    const s = Store.get(KEYS.sound, null);
    // começa sempre desligado; só os volumes são lembrados
    if (s) { this.cfg.volFire = clamp(+s.volFire || 0, 0, 100); this.cfg.volRain = clamp(+s.volRain || 0, 0, 100); }
    $('#vol-fire').value = this.cfg.volFire; $('#vol-rain').value = this.cfg.volRain;
  },
  ensure() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      if (!this.ctx) {
        this.ctx = new AC();
        const len = this.ctx.sampleRate * 3;
        this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = this.noise.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        this.fire = this.channel('lowpass', 260);
        this.rain = this.channel('lowpass', 1900);
      }
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return true;
    } catch { return false; }
  },

  // <--- [JS-10.2] Canais de som, volumes e estalos (channel, apply, update) --->
  channel(type, freq) {
    const src = this.ctx.createBufferSource(), filter = this.ctx.createBiquadFilter(), gain = this.ctx.createGain();
    src.buffer = this.noise; src.loop = true;
    filter.type = type; filter.frequency.value = freq;
    gain.gain.value = 0;
    src.connect(filter).connect(gain).connect(this.ctx.destination);
    src.start();
    return gain;
  },
  apply(active) {
    Store.set(KEYS.sound, this.cfg);
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.fire.gain.setTargetAtTime(active && this.cfg.fire ? this.cfg.volFire / 100 * .22 : 0, t, .3);
    this.rain.gain.setTargetAtTime(active && this.cfg.rain ? this.cfg.volRain / 100 * .14 : 0, t, .3);
  },
  update(dt) {
    if (!this.ctx || !this.cfg.fire || currentScreen !== 'game') return;
    this.crackleTimer -= dt;
    if (this.crackleTimer > 0) return;
    this.crackleTimer = rand(.06, .5);
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
    src.buffer = this.noise;
    f.type = 'bandpass'; f.frequency.value = rand(900, 3800);
    g.gain.setValueAtTime(this.cfg.volFire / 100 * rand(.08, .4) + .0001, t);
    g.gain.exponentialRampToValueAtTime(.0001, t + rand(.02, .07));
    src.connect(f).connect(g).connect(this.ctx.destination);
    src.start(t, rand(0, 2), .09);
    src.onended = () => { src.disconnect(); f.disconnect(); g.disconnect(); };
  }
};
/* <------ FIM [JS-10] SOM AMBIENTE ------> */

/* <------------------------------------------------------------------------>
   [JS-11] MODO ONLINE (SUPABASE): CANAL, POSIÇÃO E PRESENÇA
   O que faz: Conecta os dois aparelhos pelo Supabase: funções do banco
              (chale_*) guardam personagens e sonhos, e um canal em tempo real
              por chalé repassa posição, presença e avisos de mudança. O jogo
              continua estático (GitHub Pages).
   Para alterar: Endereço e chave pública do Supabase em ONLINE_CFG (a chave
                 anon é feita para ficar no navegador); frequência de envio da
                 posição em Online.send; entrar e sair da sala em Online.start
                 e Online.leave.
   <------------------------------------------------------------------------> */
// <--- [JS-11.1] Configuração do Supabase (ONLINE_CFG) --->
const ONLINE_CFG = {
  url: 'https://qkrualcoxnugeycnbnsc.supabase.co',
  key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFrcnVhbGNveG51Z2V5Y25ibnNjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0MzU4MzcsImV4cCI6MjExMzAxMTgzN30.2c8FWoKJALZYzs04vty8YT0VhP8aJ4P6RWCi1rMcobY'
};
const CODE_RE = /^[a-f0-9]{18}$/;

// <--- [JS-11.2] Estado e acesso ao Supabase (backend, rpc, session, link) --->
const Online = {
  code: null,          // código do chalé atual
  slot: 0,             // qual personagem este aparelho controla (0 ou 1)
  chars: null,
  dreams: [],
  client: null, ch: null, live: false, at: 0,
  partnerHere: false, sameSlot: false,
  remote: null,        // último estado recebido do outro jogador
  lastSent: 0, lastPacket: '',

  backend() {
    if (window.CHALE_BACKEND) return window.CHALE_BACKEND;      // usado só nos testes automáticos
    if (!this.client) {
      if (!window.supabase) throw new Error('A biblioteca do Supabase não carregou (arquivo supabase.js).');
      this.client = window.supabase.createClient(ONLINE_CFG.url, ONLINE_CFG.key, { auth: { persistSession: false } });
    }
    return this.client;
  },
  async rpc(fn, args) {
    const { data, error } = await this.backend().rpc(fn, args);
    if (error) throw new Error(error.message || 'falha de conexão');
    return data;
  },
  session() {
    const s = Store.get(KEYS.online, null);
    return s && CODE_RE.test(s.code) && (s.slot === 0 || s.slot === 1) ? s : null;
  },
  link(code = this.code) { return location.origin + location.pathname + '#chale=' + code; },

  // <--- [JS-11.3] Criar, carregar e salvar o chalé (chale_create, chale_get...) --->
  async create(chars) {
    const code = await this.rpc('chale_create', { p_chars: chars.map(c => ({ name: c.name, model: c.model })) });
    if (!CODE_RE.test(code)) throw new Error('resposta inesperada do servidor');
    return code;
  },
  async fetch(code) {
    const data = await this.rpc('chale_get', { p_code: code });
    const chars = sanitizeChars(data && data.chars);
    if (!chars) throw new Error('chalé com dados inválidos');
    this.chars = chars;
    this.dreams = cleanDreams(data.dreams);
    return data;
  },
  async refreshDreams() {
    try {
      await this.fetch(this.code);
      if (Game.mode !== 'online') return;
      Mural.dreams = this.dreams;
      if (Mural.isOpen) Mural.render();
    } catch (e) { console.warn(e); }
  },
  async saveChars(chars) {
    await this.rpc('chale_save_chars', { p_code: this.code, p_chars: chars.map(c => ({ name: c.name, model: c.model })) });
    this.chars = chars;
    this.notify('chars');
  },
  async putDream(d) { await this.rpc('chale_put_dream', { p_code: this.code, p_dream: d }); this.notify('dreams'); },
  async delDream(id) { await this.rpc('chale_del_dream', { p_code: this.code, p_id: id }); this.notify('dreams'); },

  // <--- [JS-11.4] Entrar no chalé e abrir o canal (start, connect) --->
  /* Entra no chalé: personagens do servidor, canal em tempo real e tela do jogo */
  start(code, slot) {
    this.code = code; this.slot = slot;
    Store.set(KEYS.online, { code, slot });
    Game.mode = 'online'; Game.me = slot;
    Game.setCharacters(this.chars);
    Mural.dreams = this.dreams;
    SEATS.forEach(s => s.taken = null);
    this.partnerHere = false; this.remote = null; this.lastPacket = '';
    document.body.classList.add('online');
    this.connect();
    Comms.start(code);
    updateOnlineHud();
    showScreen('game');
  },
  connect() {
    this.disconnect();
    const be = this.backend();
    const ch = be.channel('chale-' + this.code, {
      config: { broadcast: { self: false }, presence: { key: 'p' + this.slot + '-' + uid() } }
    });
    ch.on('broadcast', { event: 'pos' }, ({ payload }) => this.onPos(payload))
      .on('broadcast', { event: 'dreams' }, () => this.refreshDreams())
      .on('broadcast', { event: 'chars' }, () => this.onChars())
      .on('broadcast', { event: 'heart' }, ({ payload }) => { if (payload && Number.isFinite(payload.x)) Game.hearts.push({ x: payload.x, y: payload.y, life: 0 }); })
      .on('broadcast', { event: 'chat' }, ({ payload }) => Chat.onRemote(payload))
      .on('broadcast', { event: 'rtc' }, ({ payload }) => Voice.onSignal(payload))
      .on('presence', { event: 'sync' }, () => this.onPresence())
      .subscribe((status) => {
        if (this.ch !== ch) return;
        this.live = status === 'SUBSCRIBED';
        if (status === 'SUBSCRIBED') { this.at = Date.now(); this.track(); this.lastPacket = ''; }
        else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') say(['A conexão com o chalé online caiu. Tentando de novo...']);
      });
    this.ch = ch;
  },

  // <--- [JS-11.5] Presença e saída (track, disconnect, leave, onPresence) --->
  /* anuncia presença: personagem + estado da voz (quem está na voz e se o microfone está ligado) */
  track() {
    if (this.ch && this.live) this.ch.track({ slot: this.slot, at: this.at, ...Voice.meta() });
  },
  disconnect() {
    if (!this.ch) return;
    const ch = this.ch;
    this.ch = null; this.live = false;
    try { this.backend().removeChannel(ch); } catch (e) { console.warn(e); }
  },
  leave() {
    Comms.stop();
    this.disconnect();
    this.partnerHere = false;
    Game.mode = 'local';
    document.body.classList.remove('online');
    updateOnlineHud();
  },
  notify(event, payload = {}) {
    if (this.ch) this.ch.send({ type: 'broadcast', event, payload });
  },
  onPresence() {
    const metas = Object.values(this.ch.presenceState()).flat();
    const was = this.partnerHere;
    const other = Game.players[1 - this.slot];
    this.partnerHere = metas.some(m => m.slot === 1 - this.slot);
    // dois aparelhos escolheram o mesmo personagem
    this.sameSlot = metas.filter(m => m.slot === this.slot).length > 1;
    if (this.partnerHere && !was) { say([`${other.cfg.name} chegou no chalé ♥`]); this.lastPacket = ''; }
    if (!this.partnerHere && was) { say([`${other.cfg.name} saiu do chalé.`]); this.freeRemoteSeat(); this.remote = null; }
    updateOnlineHud();
    Comms.onPresence(metas, was);
  },

  // <--- [JS-11.6] Avisos de mudança e posição recebida (onChars, onPos) --->
  async onChars() {
    try {
      await this.fetch(this.code);
      Game.players.forEach((p, i) => { p.cfg = { ...this.chars[i] }; p.model = MODELS[this.chars[i].model]; });
      setNames(this.chars);
      updateOnlineHud();
    } catch (e) { console.warn(e); }
  },
  onPos(m) {
    if (!m || m.s !== 1 - this.slot || !Number.isFinite(m.x) || !Number.isFinite(m.y) || !DIR8.includes(m.d)) return;
    this.remote = { x: clamp(m.x, WB.x, WB.x + WB.w), y: clamp(m.y, WB.y, WB.y + WB.h), d: m.d, m: !!m.m, seat: m.seat === 0 || m.seat === 1 ? m.seat : -1 };
  },

  // <--- [JS-11.7] Enviar e mostrar a posição do outro jogador (send, updateRemote) --->
  /* manda a minha posição só quando muda (no máximo ~9x por segundo) e um "estou aqui" a cada 2 s */
  send(p, dt) {
    if (!this.ch) return;
    this.lastSent += dt;
    const seat = p.seat ? SEATS.indexOf(p.seat) : -1;
    const pkt = { s: this.slot, x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10, d: p.dir, m: p.moving ? 1 : 0, seat };
    const key = JSON.stringify(pkt);
    if ((key !== this.lastPacket && this.lastSent >= .11) || this.lastSent >= 2) {
      this.ch.send({ type: 'broadcast', event: 'pos', payload: pkt });
      this.lastPacket = key; this.lastSent = 0;
    }
  },
  /* aplica no personagem do outro o último estado recebido, com movimento suave */
  updateRemote(p, dt) {
    p.target = null;
    p.hidden = !this.partnerHere || !this.remote;
    if (p.hidden) return;
    const r = this.remote;
    if (r.seat >= 0) {
      const seat = SEATS[r.seat];
      if (p.seat !== seat) {
        this.freeRemoteSeat();
        if (seat.taken && seat.taken !== p) return;      // lugar ocupado aqui: espera o próximo pacote
        seat.taken = p; p.seat = seat; p.x = seat.x; p.y = 268; p.dir = 'norte'; p.moving = false;
        if (SEATS.every(s => s.taken)) { Game.hearts.push({ x: 256, y: 224, life: 0 }); say(['Os dois no sofá, olhando o fogo. Não falta nada.']); }
      }
      return;
    }
    if (p.seat) this.freeRemoteSeat();
    const dist = Math.hypot(r.x - p.x, r.y - p.y);
    if (dist > 80) { p.x = r.x; p.y = r.y; }
    else { const k = 1 - Math.exp(-14 * dt); p.x = lerp(p.x, r.x, k); p.y = lerp(p.y, r.y, k); }
    p.dir = r.d;
    p.moving = r.m || dist > 1.5;
    p.walk = p.moving ? p.walk + dt * 8 : 0;
  },
  freeRemoteSeat() {
    const p = Game.players[1 - this.slot];
    if (p && p.seat) { p.seat.taken = null; p.seat = null; }
  }
};
/* <------ FIM [JS-11] MODO ONLINE (SUPABASE): CANAL, POSIÇÃO E PRESENÇA ------> */

/* <------------------------------------------------------------------------>
   [JS-12] CONVERSA: TEXTO (BALÕES SOBRE OS PERSONAGENS)
   O que faz: Chat de texto entre os dois jogadores da sala. A mensagem NÃO vai
              para uma lista: aparece num balão logo acima do personagem de
              quem falou, acompanha o personagem enquanto ele anda e some
              sozinha depois de alguns segundos. Usa o canal em tempo real do
              chalé (evento "chat"); só quem está na mesma sala recebe. O
              áudio da voz NÃO passa pelo Supabase: vai direto de um aparelho
              ao outro (WebRTC).
   Para alterar: Tamanho máximo da mensagem (CHAT_MAX); tempo que o balão fica
                 na tela (Bubbles.ttl); quantos balões ficam empilhados
                 (BUBBLE_MAX); a aparência fica no CSS-11.4; limpeza e
                 validação em cleanChatText e cleanChatMsg.
   <------------------------------------------------------------------------> */
// <--- [JS-12.1] Limites e limpeza das mensagens (CHAT_MAX, cleanChatText, cleanChatMsg) --->
const CHAT_MAX = 160, BUBBLE_MAX = 3;
const nameOf = (s) => (Game.players[s] && Game.players[s].cfg.name) || (Online.chars && Online.chars[s] && Online.chars[s].name) || 'Alguém';

/* texto seguro: sem caracteres de controle nem marcas que invertem a direção do texto */
function cleanChatText(v) {
  if (typeof v !== 'string') return '';
  return v.replace(/[\u0000-\u001f\u007f-\u009f​‎‏‪-‮⁦-⁩﻿]/g, ' ')
    .replace(/\s+/g, ' ').trim().slice(0, CHAT_MAX);
}
/* mensagem recebida: id próprio, jogador (0 ou 1) e texto limpo; qualquer outra coisa é descartada */
function cleanChatMsg(m) {
  if (!m || typeof m !== 'object') return null;
  if (typeof m.id !== 'string' || !/^[a-z0-9]{6,24}$/.test(m.id)) return null;
  if (m.s !== 0 && m.s !== 1) return null;
  const x = cleanChatText(m.x);
  if (!x) return null;
  return { id: m.id, s: m.s, x };
}

// <--- [JS-12.2] Enviar e receber mensagens (Chat.send, Chat.allow, Chat.onRemote) --->
const Chat = {
  isOpen: false, lastSend: 0, recent: [], seen: [],

  start() { Bubbles.clear(); },
  stop() { this.toggle(false); Bubbles.clear(); this.recent = []; this.seen = []; },

  /* envia: devolve 'ok', 'empty' (vazia) ou 'wait' (rápido demais) */
  send(raw) {
    const x = cleanChatText(raw);
    if (!x) return 'empty';
    const now = Date.now();
    if (now - this.lastSend < 450) return 'wait';
    this.lastSend = now;
    const m = { id: uid(), s: Online.slot, x };
    Bubbles.say(m.s, m.x);                           // aparece na hora, sem esperar a rede
    Online.notify('chat', { k: 'msg', ...m });
    return 'ok';
  },
  /* contra enchente: no máximo 12 recebimentos a cada 5 s */
  allow() {
    const now = performance.now();
    this.recent = this.recent.filter(t => now - t < 5000);
    if (this.recent.length >= 12) return false;
    this.recent.push(now);
    return true;
  },
  onRemote(p) {
    if (Game.mode !== 'online' || !p || typeof p !== 'object' || p.k !== 'msg' || !this.allow()) return;
    const m = cleanChatMsg(p);
    if (!m || m.s !== 1 - Online.slot || this.seen.includes(m.id)) return;
    this.seen.push(m.id);
    if (this.seen.length > 40) this.seen.shift();
    Bubbles.say(m.s, m.x);
  },

  // <--- [JS-12.3] Abrir/minimizar e ligação dos botões (Chat.toggle, Chat.bind, Chat.passArrows) --->
  toggle(force) {
    const open = typeof force === 'boolean' ? force : !this.isOpen;
    if (open === this.isOpen) return;
    this.isOpen = open;
    setPanel('#chat-panel', '#btn-chat', open);
    if (open) {
      Voice.panel(false);
      Input.reset();
      setTimeout(() => { if (this.isOpen) $('#chat-input').focus(); }, 60);
    }
  },
  bind() {
    const input = $('#chat-input'), count = $('#chat-count');
    $('#btn-chat').onclick = () => this.toggle();
    $('#btn-chat-min').onclick = () => this.toggle(false);
    $('#chat-form').onsubmit = (e) => {
      e.preventDefault();
      const r = this.send(input.value);
      if (r === 'ok') { input.value = ''; count.hidden = true; }
      else { input.classList.remove('shake'); void input.offsetWidth; input.classList.add('shake'); }
    };
    input.addEventListener('input', () => {
      const n = input.value.length;
      count.hidden = n < CHAT_MAX - 40;
      count.textContent = `${n}/${CHAT_MAX}`;
      count.classList.toggle('max', n >= CHAT_MAX);
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); this.toggle(false); }
    });
  },
  /* com o campo vazio, as setas continuam andando com o personagem enquanto a conversa está aberta */
  passArrows(e) {
    return e.target.id === 'chat-input' && Game.mode === 'online' && e.target.value === '' && /^Arrow/.test(e.code);
  }
};

// <--- [JS-12.4] Painel com animação (setPanel) --->
/* painel que abre/fecha com animação (fica no DOM; `inert` tira do foco quando fechado) */
function setPanel(sel, btn, open) {
  const p = $(sel);
  p.classList.toggle('open', open);
  p.inert = !open;
  p.setAttribute('aria-hidden', String(!open));
  $(btn).setAttribute('aria-expanded', String(open));
  if (!open && p.contains(document.activeElement)) document.activeElement.blur();
}

// <--- [JS-12.5] Balões: criar, empilhar e apagar (Bubbles.say, Bubbles.dismiss, Bubbles.drop) --->
/* Cada jogador tem uma pilha de balões (.bubble-stack) dentro de #bubbles. A mais nova fica
   embaixo, colada na cabeça do personagem; as antigas sobem. Sem sobreposição: é uma coluna. */
const Bubbles = {
  root: null, stacks: [null, null], lift: [0, 0], view: null,

  ttl(text) { return clamp(4000 + text.length * 25, 4000, 6000); },   // 4 a 6 s, mais tempo para texto longo
  host() { return this.root || (this.root = $('#bubbles')); },

  say(s, text) {
    let st = this.stacks[s];
    if (!st) {
      st = document.createElement('div');
      st.className = 'bubble-stack s' + s;
      st.style.visibility = 'hidden';                // só aparece depois de medido e posicionado
      this.host().appendChild(st);
      this.stacks[s] = st;
    }
    this.reflow(s, () => {
      const b = document.createElement('div');
      b.className = 'bubble';
      const who = document.createElement('span');
      who.className = 'sr'; who.textContent = nameOf(s) + ': ';
      b.append(who, document.createTextNode(text));  // sempre texto: nada vira HTML
      st.appendChild(b);
      b._t = setTimeout(() => this.dismiss(s, b), this.ttl(text));
      const live = [...st.children].filter(c => !c.classList.contains('out'));
      while (live.length > BUBBLE_MAX) this.dismiss(s, live.shift());
    });
  },
  dismiss(s, b) {
    if (b.classList.contains('out')) return;
    clearTimeout(b._t);
    b.classList.add('out');
    b._t = setTimeout(() => this.drop(s, b), 380);   // o tempo da animação .out no CSS
  },
  drop(s, b) {
    const st = this.stacks[s];
    if (!st || b.parentNode !== st) return;
    this.reflow(s, () => b.remove());
    if (!st.firstChild) { st.remove(); this.stacks[s] = null; }
  },
  clear() {
    this.stacks.forEach(st => { if (st) [...st.children].forEach(b => clearTimeout(b._t)); });
    if (this.host()) this.host().textContent = '';
    this.stacks = [null, null];
  },
  /* muda a pilha e faz os balões que ficaram deslizarem até o novo lugar (em vez de pularem) */
  reflow(s, change) {
    const st = this.stacks[s];
    const before = new Map([...st.children].map(c => [c, c.getBoundingClientRect().top]));
    change();
    if (!st.firstChild) return;
    this.layout(s);
    for (const c of st.children) {
      const was = before.get(c);
      if (was === undefined || !c.animate) continue;
      const d = was - c.getBoundingClientRect().top;
      if (Math.abs(d) > 1) c.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 200, easing: 'ease-out' });
    }
  },

  // <--- [JS-12.6] Balões: seguir o personagem na tela (Bubbles.place, Bubbles.layout) --->
  /* chamada no fim de cada quadro (render) com o mesmo enquadramento do canvas: câmera e zoom */
  place(ox, oy, z) {
    this.view = { ox, oy, z };
    for (let s = 0; s < 2; s++) {
      const st = this.stacks[s], p = Game.players[s];
      if (!st) continue;
      const goal = p && p.target && !Mural.isOpen ? 32 : 0;   // sobe para não cobrir o aviso "Pressione E…"
      this.lift[s] += (goal - this.lift[s]) * .25;
      if (Math.abs(goal - this.lift[s]) < .5) this.lift[s] = goal;
      this.layout(s);
    }
  },
  layout(s) {
    const st = this.stacks[s], v = this.view, p = Game.players[s];
    if (!st || !v) return;
    if (!p || p.hidden) { st.style.visibility = 'hidden'; return; }
    const dpr = Math.min(devicePixelRatio || 1, 2);
    // mesma conta do nome do personagem (drawLabels), convertida de pixels do canvas para pixels CSS
    const sx = (v.ox + p.x * v.z) / dpr;
    const sy = (v.oy + (p.seat ? 202 : p.y - 74) * v.z) / dpr - 12 - this.lift[s];
    const w = st.offsetWidth, h = st.offsetHeight, edge = 6;
    const cx = clamp(sx, w / 2 + edge, Math.max(w / 2 + edge, innerWidth - w / 2 - edge));
    // se quem falou está em outro cômodo (fora da tela), o balão fica colado na borda mais próxima
    const left = Math.round(cx - w / 2), top = clamp(Math.round(sy - h), 4, Math.max(4, innerHeight - h - 8));
    st.style.transform = `translate(${left}px, ${top}px)`;
    const m = Math.max(0, w / 2 - 14);
    const tail = Math.round(clamp(sx - cx, -m, m));  // a ponta do balão continua apontando para o personagem
    if (st._tail !== tail) { st._tail = tail; st.style.setProperty('--tail', tail + 'px'); }
    st.style.visibility = 'visible';
  }
};
/* <------ FIM [JS-12] CONVERSA: TEXTO (BALÕES SOBRE OS PERSONAGENS) ------> */

/* <------------------------------------------------------------------------>
   [JS-13] CONVERSA: VOZ (WEBRTC)
   O que faz: Chat de voz entre os dois: pede o microfone, conecta direto de
              aparelho a aparelho, mostra quem está falando, controla o volume
              e reconecta sozinho. O Supabase só ajuda a combinar a conexão
              (evento "rtc" e presença).
   Para alterar: Servidores STUN em ICE_SERVERS; avisos de erro do microfone
                 em micProblem; tempos de reconexão em Voice.recover e
                 Voice.watch; textos de status em Voice.statusText.
   <------------------------------------------------------------------------> */
// <--- [JS-13.1] Servidores e constantes (ICE_SERVERS, SILENCE, IS_IOS) --->
const ICE_SERVERS = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
const SILENCE = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
const IS_IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

// <--- [JS-13.2] Estado da voz (Voice) --->
const Voice = {
  joined: false, busy: false, open: false,
  hasMic: false, micOn: true, stream: null, track: null,
  pc: null, pcAt: 0, lostAt: 0, apartAt: 0, retryAt: 0, tries: 0,
  offerId: 0, lastOffer: 0, state: 'off',          // off | waiting | connecting | connected | reconnecting | failed
  remote: { voice: false, mic: false },
  out: null, ctx: null, ana: {}, speak: { me: false, you: false }, blocked: false,
  timer: 0, ticks: 0,
  volume: clamp(+Store.get('nossoChale.vozVolume', 100) || 0, 0, 100),

  isCaller() { return Online.slot === 0; },       // só o slot 0 faz a oferta: sem disputa nem conexão duplicada
  meta() { return { voice: this.joined, mic: this.joined && this.hasMic && this.micOn }; },
  both() { return this.joined && Online.partnerHere && this.remote.voice; },

  start() { this.ui(); },

  // <--- [JS-13.3] Entrar e sair da voz (join, leave) --->
  async join() {
    if (this.joined || this.busy) return;
    if (!window.RTCPeerConnection) { say(['Este navegador não consegue fazer chamada de voz.']); return; }
    const code = Online.code;
    this.busy = true; this.ui();
    this.prepareOutput();                          // destrava o som já no toque (regras de autoplay)
    let problem = '';
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw Object.assign(new Error('sem suporte'), { name: 'NotSupportedError' });
      }
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }, video: false
      });
      this.track = this.stream.getAudioTracks()[0] || null;
    } catch (e) { problem = micProblem(e); this.stream = this.track = null; }
    this.busy = false;
    if (Game.mode !== 'online' || Online.code !== code) { this.releaseMic(); this.closeOutput(); this.ui(); return; }  // saiu durante o pedido
    this.hasMic = !!this.track; this.micOn = this.hasMic;
    this.joined = true; this.state = 'waiting'; this.tries = 0; this.retryAt = 0; this.apartAt = 0;
    if (problem) say([problem]);
    if (this.stream) this.tap(this.stream, 'me');
    clearInterval(this.timer);
    this.timer = setInterval(() => this.tick(), 100);
    Online.track();
    this.ui();
    this.watch();
  },
  /* sai da voz (final = saindo do chalé: esquece também o estado do outro) */
  leave(final) {
    const was = this.joined;
    this.joined = false; this.busy = false;
    clearInterval(this.timer); this.timer = 0;
    this.closePc();
    this.releaseMic();
    this.closeOutput();
    this.hasMic = false; this.micOn = true; this.state = 'off'; this.tries = 0;
    this.speak = { me: false, you: false };
    if (final) this.remote = { voice: false, mic: false };
    if (was) { this.signal('bye'); Online.track(); }
    this.panel(false);
    this.ui();
  },
  releaseMic() {
    if (this.stream) this.stream.getTracks().forEach(t => t.stop());
    this.stream = this.track = null;
  },

  // <--- [JS-13.4] Microfone (toggleMic, retryMic) --->
  async toggleMic() {
    if (!this.joined) return;
    if (!this.hasMic) return this.retryMic();      // sem microfone: tenta pedir de novo
    this.micOn = !this.micOn;
    this.track.enabled = this.micOn;
    Online.track(); this.ui();
  },
  async retryMic() {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }, video: false });
      this.track = this.stream.getAudioTracks()[0];
      this.hasMic = true; this.micOn = true;
      this.tap(this.stream, 'me');
      if (this.pc) { const s = this.pc.getSenders()[0]; if (s) await s.replaceTrack(this.track); }
      Online.track(); this.ui();
    } catch (e) { say([micProblem(e)]); }
  },

  // <--- [JS-13.5] Saída de áudio, volume e indicador de quem fala --->
  prepareOutput() {
    if (!this.out) {
      const a = new Audio();
      a.autoplay = true; a.playsInline = true; a.style.display = 'none';
      document.body.appendChild(a);
      this.out = a;
    }
    this.out.volume = this.volume / 100;
    try { this.out.src = SILENCE; this.out.play().catch(() => {}); } catch { /* ok */ }
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      try { if (AC) this.ctx = new AC(); } catch { this.ctx = null; }
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  },
  closeOutput() {
    Object.keys(this.ana).forEach(k => this.untap(k));
    if (this.out) { this.out.pause(); this.out.srcObject = null; this.out.removeAttribute('src'); this.out.remove(); this.out = null; }
    if (this.ctx) { this.ctx.close().catch(() => {}); this.ctx = null; }
    this.blocked = false;
  },
  setVolume(v) {
    this.volume = clamp(+v || 0, 0, 100);
    if (this.out) this.out.volume = this.volume / 100;
    Store.set('nossoChale.vozVolume', this.volume);
  },
  tap(stream, key) {
    this.untap(key);
    if (!this.ctx) return;
    try {
      const src = this.ctx.createMediaStreamSource(stream);
      const an = this.ctx.createAnalyser();
      an.fftSize = 512;
      src.connect(an);                             // só mede: não vai para a caixa de som
      this.ana[key] = { src, an, buf: new Uint8Array(an.fftSize), until: 0 };
    } catch (e) { console.warn(e); }
  },
  untap(key) {
    const a = this.ana[key];
    if (!a) return;
    try { a.src.disconnect(); a.an.disconnect(); } catch { /* ok */ }
    delete this.ana[key];
    this.speak[key] = false;
  },
  levels() {
    const now = performance.now();
    let changed = false;
    for (const key of ['me', 'you']) {
      const a = this.ana[key];
      let on = false;
      if (a) {
        a.an.getByteTimeDomainData(a.buf);
        let sum = 0;
        for (let i = 0; i < a.buf.length; i++) { const d = (a.buf[i] - 128) / 128; sum += d * d; }
        if (Math.sqrt(sum / a.buf.length) > 0.02) a.until = now + 380;     // segura um pouco para não piscar
        on = now < a.until && (key === 'you' || this.micOn);
      }
      if (on !== this.speak[key]) { this.speak[key] = on; changed = true; }
    }
    if (changed) this.ui();
  },

  // <--- [JS-13.6] Presença e sinalização (onPresence, onSignal) --->
  onPresence(metas) {
    // se o outro aparelho caiu e voltou, a presença antiga pode demorar a expirar: vale a mais recente
    const o = metas.filter(m => m.slot === 1 - Online.slot).sort((a, b) => (b.at || 0) - (a.at || 0))[0];
    const was = this.remote.voice;
    this.remote = { voice: !!(o && o.voice === true), mic: !!(o && o.mic === true) };
    if (this.remote.voice && !was && !this.joined && Online.partnerHere) {
      $('#btn-voice').classList.add('invited');
      say([`${nameOf(1 - Online.slot)} entrou na voz. Toque em "voz" para conversar.`]);
    }
    if (!this.remote.voice || this.joined) $('#btn-voice').classList.remove('invited');
    this.ui();
    this.watch();                                  // se os dois já estão na voz, conecta sem esperar o relógio
  },
  signal(t, extra = {}) { Online.notify('rtc', { s: Online.slot, t, ...extra }); },
  onSignal(p) {
    if (!this.joined || !p || typeof p !== 'object' || p.s !== 1 - Online.slot) return;
    const okSdp = typeof p.sdp === 'string' && p.sdp.length < 24000 && p.sdp.startsWith('v=0');
    if (p.t === 'offer' && !this.isCaller() && okSdp && Number.isFinite(p.o)) this.answer(p.o, p.sdp);
    else if (p.t === 'answer' && this.isCaller() && okSdp && Number.isFinite(p.o)) this.accept(p.o, p.sdp);
    else if (p.t === 'need' && this.isCaller()) { if (!this.pc || performance.now() - this.pcAt > 4000) this.call(); }
    else if (p.t === 'bye') { this.remote = { voice: false, mic: false }; this.closePc(); this.ui(); }
  },

  // <--- [JS-13.7] Conexão WebRTC: um único RTCPeerConnection por sala --->
  newPc() {
    this.closePc();
    const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
    pc.ontrack = (e) => { if (this.pc === pc) this.attach(e); };
    pc.oniceconnectionstatechange = () => this.onIce(pc);
    this.pc = pc; this.pcAt = performance.now(); this.lostAt = 0;
    this.setState('connecting');
    return pc;
  },
  closePc() {
    const pc = this.pc;
    this.pc = null;
    if (pc) { pc.ontrack = pc.oniceconnectionstatechange = null; try { pc.close(); } catch { /* ok */ } }
    this.untap('you');
    if (this.out) this.out.srcObject = null;
    if (this.joined && this.state !== 'failed') this.setState('waiting');
  },
  /* espera os candidatos ICE (sem enviar um por um: o canal limita mensagens por segundo) */
  gathered(pc) {
    return new Promise((resolve) => {
      if (pc.iceGatheringState === 'complete') return resolve();
      const done = () => { clearTimeout(t); pc.removeEventListener('icegatheringstatechange', on); resolve(); };
      const on = () => { if (pc.iceGatheringState === 'complete') done(); };
      const t = setTimeout(done, 3000);
      pc.addEventListener('icegatheringstatechange', on);
    });
  },
  async call() {
    const pc = this.newPc();
    this.offerId = Math.max(Date.now(), this.offerId + 1);
    const id = this.offerId;
    try {
      pc.addTransceiver(this.track || 'audio', { direction: 'sendrecv', streams: this.stream ? [this.stream] : [] });
      await pc.setLocalDescription(await pc.createOffer());
      await this.gathered(pc);
      if (this.pc !== pc) return;
      this.signal('offer', { o: id, sdp: pc.localDescription.sdp });
    } catch (e) { console.warn(e); if (this.pc === pc) this.recover(); }
  },
  async answer(id, sdp) {
    if (id === this.lastOffer && this.pc) return;  // a mesma oferta chegando de novo: ignora
    this.lastOffer = id;
    const pc = this.newPc();
    try {
      await pc.setRemoteDescription({ type: 'offer', sdp });
      const t = pc.getTransceivers().find(x => x.receiver && x.receiver.track && x.receiver.track.kind === 'audio');
      if (!t) throw new Error('oferta sem áudio');
      t.direction = 'sendrecv';
      if (this.track) await t.sender.replaceTrack(this.track);
      await pc.setLocalDescription(await pc.createAnswer());
      await this.gathered(pc);
      if (this.pc !== pc) return;
      this.signal('answer', { o: id, sdp: pc.localDescription.sdp });
    } catch (e) { console.warn(e); if (this.pc === pc) this.recover(); }
  },
  async accept(id, sdp) {
    const pc = this.pc;
    if (!pc || id !== this.offerId || pc.signalingState !== 'have-local-offer') return;
    try { await pc.setRemoteDescription({ type: 'answer', sdp }); }
    catch (e) { console.warn(e); if (this.pc === pc) this.recover(); }
  },
  attach(e) {
    const stream = e.streams[0] || new MediaStream([e.track]);
    if (this.out) {
      this.out.removeAttribute('src');
      this.out.srcObject = stream;
      this.out.volume = this.volume / 100;
      this.out.play().then(() => { this.blocked = false; this.ui(); }).catch(() => { this.blocked = true; this.ui(); });
    }
    this.tap(stream, 'you');
  },
  onIce(pc) {
    if (pc !== this.pc) return;
    const s = pc.iceConnectionState;
    if (s === 'connected' || s === 'completed') {
      this.lostAt = 0; this.tries = 0; this.setState('connected');
      try {                                        // voz não precisa de muita banda
        const sender = pc.getSenders()[0];
        const prm = sender.getParameters();
        if (!prm.encodings || !prm.encodings.length) prm.encodings = [{}];
        prm.encodings[0].maxBitrate = 32000;
        sender.setParameters(prm).catch(() => {});
      } catch { /* ok */ }
    } else if (s === 'disconnected') { this.lostAt = this.lostAt || performance.now(); this.setState('reconnecting'); }
    else if (s === 'failed') this.recover();
  },
  /* reconexão automática: refaz a conexão com espera crescente (1 s, 2 s, 4 s... até 10 s) */
  recover() {
    if (!this.joined) return;
    this.tries++;
    this.closePc();
    if (this.tries > 6) { this.setState('failed'); say(['A voz não conectou. Toque em "voz" para tentar de novo.']); return; }
    this.retryAt = performance.now() + Math.min(1000 * 2 ** (this.tries - 1), 10000);
    this.setState('reconnecting');
  },
  retry() { this.tries = 0; this.retryAt = 0; this.state = 'waiting'; this.ui(); },
  setState(s) { if (this.state !== s) { this.state = s; this.ui(); } },

  /* relógio de cada 100 ms: níveis de áudio e (a cada 1 s) vigia da conexão */
  tick() {
    this.levels();
    if (++this.ticks % 10 === 0) this.watch();
  },
  watch() {
    if (!this.joined) return;
    const now = performance.now();
    if (!this.both()) {                            // o outro não está na voz (ou saiu): espera um pouco antes de derrubar
      this.apartAt = this.apartAt || now;
      if (this.pc && now - this.apartAt > 3500) this.closePc();
      return;
    }
    this.apartAt = 0;
    if (this.state === 'failed') return;
    if (this.pc) {
      if (this.state === 'reconnecting' && this.lostAt && now - this.lostAt > 4000) this.recover();
      else if (this.state === 'connecting' && now - this.pcAt > 15000) this.recover();
      return;
    }
    if (now < this.retryAt) return;
    if (this.isCaller()) this.call();
    else { this.signal('need'); this.retryAt = now + 4000; }   // quem só responde pede a oferta
  },

  // <--- [JS-13.8] Interface da voz (statusText, ui, panel, bind) --->
  statusText() {
    const other = nameOf(1 - Online.slot);
    if (this.busy) return 'Pedindo acesso ao microfone…';
    if (!this.joined) return this.remote.voice && Online.partnerHere ? `${other} já está na voz.` : 'Converse por voz direto com quem está no chalé. O navegador vai pedir o microfone.';
    if (!Online.partnerHere) return `Esperando ${other} chegar ao chalé…`;
    if (!this.remote.voice) return `Esperando ${other} entrar na voz…`;
    if (this.blocked) return 'Toque aqui para liberar o som.';
    const suffix = this.hasMic ? '' : ' Você só está ouvindo.';
    switch (this.state) {
      case 'connected': return 'Voz conectada.' + suffix;
      case 'reconnecting': return 'Reconectando a voz…';
      case 'failed': return 'Não consegui conectar a voz.';
      default: return 'Conectando a voz…' + suffix;
    }
  },
  ui() {
    const btn = $('#btn-voice'), mic = $('#btn-mic');
    const shown = this.joined ? (this.both() ? this.state : 'waiting') : 'off';
    btn.dataset.state = this.busy ? 'connecting' : shown;
    $('#voice-label').textContent = 'voz';
    mic.hidden = !this.joined;
    const live = this.joined && this.hasMic && this.micOn;
    mic.classList.toggle('muted', this.joined && this.hasMic && !this.micOn);
    mic.classList.toggle('nomic', this.joined && !this.hasMic);
    mic.classList.toggle('talking', this.speak.me && live);
    mic.setAttribute('aria-pressed', String(live));
    const label = !this.hasMic ? 'Sem microfone. Toque para tentar de novo' : this.micOn ? 'Silenciar microfone' : 'Ativar microfone';
    mic.setAttribute('aria-label', label); mic.title = label;

    const note = $('#comms-speaking');
    const youTalk = this.joined && this.speak.you;
    note.hidden = !youTalk;
    if (youTalk) note.querySelector('span').textContent = `${nameOf(1 - Online.slot)} falando`;

    $('#voice-status').textContent = this.statusText();
    $('#voice-status').style.cursor = this.blocked ? 'pointer' : '';
    document.querySelectorAll('.voice-who li').forEach(li => {
      const s = +li.dataset.s, mine = s === Online.slot;
      const inVoice = mine ? this.joined : this.remote.voice && Online.partnerHere;
      const micOn = mine ? live : this.remote.mic;
      const talking = inVoice && (mine ? this.speak.me && live : this.speak.you);
      li.classList.toggle('live', inVoice && micOn);
      li.classList.toggle('muted', inVoice && !micOn);
      li.classList.toggle('talking', !!talking);
      li.querySelector('.vname').textContent = nameOf(s) + (mine ? ' (você)' : '');
      li.querySelector('.vstate').textContent = !inVoice ? 'fora da voz' : talking ? 'falando' : micOn ? 'microfone ligado' : (mine && !this.hasMic) ? 'sem microfone' : 'silenciado';
    });
    const main = $('#btn-voice-toggle');
    main.disabled = this.busy;
    main.classList.toggle('leave', this.joined && this.state !== 'failed');
    main.textContent = this.busy ? 'Aguarde…' : !this.joined ? 'Entrar na voz' : this.state === 'failed' ? 'Tentar de novo' : 'Sair da voz';
    $('#voice-vol-row').hidden = IS_IOS;
    $('#voice-vol-note').hidden = !IS_IOS;
  },
  panel(open) {
    if (open === this.open) return;
    this.open = open;
    setPanel('#voice-panel', '#btn-voice', open);
    if (open) Chat.toggle(false);
  },

  bind() {
    $('#btn-voice').onclick = () => {
      $('#btn-voice').classList.remove('invited');
      if (!this.joined && !this.busy) { this.join(); this.panel(true); }
      else this.panel(!this.open);
    };
    $('#btn-voice-min').onclick = () => this.panel(false);
    $('#btn-mic').onclick = (e) => { this.toggleMic(); e.currentTarget.blur(); };
    $('#btn-voice-toggle').onclick = () => {
      if (!this.joined) this.join();
      else if (this.state === 'failed') this.retry();
      else this.leave();
    };
    $('#voice-status').onclick = () => { if (this.blocked && this.out) this.out.play().then(() => { this.blocked = false; this.ui(); }).catch(() => {}); };
    const vol = $('#voice-vol');
    vol.value = this.volume;
    vol.oninput = () => this.setVolume(vol.value);
    vol.onchange = () => vol.blur();
  }
};

// <--- [JS-13.9] Avisos de erro do microfone (micProblem) --->
function micProblem(e) {
  switch (e && e.name) {
    case 'NotAllowedError': case 'SecurityError': return 'Sem permissão para o microfone. Você só vai ouvir. Libere o microfone nas permissões do site e toque no microfone.';
    case 'NotFoundError': case 'OverconstrainedError': return 'Não achei um microfone neste aparelho. Você só vai ouvir.';
    case 'NotReadableError': case 'AbortError': return 'O microfone está ocupado por outro programa. Você só vai ouvir.';
    case 'NotSupportedError': return 'O microfone só funciona em página segura (https). Você só vai ouvir.';
    default: return 'Não consegui usar o microfone. Você só vai ouvir.';
  }
}
/* <------ FIM [JS-13] CONVERSA: VOZ (WEBRTC) ------> */

/* <------------------------------------------------------------------------>
   [JS-14] CONVERSA: LIGAÇÃO COM O CHALÉ ONLINE (COMMS)
   O que faz: Liga e desliga o chat e a voz junto com o chalé online: ao
              entrar, ao sair e quando a presença muda.
   Para alterar: Raramente: só se a conversa ou a voz precisar reagir a outros
                 eventos da sala (Comms.start, Comms.stop, Comms.onPresence).
   <------------------------------------------------------------------------> */
/* fachada: liga e desliga conversa + voz junto com o chalé online */
const Comms = {
  bind() { Chat.bind(); Voice.bind(); },
  start(code) {
    $('#comms').hidden = false;
    Chat.start();
    Voice.start();
  },
  stop() {
    Voice.leave(true);
    Chat.stop();
    $('#comms').hidden = true;
  },
  names() { Voice.ui(); },
  onPresence(metas, was) {
    Voice.onPresence(metas);
  }
};
/* <------ FIM [JS-14] CONVERSA: LIGAÇÃO COM O CHALÉ ONLINE (COMMS) ------> */

/* <------------------------------------------------------------------------>
   [JS-15] MODO ONLINE (CONTINUAÇÃO): HUD E TELA DO CONVITE
   O que faz: Mostra no topo do jogo quem está no chalé, a tela do link de
              convite com "Quem é você neste aparelho?", as mensagens de erro
              de conexão e a abertura do convite pelo link (#chale=código).
   Para alterar: Textos de status em updateOnlineHud; tela do convite em
                 OnlineScreen; mensagens de erro em withBusy.
   <------------------------------------------------------------------------> */
// <--- [JS-15.1] Apoio e HUD online (cleanDreams, setNames, updateOnlineHud) --->
function cleanDreams(list) {
  return Array.isArray(list) ? list.filter(d => d && typeof d.id === 'string' && typeof d.title === 'string') : [];
}

/* Mostra no topo em que cômodo você está (e, no online, onde o outro está, se for outro) */
function updateRoomHud() {
  const el = $('#hud-room');
  const where = (p) => { const r = World.roomAt(p.x, p.y); return r ? r.name : ''; };
  let txt = '';
  if (Game.players.length) {
    if (Game.mode === 'online') {
      const me = Game.players[Game.me], other = Game.players[1 - Game.me];
      txt = where(me);
      if (!other.hidden && where(other) !== txt) txt += ` · ${other.cfg.name}: ${where(other)}`;
    } else {
      const [a, b] = Game.players, ra = where(a), rb = where(b);
      txt = ra === rb ? ra : `${a.cfg.name}: ${ra} · ${b.cfg.name}: ${rb}`;
    }
  }
  if (el.textContent !== txt) el.textContent = txt;
}

function setNames(chars) {
  $('#hint-name-1').textContent = chars[0].name;
  $('#hint-name-2').textContent = chars[1].name;
  $('#hint-me').textContent = chars[Game.me] ? chars[Game.me].name : '';
  document.querySelectorAll('.pad-name').forEach((el, i) => el.textContent = chars[i].name);
}

function updateOnlineHud() {
  const box = $('#hud-online');
  box.hidden = Game.mode !== 'online';
  if (box.hidden || !Game.players.length) return;
  const other = Game.players[1 - Online.slot].cfg.name;
  box.classList.toggle('here', Online.partnerHere);
  $('#hud-online-text').textContent = Online.sameSlot
    ? `Os dois entraram como ${Game.players[Online.slot].cfg.name}`
    : Online.partnerHere ? `${other} está no chalé` : `esperando ${other}…`;
  document.querySelectorAll('.pad').forEach(pad => pad.classList.toggle('pad-off', +pad.dataset.player !== Online.slot));
  Comms.names();
}

// <--- [JS-15.2] Tela do convite (OnlineScreen) --->
/* Tela "chalé online": mostra o link do convite (para quem criou) e pergunta quem é quem */
const OnlineScreen = {
  slot: 0, busy: false,
  show({ invite }) {
    const [a, b] = Online.chars;
    $('#online-names').textContent = `${a.name} & ${b.name}`;
    $('#online-invite').hidden = !invite;
    $('#invite-link').value = Online.link();
    $('#invite-file-note').hidden = location.protocol !== 'file:';
    $('#online-error').textContent = '';
    const s = Online.session();
    this.slot = s && s.code === Online.code ? s.slot : 0;
    this.render();
    showScreen('online');
  },
  render() {
    const box = $('#online-who');
    box.textContent = '';
    Online.chars.forEach((c, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'model-card' + (this.slot === i ? ' on' : '');
      b.dataset.slot = i;
      const cv = document.createElement('canvas');
      cv.width = 120; cv.height = 160;
      drawModel(cv.getContext('2d'), MODELS[c.model], 'sul', null, 60, 152, .68);
      b.append(cv, Object.assign(document.createElement('span'), { textContent: 'Sou ' + c.name }));
      box.appendChild(b);
    });
  }
};

// <--- [JS-15.3] Botão ocupado e mensagens de erro (withBusy) --->
async function withBusy(btn, label, fn) {
  if (btn.disabled) return;
  const old = btn.textContent;
  btn.disabled = true; btn.textContent = label;
  try { await fn(); }
  catch (e) {
    console.warn(e);
    const msg = /não encontrado/.test(e.message) ? 'Não achei esse chalé. Confira se o link está completo.'
      : 'Não consegui falar com o chalé online. Confira a internet e tente de novo.';
    if (currentScreen === 'game') say([msg]);
    else ($(`#screen-${currentScreen} .form-error`) || $('#online-error')).textContent = msg;
  }
  finally { btn.disabled = false; btn.textContent = old; }
}

// <--- [JS-15.4] Abrir o convite pelo link (openInviteFromLink) --->
/* abre o convite que veio no link (#chale=código) */
async function openInviteFromLink() {
  const m = location.hash.match(/chale=([a-f0-9]{18})/);
  if (!m) return false;
  await withBusy($('#btn-online-resume'), 'Abrindo o convite…', async () => {
    await Online.fetch(m[1]);
    Online.code = m[1];
    OnlineScreen.show({ invite: false });
  });
  return true;
}
/* <------ FIM [JS-15] MODO ONLINE (CONTINUAÇÃO): HUD E TELA DO CONVITE ------> */

/* <------------------------------------------------------------------------>
   [JS-16] ENTRADA, TELAS E LOOP PRINCIPAL
   O que faz: Teclado e toque, troca de telas, botões do topo do jogo, o loop
              que desenha cada quadro e a função init que liga tudo no começo.
   Para alterar: Teclas em Input.map; troca de tela em showScreen; botões e
                 atalhos em bindEvents; ordem da inicialização em init (no fim
                 do arquivo).
   <------------------------------------------------------------------------> */
// <--- [JS-16.1] Teclas e estado da entrada (Input) --->
const Input = {
  dirs: [{}, {}],
  map: {
    KeyW: [0, 'up'], KeyA: [0, 'left'], KeyS: [0, 'down'], KeyD: [0, 'right'],
    ArrowUp: [1, 'up'], ArrowLeft: [1, 'left'], ArrowDown: [1, 'down'], ArrowRight: [1, 'right']
  },
  reset() {
    this.dirs = [{}, {}];
    document.querySelectorAll('.dpad .press').forEach(b => b.classList.remove('press'));
  }
};

// <--- [JS-16.2] Telas e funções de apoio (showScreen, savedChars, showHint, resize) --->
let currentScreen = 'title';
function showScreen(name) {
  if (name === 'title' && Game.mode === 'online') Online.leave();
  currentScreen = name;
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === 'screen-' + name));
  Input.reset();
  document.activeElement?.blur();
  $('#btn-continue').hidden = !savedChars();
  $('#btn-online-resume').hidden = !Online.session();
  const onl = Game.mode === 'online';
  $('#btn-enter').hidden = onl;
  $('#btn-online').textContent = onl ? 'Salvar e voltar ao chalé' : 'Jogar online';
  $('#btn-start').textContent = 'Começar nossa história';
  $('#btn-start').classList.toggle('ghost', !!savedChars());
  if (name === 'game') { resize(); showHint(); }
  Sound.apply(name === 'game');
}

function savedChars() {
  const c = sanitizeChars(Store.get(KEYS.chars, null));
  return c && c[0].name && c[1].name ? c : null;
}

let hintTimer = 0;
function showHint() {
  const el = $('#controls-hint');
  el.classList.remove('off');
  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => el.classList.add('off'), 9000);
}

function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2), c = $('#game-canvas');
  c.width = Math.round(innerWidth * dpr); c.height = Math.round(innerHeight * dpr);
  Title.resize();
}

// <--- [JS-16.3] Ligação dos eventos (bindEvents): teclado --->
function bindEvents() {
  addEventListener('keydown', (e) => {
    if (currentScreen !== 'game') return;
    if (Mural.isOpen) {
      if (e.key === 'Escape') {
        if ($('#letter').classList.contains('open')) Mural.closeLetter();
        else if ($('#confirm').classList.contains('open')) Mural.closeConfirm();
        else Mural.close();
      }
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest?.('input, select, textarea') && !Chat.passArrows(e)) return;
    const m = Input.map[e.code];
    if (m) { Input.dirs[Game.mode === 'online' ? Game.me : m[0]][m[1]] = true; e.preventDefault(); return; }
    if (e.repeat) return;
    if (e.code === 'KeyE') interact(0, true);
    else if (e.code === 'Enter' || e.code === 'NumpadEnter') { e.preventDefault(); interact(1); }
  });
  addEventListener('keyup', (e) => {
    const m = Input.map[e.code];
    if (m) { Input.dirs[0][m[1]] = false; Input.dirs[1][m[1]] = false; }
  });
  addEventListener('blur', () => Input.reset());
  addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => Input.reset());

  // <--- [JS-16.4] bindEvents: controles de toque --->
  // controles de toque (multitoque via Pointer Events)
  if (matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0) document.body.classList.add('touch');
  document.querySelectorAll('.pad').forEach(pad => {
    const i = +pad.dataset.player;
    pad.querySelectorAll('button').forEach(b => {
      const release = () => {
        b.classList.remove('press');
        if (b.dataset.dir) Input.dirs[i][b.dataset.dir] = false;
      };
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        b.setPointerCapture?.(e.pointerId);
        b.classList.add('press');
        if (b.dataset.dir) Input.dirs[i][b.dataset.dir] = true; else interact(i);
      });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => b.addEventListener(ev, release));
      b.addEventListener('contextmenu', (e) => e.preventDefault());
    });
  });

  // <--- [JS-16.5] bindEvents: botões das telas --->
  // telas
  $('#btn-continue').onclick = () => { Online.leave(); Game.setCharacters(savedChars()); SEATS.forEach(s => s.taken = null); showScreen('game'); };
  $('#btn-start').onclick = () => { Online.leave(); Creator.open(); };
  $('#btn-online-resume').onclick = (e) => withBusy(e.currentTarget, 'Conectando…', async () => {
    const s = Online.session();
    await Online.fetch(s.code);
    Online.start(s.code, s.slot);
  });
  $('#btn-online').onclick = (e) => withBusy(e.currentTarget, 'Conectando…', async () => {
    if (Game.mode === 'online') {                 // personagens editados dentro do chalé online
      await Online.saveChars(Creator.draft);
      return Online.start(Online.code, Online.slot);
    }
    Online.code = await Online.create(Creator.draft);
    Online.chars = sanitizeChars(Creator.draft); Online.dreams = [];
    OnlineScreen.show({ invite: true });
  });
  $('#online-who').onclick = (e) => {
    const b = e.target.closest('[data-slot]');
    if (b) { OnlineScreen.slot = +b.dataset.slot; OnlineScreen.render(); }
  };
  $('#btn-online-enter').onclick = () => Online.start(Online.code, OnlineScreen.slot);
  $('#btn-online-back').onclick = () => { history.replaceState(null, '', location.pathname + location.search); showScreen('title'); };
  const copy = async () => {
    const input = $('#invite-link');
    try { await navigator.clipboard.writeText(input.value); }
    catch { input.select(); document.execCommand('copy'); }
    say(['Link copiado! Agora é só mandar.']);
  };
  $('#btn-copy').onclick = copy;
  $('#btn-invite').onclick = (e) => { e.currentTarget.blur(); $('#invite-link').value = Online.link(); copy(); };
  $('#btn-creator-next').onclick = () => Creator.next();
  $('#btn-creator-back').onclick = () => Creator.back();
  $('#btn-rotate').onclick = () => { Creator.dir = (Creator.dir + 1) % 8; };
  $('#btn-walk').onclick = () => { Creator.walking = !Creator.walking; };
  $('#creator-options').onclick = (e) => {
    const b = e.target.closest('[data-model]');
    if (!b) return;
    Creator.draft[Creator.index].model = b.dataset.model;
    Creator.render();
  };
  $('#char-name').addEventListener('keydown', (e) => { if (e.key === 'Enter') Creator.next(); });
  $('#btn-couple-back').onclick = () => Creator.open();
  $('#btn-enter').onclick = () => { SEATS.forEach(s => s.taken = null); showScreen('game'); };

  // <--- [JS-16.6] bindEvents: botões do topo do jogo (HUD) --->
  // HUD
  const panel = $('#sound-panel');
  $('#btn-sound').onclick = (e) => { panel.hidden = !panel.hidden; e.currentTarget.blur(); };
  for (const kind of ['fire', 'rain']) {
    const cap = kind[0].toUpperCase() + kind.slice(1);
    $(`#snd-${kind}`).onchange = (e) => {
      if (e.target.checked && !Sound.ensure()) { e.target.checked = false; say(['Este navegador não tem áudio disponível.']); }
      Sound.cfg[kind] = e.target.checked;
      Sound.apply(true);
      e.target.blur();
    };
    $(`#vol-${kind}`).oninput = (e) => { Sound.cfg['vol' + cap] = +e.target.value; Sound.apply(true); };
    $(`#vol-${kind}`).onchange = (e) => e.target.blur();
  }
  $('#btn-help').onclick = (e) => {
    e.currentTarget.blur();
    if (document.body.classList.contains('touch')) say([Game.mode === 'online' ? 'Use o direcional na tela. O E do meio interage.' : 'Cada um usa o seu direcional na tela. O E do meio interage.']);
    else showHint();
  };
  $('#btn-edit-chars').onclick = () => { panel.hidden = true; Creator.open(); };
  $('#btn-home').onclick = () => { panel.hidden = true; Online.leave(); showScreen('title'); };

  // <--- [JS-16.7] bindEvents: conversa e voz --->
  Comms.bind();                                    // conversa e voz (só aparecem no chalé online)

  // <--- [JS-16.8] bindEvents: mural --->
  // mural
  $('#btn-mural-close').onclick = () => Mural.close();
  $('#board-columns').onclick = (e) => {
    const b = e.target.closest('[data-action]');
    if (b) Mural.handle(b.dataset.action, b.dataset.id, b.dataset.cat);
  };
  $('#letter-form').onsubmit = (e) => { e.preventDefault(); Mural.submit(); };
  $('#btn-letter-cancel').onclick = () => Mural.closeLetter();
  $('#btn-confirm-no').onclick = () => Mural.closeConfirm();
  $('#btn-confirm-yes').onclick = () => Mural.confirmDelete();
}

// <--- [JS-16.9] Loop de animação (loop) --->
/* Loop único de animação para todas as telas. */
let last = performance.now(), clockAcc = 1;
function loop(t) {
  const dt = Math.min((t - last) / 1000, .05);
  last = t;
  if (currentScreen === 'title') Title.draw(t, dt);
  else if (currentScreen === 'creator') Creator.draw(t);
  else if (currentScreen === 'couple') drawCouple(t);
  else if (currentScreen === 'game') {
    Game.update(dt);
    updateFire(dt);
    render(t);
    Sound.update(dt);
    updateRoomHud();
    clockAcc += dt;
    if (clockAcc >= 1) {
      clockAcc = 0;
      $('#hud-clock').textContent = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    }
  }
  requestAnimationFrame(loop);
}

// <--- [JS-16.10] Inicialização (init) --->
function init() {
  buildWorld();
  // sprites definitivos dos cômodos (assets/manifest.js): se houver, refaz o mapa com eles
  World.paint.load().then(n => { if (n) buildWorld(); });
  // gancho só para os testes automáticos (a página de teste define window.CHALE_TEST antes de carregar)
  if (window.CHALE_TEST) window.CHALE_TEST.api = { Game, World, Online, SOLIDS, INTERACTABLES, LIGHTS, collides, buildWorld, Input, WB, ROOM };
  updateFire(1);
  Mural.load();
  Sound.init();
  bindEvents();
  resize();
  showScreen('title');
  requestAnimationFrame(loop);
  openInviteFromLink();
  addEventListener('hashchange', openInviteFromLink);
  // os sprites carregam em segundo plano; se a pasta sprites/ faltar, avisa na tela inicial
  loadModels().then(ok => {
    if (ok.every(Boolean)) {
      if (currentScreen === 'creator') Creator.render();
      if (currentScreen === 'online') OnlineScreen.render();
      return;
    }
    $('.subtitle').textContent = 'Não encontrei a pasta "sprites" ao lado do index.html. Coloque-a lá e recarregue a página.';
  });
}
init();
/* <------ FIM [JS-16] ENTRADA, TELAS E LOOP PRINCIPAL ------> */
})();
