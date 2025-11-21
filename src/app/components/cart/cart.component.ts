import { Component } from '@angular/core';
import { NgFor, CurrencyPipe } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  standalone: true,
  selector: 'app-cart',
  imports: [NgFor, CurrencyPipe],
  template: `
  <section class="card">
    <h2 style="margin-top:0">Carrito</h2>
    <div *ngFor="let item of cart.items(); let i = index" class="card" style="margin-bottom:10px">
      <div class="cart-row" style="display:flex;align-items:center;gap:10px">
        <img [src]="item.book.cover" (error)="onImgError($event)" [alt]="item.book.title" style="width:64px;height:88px;object-fit:cover;border-radius:8px;border:1px solid rgba(255,255,255,.08)">
        <div style="flex:1">
          <strong>{{ item.book.title }}</strong>
          <div style="color:var(--muted)">{{ item.book.author }}</div>
        </div>
        <div>
          <label>Cantidad</label>
          <input type="number"
            [value]="item.qty"
            (input)="cart.updateQty(item.book.id, Number($any($event.target).valueAsNumber ?? $any($event.target).value))"
            style="width:80px">
        </div>
        <div class="price" style="width:120px;text-align:right">
          {{ (item.book.price * item.qty) | currency:'EUR' }}
        </div>
        <button (click)="cart.remove(item.book.id)">Eliminar</button>
      </div>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px">
      <button (click)="cart.clear()" [disabled]="cart.items().length === 0">Vaciar</button>
      <div><strong>Total:</strong> {{ cart.totalPrice() | currency:'EUR' }}</div>
    </div>
  </section>
  `
})
export class CartComponent{
  constructor(public cart: CartService){}

  defaultCover = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="128" height="176"><rect width="100%" height="100%" fill="%23131a33"/><rect x="8" y="8" width="112" height="160" rx="8" fill="%234f46e5" opacity="0.25"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23e5e7eb" font-family="Arial" font-size="12">Sin portada</text></svg>';

  onImgError(ev: Event){ (ev.target as HTMLImageElement).src = this.defaultCover; }
}