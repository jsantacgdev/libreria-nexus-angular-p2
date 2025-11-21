import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
  <footer class="container footer" style="padding:16px 16px 40px">
    <div class="card" style="box-shadow:none;">
      <div class="grid grid-3">
        <div>
          <h3>Nexus</h3>
          <p>Tu librería universitaria con zona de coworking y cafetería de especialidad.</p>
        </div>
        <div>
          <h4>Enlaces</h4>
          <ul>
            <li><a href="#">Términos</a></li>
            <li><a href="#">Privacidad</a></li>
            <li><a href="#">Contacto</a></li>
          </ul>
        </div>
        <div>
          <h4>Newsletter</h4>
          <p>Recibe novedades y ofertas.</p>
          <input placeholder="tu@email.com" />
        </div>
      </div>
      <p style="margin-top:10px;color:var(--muted)">© 2025 Nexus</p>
    </div>
  </footer>
  `
})
export class FooterComponent {}