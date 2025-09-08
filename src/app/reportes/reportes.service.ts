import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IngredienteProveedorHistorial } from './ingrediente-proveedor-historial';
import { ProveedorIngrediente } from '../proveedor-ingrediente/proveedor-ingrediente';
import { ReporteCompra } from './reporte-compra.model';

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

  darReporteCompra(idMenu: number): Observable<ReporteCompra> {
    const idUsuario = sessionStorage.getItem('idUsuario');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${sessionStorage.getItem('token')}`,
    });
    return this.http.get<ReporteCompra>(
      `${this.apiUrl}/reporte-compra/${idMenu}`,
      { headers: headers }
    );
  }
}
