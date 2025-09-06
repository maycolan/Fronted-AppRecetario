import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IngredienteProveedorHistorial } from './ingrediente-proveedor-historial';
import { ProveedorIngrediente } from '../proveedor-ingrediente/proveedor-ingrediente';

@Injectable({
  providedIn: 'root',
})
export class ReportesService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  darHistorialPrecios(): Observable<IngredienteProveedorHistorial[]> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${sessionStorage.getItem('token')}`,
    });
    return this.http.get<IngredienteProveedorHistorial[]>(
      `${this.apiUrl}/reporte-historial-precios`,
      { headers: headers }
    );
  }

  darIngredientesProveedores(): Observable<ProveedorIngrediente[]> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${sessionStorage.getItem('token')}`,
    });
    return this.http.get<ProveedorIngrediente[]>(
      `${this.apiUrl}/reporte-ingrediente-proveedor`,
      { headers: headers }
    );
  }
}
