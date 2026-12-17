/* <------------------------------------------------------------------------>
   ARQUIVO: rooms/escritorio.js
   ESCRITÓRIO / SALA DE JOGOS, abaixo da cozinha. Portas: de cima (cozinha) e
   da direita (varanda).
   Tudo aqui é PROVISÓRIO; veja rooms/README.md para trocar por sprites.
   Coordenadas: LOCAIS ao cômodo (veja o cabeçalho de rooms/cozinha.js).
   <------------------------------------------------------------------------> */
ChaleWorld.add({
  id: 'escritorio', name: 'Escritório',
  x: -384, y: 352, w: 384, h: 336, wall: 72, side: 12, bottom: 16,
  theme: {
    floor: { kind: 'carpet', colors: ['#3b3f58', '#454a66', '#33374e'] },
    wall: { base: '#3c3a46', light: '#524f60', dark: '#2a2833', edge: '#17151d' },
    side: { base: '#2a2833', light: '#3c3a46' },
    ambient: '#8c8298'
  },
  doors: [
    { side: 'top',   pos: 40,  size: 56, to: 'cozinha' },       // para a cozinha
    { side: 'right', pos: 150, size: 52, to: 'varanda' }        // para a varanda
  ],
  windows: [],
  props: [
    { id: 'tapete',  x: 70, y: 188, w: 170, h: 96, layer: 'floor', color: '#2f3358' },
    { id: 'neon',    x: 116, y: 6, w: 250, h: 5, layer: 'wall', color: '#c05cff' },
    { id: 'poster1', x: 214, y: 14, w: 26, h: 22, layer: 'wall', color: '#d98c3a' },
    { id: 'poster2', x: 276, y: 14, w: 26, h: 22, layer: 'wall', color: '#5cb8c0' },
    { id: 'estante',  x: 120, y: 16, w: 84, h: 92, base: 108, solid: { x: 120, y: 72, w: 84, h: 36 }, color: '#7a4626', label: 'estante' },
    { id: 'escrivaninha', x: 212, y: 42, w: 100, h: 66, base: 108, solid: { x: 212, y: 72, w: 100, h: 36 }, color: '#8a5a34', label: 'escrivaninha' },
    { id: 'computador', x: 240, y: 30, w: 44, h: 40, base: 109, color: '#2a3550', label: 'PC' },
    { id: 'cadeira',  x: 244, y: 114, w: 34, h: 38, base: 152, solid: { x: 246, y: 136, w: 30, h: 14 }, color: '#5b3f7a', label: 'cadeira' },
    { id: 'arcade',   x: 322, y: 26, w: 44, h: 84, base: 108, solid: { x: 322, y: 72, w: 44, h: 36 }, color: '#6a3aa0', label: 'arcade' },
    { id: 'tv',       x: 18, y: 172, w: 36, h: 62, base: 234, solid: { x: 18, y: 204, w: 36, h: 30 }, color: '#2a2a33', label: 'TV' },
    { id: 'console',  x: 24, y: 236, w: 24, h: 12, base: 250, color: '#d9d9e0' },
    { id: 'pufe1',    x: 84, y: 198, w: 40, h: 34, base: 232, solid: { x: 86, y: 214, w: 36, h: 18 }, color: '#c0504d', label: 'pufe' },
    { id: 'pufe2',    x: 84, y: 244, w: 40, h: 34, base: 278, solid: { x: 86, y: 260, w: 36, h: 18 }, color: '#4f81bd', label: 'pufe' },
    { id: 'mesaJogos', x: 150, y: 214, w: 74, h: 48, base: 262, solid: { x: 152, y: 230, w: 70, h: 32 }, color: '#8a5a34', label: 'jogos' },
    { id: 'planta',   x: 330, y: 262, w: 34, h: 56, base: 318, solid: { x: 332, y: 298, w: 30, h: 18 }, color: '#4b7a35', label: 'planta' }
  ],
  interactions: [
    { id: 'computador', x: 200, y: 108, w: 120, h: 54, say: [
      'O computador acordou. Na tela, uma lista: "jogos para zerar juntos".',
      'Um jogo cooperativo ficou pausado no meio da fase. Quem vai ser o primeiro a pedir revanche?'
    ] },
    { id: 'estante', x: 110, y: 108, w: 100, h: 42, say: [
      'Na estante, manuais de jogo, livros e uma taça de campeão do torneio da casa.',
      'Cada jogo de tabuleiro aqui tem uma história de briga e reconciliação.'
    ] },
    { id: 'arcade', x: 312, y: 108, w: 62, h: 44, say: [
      'O fliperama pisca: "INSIRA UMA FICHA". Tem um recorde com as iniciais dos dois.',
      'Dois controles, um sofá, nenhuma pressa. Fase bônus: o resto da vida.'
    ] },
    { id: 'jogos', x: 12, y: 160, w: 226, h: 126, say: [
      'O console está ligado na TV. Controle 1, controle 2: a decisão do jogo da noite é sua.',
      'No tabuleiro, uma partida que ninguém quer admitir que está perdendo.'
    ] }
  ],
  lights: [
    { x: 262, y: 90,  r: 110, color: '120,170,255', a: .7,  flicker: .05 },  // monitor
    { x: 240, y: 14,  r: 160, color: '200,100,255', a: .55, flicker: .03 },  // tira de LED
    { x: 344, y: 92,  r: 80,  color: '140,90,255',  a: .7,  flicker: .08 },  // fliperama
    { x: 36,  y: 206, r: 100, color: '120,170,255', a: .6,  flicker: .07 }   // TV
  ]
});
