import { Injectable } from '@angular/core';

export interface CafeteriaProduct {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
}

@Injectable({ providedIn: 'root' })
export class CafeteriaService {
  private products: CafeteriaProduct[] = [
    {
      id: 1,
      name: 'Espresso clásico',
      category: 'Café',
      description: 'Café espresso intenso, ideal para comenzar la jornada de estudio.',
      price: 1.8,
      image: 'assets/cafeteria-espresso.svg',
    },
    {
      id: 2,
      name: 'Capuccino Nexus',
      category: 'Café',
      description: 'Capuccino cremoso con un toque de cacao.',
      price: 2.4,
      image: 'assets/cafeteria-capuccino.svg',
    },
    {
      id: 3,
      name: 'Té verde relajante',
      category: 'Té',
      description: 'Té verde suave para acompañar tus sesiones de lectura.',
      price: 1.9,
      image: 'assets/cafeteria-te-verde.svg',
    },
    {
      id: 4,
      name: 'Infusión frutos rojos',
      category: 'Té',
      description: 'Infusión afrutada sin cafeína.',
      price: 2.1,
      image: 'assets/cafeteria-frutos-rojos.svg',
    },
    {
      id: 5,
      name: 'Croissant de mantequilla',
      category: 'Repostería',
      description: 'Hojaldre recién horneado perfecto para acompañar tu café.',
      price: 2.0,
      image: 'assets/cafeteria-croissant.svg',
    },
    {
      id: 6,
      name: 'Cookie de chocolate',
      category: 'Repostería',
      description: 'Galleta tierna con chips de chocolate.',
      price: 1.5,
      image: 'assets/cafeteria-cookie.svg',
    },
  ];

  getAll(): CafeteriaProduct[] {
    return this.products;
  }

  getCategories(): string[] {
    return Array.from(new Set(this.products.map(p => p.category)));
  }

  filterByCategory(category: string | null): CafeteriaProduct[] {
    if (!category) {
      return this.getAll();
    }
    return this.products.filter(p => p.category === category);
  }

  findById(id: number): CafeteriaProduct | undefined {
    return this.products.find(p => p.id === id);
  }
}
