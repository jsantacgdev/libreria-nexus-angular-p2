import { Component } from "@angular/core";
import { NgFor, NgIf, CurrencyPipe, NgClass } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { RouterLink } from "@angular/router";
import {
  CafeteriaService,
  CafeteriaProduct,
} from "../../services/cafeteria.service";

@Component({
  selector: "app-cafeteria-products",
  standalone: true,
  imports: [NgFor, NgIf, FormsModule, RouterLink, CurrencyPipe, NgClass],
  styles: [
    `
      /* Botón de producto centrado */
      .btn-action {
        width: 60%;
        margin: 0 auto; /* Centrado horizontal */
        padding: 8px 16px;
        border-radius: 8px;
        font-size: 0.9rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
      }

      /* Estado: NO seleccionado */
      .btn-outline {
        background-color: transparent;
        border: 1px solid var(--brand);
        color: white;
      }
      .btn-outline:hover {
        background-color: #fff5f2;
        transform: translateY(-1px);
      }

      /* Estado: SELECCIONADO */
      .btn-filled {
        background-color: var(--brand);
        border: 1px solid var(--brand);
        color: white;
        box-shadow: 0 2px 8px rgba(159, 95, 72, 0.3);
      }
      .btn-filled:hover {
        background-color: var(--brand-hover);
        border-color: var(--brand-hover);
      }

      /* Botón "Ir a Pagar" corporativo */
      .btn-checkout {
        background-color: var(--brand);
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        font-weight: 600;
        text-decoration: none;
        transition: all 0.2s ease;
        box-shadow: 0 4px 12px rgba(159, 95, 72, 0.2);
      }
      .btn-checkout:hover {
        background-color: var(--brand-hover);
        transform: translateY(-2px);
        box-shadow: 0 6px 15px rgba(159, 95, 72, 0.3);
      }

      .icon-plus::before {
        content: "+";
        font-size: 1.2em;
        line-height: 0.5;
      }
      .icon-check::before {
        content: "✓";
        font-size: 1.1em;
        line-height: 0.5;
      }
    `,
  ],
  template: `
    <section class="card">
      <h2 style="margin-top:0">Carta de cafetería</h2>
      <p>
        Además de libros, en Nexus dispones de una cafetería pensada para
        acompañar tus sesiones de lectura y coworking. Elige tus bebidas.
      </p>

      <div class="grid grid-3" style="margin-top:16px; align-items:end">
        <div>
          <label for="categoria">Filtrar por categoría</label>
          <select id="categoria" [(ngModel)]="selectedCategory">
            <option [ngValue]="null">Todas</option>
            <option *ngFor="let cat of categories" [ngValue]="cat">
              {{ cat }}
            </option>
          </select>
        </div>
        <div
          style="grid-column:span 2; text-align:right; padding-bottom:12px; color:var(--muted)"
        >
          <span
            *ngIf="cafeteria.getSelectedCount() > 0"
            style="background:var(--brand); color:white; padding:4px 12px; border-radius:99px; font-size:0.85rem; font-weight:600"
          >
            {{ cafeteria.getSelectedCount() }} productos en tu bandeja
          </span>
        </div>
      </div>

      <div class="grid grid-3" style="margin-top:24px">
        <article
          class="card"
          *ngFor="let product of filteredProducts()"
          style="display:flex; flex-direction:column; gap:16px; padding:16px;"
        >
          <div style="display:flex; gap:16px">
            <div
              style="width:80px; height:80px; flex-shrink:0; overflow:hidden; border-radius:8px; background:var(--bg);"
            >
              <img
                [src]="product.image"
                [alt]="product.name"
                style="width:100%; height:100%; object-fit:cover"
              />
            </div>
            <div
              style="flex:1; min-width:0; display:flex; flex-direction:column"
            >
              <h3
                style="margin:0 0 4px; font-size:1rem; color:var(--text); font-weight:700"
              >
                {{ product.name }}
              </h3>
              <p
                style="margin:0 0 auto; font-size:0.85rem; color:var(--muted); line-height:1.4"
              >
                {{ product.description }}
              </p>
              <div
                style="margin-top:8px; font-weight:600; color:var(--brand); font-size:1.1rem"
              >
                {{
                  product.price | currency : "EUR" : "symbol-narrow" : "1.2-2"
                }}
              </div>
            </div>
          </div>

          <div style="margin-top:auto;">
            <button
              class="btn-action"
              [ngClass]="
                cafeteria.isSelected(product.id) ? 'btn-filled' : 'btn-outline'
              "
              (click)="cafeteria.toggleProduct(product.id)"
            >
              <span
                [class]="
                  cafeteria.isSelected(product.id) ? 'icon-check' : 'icon-plus'
                "
              ></span>
              {{ cafeteria.isSelected(product.id) ? "Añadido" : "Añadir" }}
            </button>
          </div>
        </article>
      </div>

      <div
        class="card"
        style="margin-top:32px; background:#f8fafc; border:1px dashed var(--muted); display:flex; align-items:center; gap:16px"
      >
        <div style="flex:1">
          <h3 style="margin:0 0 4px; font-size:1rem; color:var(--text)">
            ¿Listo para pedir?
          </h3>
          <p style="margin:0; font-size:0.9rem; color:var(--muted)">
            Revisa tu selección y decide dónde quieres tomarlo.
          </p>
        </div>
        <a routerLink="/checkout" class="btn-checkout">Ir a Pagar</a>
      </div>
    </section>
  `,
})
export class CafeteriaProductsComponent {
  products: CafeteriaProduct[] = [];
  categories: string[] = [];
  selectedCategory: string | null = null;

  // Inyectamos 'public' para usarlo en HTML
  constructor(public cafeteria: CafeteriaService) {
    this.products = this.cafeteria.getAll();
    this.categories = this.cafeteria.getCategories();
  }

  filteredProducts(): CafeteriaProduct[] {
    return this.cafeteria.filterByCategory(this.selectedCategory);
  }
}
