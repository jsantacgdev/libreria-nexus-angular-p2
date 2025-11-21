import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
  standalone: true,
  selector: "app-landing",
  imports: [RouterLink],
  template: `
    <section class="card">
      <div class="grid grid-2" style="align-items:center">
        <div>
          <h1 style="font-size:32px;line-height:1.1;margin:0 0 8px">
            Bienvenido a Nexus
          </h1>
          <p>
            Nexus es tu espacio para descubrir, aprender y conectar. Nuestra
            librería reúne miles de títulos académicos, novelas, ensayos y
            libros infantiles, seleccionados para todos los gustos y edades.
          </p>
          <p>
            Disfruta de una experiencia de compra ágil y segura: compra online,
            recoge en tienda o recibe tu pedido en 24h. Nuestro equipo está
            siempre disponible para asesorarte y recomendarte lecturas que te
            inspiren.
          </p>
          <p>
            Además, en Nexus encontrarás una zona de coworking con café de
            especialidad, ideal para estudiar, trabajar o compartir ideas con
            otros lectores.
          </p>
          <a routerLink="/buscar"><button>Buscar libros</button></a>
        </div>
        <img
          [src]="libreria"
          (error)="onHeroError($event)"
          alt="Librería Nexus"
          style="width:100%;border-radius:16px;border:1px solid rgba(255,255,255,.1)"
        />
      </div>
    </section>

    <section class="grid grid-3" style="margin-top:16px">
      <div class="card">
        <h3>Novedades</h3>
        <p>
          Descubre las últimas publicaciones y lanzamientos editoriales. Cada
          semana seleccionamos nuevos títulos de literatura, ciencia, arte y
          tecnología para que siempre estés al día.
        </p>
        <ul style="margin:8px 0 0 16px;padding:0;font-size:15px;">
          <li>Libros recién publicados</li>
          <li>Autores emergentes</li>
          <li>Ediciones especiales y limitadas</li>
        </ul>
      </div>
      <div class="card">
        <h3>Top ventas</h3>
        <p>
          Explora los libros más populares entre nuestra comunidad. Desde
          bestsellers internacionales hasta clásicos imprescindibles, aquí
          encontrarás lo que todos están leyendo.
        </p>
        <ul style="margin:8px 0 0 16px;padding:0;font-size:15px;">
          <li>Novelas más vendidas</li>
          <li>Recomendaciones de lectores</li>
          <li>Ranking actualizado semanalmente</li>
        </ul>
      </div>
      <div class="card">
        <h3>Servicios personalizados</h3>
        <p>
          Nuestro equipo te ayuda a encontrar lecturas personalizadas según tus
          intereses. Completa tu perfil y recibe recomendaciones exclusivas,
          listas temáticas y eventos literarios.
        </p>
        <ul style="margin:8px 0 0 16px;padding:0;font-size:15px;">
          <li>Listas de lectura por género</li>
          <li>Recomendaciones para estudiantes y profesionales</li>
          <li>Clubes de lectura y talleres</li>
        </ul>
      </div>
    </section>
  `,
})
export class LandingComponent {
  libreria = "assets/libreria.jpg";
  defaultHero =
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="%234f46e5"/><stop offset="1" stop-color="%2306b6d4"/></linearGradient></defs><rect width="100%" height="100%" fill="url(%23g)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23ffffff" font-family="Arial" font-size="28">Nexus · Librería</text></svg>';

  onHeroError(ev: Event) {
    (ev.target as HTMLImageElement).src = this.defaultHero;
  }
}
