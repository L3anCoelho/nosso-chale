/* <------------------------------------------------------------------------>
   ARQUIVO: rooms/banheiro.js
   BANHEIRO, abaixo do quarto (acesso pela porta de cima, a suíte).
   Tudo aqui é PROVISÓRIO; veja rooms/README.md para trocar por sprites.
   Coordenadas: LOCAIS ao cômodo (veja o cabeçalho de rooms/cozinha.js).
   <------------------------------------------------------------------------> */
ChaleWorld.add({
  id: 'banheiro', name: 'Banheiro',
  x: 512, y: 352, w: 384, h: 336, wall: 72, side: 12, bottom: 16,
  theme: {
    floor: { kind: 'tiles', colors: ['#a9c7d1', '#d7e6e8'], grout: '#6f8d99' },
    wall: { base: '#6b5646', light: '#85705d', dark: '#4a392e', edge: '#2a1c14' },
    side: { base: '#3a2014', light: '#59331e' },
    ambient: '#a89a92'
  },
  doors: [
    { side: 'top', pos: 40, size: 56, to: 'quarto' }            // para o quarto
  ],
  windows: [{ x: 258, y: 10, w: 42, h: 34 }],
  props: [
    { id: 'tapeteCh', x: 296, y: 144, w: 72, h: 38, layer: 'floor', color: '#7aa6b8' },
    { id: 'tapetePia', x: 160, y: 112, w: 96, h: 40, layer: 'floor', color: '#7aa6b8' },
    { id: 'espelho', x: 176, y: 10, w: 64, h: 46, layer: 'wall', color: '#9ec6d6', label: 'espelho' },
    { id: 'armario', x: 116, y: 26, w: 40, h: 80, base: 104, solid: { x: 116, y: 72, w: 40, h: 32 }, color: '#a0683a', label: 'armário' },
    { id: 'pia',     x: 164, y: 48, w: 88, h: 56, base: 104, solid: { x: 164, y: 72, w: 88, h: 32 }, color: '#9aa6ab', label: 'pia' },
    { id: 'vaso',    x: 262, y: 46, w: 34, h: 52, base: 98,  solid: { x: 262, y: 72, w: 34, h: 26 }, color: '#e8e4dc', label: 'vaso' },
    { id: 'chuveiro', x: 304, y: 22, w: 64, h: 112, base: 134, solid: { x: 304, y: 72, w: 64, h: 62 }, color: '#8fb7c4', label: 'chuveiro' },
    { id: 'cesto',   x: 22, y: 150, w: 30, h: 42, base: 192, solid: { x: 22, y: 170, w: 30, h: 22 }, color: '#b99a62', label: 'cesto' },
    { id: 'toalhas', x: 20, y: 18, w: 70, h: 28, layer: 'wall', color: '#e8dcc4', label: 'toalhas' },
    { id: 'planta',  x: 24, y: 252, w: 34, h: 56, base: 306, solid: { x: 26, y: 288, w: 30, h: 18 }, color: '#4b7a35', label: 'planta' }
  ],
  interactions: [
    { id: 'pia', x: 150, y: 72, w: 116, h: 54, say: [
      'No espelho, dois escovas de dente lado a lado. O resto é detalhe.',
      'O sabonete tem cheiro de lavanda. Vale um banho demorado.'
    ] },
    { id: 'chuveiro', x: 292, y: 72, w: 88, h: 84, say: [
      'O chuveiro quente depois de um dia de frio: um luxo de chalé.',
      'A água quente dura bastante. Pode esquecer o tempo.'
    ] },
    { id: 'vaso', x: 250, y: 72, w: 52, h: 50, say: [
      'Aqui dentro, até o silêncio é aconchegante.'
    ] }
  ],
  lights: [
    { x: 210, y: 70,  r: 140, color: '255,240,215', a: .85, flicker: .015 },  // luz do espelho
    { x: 330, y: 100, r: 90,  color: '200,230,245', a: .4,  flicker: .02 }    // luz do box
  ]
});
