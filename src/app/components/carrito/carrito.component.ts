import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '../../services/productos.service';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carrito.component.html',
  styleUrls: ['./carrito.component.css']
})
export class CarritoComponent {
  carrito: Producto[] = [];

  constructor(private carritoService: CarritoService) {
    this.carritoService.carrito$.subscribe(items => {
      this.carrito = items;
    });
  }

  calcularSubtotal(): number {
    return this.carrito.reduce((acc, producto) => acc + producto.precio, 0);
  }

  calcularIVA(): number {
    return this.calcularSubtotal() * 0.12; 
  }

  calcularTotal(): number {
    return this.calcularSubtotal() + this.calcularIVA();
  }

  comprar() {
   
    alert(`Compra realizada por un total de $${this.calcularTotal().toFixed(2)}. Gracias!`);
    this.carritoService.limpiar(); 
  }

eliminarProducto(prod: Producto) {
  if (prod.id) {
    this.carritoService.eliminar(prod.id);
  } else {
    console.error('Producto sin id:', prod);
  }
}


}
