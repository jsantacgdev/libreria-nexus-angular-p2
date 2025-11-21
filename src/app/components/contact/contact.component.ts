import { Component } from "@angular/core";
import { ReactiveFormsModule, FormBuilder, Validators } from "@angular/forms";
import { NgIf } from "@angular/common";

@Component({
  selector: "app-contact",
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  styles: [
    `
      /* Estilos de los campos */
      .contact-field {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      label {
        font-weight: 600;
        color: var(--text);
        font-size: 0.95rem;
      }

      /* Estilo unificado para Inputs y Textarea */
      input:not([type="checkbox"]),
      textarea {
        width: 100%;
        padding: 12px;
        border-radius: 8px;
        border: 1px solid var(--border); /* Borde suave */
        background: #fff;
        color: var(--text);
        font-size: 1rem;
        font-family: inherit; /* Importante para que no salga fuente tipo máquina de escribir */
        transition: all 0.2s ease;
        outline: none;
      }

      input:not([type="checkbox"]):focus,
      textarea:focus {
        border-color: var(--brand);
        box-shadow: 0 0 0 3px rgba(159, 95, 72, 0.15); /* Resplandor terracota suave */
      }

      textarea {
        resize: vertical;
        min-height: 120px;
      }

      /* Checkbox */
      .checkbox-row {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        font-size: 0.9rem;
        line-height: 1.4;
        color: var(--text);
        cursor: pointer;
        font-weight: 400;
      }

      .checkbox-row input[type="checkbox"] {
        margin-top: 3px;
        accent-color: var(--brand);
        width: 18px;
        height: 18px;
      }

      /* Mensajes de error */
      .error {
        color: #dc2626; /* Rojo estándar legible */
        font-size: 0.85rem;
        margin-top: 2px;
      }

      /* Botón Corporativo */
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
        font-size: 0.95rem;
      }

      .btn-primary:hover {
        background-color: var(--brand-hover);
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(159, 95, 72, 0.25);
      }

      .btn-primary:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
      }

      /* Caja de éxito */
      .success-box {
        margin-top: 24px;
        padding: 16px;
        border-radius: 8px;
        background: #f0fdf4; /* Verde muy muy suave */
        border: 1px solid #bbf7d0;
        color: #166534; /* Verde oscuro elegante */
        display: flex;
        flex-direction: column;
        gap: 4px;
        animation: fadeIn 0.3s ease-out;
      }

      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateY(5px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `,
  ],
  template: `
    <section class="card">
      <h2 style="margin-top:0">Contacto</h2>
      <p>
        Si tienes dudas sobre las reservas de mesas de coworking, el servicio de
        cafetería o las actividades del club de lectura, rellena el siguiente
        formulario y el equipo de Nexus se pondrá en contacto contigo.
      </p>

      <form
        [formGroup]="form"
        (ngSubmit)="onSubmit()"
        style="margin-top:24px; display:flex; flex-direction:column; gap:20px"
      >
        <div class="grid grid-2">
          <div class="contact-field">
            <label for="name">Nombre</label>
            <input
              id="name"
              formControlName="name"
              placeholder="Tu nombre completo"
            />
            <small
              class="error"
              *ngIf="submitted && form.controls.name.invalid"
            >
              El nombre es obligatorio.
            </small>
          </div>

          <div class="contact-field">
            <label for="email">Email</label>
            <input
              id="email"
              formControlName="email"
              placeholder="tu@email.com"
            />
            <small
              class="error"
              *ngIf="submitted && form.controls.email.invalid"
            >
              Introduce un email válido.
            </small>
          </div>
        </div>

        <div class="contact-field">
          <label for="subject">Asunto</label>
          <input
            id="subject"
            formControlName="subject"
            placeholder="¿Sobre qué quieres hablar?"
          />
          <small
            class="error"
            *ngIf="submitted && form.controls.subject.invalid"
          >
            El asunto es obligatorio.
          </small>
        </div>

        <div class="contact-field">
          <label for="message">Mensaje</label>
          <textarea
            id="message"
            formControlName="message"
            placeholder="Cuéntanos con detalle en qué podemos ayudarte..."
          ></textarea>
          <small
            class="error"
            *ngIf="submitted && form.controls.message.invalid"
          >
            Cuéntanos en qué podemos ayudarte.
          </small>
        </div>

        <div class="contact-field">
          <label class="checkbox-row">
            <input type="checkbox" formControlName="acceptPolicy" />
            <span>He leído y acepto la política de privacidad de Nexus.</span>
          </label>
          <small
            class="error"
            *ngIf="submitted && form.controls.acceptPolicy.invalid"
          >
            Debes aceptar la política de privacidad.
          </small>
        </div>

        <button type="submit" class="btn-primary">Enviar solicitud</button>
      </form>

      <div *ngIf="success" class="success-box">
        <div style="display:flex; align-items:center; gap:8px">
          <span style="font-size:1.2rem">✓</span>
          <strong>Solicitud enviada correctamente</strong>
        </div>
        <p style="margin:0; font-size:0.9rem; opacity:0.9">
          Hemos recibido tu mensaje. Te responderemos en cuanto sea posible.
        </p>
      </div>
    </section>
  `,
})
export class ContactComponent {
  submitted = false;
  success = false;

  form = this.fb.group({
    name: ["", Validators.required],
    email: ["", [Validators.required, Validators.email]],
    subject: ["", Validators.required],
    message: ["", Validators.required],
    acceptPolicy: [false, Validators.requiredTrue],
  });

  constructor(private fb: FormBuilder) {}

  onSubmit() {
    this.submitted = true;
    if (this.form.invalid) {
      this.success = false;
      return;
    }
    this.success = true;
    this.form.reset();
    this.submitted = false;
  }
}
