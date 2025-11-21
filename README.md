# Nexus Bookstore (Angular 17, standalone)

## Requisitos
- Node 18+
- npm

## Ejecutar en local
```bash
npm install
npm start
```
Se abrirá `http://localhost:4200/` automáticamente.

## Estructura
- **/src/app/components**: landing, buscar, carrito, header, footer, book-card (6+ componentes)
- **/src/app/services**: book.service, cart.service
- **/src/assets/books.json**: catálogo de ejemplo

## Criterios de la rúbrica
- CLI/Angular: Proyecto listo para `ng serve`.
- 6+ componentes: landing, search, cart, header, footer, book-card.
- Data binding: interpolación (`{{ }}`), property binding (`[src]`, `[disabled]`), event binding (`(click)`), two-way (`[(ngModel)]`).
- Directivas: `*ngFor`, `*ngIf`, `ngClass`.
- Maquetación: tarjetas, grid 2/3 columnas, imágenes y párrafos.