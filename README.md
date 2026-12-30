# Books

Estante pública usada pela seção `/books` de [`carlosdanielsucre.github.io`](https://carlosdanielsucre.github.io/#/books).

## Como adicionar um livro

1. Abra uma nova Issue usando o template **Adicionar Livro / Add Book**.
2. Preencha título, autor, categoria, status e anotação.
3. Assim que a Issue for aberta pelo dono do repositório, a GitHub Action [`.github/workflows/add-book.yml`](.github/workflows/add-book.yml) vai:
   - Extrair os campos da Issue com [`scripts/add-book.mjs`](scripts/add-book.mjs);
   - Tentar buscar uma capa na Open Library caso `Cover URL` fique em branco;
   - Inserir o livro em [`books.json`](books.json) e atualizar a tabela abaixo;
   - Comentar na Issue e fechá-la automaticamente.

O site busca `https://raw.githubusercontent.com/CarlosDanielSucre/books/main/books.json` diretamente — sem precisar dar rebuild no portfólio.

## Estante

<!-- BOOKS:START -->
| Título | Autor | Categoria | Status | Nota |
| --- | --- | --- | --- | --- |
| Designing Data-Intensive Applications | Martin Kleppmann | Sistemas & Dados | Referência | — |
| Effective Java | Joshua Bloch | Java | Referência | — |
| Clean Architecture | Robert C. Martin | Arquitetura | Estante | — |
| Domain-Driven Design | Eric Evans | Modelagem | Estante | — |
| Game Programming Patterns | Robert Nystrom | Jogos & Loops | Estante | — |
<!-- BOOKS:END -->
