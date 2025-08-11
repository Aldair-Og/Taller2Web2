import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Suscripcion {
  nombre: string;
  apellido: string;
  telefono: string;
  direccion: string;
  edad: number;
  password: string;
  
}

@Injectable({
  providedIn: 'root'
})
export class SuscripcionService {

  private API_URL = 'http://localhost:3000/usuarios';

  constructor(private http: HttpClient) { }

  postSuscripcion(data: Suscripcion): Observable<any> {
    return this.http.post(this.API_URL, data);
  }

  getSuscripciones(): Observable<Suscripcion[]> {
    return this.http.get<Suscripcion[]>(this.API_URL);
  }
}