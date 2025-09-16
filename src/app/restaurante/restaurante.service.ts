import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Restaurante } from './restaurante';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RestauranteService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  darRestaurantes(): Observable<Restaurante[]> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${sessionStorage.getItem('token')}`,
    });
    return this.http.get<Restaurante[]>(`${this.apiUrl}/restaurantes`, {
      headers: headers,
    });
  }

  crearRestaurante(restaurante: Restaurante): Observable<Restaurante> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${sessionStorage.getItem('token')}`,
    });
    return this.http.post<Restaurante>(
      `${this.apiUrl}/restaurantes`,
      restaurante,
      { headers: headers }
    );
  }

  darRestaurante(idRestaurante: number): Observable<Restaurante> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${sessionStorage.getItem('token')}`,
    });
    return this.http.get<Restaurante>(
      `${this.apiUrl}/restaurante/${idRestaurante}`,
      { headers: headers }
    );
  }

  editarRestaurante(restaurante: Restaurante): Observable<Restaurante> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${sessionStorage.getItem('token')}`,
    });
    return this.http.put<Restaurante>(
      `${this.apiUrl}/restaurante/${restaurante.id}`,
      restaurante,
      { headers: headers }
    );
  }

  eliminarRestaurante(idRestaurante: number): Observable<Restaurante> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${sessionStorage.getItem('token')}`,
    });
    return this.http.delete<Restaurante>(
      `${this.apiUrl}/restaurante/${idRestaurante}`,
      { headers: headers }
    );
  }

    
  actualizarChefsRestaurante(idRestaurante: number, chefIds: number[]): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${sessionStorage.getItem('token')}`,
    });
    return this.http.put(`${this.apiUrl}/restaurantes/${idRestaurante}/chefs`, {
      chef_ids: chefIds
    }
    , { headers: headers });
  }

  asignarRecetaARestaurante(restauranteId: number, recetaId: number) {
  const headers = new HttpHeaders({
    Authorization: `Bearer ${sessionStorage.getItem('token')}`,
    'Content-Type': 'application/json'
  });
  return this.http.post(
    `${this.apiUrl}/restaurantes/${restauranteId}/recetas-asignadas`,
    { receta_id: recetaId },
    { headers }
  );
  }
  
}
