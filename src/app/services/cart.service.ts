import { Injectable, signal, computed } from '@angular/core';
import type { Book } from './book.service';

export interface CartItem {
  book: Book;
  qty: number;
}
const STORAGE_KEY = 'nexus_cart_v1';

@Injectable({ providedIn: 'root' })
export class CartService {
  items = signal<CartItem[]>(this.load());
  totalItems = computed(() => this.items().reduce((s,i)=> s + i.qty, 0));
  totalPrice = computed(() => this.items().reduce((s,i)=> s + i.qty * i.book.price, 0));

  add(book: Book) {
    const list = [...this.items()];
    const idx = list.findIndex(i=> i.book.id === book.id);
    if (idx >= 0) list[idx] = { ...list[idx], qty: Math.min(list[idx].qty + 1, book.stock) };
    else list.push({ book, qty: 1 });
    this.items.set(list);
    this.save();
  }
  remove(bookId: number) {
    const list = this.items().filter(i=> i.book.id !== bookId);
    this.items.set(list); this.save();
  }
  updateQty(bookId: number, qty: number) {
    const list = [...this.items()];
    const idx = list.findIndex(i=> i.book.id === bookId);
    if (idx >= 0) { list[idx] = { ...list[idx], qty: Math.max(1, Math.min(qty, list[idx].book.stock)) }; }
    this.items.set(list); this.save();
  }
  clear(){ this.items.set([]); this.save(); }

  private save(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items())); }
  private load(){
    try{ return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }catch{ return []; }
  }
}