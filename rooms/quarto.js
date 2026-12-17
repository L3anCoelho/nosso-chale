/* <------------------------------------------------------------------------>
   ARQUIVO: rooms/quarto.js
   QUARTO, à direita da sala. A porta de baixo leva ao banheiro (suíte).
   Tudo aqui é PROVISÓRIO; veja rooms/README.md para trocar por sprites.
   Coordenadas: LOCAIS ao cômodo (veja o cabeçalho de rooms/cozinha.js).
   <------------------------------------------------------------------------> */
ChaleWorld.add({
  id: 'quarto', name: 'Quarto',
  x: 512, y: 0, w: 384, h: 352, wall: 104, side: 12, bottom: 16,
  theme: {
    floor: { kind: 'planks', colors: ['#a87a4a', '#a0723f', '#b0834f', '#9a6c3c'] },
    wall: { base: '#5b3a28', light: '#76493a', dark: '#3f2519', edge: '#241209' },
    side: { base: '#3a2014', light: '#59331e' },
    ambient: '#907468'
  },
  doors: [
    { side: 'left',   pos: 240, size: 52, to: 'sala' },         // para a sala
    { side: 'bottom', pos: 40,  size: 56, to: 'banheiro' }      // para o banheiro
  ],
  windows: [
    { x: 52,  y: 32, w: 56, h: 48, curtain: true },
    { x: 276, y: 32, w: 56, h: 48, curtain: true }
  ],
  props: [
    { id: 'tapete',   x: 96, y: 150, w: 192, h: 124, layer: 'floor', color: '#7b5b78' },
    { id: 'quadro',   x: 168, y: 18, w: 48, h: 32, layer: 'wall', color: '#d8c79a' },
    { id: 'cama',     x: 124, y: 48, w: 136, h: 116, base: 164, solid: { x: 124, y: 104, w: 136, h: 60 }, color: '#b5544a', label: 'cama de casal' },
    { id: 'criadoEsq', x: 90,  y: 84, w: 30, h: 46, base: 130, solid: { x: 90,  y: 104, w: 30, h: 26 }, color: '#8a5a34', label: '' },
    { id: 'criadoDir', x: 264, y: 84, w: 30, h: 46, base: 130, solid: { x: 264, y: 104, w: 30, h: 26 }, color: '#8a5a34', label: '' },
    { id: 'abajurEsq', x: 95,  y: 68, w: 20, h: 20, base: 131, color: '#f3c871' },
    { id: 'abajurDir', x: 269, y: 68, w: 20, h: 20, base: 131, color: '#f3c871' },
    { id: 'guardaRoupa', x: 294, y: 36, w: 70, h: 86, base: 120, solid: { x: 294, y: 104, w: 70, h: 16 }, color: '#7a4626', label: 'guarda-roupa' },
    { id: 'comoda',   x: 20, y: 84, w: 58, h: 46, base: 130, solid: { x: 20, y: 104, w: 58, h: 26 }, color: '#8a5a34', label: 'cômoda' },
    { id: 'bancoPe',  x: 138, y: 172, w: 108, h: 24, base: 196, solid: { x: 138, y: 178, w: 108, h: 16 }, color: '#9b4a42', label: 'baú' },
    { id: 'planta',   x: 326, y: 268, w: 34, h: 56, base: 324, solid: { x: 328, y: 304, w: 30, h: 18 }, color: '#4b7a35', label: 'planta' }
  ],
  interactions: [
    { id: 'cama', x: 110, y: 104, w: 164, h: 104, say: [
      'A cama de casal está arrumada, com a colcha que a avó fez. Convida a ficar.',
      'Dois travesseiros, um cobertor só. É de propósito.',
      'Dormir ouvindo a chuva no telhado: um dos nossos planos favoritos.'
    ] },
    { id: 'guardaRoupa', x: 282, y: 104, w: 96, h: 50, say: [
      'O guarda-roupa guarda os casacos de inverno e uma camisa que sempre some e reaparece.',
      'Tem espaço sobrando de propósito: ainda vão chegar muitas coisas nossas.'
    ] },
    { id: 'comoda', x: 10, y: 104, w: 80, h: 50, say: [
      'Sobre a cômoda, uma foto da primeira viagem juntos.',
      'Uma gaveta só de cartas e bilhetes guardados.'
    ] }
  ],
  lights: [
    { x: 105, y: 94,  r: 100, color: '255,190,110', a: .9,  flicker: .02 },  // abajur esquerdo
    { x: 279, y: 94,  r: 100, color: '255,190,110', a: .9,  flicker: .02 },  // abajur direito
    { x: 192, y: 200, r: 150, color: '255,200,140', a: .35, flicker: .02 }   // luz suave do tapete
  ]
});
