import { Injectable } from '@angular/core';
import booksData from '../../assets/books.json';

export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  category: string;
  price: number;
  cover: string;
  stock: number;
}

@Injectable({ providedIn: 'root' })
export class BookService {
  private books: Book[] = booksData as Book[];

  getAll(): Book[] {
    return this.books;
  }

  search(filters: { q?: string; author?: string; year?: number|null; category?: string }): Book[] {
    const { q, author, year, category } = filters;
    return this.books.filter(b => {
      const matchesQ = q ? (b.title.toLowerCase().includes(q.toLowerCase())) : true;
      const matchesAuthor = author ? b.author.toLowerCase().includes(author.toLowerCase()) : true;
      const matchesYear = year ? b.year === year : true;
      const matchesCategory = category ? b.category.toLowerCase() === category.toLowerCase() : true;
      return matchesQ && matchesAuthor && matchesYear && matchesCategory;
    });
  }
}