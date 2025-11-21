import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [FormsModule, NgIf],
  template: `
    <section class="card checkout-card">
      <h2 style="margin-top:0">Tus cafés</h2>
      <p>
        Antes de preparar tu pedido, necesitamos saber dónde quieres recibirlo.
        Puedes elegir entre una mesa de coworking dentro de la librería o el mostrador de cafetería.
      </p>

      <form
        (ngSubmit)="confirm()"
        #checkoutForm="ngForm"
        style="margin-top:16px;display:flex;flex-direction:column;gap:16px"
      >
        <!-- Forma de entrega como tarjetas -->
        <div>
          <p style="font-weight:600;margin:0 0 4px">Forma de entrega</p>
          <p style="margin:0 0 12px;font-size:14px;color:#9ca3af">
            Elige cómo quieres recibir tus cafés:
          </p>

          <div class="delivery-grid">
            <label class="delivery-card">
              <input
                type="radio"
                name="delivery"
                [(ngModel)]="delivery"
                value="coworking"
                required
              />
              <div class="delivery-content">
                <h3>Mesa de coworking</h3>
                <p>
                  Te llevamos el pedido a tu mesa de trabajo para que no pierdas el foco.
                </p>
              </div>
            </label>

            <label class="delivery-card">
              <input
                type="radio"
                name="delivery"
                [(ngModel)]="delivery"
                value="mostrador"
                required
              />
              <div class="delivery-content">
                <h3>Mostrador de cafetería</h3>
                <p>
                  Recoges tu pedido en el mostrador cuando esté listo, ideal si vas con prisa.
                </p>
              </div>
            </label>
          </div>
        </div>

        <!-- Notas para el personal -->
        <div>
          <label for="notes" style="font-weight:500;display:block;margin-bottom:6px">
            Notas para el personal de cafetería
          </label>
          <p style="margin:0 0 8px;font-size:13px;color:#9ca3af">
            Indica alergias, tipo de leche, punto del café u otros detalles importantes.
          </p>
          <textarea
            id="notes"
            name="notes"
            [(ngModel)]="notes"
            rows="3"
            class="notes-textarea"
            placeholder="Por ejemplo: sin azúcar, leche de avena, alergia a frutos secos..."
          ></textarea>
        </div>

        <button
          type="submit"
          [disabled]="checkoutForm.invalid"
          style="align-self:flex-start"
        >
          Confirmar pedido
        </button>
      </form>

      <div *ngIf="confirmed" class="card" style="margin-top:24px;background:rgba(15,23,42,0.6)">
        <h3 style="margin-top:0;font-size:16px">Pedido confirmado</h3>
        <p style="margin-bottom:8px">
          Has elegido recibir tu pedido en
          <strong *ngIf="delivery === 'coworking'">una mesa de coworking</strong>
          <strong *ngIf="delivery === 'mostrador'">el mostrador de cafetería</strong>.
        </p>
        <p class="muted" style="margin:0">
          En una aplicación real aquí verías el resumen completo de los productos seleccionados y el tiempo estimado de preparación.
        </p>
      </div>
    </section>

    <style>
      .checkout-card {
        margin-top: 16px;
        background: radial-gradient(circle at top left, #0f172a, #020617);
        border-radius: 18px;
        border: 1px solid rgba(148, 163, 184, 0.7);
      }

      .delivery-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }

      @media (max-width: 768px) {
        .delivery-grid {
          grid-template-columns: 1fr;
        }
      }

      .delivery-card {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 12px 14px;
        border-radius: 14px;
        background: rgba(15, 23, 42, 0.9);
        border: 1px solid rgba(148, 163, 184, 0.6);
        cursor: pointer;
        position: relative;
        transition:
          border-color 0.2s ease,
          box-shadow 0.2s ease,
          transform 0.15s ease,
          background 0.2s ease;
      }

      .delivery-card:hover {
        border-color: #4f46e5;
        box-shadow: 0 10px 30px rgba(15, 23, 42, 0.7);
        transform: translateY(-1px);
      }

      .delivery-card input[type='radio'] {
        margin-top: 4px;
        accent-color: #4f46e5;
        flex-shrink: 0;
        width: auto;
      }

      .delivery-content h3 {
        margin: 0;
        font-size: 15px;
        color: #e5e7eb;
      }

      .delivery-content p {
        margin: 3px 0 0;
        font-size: 13px;
        color: #9ca3af;
      }

      .notes-textarea {
        width: 100%;
        border-radius: 12px;
        border: 1px solid rgba(148, 163, 184, 0.7);
        background: #020617;
        color: #e5e7eb;
        padding: 10px 12px;
        font-size: 14px;
        resize: vertical;
        min-height: 90px;
        outline: none;
        margin-top: 8px;
        transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
      }

      .notes-textarea:focus {
        border-color: #4f46e5;
        box-shadow: 0 0 0 1px rgba(79, 70, 229, 0.6);
        background: #020617;
      }
    </style>
  `,
})
export class CheckoutComponent {
  delivery: 'coworking' | 'mostrador' | null = null;
  notes = '';
  confirmed = false;

  confirm() {
    if (!this.delivery) {
      return;
    }
    this.confirmed = true;
  }
}
