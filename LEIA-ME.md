# Nosso Chalé

Jogo 2D em pixel art para casal. Funciona de dois jeitos:

- **Juntinhos:** os dois no mesmo computador (WASD + setas).
- **Online:** cada um no seu aparelho, em tempo real, com o mural de sonhos compartilhado.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html`, `style.css`, `app.js` | o jogo |
| `sprites/` | os personagens (masculino e feminino) |
| `supabase.js` | biblioteca do Supabase (tempo real), já inclusa |

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (por exemplo, `nosso-chale`).
2. Envie **todos** os arquivos desta pasta, mantendo a pasta `sprites`.
3. No repositório: **Settings → Pages → Build and deployment**. Em *Source*, escolha **Deploy from a branch**, branch **main**, pasta **/ (root)**, e clique em **Save**.
4. Em um ou dois minutos o jogo fica em `https://SEU-USUARIO.github.io/nosso-chale/`.

## Jogar online

1. Abra o link do GitHub Pages, crie os dois personagens e clique em **Jogar online**.
2. Copie o link do convite e mande para a outra pessoa.
3. Cada um escolhe "Sou ..." e clica em **Entrar no chalé**.
4. Para voltar depois, use **Voltar ao chalé online** na tela inicial (ou o mesmo link).

Guarde o link do convite: ele é a chave do chalé. Quem tiver o link consegue entrar.

## Banco de dados

Projeto Supabase **nosso-chale** (São Paulo). O navegador só chama as funções
`chale_create`, `chale_get`, `chale_save_chars`, `chale_put_dream` e `chale_del_dream`,
e todas exigem o código do chalé. As tabelas não podem ser lidas diretamente.
