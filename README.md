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
| [Can't hurt me](https://www.amazon.com.br/Cant-Hurt-Me-Master-Your/dp/1544512279/ref=sr_1_2?crid=2Y35Y8KQC879F&dib=eyJ2IjoiMSJ9.fw-U1H3_pFdV7Gd7Loz-FDx2j6XzQsMgwUMVsRWQnHqUKWD2omSsGYlFvsce9Z4lb3HjiysmQIoJsXbfrVs1f1KFgJiivktRku3Qm_VgpUvNBEsvQ7_cCG3SRLJNyUXgwDIQMl6b35M71unXjJfawTt5LhXfjEF0bFQp0qSxypkhXnV2WqI2q2jXbH3x3VA0tJhsa8Se2LLCthxg1h_KSCQfpIpEyjjuA5XLvQXacyb2WOpnSPyLtej0hKq2lK37AfX9o74F2eJUe3WegXWWVFowsZ6gD1hMj7Ey-Tq4zbU.6wPJzS0xert1VgpVEV5khiJyl7GjYOw3cNUx4ElDeZY&dib_tag=se&keywords=cant%2Bhurt%2Bme&qid=1798624750&sprefix=cant%2Bhurt%2Caps%2C216&sr=8-2&ufe=app_do%3Aamzn1.fos.2cac4462-e4ae-4f90-bce2-96d9085be8be&th=1) | David Goggins | Outro | Lendo | — |
| Designing Data-Intensive Applications | Martin Kleppmann | Sistemas & Dados | Referência | — |
| Effective Java | Joshua Bloch | Java | Referência | — |
| Clean Architecture | Robert C. Martin | Arquitetura | Estante | — |
| Domain-Driven Design | Eric Evans | Modelagem | Estante | — |
| Game Programming Patterns | Robert Nystrom | Jogos & Loops | Estante | — |
<!-- BOOKS:END -->
