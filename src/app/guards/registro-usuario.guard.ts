import { CanDeactivateFn } from '@angular/router';
import { SuscripcionComponent } from '../components/suscripcion/suscripcion.component';


export const registroUsuarioGuard: CanDeactivateFn<SuscripcionComponent> 
= (component, currentRoute, currentState, nextState) => {

  if(component.camposVacios()){
    return confirm('Tienes datos sin registrar. ¿Seguros quieres abandonar el formulario?')
  }
  return true;
};
