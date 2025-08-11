import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';
import { ProductosComponent } from './components/productos/productos.component';
import { ActualizarProductoComponent } from './components/actualizar-producto/actualizar-producto.component';
import { NosotrosComponent } from './components/nosotros/nosotros.component';
import { ContactoComponent } from './components/contacto/contacto.component';
import { SuscripcionComponent } from './components/suscripcion/suscripcion.component';
import { FormularioProductoComponent } from './components/formulario-producto/formulario-producto.component';
import { LogearComponent } from './components/logear/logear.component';
import { autenticaGuard } from './guards/autentica.guard';


import { registroUsuarioGuard } from './guards/registro-usuario.guard';
import { CarritoComponent } from './components/carrito/carrito.component';



export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'productos', component: ProductosComponent, canActivate:[autenticaGuard] },
  { path: 'productos/nuevo', component: FormularioProductoComponent },
  { path: 'productos/:id', component: ActualizarProductoComponent },
  { path: 'nosotros', component: NosotrosComponent },
  { path: 'contacto', component: ContactoComponent },
  { path: 'suscripcion', component: SuscripcionComponent,canDeactivate:[registroUsuarioGuard] },
{path: 'carrito', component: CarritoComponent},
  { path: 'logear', component: LogearComponent},
  
  {path: '**', redirectTo: '', pathMatch: 'full'},
  
];
