import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
  <header class="container" style="padding:20px 16px 0">
    <div class="card header-inner">
      <a routerLink="/" style="display:flex;align-items:center;gap:10px">
        <div style="width:36px;height:36px;display:flex;align-items:center;justify-content:center;overflow:hidden">
          <img src="assets/Favicon.png" alt="Logo" style="width:28px;height:28px;object-fit:contain;border-radius:8px;" />
        </div>
        <strong>Librería Nexus</strong>
      </a>
      
      <!-- Botón menú hamburguesa (solo móvil/tablet) -->
      <button class="menu-toggle" type="button" (click)="toggleMenu()">
        <span></span>
        <span></span>
        <span></span>
      </button>
      
      <!-- Navegación -->
      <nav class="site-nav" [class.open]="isMenuOpen">
        <a 
          routerLink="/buscar" 
          routerLinkActive="active" 
          class="nav-link"
          (click)="closeMenu()"
        >Buscar libros</a>
        <a 
          routerLink="/cafeteria" 
          routerLinkActive="active" 
          class="nav-link"
          (click)="closeMenu()"
        >Cafetería</a>
        <a 
          routerLink="/checkout" 
          routerLinkActive="active" 
          class="nav-link"
          (click)="closeMenu()"
        >Tus cafés</a>
        <a 
          routerLink="/contacto" 
          routerLinkActive="active" 
          class="nav-link"
          (click)="closeMenu()"
        >Contacto</a>
        <a 
          routerLink="/carrito" 
          routerLinkActive="active" 
          class="nav-link"
          (click)="closeMenu()"
        >
          Carrito ({{ cart.totalItems() }})
        </a>
      </nav>
    </div>
  </header>

  <style>
    .header-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;
      gap: 16px;
    }

    .site-nav {
      display: flex;
      gap: 16px;
      align-items: center;
    }

    .nav-link {
      position: relative;
      padding: 2px 0;
      color: #374151;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.2s;
    }
    .nav-link::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: -2px;
      width: 100%;
      height: 2px;
      background: linear-gradient(90deg,#4f46e5,#06b6d4);
      transform: scaleX(0);
      transition: transform 0.3s cubic-bezier(.4,0,.2,1);
      border-radius: 2px;
    }
    .nav-link:hover {
      color: #06b6d4;
    }
    .nav-link:hover::after,
    .nav-link.active::after {
      transform: scaleX(1);
    }
    .nav-link.active {
      color: #4f46e5;
      font-weight: 600;
      letter-spacing: 0.5px;
      text-shadow: 0 2px 8px #06b6d430;
    }

    /* Botón menú hamburguesa */
    .menu-toggle {
      display: none;
      border: none;
      background: transparent;
      cursor: pointer;
      padding: 8px;
      flex-direction: column;
      gap: 4px;
    }

    .menu-toggle span {
      display: block;
      width: 20px;
      height: 2px;
      border-radius: 999px;
      background: #4b5563;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .site-nav {
        position: absolute;
        top: 72px;
        right: 16px;
        left: 16px;
        flex-direction: column;
        gap: 12px;
        background: #1e293b;
        padding: 12px 16px 16px;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(15,23,42,0.15);
        display: none;
        z-index: 20;
      }

      .site-nav.open {
        display: flex;
      }

      .menu-toggle {
        display: flex;
      }
    }
  </style>
  `
})
export class HeaderComponent {
  isMenuOpen = false;

  constructor(public cart: CartService) {}

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }
}
