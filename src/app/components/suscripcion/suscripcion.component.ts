import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SuscripcionService, Suscripcion } from '../../services/suscripcion.service';

@Component({
  selector: 'app-suscripcion',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './suscripcion.component.html',
  styleUrls: ['./suscripcion.component.css']
})
export class SuscripcionComponent {

  suscripcionForm: FormGroup;
  enviado: boolean = false;

  constructor(
    private fb: FormBuilder,
    private suscripcionService: SuscripcionService
  ) {
    this.suscripcionForm = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      telefono: ['', [Validators.required, Validators.pattern(/^[0-9]{7,10}$/)]],
      direccion: ['', Validators.required],
      edad: ['', [Validators.required, Validators.min(18)]],
      password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(10)]]
    });
  }

  enviarSuscripcion() {
    if (this.suscripcionForm.invalid) {
      this.suscripcionForm.markAllAsTouched();
      return;
    }

    const nuevaSuscripcion: Suscripcion = this.suscripcionForm.value;

    this.suscripcionService.postSuscripcion(nuevaSuscripcion).subscribe({
      next: () => {
        alert('¡Registro enviado y guardado correctamente!');
        this.suscripcionForm.reset();
      },
      error: () => {
        alert('Ocurrió un error al guardar la suscripción.');
      }
    });
  }

  camposVacios = (): boolean => {
  if (this.enviado) return false;
  return Object.values(this.suscripcionForm.value).some(valor => {
    if (valor == null) return false;
    return valor.toString().trim() !== '';
  });
}




}
