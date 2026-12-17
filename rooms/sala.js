/* <------------------------------------------------------------------------>
   ARQUIVO: rooms/sala.js
   SALA PRINCIPAL (a sala original do chalé, preservada).
   Esta sala NÃO é refeita aqui: o desenho (paintRoom), os móveis (buildFurniture),
   as colisões (SOLIDS), as luzes e as interações continuam em app.js, [JS-05] e [JS-07].
   Este arquivo só diz onde a sala fica no mundo e quais são as portas dela.
   A sala é a origem do mundo: x 0 a 512, y 0 a 352.
   <------------------------------------------------------------------------> */
ChaleWorld.add({
  id: 'sala', name: 'Sala', legacy: true,
  x: 0, y: 0, w: 512, h: 352, wall: 104, side: 12, bottom: 16,
  theme: { floor: { kind: 'planks', colors: ['#8a5a34', '#81522f', '#916039'] } },
  doors: [
    { side: 'left',   pos: 240, size: 52, to: 'cozinha' },     // parede esquerda → cozinha
    { side: 'right',  pos: 240, size: 52, to: 'quarto' },      // parede direita → quarto
    { side: 'bottom', pos: 226, size: 60, to: 'varanda' }      // porta da frente → varanda
  ]
});
