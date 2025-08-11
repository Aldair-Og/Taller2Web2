import { Component, OnInit } from '@angular/core';

import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CarritoService } from '../../services/carrito.service';
import { Producto, ProductosService } from '../../services/productos.service';

@Component({
  selector: 'app-productos',
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css'],
  standalone: true,
  imports: [RouterLink, CommonModule]
})
export class ProductosComponent implements OnInit {
  productos: Producto[] = [];
  carrito: Producto[] = [];
  mostrarFactura = false;

  constructor(
    private productosServicio: ProductosService,
    private carritoService: CarritoService
  ) { }

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos() {
    this.productosServicio.getProductos().subscribe(data => {
      this.productos = Object.keys(data).map(key => ({
        id: key,
        ...data[key]
      }));
    });
  }

  eliminarProducto(id: string | undefined) {
    if (!id) return;
    this.productosServicio.deleteProducto(id).subscribe(() => {
      this.productos = this.productos.filter(prod => prod.id !== id);
    }, error => {
      console.error('Error al eliminar producto:', error);
    });
  }


  agregarAlCarrito(producto: Producto) {
    this.carritoService.agregar(producto);
  }
}
