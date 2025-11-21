import { Component } from '@angular/core';
import { NgFor, NgIf, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CafeteriaService, CafeteriaProduct } from '../../services/cafeteria.service';

@Component({
  selector: 'app-cafeteria-products',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule, RouterLink, CurrencyPipe],
  template: `
    <section class="card">
      <h2 style="margin-top:0">Carta de cafetería</h2>
      <p>
        Además de libros, en Nexus dispones de una cafetería pensada para acompañar tus sesiones de lectura y coworking.
        Elige tus bebidas y algo de picar antes de pasar al checkout.
      </p>

      <div class="grid grid-3" style="margin-top:16px">
        <div>
          <label for="categoria">Filtrar por categoría</label>
          <select id="categoria" [(ngModel)]="selectedCategory">
            <option [ngValue]="null">Todas</option>
            <option *ngFor="let cat of categories" [ngValue]="cat">{{ cat }}</option>
          </select>
        </div>
        <div class="muted" style="grid-column:span 2;align-self:end">
          <small>Productos seleccionados: {{ selectedIds.size }}</small>
        </div>
      </div>

      <div class="grid grid-3" style="margin-top:24px">
        <article
          class="card"
          *ngFor="let product of filteredProducts()"
          style="display:flex;flex-direction:column;gap:8px"
        >
          <div style="display:flex;gap:12px">
            <div style="width:90px;height:90px;flex-shrink:0;overflow:hidden;border-radius:12px;background:#020617;">
              <img
                [src]="product.image"
                [alt]="product.name"
                style="width:100%;height:100%;object-fit:cover"
              />
            </div>
            <div style="flex:1;min-width:0">
              <h3 style="margin:0 0 4px;font-size:16px">{{ product.name }}</h3>
              <p class="muted" style="margin:0 0 4px;font-size:13px">{{ product.description }}</p>
              <p style="margin:0;font-weight:600">{{ product.price | currency:'EUR':'symbol-narrow':'1.2-2' }}</p>
              <p class="muted" style="margin:4px 0 0;font-size:12px">Categoría: {{ product.category }}</p>
            </div>
          </div>
          <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center">
            <label class="caf-option">
              <input
                type="checkbox"
                class="caf-checkbox"
                [checked]="selectedIds.has(product.id)"
                (change)="toggleSelection(product.id, $event.target.checked)"
              />
              <span class="caf-checkmark"></span>

              <span class="caf-info">Añadir al pedido</span>
            </label>
          </div>
        </article>
      </div>

      <div class="card" style="margin-top:24px;background:rgba(15,23,42,0.6)">
        <h3 style="margin-top:0;font-size:16px">¿Y ahora qué?</h3>
        <p class="muted" style="margin-bottom:0">
          Una vez elijas tus productos preferidos, continúa al
          <a routerLink="/checkout">checkout de cafetería</a>
          para indicar si prefieres recibir el pedido en una mesa de coworking o en el mostrador.
        </p>
      </div>
    </section>
  `,
})
export class CafeteriaProductsComponent {
  products: CafeteriaProduct[] = [];
  categories: string[] = [];
  selectedCategory: string | null = null;
  selectedIds = new Set<number>();

  constructor(private cafeteria: CafeteriaService) {
    this.products = this.cafeteria.getAll();
    this.categories = this.cafeteria.getCategories();
  }

  filteredProducts(): CafeteriaProduct[] {
    return this.cafeteria.filterByCategory(this.selectedCategory);
  }

  toggleSelection(id: number, checked: boolean) {
    if (checked) {
      this.selectedIds.add(id);
    } else {
      this.selectedIds.delete(id);
    }
  }
}
