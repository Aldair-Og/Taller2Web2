import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AutenticacionService {
  

  private API_URL = 'http://localhost:3000/usuarios';

  constructor(private http: HttpClient) {}

  login(nombre: string, password: string): Observable<boolean> {
    const url = `${this.API_URL}?nombre=${nombre}&password=${password}`;
    return this.http.get<any[]>(url).pipe(
      map(usuarios => {
        if (usuarios.length > 0) {
          localStorage.setItem('usuario', JSON.stringify(usuarios[0]));
          return true;
        } else {
          return false;
        }
      })
    );
  }

  logout() {
    localStorage.removeItem('usuario');
  }

  estaAutenticado(): boolean {
    return !!localStorage.getItem('usuario');
  }
}
