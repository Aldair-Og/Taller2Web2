import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AutenticacionService } from '../../services/autenticacion.service';
import { CommonModule } from '@angular/common';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent {

  constructor(
    private authServicio: AutenticacionService,
    private router: Router,
    public carritoService: CarritoService
  ) { }

  sesionIniciada = (): boolean => {
    return this.authServicio.estaAutenticado();
  }

  logout = () => {
    this.authServicio.logout();
    this.router.navigateByUrl('/logear');
  }
}
