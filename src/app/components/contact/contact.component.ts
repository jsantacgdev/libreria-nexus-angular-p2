import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  template: `
    <section class="card">
      <h2 style="margin-top:0">Contacto</h2>
      <p>
        Si tienes dudas sobre las reservas de mesas de coworking, el servicio de cafetería
        o las actividades del club de lectura, rellena el siguiente formulario y el equipo de Nexus
        se pondrá en contacto contigo.
      </p>

      <form
        [formGroup]="form"
        (ngSubmit)="onSubmit()"
        style="margin-top:16px;display:flex;flex-direction:column;gap:16px"
      >
        <div class="grid grid-2">
          <div class="contact-field">
            <label for="name">Nombre</label>
            <input id="name" formControlName="name" />
            <small class="error" *ngIf="submitted && form.controls.name.invalid">
              El nombre es obligatorio.
            </small>
          </div>

          <div class="contact-field">
            <label for="email">Email</label>
            <input id="email" formControlName="email" />
            <small class="error" *ngIf="submitted && form.controls.email.invalid">
              Introduce un email válido.
            </small>
          </div>
        </div>

        <div class="contact-field">
          <label for="subject">Asunto</label>
          <input id="subject" formControlName="subject" />
          <small class="error" *ngIf="submitted && form.controls.subject.invalid">
            El asunto es obligatorio.
          </small>
        </div>

        <!-- MENSAJE ARREGLADO -->
        <div class="contact-field">
          <label for="message">Mensaje</label>
          <textarea
            id="message"
            rows="5"
            formControlName="message"
            class="contact-textarea"
            placeholder="Cuéntanos con detalle en qué podemos ayudarte..."
          ></textarea>
          <small class="error" *ngIf="submitted && form.controls.message.invalid">
            Cuéntanos en qué podemos ayudarte.
          </small>
        </div>

        <!-- CHECKBOX PRIVACIDAD ARREGLADO -->
        <div class="contact-field">
          <label class="checkbox-row">
            <input type="checkbox" formControlName="acceptPolicy" />
            <span>He leído y acepto la política de privacidad de Nexus.</span>
          </label>
          <small class="error" *ngIf="submitted && form.controls.acceptPolicy.invalid">
            Debes aceptar la política de privacidad para poder enviar el formulario.
          </small>
        </div>

        <button type="submit" style="align-self:flex-start">
          Enviar solicitud
        </button>
      </form>

      <div
        *ngIf="success"
        class="card"
        style="margin-top:24px;background:rgba(22,163,74,0.15);border:1px solid rgba(22,163,74,0.7)"
      >
        <strong>Solicitud enviada</strong>
        <p class="muted" style="margin-bottom:0">
          Hemos recibido tu mensaje. Te responderemos en cuanto sea posible.
        </p>
      </div>
    </section>

    <style>
      .contact-field {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      .contact-textarea {
        width: 100%;
        border-radius: 12px;
        border: 1px solid rgba(148, 163, 184, 0.7);
        background: #020617;
        color: #e5e7eb;
        padding: 10px 12px;
        font-size: 14px;
        resize: vertical;
        min-height: 120px;
        margin-top:8px;
        outline: none;
        transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
      }

      .contact-textarea:focus {
        border-color: #4f46e5;
        box-shadow: 0 0 0 1px rgba(79, 70, 229, 0.6);
        background: #020617;
      }

      .checkbox-row {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        font-size: 14px;
        line-height: 1.3;
      }

      .checkbox-row input[type='checkbox'] {
        margin-top: 2px;
        width: auto;
      }

      .error {
        color: #f97373;
        font-size: 12px;
      }
    </style>
  `,
})
export class ContactComponent {
  submitted = false;
  success = false;

  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', Validators.required],
    message: ['', Validators.required],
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
  }
}
