
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Producto } from './productos.service';


@Injectable({ providedIn: 'root' })
export class CarritoService {
  private carritoSubject = new BehaviorSubject<Producto[]>([]);
  carrito$ = this.carritoSubject.asObservable();

  agregar(producto: Producto) {
    const current = this.carritoSubject.value;
    this.carritoSubject.next([...current, producto]);
  }

  eliminar(productoId: string) {
    const current = this.carritoSubject.value.filter(p => p.id !== productoId);
    this.carritoSubject.next(current);
  }

  limpiar() {
    this.carritoSubject.next([]);
  }

  obtenerCarrito(): Producto[] {
    return this.carritoSubject.value;
  }
}