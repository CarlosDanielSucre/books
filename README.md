# Books

Public bookshelf powering the `/books` section on [`carlosdanielsucre.github.io`](https://carlosdanielsucre.github.io/#/books).

## How to add a book

1. Open a new Issue using the **Adicionar Livro / Add Book** template.
2. Fill in the title, author, category, status, and note.
3. Once opened by the repository owner, the GitHub Action [`.github/workflows/add-book.yml`](.github/workflows/add-book.yml) will:
   - Parse the Issue fields with [`scripts/add-book.mjs`](scripts/add-book.mjs);
   - Try to fetch a cover image from Open Library if `Cover URL` is left blank;
   - Add the entry to [`books.json`](books.json) and update the table below;
   - Comment on the Issue and close it automatically.

The portfolio fetches `https://raw.githubusercontent.com/CarlosDanielSucre/books/main/books.json` directly — no rebuild required.

## Bookshelf

<!-- BOOKS:START -->
| Title | Author | Category | Status | Rating |
| --- | --- | --- | --- | --- |
| The adventures of Tom Sawyer | Mark Twain | Fiction | Read | ★★★★★ |
| [Can't hurt me](https://www.amazon.com.br/Cant-Hurt-Me-Master-Your/dp/1544512279/ref=sr_1_2?crid=2Y35Y8KQC879F&dib=eyJ2IjoiMSJ9.fw-U1H3_pFdV7Gd7Loz-FDx2j6XzQsMgwUMVsRWQnHqUKWD2omSsGYlFvsce9Z4lb3HjiysmQIoJsXbfrVs1f1KFgJiivktRku3Qm_VgpUvNBEsvQ7_cCG3SRLJNyUXgwDIQMl6b35M71unXjJfawTt5LhXfjEF0bFQp0qSxypkhXnV2WqI2q2jXbH3x3VA0tJhsa8Se2LLCthxg1h_KSCQfpIpEyjjuA5XLvQXacyb2WOpnSPyLtej0hKq2lK37AfX9o74F2eJUe3WegXWWVFowsZ6gD1hMj7Ey-Tq4zbU.6wPJzS0xert1VgpVEV5khiJyl7GjYOw3cNUx4ElDeZY&dib_tag=se&keywords=cant%2Bhurt%2Bme&qid=1798624750&sprefix=cant%2Bhurt%2Caps%2C216&sr=8-2&ufe=app_do%3Aamzn1.fos.2cac4462-e4ae-4f90-bce2-96d9085be8be&th=1) | David Goggins | Other | Reading | — |
| Designing Data-Intensive Applications | Martin Kleppmann | Systems & Data | Reference | — |
| Effective Java | Joshua Bloch | Java | Reference | — |
| Clean Architecture | Robert C. Martin | Architecture | Shelf | — |
| Domain-Driven Design | Eric Evans | Modeling | Shelf | — |
| Game Programming Patterns | Robert Nystrom | Games & Loops | Shelf | — |
<!-- BOOKS:END -->
