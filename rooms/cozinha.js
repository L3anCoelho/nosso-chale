/* <------------------------------------------------------------------------>
   ARQUIVO: rooms/cozinha.js
   COZINHA INTEGRADA COM ÁREA DE REFEIÇÕES (um único ambiente), à esquerda da sala.
   Tudo aqui é PROVISÓRIO (blocos coloridos). Para trocar por sprites
   definitivos, veja rooms/README.md: não é preciso mexer neste arquivo, basta
   listar a imagem em assets/manifest.js.

   Coordenadas dos móveis, portas e luzes: LOCAIS ao cômodo (0,0 = canto superior
   esquerdo). x e y do cômodo: posição no mundo (a sala é a origem).
   Cada móvel: id, x, y, w, h (caixa do desenho), base (y de profundidade: quem
   tem base maior aparece na frente), solid (colisão: retângulo local, lista ou
   true), layer ('floor' = tapete no chão, 'wall' = enfeite na parede, padrão =
   objeto), color e label (só do desenho provisório).
   <------------------------------------------------------------------------> */
ChaleWorld.add({
  id: 'cozinha', name: 'Cozinha',
  x: -384, y: 0, w: 384, h: 352, wall: 104, side: 12, bottom: 16,
  theme: {
    floor: { kind: 'tiles', colors: ['#c98a5a', '#e6d2ae'], grout: '#7a4a2c' },
    wall: { base: '#5a3a26', light: '#73492f', dark: '#40261a', edge: '#241209' },
    side: { base: '#3a2014', light: '#59331e' },
    ambient: '#a68f7c'
  },
  doors: [
    { side: 'right',  pos: 240, size: 52, to: 'sala' },         // para a sala
    { side: 'bottom', pos: 40,  size: 56, to: 'escritorio' }    // para o escritório
  ],
  windows: [{ x: 150, y: 32, w: 56, h: 48, curtain: true }],
  props: [
    // bancada ao longo da parede do fundo: geladeira, armário, pia, fogão, bancada
    { id: 'geladeira',   x: 16,  y: 40, w: 44, h: 80, base: 118, solid: { x: 16,  y: 104, w: 44, h: 14 }, color: '#c9d0d3', label: 'geladeira' },
    { id: 'armario',     x: 64,  y: 92, w: 60, h: 40, base: 132, solid: { x: 64,  y: 104, w: 60, h: 28 }, color: '#a0683a', label: 'armário' },
    { id: 'pia',         x: 128, y: 92, w: 76, h: 40, base: 132, solid: { x: 128, y: 104, w: 76, h: 28 }, color: '#9aa6ab', label: 'pia' },
    { id: 'fogao',       x: 208, y: 88, w: 60, h: 44, base: 132, solid: { x: 208, y: 104, w: 60, h: 28 }, color: '#4a4f55', label: 'fogão' },
    { id: 'bancada',     x: 272, y: 92, w: 96, h: 40, base: 132, solid: { x: 272, y: 104, w: 96, h: 28 }, color: '#a0683a', label: 'bancada' },
    // armários altos e exaustor, pendurados na parede
    { id: 'armarioAlto1', x: 64,  y: 34, w: 60, h: 34, layer: 'wall', color: '#8a5a34', label: 'armário' },
    { id: 'exaustor',     x: 212, y: 30, w: 52, h: 42, layer: 'wall', color: '#6c7378', label: 'exaustor' },
    { id: 'armarioAlto2', x: 272, y: 34, w: 96, h: 34, layer: 'wall', color: '#8a5a34', label: 'armários' },
    { id: 'quadro',       x: 16,  y: 14, w: 36, h: 20, layer: 'wall', color: '#d8c79a' },
    // utensílios sobre as bancadas (sem colisão)
    { id: 'panela',   x: 218, y: 78, w: 22, h: 14, base: 133, color: '#8c8f93' },
    { id: 'tabua',    x: 290, y: 82, w: 26, h: 10, base: 133, color: '#c9a36a' },
    { id: 'fruteira', x: 336, y: 80, w: 24, h: 12, base: 133, color: '#d9534f' },
    { id: 'cafeteira', x: 80, y: 80, w: 16, h: 14, base: 133, color: '#2a211e' },
    // área de refeições
    { id: 'tapete',  x: 92, y: 164, w: 152, h: 120, layer: 'floor', color: '#7a3b2e' },
    { id: 'cadeiraN1', x: 124, y: 170, w: 30, h: 36, base: 206, solid: { x: 126, y: 192, w: 26, h: 14 }, color: '#7a4626' },
    { id: 'cadeiraN2', x: 182, y: 170, w: 30, h: 36, base: 206, solid: { x: 184, y: 192, w: 26, h: 14 }, color: '#7a4626' },
    { id: 'mesa',      x: 112, y: 196, w: 112, h: 52, base: 250, solid: { x: 114, y: 208, w: 108, h: 36 }, color: '#8a5a34', label: 'mesa de refeições' },
    { id: 'centro',    x: 150, y: 198, w: 28, h: 12, base: 251, color: '#e8dcc4' },
    { id: 'cadeiraS1', x: 124, y: 240, w: 30, h: 36, base: 276, solid: { x: 126, y: 258, w: 26, h: 16 }, color: '#7a4626' },
    { id: 'cadeiraS2', x: 182, y: 240, w: 30, h: 36, base: 276, solid: { x: 184, y: 258, w: 26, h: 16 }, color: '#7a4626' },
    // cantos
    { id: 'lixeira', x: 18,  y: 138, w: 22, h: 28, base: 166, solid: { x: 18, y: 152, w: 22, h: 14 }, color: '#6c7378', label: '' },
    { id: 'planta',  x: 330, y: 270, w: 34, h: 56, base: 326, solid: { x: 332, y: 306, w: 30, h: 18 }, color: '#4b7a35', label: 'planta' }
  ],
  interactions: [
    { id: 'geladeira', x: 8,   y: 106, w: 70, h: 44, say: [
      'Na porta da geladeira, um ímã de coração segura a lista de compras. Tem sorvete no congelador.',
      'Sobrou um pedaço do bolo de ontem. Dividir ou fingir que ninguém viu?'
    ] },
    { id: 'pia', x: 124, y: 106, w: 84, h: 44, say: [
      'A pia está limpa. Lavar a louça juntos sempre rende mais conversa do que louça.',
      'Pela janela dá para ver a chuva escorrendo. Uma boa hora para um café.'
    ] },
    { id: 'fogao', x: 204, y: 106, w: 70, h: 44, say: [
      'Uma panela no fogo baixinho. O cheiro já é de domingo.',
      'Quem cozinha hoje? Quem lava amanhã? A gente se entende.'
    ] },
    { id: 'mesa', x: 96, y: 166, w: 144, h: 124, say: [
      'A mesa posta para dois. Pão quente, manteiga e a melhor companhia.',
      'Aqui cabem mais duas cadeiras, para quando a família crescer.',
      'Café da manhã sem pressa: esse é o plano.'
    ] }
  ],
  lights: [
    { x: 168, y: 196, r: 120, color: '255,205,130', a: .85, flicker: .03 },   // pendente da mesa
    { x: 238, y: 122, r: 70,  color: '255,170,90',  a: .45, flicker: .08 },   // brilho do fogão
    { x: 178, y: 70,  r: 90,  color: '200,220,230', a: .4,  flicker: .02 }    // luz da janela
  ]
});
