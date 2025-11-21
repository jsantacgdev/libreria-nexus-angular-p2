import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { NgIf, DatePipe, NgFor, CurrencyPipe } from "@angular/common";
import { CafeteriaService } from "../../services/cafeteria.service";

@Component({
  selector: "app-checkout",
  standalone: true,
  imports: [FormsModule, NgIf, DatePipe, NgFor, CurrencyPipe],
  template: `
    <section class="card checkout-card">
      <h2 style="margin-top:0">Tus cafés</h2>
      <p>
        Antes de preparar tu pedido, necesitamos saber dónde quieres recibirlo.
      </p>

      <div
        *ngIf="submissionError"
        style="background:#fee2e2; color:#991b1b; padding:12px; border-radius:8px; margin-top:16px; font-weight:500; border:1px solid #fecaca; font-size:0.9rem"
      >
        ⚠️ {{ submissionError }}
      </div>

      <form
        (ngSubmit)="confirm()"
        #checkoutForm="ngForm"
        style="margin-top:16px;display:flex;flex-direction:column;gap:16px"
      >
        <div>
          <p style="font-weight:600;margin:0 0 4px">Forma de entrega</p>

          <div class="delivery-grid">
            <label
              class="delivery-card"
              [class.selected]="delivery === 'coworking'"
            >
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
                  Te llevamos el pedido a tu mesa de trabajo para que no pierdas
                  el foco.
                </p>
              </div>
            </label>

            <label
              class="delivery-card"
              [class.selected]="delivery === 'mostrador'"
            >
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
                  Recoges tu pedido en el mostrador cuando esté listo, ideal si
                  vas con prisa.
                </p>
              </div>
            </label>
          </div>
        </div>

        <div>
          <label
            for="notes"
            style="font-weight:500;display:block;margin-bottom:6px"
          >
            Notas para el personal de cafetería
          </label>
          <textarea
            id="notes"
            name="notes"
            [(ngModel)]="notes"
            rows="3"
            class="notes-textarea"
            placeholder="Por ejemplo: sin azúcar, leche de avena..."
          ></textarea>
        </div>

        <button
          type="submit"
          [disabled]="checkoutForm.invalid"
          class="btn-primary"
        >
          Confirmar pedido
        </button>
      </form>

      <div *ngIf="confirmedOrder" class="receipt-container">
        <div class="receipt-header">
          <div class="check-icon">✓</div>
          <h3>¡Pedido Confirmado!</h3>
          <p>Tu orden ha sido enviada a cocina.</p>
        </div>

        <div class="receipt-details">
          <div class="receipt-row">
            <span>Nº Pedido:</span>
            <strong>#{{ confirmedOrder.id }}</strong>
          </div>
          <div class="receipt-row">
            <span>Hora:</span>
            <span>{{ confirmedOrder.timestamp | date : "HH:mm" }}</span>
          </div>

          <div class="divider"></div>

          <div class="receipt-row">
            <span>Entrega en:</span>
            <strong>{{
              confirmedOrder.delivery === "coworking"
                ? "Mesa de Coworking"
                : "Mostrador"
            }}</strong>
          </div>

          <div class="receipt-row" *ngIf="confirmedOrder.notes">
            <span>Notas:</span>
            <span style="font-style:italic; margin-left:8px"
              >"{{ confirmedOrder.notes }}"</span
            >
          </div>

          <div class="divider"></div>
          <p style="font-size:0.85rem; color:var(--muted); margin-bottom:8px">
            Resumen de productos:
          </p>

          <ul style="margin:0; padding:0; list-style:none; font-size:0.9rem">
            <li
              *ngFor="let item of confirmedOrder.items"
              style="display:flex; justify-content:space-between; margin-bottom:4px"
            >
              <span>1x {{ item.name }}</span>
              <span>{{ item.price | currency : "EUR" }}</span>
            </li>
          </ul>

          <div class="divider"></div>
          <div class="receipt-row total">
            <span>Total</span>
            <span>{{ confirmedOrder.total | currency : "EUR" }}</span>
          </div>
        </div>
      </div>
    </section>

    <style>
      .checkout-card {
        margin-top: 16px;
        background: var(--surface);
        border-radius: 18px;
        border: 2px solid var(--border);
        padding: 24px;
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
        gap: 12px;
        padding: 14px;
        border-radius: 12px;
        background: var(--bg);
        border: 1px solid var(--border);
        cursor: pointer;
        transition: all 0.2s ease;
        height: 100%;
      }
      .delivery-card.selected {
        border-color: var(--brand);
        background-color: #fffbf9;
        box-shadow: 0 0 0 1px var(--brand);
      }
      .delivery-card:hover {
        border-color: var(--brand);
        transform: translateY(-1px);
      }

      /* --- CORRECCIÓN AQUÍ --- */
      .delivery-card input[type="radio"] {
        /* Forzamos el tamaño para evitar que herede el width:100% global */
        width: 20px;
        height: 20px;
        margin-top: 3px;
        accent-color: var(--brand);
        flex-shrink: 0;
      }

      .delivery-content {
        flex: 1;
      }
      .delivery-content h3 {
        margin: 0;
        font-size: 15px;
        color: var(--text);
      }
      .delivery-content p {
        margin: 3px 0 0;
        font-size: 13px;
        color: var(--muted);
        line-height: 1.4;
      }

      .btn-primary {
        background-color: var(--brand);
        color: white;
        padding: 12px 24px;
        border: none;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        align-self: flex-start;
        transition: all 0.2s;
      }
      .btn-primary:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .btn-primary:not(:disabled):hover {
        background-color: var(--brand-hover);
        transform: translateY(-1px);
      }

      .notes-textarea {
        width: 100%;
        border-radius: 12px;
        border: 1px solid var(--border);
        background: var(--bg);
        color: var(--text);
        padding: 12px;
        font-family: inherit;
      }
      .notes-textarea:focus {
        border-color: var(--brand);
        box-shadow: 0 0 0 3px rgba(159, 95, 72, 0.1);
        outline: none;
      }

      /* Recibo */
      .receipt-container {
        margin-top: 32px;
        background: #fff;
        border: 1px solid var(--border);
        border-radius: 12px;
        box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.1);
        animation: slideUp 0.4s ease-out;
        overflow: hidden;
      }
      .receipt-header {
        background: var(--brand);
        color: white;
        padding: 20px;
        text-align: center;
      }
      .check-icon {
        width: 40px;
        height: 40px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 12px;
        font-weight: bold;
      }
      .receipt-details {
        padding: 24px;
        background: linear-gradient(180deg, #fff 0%, #fafafa 100%);
      }
      .receipt-row {
        display: flex;
        justify-content: space-between;
        margin-bottom: 8px;
        font-size: 0.95rem;
      }
      .receipt-row.total {
        font-weight: 700;
        font-size: 1.1rem;
        color: var(--brand);
      }
      .divider {
        height: 1px;
        background: var(--border);
        border-bottom: 1px dashed #cbd5e1;
        margin: 16px 0;
        opacity: 0.6;
      }
      @keyframes slideUp {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    </style>
  `,
})
export class CheckoutComponent {
  delivery: "coworking" | "mostrador" | null = null;
  notes = "";
  confirmedOrder: any = null;
  submissionError: string | null = null;

  constructor(private cafeteria: CafeteriaService) {}

  confirm() {
    this.submissionError = null;
    const items = this.cafeteria.getSelectedProductsObjects();

    if (items.length === 0) {
      this.submissionError =
        "No has seleccionado ningún producto. Vuelve a la carta para elegir tus cafés.";
      this.confirmedOrder = null;
      return;
    }

    if (!this.delivery) return;

    const total = items.reduce((acc, item) => acc + item.price, 0);

    this.confirmedOrder = {
      id: Math.floor(Math.random() * 10000) + 1000,
      timestamp: new Date(),
      delivery: this.delivery,
      notes: this.notes,
      items: items,
      total: total,
    };

    this.cafeteria.clearSelection();

    setTimeout(() => {
      document
        .querySelector(".receipt-container")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }
}
