import { Component, EventEmitter, Input, Output } from "@angular/core";
import { CurrencyPipe, NgClass, NgIf } from "@angular/common";
import type { Book } from "../../services/book.service";

@Component({
  selector: "app-book-card",
  standalone: true,
  imports: [CurrencyPipe, NgIf, NgClass],
  template: `
    <div
      class="card book-card"
      [ngClass]="{ 'low-stock': (book?.stock ?? 0) < 3 }"
    >
      <div class="row" style="gap:18px; height:100%;">
        <img
          [src]="book?.cover"
          (error)="onImgError($event)"
          [alt]="book?.title"
          style="width:140px;height:190px;object-fit:cover;border-radius:10px;border:1px solid rgba(255,255,255,.08)"
        />
        <div
          class="info"
          style="flex:1; display:flex; flex-direction:column; min-width:0;"
        >
          <h3
            class="title"
            style="margin:0 0 8px; font-size:20px; font-weight:600;"
          >
            {{ book?.title }}
          </h3>
          <div style="margin-bottom:6px; font-size:15px; color:#a5b4fc;">
            {{ book?.author }}
          </div>
          <div style="margin-bottom:10px; font-size:14px; color:#94a3b8;">
            {{ book?.year }}
          </div>
          <div style="margin-bottom:10px; font-size:14px; color:#94a3b8;">
            {{ book?.category }}
          </div>
          <div class="stock-row">
            <span class="badge" [ngClass]="{ warn: (book?.stock ?? 0) < 3 }">
              {{
                (book?.stock ?? 0) > 0 ? "Stock: " + book?.stock : "Sin stock"
              }}
            </span>
          </div>
          <p class="price" style="margin:8px 0; font-size:17px;">
            {{ book?.price | currency : "EUR" }}
          </p>
          <div class="actions">
            <button
              (click)="handleAdd()"
              [disabled]="(book?.stock ?? 0) === 0"
              [class.animated]="added"
              style="margin-top:8px"
            >
              Añadir al carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .low-stock .badge.warn {
        border-color: #f59e0b;
        color: #fde68a;
      }
      .title {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
        display: block;
      }
      .badge {
        display: inline-block;
        padding: 2px 10px;
        border-radius: 999px;
        background: #0b132a;
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: #23bd5bff;
        font-size: 14px;
        margin-right: 4px;
        margin-bottom: 4px;
      }
      .book-card {
        min-width: 320px;
        max-width: 400px;
        width: 100%;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        justify-content: stretch;
        height: 100%;
      }
      .book-card .row {
        display: flex;
        gap: 18px;
        height: 100%;
        align-items: stretch;
      }
      .book-card img {
        box-shadow: 0 2px 12px #0002;
        flex-shrink: 0;
        width: 140px;
        height: 190px;
        object-fit: cover;
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.08);
        align-self: flex-start;
      }
      .book-card .info {
        flex: 1;
        display: flex;
        flex-direction: column;
        min-width: 0;
        justify-content: flex-start;
        height: 100%;
      }
      .stock-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 8px;
        gap: 8px;
      }
      .cart-btn {
        background: none;
        border: none;
        padding: 0 2px;
        cursor: pointer;
        display: flex;
        align-items: center;
        border-radius: 6px;
        transition: background 0.2s;
      }
      .cart-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .cart-btn:hover:not(:disabled) {
        background: rgba(6, 182, 212, 0.08);
      }
      .cart-btn svg {
        display: block;
      }
      .actions button.animated {
        animation: cartAdded 0.5s;
        background: linear-gradient(90deg, var(--brand-2), var(--brand));
        color: white;
        box-shadow: 0 0 8px #06b6d4;
      }
      @keyframes cartAdded {
        0% {
          transform: scale(1);
        }
        30% {
          transform: scale(1.12);
        }
        60% {
          transform: scale(0.96);
        }
        100% {
          transform: scale(1);
        }
      }
    `,
  ],
})
export class BookCardComponent {
  @Input() book?: Book;
  @Output() add = new EventEmitter<Book>();
  added = false;

  defaultCover =
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="192" height="256"><rect width="100%" height="100%" fill="%23131a33"/><rect x="12" y="12" width="168" height="232" rx="8" fill="%234f46e5" opacity="0.25"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23e5e7eb" font-family="Arial" font-size="14">Sin portada</text></svg>';

  onImgError(ev: Event) {
    (ev.target as HTMLImageElement).src = this.defaultCover;
  }

  handleAdd() {
    if (this.book && (this.book.stock ?? 0) > 0) {
      this.add.emit(this.book);
      this.added = true;
      setTimeout(() => (this.added = false), 500);
    }
  }
}
