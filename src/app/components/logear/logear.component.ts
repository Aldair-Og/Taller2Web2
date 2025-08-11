import { Component } from '@angular/core';
import { AutenticacionService } from '../../services/autenticacion.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-logear',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './logear.component.html',
  styleUrls: ['./logear.component.css']
})
export class LogearComponent {

  usuario: string = ''; // este será el "nombre" del usuario
  password: string = '';
  error: string = '';

  constructor(private authServicio: AutenticacionService, private router: Router) { }

  login() {
    this.authServicio.login(this.usuario, this.password).subscribe((sesionExitosa: boolean) => {
      if (sesionExitosa) {
        const redireccion = localStorage.getItem('redirectUrl') || '/productos'; // o la ruta que quieras
        localStorage.removeItem('redirectUrl');
        this.router.navigateByUrl(redireccion);
      } else {
        this.error = 'Nombre o contraseña incorrectos.';
      }
    });
  }
}
