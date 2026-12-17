/* <------------------------------------------------------------------------>
   ARQUIVO: assets/manifest.js
   LISTA DOS SPRITES DEFINITIVOS DOS CÔMODOS.

   Hoje está VAZIA: os cômodos usam desenhos provisórios (blocos coloridos).
   Quando uma imagem ficar pronta, coloque o PNG na pasta do cômodo e acrescente
   UMA linha aqui. Nada mais precisa mudar (colisão, luz e interações continuam
   em rooms/<cômodo>.js).

   Pastas prontas:  assets/rooms/<cômodo>/   (cozinha, quarto, banheiro,
                    escritorio, varanda, sala)

   1) FUNDO COMPLETO de um cômodo (piso + paredes + portas, tamanho = w x h do
      cômodo no arquivo rooms/<cômodo>.js; a imagem é esticada se for diferente):
        rooms: { cozinha: 'assets/rooms/cozinha/fundo.png' },

   2) UM MÓVEL (chave = 'cômodo/id-do-móvel', os ids estão em rooms/<cômodo>.js):
        props: {
          'cozinha/geladeira': 'assets/rooms/cozinha/geladeira.png',   // esticada na caixa x,y,w,h
          'cozinha/fogao': { src: 'assets/rooms/cozinha/fogao.png', natural: true, ox: 0, oy: -6 }
          //   natural: usa o tamanho original do PNG; ox/oy deslocam em relação ao x,y do móvel
        }
      Tapetes ("layer: floor") e enfeites de parede ("layer: wall") também são móveis
      e entram do mesmo jeito.

   Imagem que não carregar (nome errado, arquivo faltando) é ignorada: o desenho
   provisório continua no lugar e o console avisa.
   <------------------------------------------------------------------------> */
window.CHALE_ASSETS = {
  rooms: {
    // cozinha: 'assets/rooms/cozinha/fundo.png',
  },
  props: {
    // 'cozinha/geladeira': 'assets/rooms/cozinha/geladeira.png',
  }
};
