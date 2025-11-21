import { Injectable } from "@angular/core";

export interface CafeteriaProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

@Injectable({
  providedIn: "root",
})
export class CafeteriaService {
  private products: CafeteriaProduct[] = [
    {
      id: 1,
      name: "Espresso clásico",
      description: "Café espresso intenso, ideal para comenzar la jornada.",
      price: 1.8,
      category: "Cafés",
      image:
        "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 2,
      name: "Capuccino Nexus",
      description: "Capuccino cremoso con un toque de cacao.",
      price: 2.4,
      category: "Cafés",
      image:
        "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 3,
      name: "Té verde relajante",
      description: "Té verde suave para acompañar tus sesiones de lectura.",
      price: 1.9,
      category: "Tés e Infusiones",
      image:
        "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 4,
      name: "Infusión frutos rojos",
      description: "Infusión afrutada sin cafeína.",
      price: 2.1,
      category: "Tés e Infusiones",
      image:
        "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 5,
      name: "Croissant mantequilla",
      description: "Hojaldre recién horneado perfecto para acompañar.",
      price: 2.0,
      category: "Bollería",
      image:
        "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 6,
      name: "Cookie de chocolate",
      description: "Galleta tierna con chips de chocolate belga.",
      price: 1.5,
      category: "Bollería",
      image:
        "https://images.unsplash.com/photo-1625876981820-be17a6807189?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  private selectedProductIds = new Set<number>();

  getAll(): CafeteriaProduct[] {
    return this.products;
  }

  getCategories(): string[] {
    return [...new Set(this.products.map((p) => p.category))];
  }

  filterByCategory(category: string | null): CafeteriaProduct[] {
    return category
      ? this.products.filter((p) => p.category === category)
      : this.products;
  }

  // --- Lógica del Carrito de Cafetería ---

  toggleProduct(id: number) {
    if (this.selectedProductIds.has(id)) {
      this.selectedProductIds.delete(id);
    } else {
      this.selectedProductIds.add(id);
    }
  }

  isSelected(id: number): boolean {
    return this.selectedProductIds.has(id);
  }

  getSelectedCount(): number {
    return this.selectedProductIds.size;
  }

  // Recupera los objetos completos para el checkout
  getSelectedProductsObjects(): CafeteriaProduct[] {
    return this.products.filter((p) => this.selectedProductIds.has(p.id));
  }

  clearSelection() {
    this.selectedProductIds.clear();
  }
}
