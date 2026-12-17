# A casa: cômodos, portas e sprites

O chalé tem seis ambientes ligados por portas, num único mundo andável:

```
          x = -384            x = 0              x = 512           x = 896
 y = 0    ┌────────────┬───────────────────┬────────────┐
          │  COZINHA   │       SALA        │   QUARTO   │
          │  + mesa    │   (a original)    │            │
 y = 352  ├─────┬──────┼────────┬──────────┼─────┬──────┤
          │ ESCRITÓRIO │      VARANDA      │  BANHEIRO  │
          │ / jogos    │   (vista externa) │            │
 y = 688  └────────────┴───────────────────┴────────────┘
```

| Porta | Liga |
|---|---|
| parede esquerda da sala | sala ↔ cozinha |
| parede direita da sala | sala ↔ quarto |
| porta da frente (parede de baixo da sala) | sala ↔ varanda |
| parede de baixo da cozinha | cozinha ↔ escritório |
| parede direita do escritório | escritório ↔ varanda |
| parede de baixo do quarto | quarto ↔ banheiro (suíte) |

A **sala fica na origem do mundo (0,0 a 512,352)**, exatamente onde sempre esteve. Por isso as posições
enviadas no multiplayer, as luzes, as interações e a colisão da sala continuam valendo sem conversão.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `rooms/world.js` | registro dos cômodos e geometria (paredes com vãos de porta, colisão dos móveis, luzes, interações, validação). Sem DOM: dá para testar em Node. |
| `rooms/sala.js` | só a posição e as portas da sala. O desenho, os móveis e as colisões da sala seguem em `app.js` (`[JS-05]`, `[JS-07]`). |
| `rooms/cozinha.js`, `quarto.js`, `banheiro.js`, `escritorio.js`, `varanda.js` | **um arquivo por cômodo**: tamanho, tema (piso/parede), portas, janelas, móveis provisórios, interações e luzes. |
| `rooms/paint.js` | desenho PROVISÓRIO (pisos, paredes, portas, blocos coloridos) e carregamento dos sprites definitivos. |
| `assets/manifest.js` | lista dos sprites definitivos. **É o único arquivo a editar para trocar a arte.** |
| `assets/rooms/<cômodo>/` | pasta onde colocar os PNGs de cada cômodo. |

## Como trocar o provisório por sprites definitivos

Não é preciso mexer em `app.js` nem nos arquivos dos cômodos.

1. Coloque o PNG em `assets/rooms/<cômodo>/` (por exemplo `assets/rooms/cozinha/geladeira.png`).
2. Em `assets/manifest.js`, acrescente uma linha:

   ```js
   props: { 'cozinha/geladeira': 'assets/rooms/cozinha/geladeira.png' }
   ```

   A chave é `cômodo/id-do-móvel` (os ids estão nos arquivos `rooms/<cômodo>.js`). A imagem é esticada na
   caixa `x, y, w, h` do móvel. Se o sprite tem outro tamanho, use o formato com tamanho original:

   ```js
   'cozinha/fogao': { src: 'assets/rooms/cozinha/fogao.png', natural: true, ox: 0, oy: -6 }
   ```

3. Para trocar o piso e as paredes de um cômodo inteiro, use o fundo completo (tamanho = `w × h` do cômodo):

   ```js
   rooms: { cozinha: 'assets/rooms/cozinha/fundo.png' }
   ```

   O fundo completo substitui também os tapetes e enfeites de parede (`layer: 'floor'` / `'wall'`) daquele
   cômodo: eles precisam estar desenhados na imagem. Os móveis em objeto continuam sendo desenhados por cima.

4. Recarregue a página. Imagem que não carregar é ignorada (o provisório continua e o console avisa).

A **colisão, as luzes, as interações e a ordem de profundidade** continuam nos arquivos `rooms/<cômodo>.js`:
o sprite novo só troca o desenho. Se a forma do móvel mudar, ajuste `solid`, `base` e as dimensões no mesmo
arquivo do cômodo.

## Como cada móvel é descrito (`props`)

```js
{ id: 'geladeira',                     // nome usado no manifest
  x: 16, y: 40, w: 44, h: 80,          // caixa do desenho (coordenadas LOCAIS do cômodo)
  base: 118,                           // profundidade: quem tem base maior aparece na frente
  solid: { x: 16, y: 104, w: 44, h: 14 },  // colisão (retângulo, lista deles, ou true = metade de baixo)
  layer: 'floor' | 'wall',             // opcional: tapete no chão / enfeite na parede (sem profundidade)
  color: '#c9d0d3', label: 'geladeira' }   // só do desenho provisório
```

## Portas

Cada porta é declarada **nos dois cômodos** que ela liga, no mesmo lugar:

```js
{ side: 'right', pos: 240, size: 52, to: 'sala' }   // em cozinha.js (parede direita, y 240 a 292)
{ side: 'left',  pos: 240, size: 52, to: 'cozinha' } // em sala.js
```

`pos` é onde o vão começa ao longo da parede (y nas paredes laterais, x nas de cima e de baixo) e `size`
é a largura (mínimo 40). `ChaleWorld.validate()` confere alinhamento e reciprocidade. Para ver os erros:
abra o console do navegador e rode `ChaleWorld.validate()` (lista vazia = tudo certo).

## Criar um cômodo novo

Copie um arquivo de cômodo, mude `id`, posição e portas (e declare a porta de volta no cômodo vizinho), e
acrescente `<script src="rooms/novo.js"></script>` em `index.html`, antes de `rooms/paint.js`. A câmera, a
colisão, as luzes e o multiplayer passam a incluí-lo sem mais nada, porque tudo é lido de `ChaleWorld`.
