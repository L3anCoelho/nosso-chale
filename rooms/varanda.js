/* <------------------------------------------------------------------------>
   ARQUIVO: rooms/varanda.js
   VARANDA, na frente do chalé (abaixo da sala). A porta de cima é a porta da
   frente da sala; a porta da esquerda leva ao escritório.
   Fora da casa: a parede de cima é a fachada de toras, o chão é o deque e
   embaixo ficam o guarda-corpo e a vista (floresta, lago, céu), desenhada a
   cada quadro como as janelas (muda com a hora).
   Tudo aqui é PROVISÓRIO; veja rooms/README.md para trocar por sprites.
   Coordenadas: LOCAIS ao cômodo (veja o cabeçalho de rooms/cozinha.js).
   `bottom` é grande de propósito: é a faixa do guarda-corpo + vista (sólida).
   <------------------------------------------------------------------------> */
ChaleWorld.add({
  id: 'varanda', name: 'Varanda',
  x: 0, y: 352, w: 512, h: 336, wall: 40, side: 12, bottom: 96,
  theme: {
    outdoor: true, rail: true,
    floor: { kind: 'deck', colors: ['#9a7a54', '#8f7050', '#a58560', '#86684a'] },
    wall: { base: '#6a4a30', light: '#85603f', dark: '#4a3120', edge: '#2a180e' },
    side: { base: '#5c3d27', light: '#7a5535' },
    ambient: { outdoor: true }
  },
  doors: [
    { side: 'top',  pos: 226, size: 60, to: 'sala' },           // porta da frente da sala
    { side: 'left', pos: 150, size: 52, to: 'escritorio' }      // para o escritório
  ],
  windows: [
    { x: 96,  y: 8, w: 40, h: 24, lit: true },                  // janelas da sala vistas de fora, acesas
    { x: 376, y: 8, w: 40, h: 24, lit: true }
  ],
  views: [{ x: 12, y: 258, w: 488, h: 78, kind: 'vista' }],     // a vista além do guarda-corpo
  props: [
    { id: 'tapete', x: 180, y: 100, w: 150, h: 96, layer: 'floor', color: '#6b4a3a' },
    { id: 'lanterna1', x: 186, y: 12, w: 16, h: 28, layer: 'wall', color: '#f3b64f' },
    { id: 'lanterna2', x: 310, y: 12, w: 16, h: 28, layer: 'wall', color: '#f3b64f' },
    { id: 'bancoE', x: 28,  y: 46, w: 100, h: 38, base: 86, solid: { x: 28,  y: 56, w: 100, h: 28 }, color: '#9a6a3a', label: 'banco' },
    { id: 'bancoD', x: 384, y: 46, w: 100, h: 38, base: 86, solid: { x: 384, y: 56, w: 100, h: 28 }, color: '#9a6a3a', label: 'banco' },
    { id: 'balanco', x: 48, y: 96, w: 46, h: 52, base: 148, solid: { x: 50, y: 130, w: 42, h: 18 }, color: '#8a5a34', label: 'balanço' },
    { id: 'mesinha', x: 392, y: 126, w: 70, h: 44, base: 170, solid: { x: 394, y: 140, w: 66, h: 28 }, color: '#8a5a34', label: 'mesinha' },
    { id: 'banquinho1', x: 358, y: 138, w: 24, h: 28, base: 166, solid: { x: 360, y: 154, w: 20, h: 12 }, color: '#7a4626', label: '' },
    { id: 'banquinho2', x: 470, y: 138, w: 24, h: 28, base: 166, solid: { x: 472, y: 154, w: 20, h: 12 }, color: '#7a4626', label: '' },
    { id: 'plantaE', x: 18,  y: 188, w: 40, h: 54, base: 238, solid: { x: 22,  y: 226, w: 32, h: 12 }, color: '#4b7a35', label: 'planta' },
    { id: 'plantaD', x: 454, y: 188, w: 40, h: 54, base: 238, solid: { x: 458, y: 226, w: 32, h: 12 }, color: '#4b7a35', label: 'planta' }
  ],
  interactions: [
    { id: 'bancoE', x: 20, y: 84, w: 116, h: 18, say: [
      'O banco da varanda tem uma manta dobrada. Chocolate quente e céu aberto.',
      'Daqui dá para ouvir a chuva no telhado e os grilos lá embaixo.'
    ] },
    { id: 'bancoD', x: 376, y: 84, w: 116, h: 30, say: [
      'Dois lugares lado a lado. Todo banco bom tem um lugar para o outro.'
    ] },
    { id: 'balanco', x: 36, y: 104, w: 70, h: 58, say: [
      'A cadeira de balanço range baixinho. Cada um tem a sua vez de ler em voz alta.'
    ] },
    { id: 'mesinha', x: 344, y: 120, w: 156, h: 64, say: [
      'Duas canecas vazias na mesinha. Alguém merece um refil.',
      'Um tabuleiro de xadrez pela metade: ninguém lembra de quem é a vez.'
    ] },
    { id: 'vista', x: 60, y: 200, w: 392, h: 40, say: [
      'Lá embaixo, a floresta e o lago. A vista é a melhor parte do chalé.',
      'Respire fundo: cheiro de pinheiro e de terra molhada.',
      'Um dia a gente acorda aqui, de verdade, e o café já está pronto.'
    ] }
  ],
  lights: [
    { x: 194, y: 34, r: 130, color: '255,200,120', a: .8, flicker: .05 },   // lanterna da fachada
    { x: 318, y: 34, r: 130, color: '255,200,120', a: .8, flicker: .05 },
    { x: 100, y: 234, r: 80, color: '255,215,140', a: .55, flicker: .06 },  // luzinhas do guarda-corpo
    { x: 256, y: 234, r: 90, color: '255,215,140', a: .55, flicker: .06 },
    { x: 412, y: 234, r: 80, color: '255,215,140', a: .55, flicker: .06 }
  ]
});
