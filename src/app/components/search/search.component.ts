import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { BookService, Book } from '../../services/book.service';
import { CartService } from '../../services/cart.service';
import { BookCardComponent } from '../book-card/book-card.component';

@Component({
  standalone: true,
  selector: 'app-search',
  imports: [FormsModule, NgFor, NgIf, BookCardComponent],
  template: `
  <section class="card">
    <h2 style="margin-top:0">Buscar libros</h2>
    <div class="grid grid-3">
      <div>
        <label>Título</label>
        <input [(ngModel)]="qDraft">
      </div>
      <div>
        <label>Autor</label>
        <input [(ngModel)]="authorDraft">
      </div>
      <div>
        <label>Año</label>
        <input type="number" [(ngModel)]="yearDraft">
      </div>
      <div>
        <label>Categoría</label>
        <select [(ngModel)]="categoryDraft">
          <option value="">Todas</option>
          <option *ngFor="let c of categories()" [value]="c">{{ c }}</option>
        </select>
      </div>
      <div>
        <label>&nbsp;</label>
        <div style="display:flex; gap:8px;">
          <button type="button" (click)="apply()">Buscar</button>
          <button type="button" (click)="clear()">Limpiar</button>
        </div>
      </div>
    </div>
  </section>

  <section class="grid grid-3 book-grid" style="margin-top:16px">
    <ng-container *ngIf="results().length; else empty">
      <app-book-card *ngFor="let b of results()" [book]="b" (add)="addToCart($event)"></app-book-card>
    </ng-container>
    <ng-template #empty>
      <div class="card">
        <p>No hay resultados con los filtros actuales.</p>
      </div>
    </ng-template>
  </section>
  `
})
export class SearchComponent{
  q = signal<string>('');
  author = signal<string>('');
  year = signal<number | null>(null);
  category = signal<string>('');

  // filtros en edición (hasta pulsar Buscar)
  qDraft = '';
  authorDraft = '';
  yearDraft: number | null = null;
  categoryDraft = '';

  private all = this.books.getAll();
  categories = signal(Array.from(new Set(this.all.map(b => b.category))).sort());

  // ahora sí: computed depende de signals => recalcula al aplicar
  results = computed(() => this.books.search({
    q: this.q(),
    author: this.author(),
    year: this.year(),
    category: this.category() || undefined
  }));

  apply() {
    this.q.set(this.qDraft);
    this.author.set(this.authorDraft);
    this.year.set(this.yearDraft);
    this.category.set(this.categoryDraft);
  }

  clear() {
    this.qDraft = '';
    this.authorDraft = '';
    this.yearDraft = null;
    this.categoryDraft = '';

    this.q.set('');
    this.author.set('');
    this.year.set(null);
    this.category.set('');
  }

  addToCart(book: Book){ this.cart.add(book); }

  constructor(private books: BookService, private cart: CartService) {}
}