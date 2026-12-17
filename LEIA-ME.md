<!-- MAPA DESTE ARQUIVO (procure com Ctrl+F, ex.: [MD-03])
     [MD-01] INTRODUÇÃO
     [MD-02] ARQUIVOS
     [MD-03] PUBLICAR NO GITHUB PAGES
     [MD-04] JOGAR ONLINE
     [MD-05] CONVERSA POR TEXTO E POR VOZ
     [MD-06] BANCO DE DADOS
     [MD-07] A CASA: SEIS CÔMODOS E SPRITES
-->

<!-- [MD-01] INTRODUÇÃO -->
# Nosso Chalé

Jogo 2D em pixel art para casal. Funciona de dois jeitos:

- **Juntinhos:** os dois no mesmo computador (WASD + setas).
- **Online:** cada um no seu aparelho, em tempo real, com o mural de sonhos compartilhado.

<!-- [MD-02] ARQUIVOS -->
## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html`, `style.css`, `app.js` | o jogo |
| `sprites/` | os personagens (masculino e feminino) |
| `rooms/` | a casa: um arquivo por cômodo (`cozinha.js`, `quarto.js`...), a geometria (`world.js`) e o desenho provisório (`paint.js`). Veja `rooms/README.md` |
| `assets/` | `manifest.js` (lista dos sprites definitivos dos cômodos) e `rooms/<cômodo>/` (onde colocar os PNGs) |
| `supabase.js` | biblioteca do Supabase (tempo real), já inclusa |

<!-- [MD-03] PUBLICAR NO GITHUB PAGES -->
## Publicar no GitHub Pages

1. Crie um repositório no GitHub (por exemplo, `nosso-chale`).
2. Envie **todos** os arquivos desta pasta, mantendo a pasta `sprites`.
3. No repositório: **Settings → Pages → Build and deployment**. Em *Source*, escolha **Deploy from a branch**, branch **main**, pasta **/ (root)**, e clique em **Save**.
4. Em um ou dois minutos o jogo fica em `https://SEU-USUARIO.github.io/nosso-chale/`.

<!-- [MD-04] JOGAR ONLINE -->
## Jogar online

1. Abra o link do GitHub Pages, crie os dois personagens e clique em **Jogar online**.
2. Copie o link do convite e mande para a outra pessoa.
3. Cada um escolhe "Sou ..." e clica em **Entrar no chalé**.
4. Para voltar depois, use **Voltar ao chalé online** na tela inicial (ou o mesmo link).

Guarde o link do convite: ele é a chave do chalé. Quem tiver o link consegue entrar.

<!-- [MD-05] CONVERSA POR TEXTO E POR VOZ -->
## Conversa por texto e por voz (só no modo online)

No canto superior esquerdo aparecem os botões **conversa**, **voz** e (dentro da voz) o **microfone**.

- **Texto:** toque em **conversa**, digite e envie (`Enter`). A mensagem aparece num **balão sobre a cabeça do seu
  personagem**, para os dois na sala, e acompanha o personagem enquanto ele anda. O balão some sozinho depois de 4 a 6
  segundos; se vierem várias mensagens, elas se empilham (no máximo 3 por personagem). Até 160 caracteres; texto
  longo quebra em linhas. Não há histórico: o que passou, passou. Com o campo vazio, as setas continuam andando com o
  personagem. `Esc` minimiza.
- **Voz:** toque em **voz**, libere o microfone e espere o outro entrar na voz também. O áudio vai direto de um
  aparelho ao outro (WebRTC); o Supabase só ajuda a combinar a conexão. Sem microfone ou com a permissão negada,
  dá para entrar só ouvindo. Se a conexão oscilar, ela se refaz sozinha.
- **Custo:** usa somente servidores STUN gratuitos. Em redes muito restritas (algumas redes de operadora/4G e
  redes corporativas) a voz pode não conectar; isso só se resolve com um servidor TURN, que é um serviço à parte
  (alguns têm plano gratuito, mas exigem cadastro). O texto não depende disso.
- O navegador só libera o microfone em página segura: o GitHub Pages (https) serve.
- No iPhone/iPad o volume é controlado pelos botões do aparelho.

<!-- [MD-06] BANCO DE DADOS -->
## Banco de dados

Projeto Supabase **nosso-chale** (São Paulo). O navegador só chama as funções
`chale_create`, `chale_get`, `chale_save_chars`, `chale_put_dream` e `chale_del_dream`,
e todas exigem o código do chalé. As tabelas não podem ser lidas diretamente.

<!-- [MD-07] A CASA: SEIS CÔMODOS E SPRITES -->
## A casa: seis cômodos

O chalé é um único espaço andável com **sala** (a original, no centro), **cozinha** com mesa de refeições,
**quarto**, **banheiro**, **escritório / sala de jogos** e **varanda**, ligados por portas. O mapa e a lista
de portas estão em `rooms/README.md`. A câmera acompanha o personagem, enquadra o cômodo em que ele está e
desliza ao passar pelas portas; no topo da tela aparece em que cômodo você está (e onde o outro está, se for
outro). No modo online cada um pode explorar um cômodo diferente: posição, conversa por texto e voz continuam
funcionando.

Móveis, pisos e paredes dos cômodos novos são **provisórios** (blocos coloridos com o nome). Para trocar por
sprites definitivos basta colocar o PNG em `assets/rooms/<cômodo>/` e listar em `assets/manifest.js`, sem mexer
no código (veja `rooms/README.md`). Ao publicar no GitHub Pages, envie também as pastas `rooms` e `assets`.
